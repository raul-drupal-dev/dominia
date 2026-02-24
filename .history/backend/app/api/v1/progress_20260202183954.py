from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.db.models.document import Document

router = APIRouter(prefix="/progress", tags=["progress"])


@router.get("/documents/{document_id}")
def document_progress(document_id: str, db: Session = Depends(get_db)):
    doc = db.get(Document, document_id)
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    return {
        "id": str(doc.id),
        "status": doc.status,
        "progress_percent": doc.progress_percent,
        "error_message": doc.error_message,
    }
