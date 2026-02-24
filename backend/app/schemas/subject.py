from pydantic import BaseModel, Field


class SubjectResponse(BaseModel):
    id: str
    name: str
    prompt_template: str | None = None


class SubjectPromptUpdateRequest(BaseModel):
    prompt_template: str = Field(min_length=1, max_length=4000)
