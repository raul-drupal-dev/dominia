from pydantic import BaseModel, Field, field_validator, model_validator


class QuestionItem(BaseModel):
    text: str
    options: list[str]
    answer: str
    explanation: str | None = None
    difficulty: int | None = None
    tags: list[str] | None = None
    source_type: str | None = None
    source_ref: dict | str | None = None

    @field_validator("text", "answer")
    @classmethod
    def _strip_required(cls, value: str) -> str:
        if not isinstance(value, str) or not value.strip():
            raise ValueError("Value must be a non-empty string")
        return value.strip()

    @field_validator("options")
    @classmethod
    def _validate_options(cls, value: list[str]) -> list[str]:
        if not isinstance(value, list) or len(value) < 2:
            raise ValueError("Options must contain at least 2 items")
        cleaned = [str(v).strip() for v in value if str(v).strip()]
        if len(cleaned) < 2:
            raise ValueError("Options must contain at least 2 non-empty items")
        return cleaned

    @field_validator("tags")
    @classmethod
    def _normalize_tags(cls, value: list[str] | None) -> list[str] | None:
        if value is None:
            return None
        cleaned = []
        for tag in value:
            t = str(tag).strip().lower().replace(" ", "")
            if t:
                cleaned.append(t)
        return cleaned

    @model_validator(mode="after")
    def _validate_answer(self) -> "QuestionItem":
        options = self.options or []
        answer = (self.answer or "").strip()
        if answer in options:
            return self
        if len(options) >= 2:
            allowed = [chr(ord("A") + i) for i in range(len(options))]
            if answer in allowed:
                return self
        raise ValueError("Answer must match one option or a valid option letter")

    @model_validator(mode="after")
    def _normalize_difficulty(self) -> "QuestionItem":
        if self.difficulty is None:
            self.difficulty = 1
        if not isinstance(self.difficulty, int) or not (1 <= self.difficulty <= 5):
            raise ValueError("Difficulty must be an integer between 1 and 5")
        return self


class QuestionBatchResponse(BaseModel):
    questions: list[QuestionItem] = Field(default_factory=list)
