from __future__ import annotations

import importlib
from typing import Iterable
from uuid import UUID

from sqlalchemy.orm import Session

from app.core.module_loader import list_modules_status
from app.core.interfaces.llm_provider import LLMProvider, QuestionBatchResult
from app.db.models.chunk import Chunk
from app.db.models.subject import Subject
from app.db.models.tag import Tag
from app.schemas.question import QuestionItem


def _select_active_llm_provider(db: Session) -> LLMProvider | None:
    modules = list_modules_status(db=db)
    for mod in modules:
        meta = mod.get("manifest") or {}
        if mod.get("status") == "active" and meta.get("type") == "llm":
            name = mod.get("name")
            if not name:
                continue
            try:
                module = importlib.import_module(f"modules.{name}")
                provider = getattr(module, "provider", None)
                if isinstance(provider, LLMProvider):
                    return provider
            except Exception:
                continue
    return None


DEFAULT_PROMPTS = {
    "rag": "Generate questions strictly based on the provided context. Return clear options and a single correct answer.",
    "model": "Generate questions using general knowledge of the topic. Avoid inventing unverifiable specifics.",
    "mixed": "Combine context and general knowledge. Prioritize context when available.",
}


def _build_prompt(
    mode: str,
    context: str,
    subject_prompt: str | None,
    allowed_tags: list[str],
    user_prompt: str | None = None,
) -> str:
    base = DEFAULT_PROMPTS.get(mode, DEFAULT_PROMPTS["rag"])
    parts = [f"MODE: {mode}", "BASE PROMPT:", base, "CONTEXT:", context.strip()]
    if allowed_tags:
        parts.append("ALLOWED TAGS:")
        parts.append(", ".join(allowed_tags))
        parts.append("Use only these tags. Do not invent new ones. If none apply, return an empty list.")
    if subject_prompt:
        parts.append("SUBJECT INSTRUCTIONS:")
        parts.append(subject_prompt.strip())
    if user_prompt:
        parts.append("USER INSTRUCTIONS:")
        parts.append(user_prompt.strip())
    return "\n\n".join(parts)


def _collect_rag_context(db: Session, unit_id: UUID | None, limit: int = 6) -> str:
    if unit_id is None:
        return ""
    rows: Iterable[Chunk] = (
        db.query(Chunk)
        .filter(Chunk.unit_id == unit_id)
        .limit(limit)
        .all()
    )
    return "\n\n".join([c.text for c in rows if c.text])


def generate_questions(
    db: Session,
    mode: str,
    subject_id: UUID,
    unit_id: UUID | None,
    question_count: int,
    language: str | None,
    user_prompt: str | None,
) -> QuestionBatchResult:
    provider = _select_active_llm_provider(db)
    context = ""

    if mode in {"rag", "mixed"}:
        context = _collect_rag_context(db, unit_id)

    subject = db.query(Subject).filter(Subject.id == subject_id).one_or_none()
    subject_prompt = subject.prompt_template if subject else None
    allowed_tags = (
        db.query(Tag.name)
        .filter(Tag.subject_id == subject_id)
        .all()
    )
    allowed_tags = [str(t[0]).strip().lower().replace(" ", "") for t in allowed_tags if t and t[0]]
    prompt = _build_prompt(
        mode=mode,
        context=context or "(no context)",
        subject_prompt=subject_prompt,
        allowed_tags=allowed_tags,
        user_prompt=user_prompt,
    )

    if provider is None:
        raise RuntimeError("No active LLM provider available")

    def _validate(result: QuestionBatchResult, expected_count: int) -> None:
        if len(result.questions) != expected_count:
            raise ValueError("Question count mismatch")
        for item in result.questions:
            QuestionItem.model_validate({
                "text": item.text,
                "options": item.options,
                "answer": item.answer,
                "explanation": item.explanation,
                "difficulty": item.difficulty,
                "tags": item.tags,
                "source_type": item.source_type,
                "source_ref": item.source_ref,
            })

    # First attempt
    result = provider.generate_questions(prompt=prompt, mode=mode, count=question_count, language=language)
    try:
        _validate(result, question_count)
        for q in result.questions:
            if allowed_tags:
                q.tags = [t for t in (q.tags or []) if str(t).strip().lower().replace(" ", "") in allowed_tags]
            else:
                q.tags = []
        return result
    except Exception:
        # One retry with explicit schema reminder
        retry_prompt = (
            prompt
            + "\n\nRETRY: Ensure the output strictly matches the question schema."
        )
        retry_result = provider.generate_questions(prompt=retry_prompt, mode=mode, count=question_count, language=language)
        _validate(retry_result, question_count)
        for q in retry_result.questions:
            if allowed_tags:
                q.tags = [t for t in (q.tags or []) if str(t).strip().lower().replace(" ", "") in allowed_tags]
            else:
                q.tags = []
        return retry_result
