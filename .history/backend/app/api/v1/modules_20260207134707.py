from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.module_loader import list_modules_status
from app.db.session import get_db
from app.schemas.module import ModuleAdminItem, ModuleListResponse

router = APIRouter(prefix="/modules", tags=["modules"])


def _normalize_dependencies(meta: dict | None) -> list[str]:
    if not meta:
        return []
    deps = meta.get("dependencies", [])
    if isinstance(deps, list):
        return [str(d) for d in deps if d]
    return []


@router.get("", response_model=ModuleListResponse)
def list_modules(db: Session = Depends(get_db)) -> ModuleListResponse:
    modules = list_modules_status(db=db)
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
                dependents_active=[],
                manifest=None,
            )
        )
    return ModuleListResponse(items=items)
