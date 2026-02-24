from pydantic import BaseModel, Field


class QuestionItem(BaseModel):
    text: str
    options: list[str]
    answer: str
    explanation: str | None = None
    difficulty: int | None = None
    tags: list[str] | None = None
    source_type: str | None = None
    source_ref: dict | str | None = None


class QuestionBatchResponse(BaseModel):
    questions: list[QuestionItem] = Field(default_factory=list)
