from __future__ import annotations

import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.db.models.subject import Subject
from app.schemas.subject import SubjectResponse, SubjectPromptUpdateRequest

router = APIRouter(prefix="/subjects", tags=["subjects"])


@router.get("/{subject_id}", response_model=SubjectResponse)
def get_subject(subject_id: str, db: Session = Depends(get_db)) -> SubjectResponse:
    try:
        sid = uuid.UUID(subject_id)
    except Exception:
        raise HTTPException(status_code=400, detail="subject_id must be a valid UUID")

    subject = db.query(Subject).filter(Subject.id == sid).one_or_none()
    if subject is None:
        raise HTTPException(status_code=404, detail="subject not found")

    return SubjectResponse(id=str(subject.id), name=subject.name, prompt_template=subject.prompt_template)


@router.patch("/{subject_id}/prompt", response_model=SubjectResponse)
def update_subject_prompt(
    subject_id: str,
    payload: SubjectPromptUpdateRequest,
    db: Session = Depends(get_db),
) -> SubjectResponse:
    try:
        sid = uuid.UUID(subject_id)
    except Exception:
        raise HTTPException(status_code=400, detail="subject_id must be a valid UUID")

    subject = db.query(Subject).filter(Subject.id == sid).one_or_none()
    if subject is None:
        raise HTTPException(status_code=404, detail="subject not found")

    subject.prompt_template = payload.prompt_template.strip()
    db.add(subject)
    db.commit()
    db.refresh(subject)

    return SubjectResponse(id=str(subject.id), name=subject.name, prompt_template=subject.prompt_template)
