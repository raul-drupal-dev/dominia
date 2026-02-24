from typing import List

from app.core.interfaces.llm_provider import (
    LLMProvider,
    EmbeddingBatchResult,
    EmbeddingItem,
    TagExtractionResult,
    TagItem,
    SummaryResult,
    MergeResult,
    QuestionBatchResult,
    GeneratedQuestion,
)


class OpenAIProvider(LLMProvider):
    """Example LLMProvider implementation.

    This is a local stub for development and tests. It implements the
    contract but does not call external APIs.
    """

    @property
    def name(self) -> str:
        return "openai-stub"

    def embed_texts(self, texts: List[str]) -> EmbeddingBatchResult:
        # produce deterministic fake embeddings (length-based) for tests
        items = []
        for t in texts:
            vec = [float(len(t) % 10) / 10.0 for _ in range(8)]
            items.append(EmbeddingItem(text=t, embedding=vec, model="openai/text-embedding-3-small", version="stub-0.1", dimension=len(vec)))
        return EmbeddingBatchResult(items=items, model="openai/text-embedding-3-small", version="stub-0.1", dimension=len(items[0].embedding) if items else 0)

    def extract_tags(self, text: str, max_tags: int = 20) -> TagExtractionResult:
        # very small heuristic: split by whitespace and pick unique tokens
        tokens = []
        seen = set()
        for token in text.split():
            w = token.strip('.,;:()[]"\'"').lower()
            if len(w) < 4:
                continue
            if w in seen:
                continue
            seen.add(w)
            tokens.append(TagItem(name=w, score=0.5, origin="llm"))
            if len(tokens) >= max_tags:
                break
        return TagExtractionResult(tags=tokens)

    def summarize(self, text: str, max_tokens: int = 256) -> SummaryResult:
        # return the first N characters as a fake summary
        s = text.strip().replace("\n", " ")
        summary = s[: max_tokens * 4]
        return SummaryResult(summary=summary, language="es", model="openai/gpt-stub", version="stub-0.1", tokens=min(len(summary)//4, max_tokens))

    def merge_descriptions(self, existing: str, new: str) -> MergeResult:
        # simple merge preserving order and avoiding exact duplicates
        parts = [p.strip() for p in (existing or "").split('.') if p.strip()] + [p.strip() for p in (new or "").split('.') if p.strip()]
        seen = set()
        out = []
        for p in parts:
            if p in seen:
                continue
            seen.add(p)
            out.append(p)
        return MergeResult(merged='. '.join(out) + ('.' if out else ''), operations={"added": len(out)})

    def generate_questions(self, prompt: str, mode: str, count: int = 10, language: str | None = None) -> QuestionBatchResult:
        # deterministic stub questions for development
        questions = []
        for i in range(count):
            questions.append(
                GeneratedQuestion(
                    text=f"({mode}) Pregunta {i + 1}: ¿Qué indica el texto base?",
                    options=["Opción A", "Opción B", "Opción C", "Opción D"],
                    answer="A",
                    explanation="Respuesta de ejemplo generada por el stub.",
                    difficulty=2,
                    tags=["concepto"]
                )
            )
        return QuestionBatchResult(questions=questions, model="openai/gpt-stub", version="stub-0.1", tokens=min(len(prompt)//4, 2048))
