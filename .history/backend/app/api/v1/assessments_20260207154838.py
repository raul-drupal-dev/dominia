from __future__ import annotations

import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.db.models.assessment import Assessment
from app.db.models.question import Question
from app.schemas.assessment import AssessmentCreateRequest, AssessmentResponse
from app.schemas.question import QuestionItem
from app.services.generation import generate_questions

router = APIRouter(prefix="/assessments", tags=["assessments"])


@router.post("", response_model=AssessmentResponse, status_code=201)
def create_assessment(payload: AssessmentCreateRequest, db: Session = Depends(get_db)) -> AssessmentResponse:
    try:
        subject_id = uuid.UUID(payload.subject_id)
    except Exception:
        raise HTTPException(status_code=400, detail="subject_id must be a valid UUID")

    unit_id = None
    if payload.unit_id:
        try:
            unit_id = uuid.UUID(payload.unit_id)
        except Exception:
            raise HTTPException(status_code=400, detail="unit_id must be a valid UUID")

    batch = generate_questions(
        db=db,
        mode=payload.mode,
        subject_id=subject_id,
        unit_id=unit_id,
        question_count=payload.question_count,
        language=payload.language,
        user_prompt=payload.prompt_user,
    )

    assessment = Assessment(
        subject_id=subject_id,
        unit_id=unit_id,
        mode=payload.mode,
        rag_ratio=payload.rag_ratio,
        model_name=payload.model_name,
        provider=payload.provider,
        language=payload.language,
        time_limit_seconds=payload.time_limit_seconds,
        prompt_user=payload.prompt_user,
    )
    db.add(assessment)
    db.commit()
    db.refresh(assessment)

    questions_out: list[QuestionItem] = []
    for q in batch.questions:
        q_rec = Question(
            assessment_id=assessment.id,
            subject_id=subject_id,
            unit_id=unit_id,
            text=q.text,
            options_json=q.options,
            answer=q.answer,
            explanation=q.explanation,
            difficulty=q.difficulty,
            source_type=q.source_type or payload.mode,
            source_ref=q.source_ref,
        )
        db.add(q_rec)
        questions_out.append(
            QuestionItem(
                text=q.text,
                options=q.options,
                answer=q.answer,
                explanation=q.explanation,
                difficulty=q.difficulty,
                tags=q.tags or [],
                source_type=q.source_type or payload.mode,
                source_ref=q.source_ref,
            )
        )

    db.commit()

    return AssessmentResponse(
        id=str(assessment.id),
        subject_id=str(assessment.subject_id),
        unit_id=str(assessment.unit_id) if assessment.unit_id else None,
        mode=assessment.mode,
        provider=assessment.provider,
        model_name=assessment.model_name,
        language=assessment.language,
        questions=questions_out,
    )
