from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.db.models.tag import Tag

router = APIRouter(prefix="/tags", tags=["tags"])


@router.get("/subject/{subject_id}")
def list_tags(subject_id: str, db: Session = Depends(get_db)):
    tags = db.query(Tag).filter(Tag.subject_id == subject_id).all()
    return [{"id": str(t.id), "name": t.name} for t in tags]


@router.delete("/{tag_id}")
def delete_tag(tag_id: str, db: Session = Depends(get_db)):
    t = db.get(Tag, tag_id)
    if not t:
        raise HTTPException(status_code=404, detail="Tag not found")
    db.delete(t)
    db.commit()
    return {"deleted": tag_id}
