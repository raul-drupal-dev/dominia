from fastapi import APIRouter, Depends, File, UploadFile, HTTPException
from sqlalchemy.orm import Session
from pathlib import Path
import shutil
import uuid
from datetime import datetime

from app.db.session import get_db
from app.db.models.document import Document
from app.db.models.chunk import Chunk

router = APIRouter(prefix="/documents", tags=["documents"])


@router.post("/", status_code=201)
async def upload_document(unit_id: str, file: UploadFile = File(...), db: Session = Depends(get_db)):
    # Basic validations
    try:
        uid = uuid.UUID(unit_id)
    except Exception:
        raise HTTPException(status_code=400, detail="unit_id must be a valid UUID")

    # Save uploaded file to data path
    from app.core.config import get_settings

    settings = get_settings()
    data_path = Path(settings.data_path)
    data_path.mkdir(parents=True, exist_ok=True)

    filename = f"{uuid.uuid4()}_{file.filename}"
    dest = data_path / filename
    with dest.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Persist Document record
    doc = Document(unit_id=uid, name=file.filename, size_bytes=dest.stat().st_size)
    doc.status = "UPLOADING"
    doc.processing_started_at = datetime.utcnow()
    db.add(doc)
    db.commit()
    db.refresh(doc)

    # Synchronous processing placeholder: extract, chunk, save chunks
    from app.workers.document_processor import process_document

    report = process_document(str(dest))

    # Save simple chunk records (placeholder)
    try:
        for i in range(report.get("chunks", 0)):
            c = Chunk(document_id=doc.id, text=f"chunk-{i}")
            db.add(c)
        doc.status = "COMPLETED"
        doc.progress_percent = 100
        doc.processing_completed_at = datetime.utcnow()
        db.add(doc)
        db.commit()
    except Exception as e:
        db.rollback()
        doc.status = "FAILED"
        doc.error_message = str(e)
        db.add(doc)
        db.commit()

    return {"id": str(doc.id), "report": report}
