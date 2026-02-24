from __future__ import annotations

import os

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.module_loader import list_modules_status, enable_module, disable_module
from app.db.session import get_db
from app.db.models.module import Module
from app.schemas.module import (
    ModuleAdminItem,
    ModuleListResponse,
    ModuleToggleResponse,
    ModuleConfigItem,
    ModuleConfigUpdateRequest,
    ModuleConfigUpdateResponse,
)

router = APIRouter(prefix="/admin/modules", tags=["admin", "modules"])


def _normalize_dependencies(meta: dict | None) -> list[str]:
    if not meta:
        return []
    deps = meta.get("dependencies", [])
    if isinstance(deps, list):
        return [str(d) for d in deps if d]
    return []


def _collect_deps(name: str, deps_by_module: dict[str, list[str]], seen: set[str] | None = None) -> set[str]:
    if seen is None:
        seen = set()
    for dep in deps_by_module.get(name, []):
        if dep in seen:
            continue
        seen.add(dep)
        _collect_deps(dep, deps_by_module, seen)
    return seen


def _dependents_active_map(active_modules: set[str], deps_by_module: dict[str, list[str]]) -> dict[str, set[str]]:
    dependents: dict[str, set[str]] = {}
    for active_name in active_modules:
        for dep in _collect_deps(active_name, deps_by_module, set()):
            dependents.setdefault(dep, set()).add(active_name)
    return dependents


def _normalize_config_spec(meta: dict | None) -> list[dict]:
    if not meta:
        return []
    raw = meta.get("config") or {}
    if not isinstance(raw, dict):
        return []
    items = []
    for key, value in raw.items():
        required = False
        secret = False
        default = None
        description = None
        if isinstance(value, dict):
            default = value.get("default")
            required = bool(value.get("required", False))
            secret = bool(value.get("secret", False))
            description = value.get("description")
        elif isinstance(value, str):
            if value.lower() == "required":
                required = True
            elif value.lower() == "optional":
                required = False
            else:
                default = value
        items.append({
            "key": str(key),
            "default": default,
            "required": required,
            "secret": secret,
            "description": description,
        })
    return items


def _build_config_items(meta: dict | None, module_rec: Module | None) -> list[ModuleConfigItem]:
    spec = _normalize_config_spec(meta)
    db_values = (module_rec.config_json or {}) if module_rec else {}

    items: list[ModuleConfigItem] = []
    for item in spec:
        key = item["key"]
        env_value = os.getenv(key)
        env_override = env_value is not None

        value = None
        source = "unset"
        if env_override:
            source = "env"
        elif key in db_values:
            value = db_values.get(key)
            source = "db"
        elif item.get("default") is not None:
            value = item.get("default")
            source = "default"

        secret = bool(item.get("secret"))
        if secret and source in {"env", "db"}:
            value = None

        items.append(
            ModuleConfigItem(
                key=key,
                value=str(value) if value is not None else None,
                default=str(item.get("default")) if item.get("default") is not None else None,
                required=bool(item.get("required")),
                secret=secret,
                description=item.get("description"),
                source=source,
                env_override=env_override,
            )
        )
    return items


@router.get("", response_model=ModuleListResponse)
def list_admin_modules(db: Session = Depends(get_db)) -> ModuleListResponse:
    modules = list_modules_status(db=db)
    deps_by_module = {m["name"]: _normalize_dependencies(m.get("manifest")) for m in modules}
    active_modules = {m["name"] for m in modules if m.get("status") == "active"}
    dependents_map = _dependents_active_map(active_modules, deps_by_module)

    items: list[ModuleAdminItem] = []
    for m in modules:
        meta = m.get("manifest") or {}
        module_rec = db.query(Module).filter(Module.name == m["name"]).one_or_none()
        items.append(
            ModuleAdminItem(
                name=m["name"],
                enabled=(m.get("status") == "active"),
                status=m.get("status", "inactive"),
                compatible=bool(m.get("compatible")),
                version=meta.get("version"),
                type=meta.get("type"),
                description=meta.get("description"),
                dependencies=_normalize_dependencies(meta),
                dependents_active=sorted(dependents_map.get(m["name"], set())),
                config=_build_config_items(meta, module_rec),
                manifest=meta,
            )
        )

    return ModuleListResponse(items=items)


@router.post("/{name}/enable", response_model=ModuleToggleResponse)
def enable_module_admin(name: str, db: Session = Depends(get_db)) -> ModuleToggleResponse:
    rec = enable_module(name, db)
    return ModuleToggleResponse(name=rec.name, enabled=bool(rec.enabled))


@router.post("/{name}/disable", response_model=ModuleToggleResponse)
def disable_module_admin(name: str, db: Session = Depends(get_db)) -> ModuleToggleResponse:
    modules = list_modules_status(db=db)
    deps_by_module = {m["name"]: _normalize_dependencies(m.get("manifest")) for m in modules}
    active_modules = {m["name"] for m in modules if m.get("status") == "active"}
    dependents_map = _dependents_active_map(active_modules, deps_by_module)

    active_dependents = sorted(dependents_map.get(name, set()))
    if active_dependents:
        raise HTTPException(
            status_code=409,
            detail={
                "message": "Module has active dependents and cannot be disabled.",
                "dependents_active": active_dependents,
            },
        )
    rec = disable_module(name, db)
    return ModuleToggleResponse(name=rec.name, enabled=bool(rec.enabled))


@router.patch("/{name}/config", response_model=ModuleConfigUpdateResponse)
def update_module_config(
    name: str,
    payload: ModuleConfigUpdateRequest,
    db: Session = Depends(get_db),
) -> ModuleConfigUpdateResponse:
    module_rec = db.query(Module).filter(Module.name == name).one_or_none()
    if module_rec is None:
        module_rec = Module(name=name, enabled=False)
        db.add(module_rec)
        db.commit()

    config = module_rec.config_json or {}
    for key, value in payload.values.items():
        if value is None:
            config.pop(key, None)
        else:
            config[key] = value

    module_rec.config_json = config
    db.add(module_rec)
    db.commit()

    modules = list_modules_status(db=db)
    meta = next((m.get("manifest") or {} for m in modules if m.get("name") == name), {})
    config_items = _build_config_items(meta, module_rec)
    return ModuleConfigUpdateResponse(name=name, config=config_items)


@router.post("/{name}/config/reset", response_model=ModuleConfigUpdateResponse)
def reset_module_config(name: str, db: Session = Depends(get_db)) -> ModuleConfigUpdateResponse:
    module_rec = db.query(Module).filter(Module.name == name).one_or_none()
    if module_rec is None:
        module_rec = Module(name=name, enabled=False)
        db.add(module_rec)
        db.commit()

    module_rec.config_json = None
    db.add(module_rec)
    db.commit()

    modules = list_modules_status(db=db)
    meta = next((m.get("manifest") or {} for m in modules if m.get("name") == name), {})
    config_items = _build_config_items(meta, module_rec)
    return ModuleConfigUpdateResponse(name=name, config=config_items)
