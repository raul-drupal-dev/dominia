from __future__ import annotations

import importlib
from typing import Iterable
from uuid import UUID

from sqlalchemy.orm import Session

from app.core.module_loader import list_modules_status
from app.core.interfaces.llm_provider import LLMProvider, QuestionBatchResult
from app.db.models.chunk import Chunk
from app.db.models.subject import Subject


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
    "rag": "Genera preguntas basadas estrictamente en el contexto proporcionado. Devuelve opciones claras y una única respuesta correcta.",
    "model": "Genera preguntas basadas en conocimiento general del tema. Evita inventar datos específicos no verificables.",
    "mixed": "Combina contexto y conocimiento general. Prioriza el contexto cuando exista.",
}


def _build_prompt(mode: str, context: str, subject_prompt: str | None, user_prompt: str | None = None) -> str:
    base = DEFAULT_PROMPTS.get(mode, DEFAULT_PROMPTS["rag"])
    parts = [f"MODO: {mode}", "PROMPT BASE:", base, "CONTEXT:", context.strip()]
    if subject_prompt:
        parts.append("INSTRUCCIONES ASIGNATURA:")
        parts.append(subject_prompt.strip())
    if user_prompt:
        parts.append("INSTRUCCIONES USUARIO:")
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
    prompt = _build_prompt(
        mode=mode,
        context=context or "(sin contexto)",
        subject_prompt=subject_prompt,
        user_prompt=user_prompt,
    )

    if provider is None:
        raise RuntimeError("No active LLM provider available")

    return provider.generate_questions(prompt=prompt, mode=mode, count=question_count, language=language)
