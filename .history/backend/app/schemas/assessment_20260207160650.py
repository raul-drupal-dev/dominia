from pydantic import BaseModel, Field

from app.schemas.question import QuestionItem


class AssessmentCreateRequest(BaseModel):
    subject_id: str
    unit_id: str | None = None
    mode: str = Field(default="rag")
    question_count: int = Field(default=10, ge=1, le=50)
    rag_ratio: float | None = Field(default=None, ge=0, le=1)
    model_name: str | None = None
    provider: str | None = None
    language: str | None = None
    time_limit_seconds: int | None = None
    prompt_user: str | None = None

    model_config = {
        "protected_namespaces": (),
    }


class AssessmentResponse(BaseModel):
    id: str
    subject_id: str
    unit_id: str | None = None
    mode: str
    provider: str | None = None
    model_name: str | None = None
    language: str | None = None
    questions: list[QuestionItem] = Field(default_factory=list)

    model_config = {
        "protected_namespaces": (),
    }
