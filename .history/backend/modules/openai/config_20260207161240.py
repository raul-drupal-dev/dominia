from __future__ import annotations

from dataclasses import dataclass
import os


@dataclass
class OpenAIConfig:
    api_key: str | None
    base_url: str | None
    timeout_seconds: float
    max_retries: int
    model_questions: str
    model_tags: str
    model_summary: str
    model_embeddings: str
    temperature_questions: float
    max_output_tokens: int

    @classmethod
    def from_env(cls) -> "OpenAIConfig":
        return cls(
            api_key=os.getenv("OPENAI_API_KEY"),
            base_url=os.getenv("OPENAI_BASE_URL"),
            timeout_seconds=float(os.getenv("OPENAI_TIMEOUT", "30")),
            max_retries=int(os.getenv("OPENAI_MAX_RETRIES", "2")),
            model_questions=os.getenv("OPENAI_MODEL_QUESTIONS", "gpt-4o-mini"),
            model_tags=os.getenv("OPENAI_MODEL_TAGS", "gpt-4o-mini"),
            model_summary=os.getenv("OPENAI_MODEL_SUMMARY", "gpt-4o-mini"),
            model_embeddings=os.getenv("OPENAI_MODEL_EMBEDDINGS", "text-embedding-3-small"),
            temperature_questions=float(os.getenv("OPENAI_TEMPERATURE_QUESTIONS", "0.2")),
            max_output_tokens=int(os.getenv("OPENAI_MAX_OUTPUT_TOKENS", "800")),
        )