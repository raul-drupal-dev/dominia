from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.module_loader import list_modules_status, enable_module, disable_module
from app.db.session import get_db
from app.schemas.module import ModuleAdminItem, ModuleListResponse, ModuleToggleResponse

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


@router.get("", response_model=ModuleListResponse)
def list_admin_modules(db: Session = Depends(get_db)) -> ModuleListResponse:
    modules = list_modules_status(db=db)
    deps_by_module = {m["name"]: _normalize_dependencies(m.get("manifest")) for m in modules}
    active_modules = {m["name"] for m in modules if m.get("status") == "active"}
    dependents_map = _dependents_active_map(active_modules, deps_by_module)

    items: list[ModuleAdminItem] = []
    for m in modules:
        meta = m.get("manifest") or {}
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
