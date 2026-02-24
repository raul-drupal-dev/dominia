from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.db.models.unit import Unit

router = APIRouter(prefix="/units", tags=["units"])


@router.get("/{unit_id}")
def get_unit(unit_id: str, db: Session = Depends(get_db)):
    u = db.get(Unit, unit_id)
    if not u:
        raise HTTPException(status_code=404, detail="Unit not found")
    return {"id": str(u.id), "name": u.name, "description": getattr(u, "description", None)}


@router.patch("/{unit_id}")
def patch_unit_description(unit_id: str, description: dict, db: Session = Depends(get_db)):
    u = db.get(Unit, unit_id)
    if not u:
        raise HTTPException(status_code=404, detail="Unit not found")
    if "description" in description:
        u.description = description["description"]
        db.add(u)
        db.commit()
        db.refresh(u)
    return {"id": str(u.id), "description": getattr(u, "description", None)}
