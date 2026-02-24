from __future__ import annotations

from dataclasses import dataclass
import os
from typing import Any

from app.db.session import SessionLocal
from app.db.models.module import Module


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

    @classmethod
    def from_env_and_db(cls, module_name: str = "openai") -> "OpenAIConfig":
        db_values: dict[str, Any] = {}
        try:
            with SessionLocal() as db:
                module_rec = db.query(Module).filter(Module.name == module_name).one_or_none()
                if module_rec and module_rec.config_json:
                    db_values = module_rec.config_json
        except Exception:
            db_values = {}

        def _get(key: str, default: str) -> str:
            if os.getenv(key) is not None:
                return os.getenv(key, default) or default
            if key in db_values and db_values.get(key) is not None:
                return str(db_values.get(key))
            return default

        return cls(
            api_key=_get("OPENAI_API_KEY", "") or None,
            base_url=_get("OPENAI_BASE_URL", "") or None,
            timeout_seconds=float(_get("OPENAI_TIMEOUT", "30")),
            max_retries=int(_get("OPENAI_MAX_RETRIES", "2")),
            model_questions=_get("OPENAI_MODEL_QUESTIONS", "gpt-4o-mini"),
            model_tags=_get("OPENAI_MODEL_TAGS", "gpt-4o-mini"),
            model_summary=_get("OPENAI_MODEL_SUMMARY", "gpt-4o-mini"),
            model_embeddings=_get("OPENAI_MODEL_EMBEDDINGS", "text-embedding-3-small"),
            temperature_questions=float(_get("OPENAI_TEMPERATURE_QUESTIONS", "0.2")),
            max_output_tokens=int(_get("OPENAI_MAX_OUTPUT_TOKENS", "800")),
        )