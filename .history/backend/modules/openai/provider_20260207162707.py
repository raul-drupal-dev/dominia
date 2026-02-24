from typing import List
from pathlib import Path
import json

from openai import OpenAI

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
from .config import OpenAIConfig


class OpenAIProvider(LLMProvider):
    """Example LLMProvider implementation.

    If OPENAI_API_KEY is not set, it falls back to deterministic stubs.
    """

    def __init__(self) -> None:
        self._config = OpenAIConfig.from_env_and_db()
        self._client: OpenAI | None = None
        if self._config.api_key:
            self._client = OpenAI(
                api_key=self._config.api_key,
                base_url=self._config.base_url,
                timeout=self._config.timeout_seconds,
                max_retries=self._config.max_retries,
            )

    @property
    def name(self) -> str:
        return "openai"

    def embed_texts(self, texts: List[str]) -> EmbeddingBatchResult:
        if not self._client:
            return self._stub_embeddings(texts)

        resp = self._client.embeddings.create(
            model=self._config.model_embeddings,
            input=texts,
        )
        items: List[EmbeddingItem] = []
        for idx, item in enumerate(resp.data):
            vec = [float(x) for x in item.embedding]
            items.append(
                EmbeddingItem(
                    text=texts[idx],
                    embedding=vec,
                    model=self._config.model_embeddings,
                    version="",
                    dimension=len(vec),
                )
            )
        return EmbeddingBatchResult(
            items=items,
            model=self._config.model_embeddings,
            version="",
            dimension=len(items[0].embedding) if items else 0,
        )

    def extract_tags(self, text: str, max_tags: int = 20) -> TagExtractionResult:
        if not self._client:
            return self._stub_tags(text, max_tags)

        system = (
            "Extract concise concept tags from the text. "
            "Return JSON: {\"tags\": [{\"name\": str, \"score\": float}]}"
        )
        user = f"TEXT:\n{text}\n\nMax tags: {max_tags}"
        resp = self._client.chat.completions.create(
            model=self._config.model_tags,
            messages=[{"role": "system", "content": system}, {"role": "user", "content": user}],
            temperature=0.2,
        )
        content = resp.choices[0].message.content or ""
        data = json.loads(content)
        tags = []
        for t in data.get("tags", []):
            name = str(t.get("name", "")).strip().lower()
            if not name:
                continue
            tags.append(TagItem(name=name, score=t.get("score"), origin="llm"))
        return TagExtractionResult(tags=tags)

    def summarize(self, text: str, max_tokens: int = 256) -> SummaryResult:
        if not self._client:
            return self._stub_summary(text, max_tokens)

        system = "Summarize the text in clear English."
        user = f"TEXT:\n{text}"
        resp = self._client.chat.completions.create(
            model=self._config.model_summary,
            messages=[{"role": "system", "content": system}, {"role": "user", "content": user}],
            temperature=0.2,
            max_tokens=max_tokens,
        )
        summary = (resp.choices[0].message.content or "").strip()
        return SummaryResult(
            summary=summary,
            language="en",
            model=self._config.model_summary,
            version="",
            tokens=max_tokens,
        )

    def merge_descriptions(self, existing: str, new: str) -> MergeResult:
        if not self._client:
            return self._stub_merge(existing, new)

        system = "Merge the two descriptions into a single concise paragraph."
        user = f"EXISTING:\n{existing}\n\nNEW:\n{new}"
        resp = self._client.chat.completions.create(
            model=self._config.model_summary,
            messages=[{"role": "system", "content": system}, {"role": "user", "content": user}],
            temperature=0.2,
            max_tokens=self._config.max_output_tokens,
        )
        merged = (resp.choices[0].message.content or "").strip()
        return MergeResult(merged=merged, operations=None)

    def generate_questions(self, prompt: str, mode: str, count: int = 10, language: str | None = None) -> QuestionBatchResult:
        # deterministic stub questions for development
        mode_key = mode.lower().strip()
        prompt_file = {
            "rag": "question_rag.txt",
            "model": "question_model.txt",
            "mixed": "question_mixed.txt",
        }.get(mode_key, "question_rag.txt")
        prompt_path = Path(__file__).resolve().parent / "prompts" / prompt_file
        if (not prompt or not prompt.strip()) and prompt_path.exists():
            prompt = prompt_path.read_text(encoding="utf-8")

        if not self._client:
            return self._stub_questions(prompt, mode, count)

        system = (
            "Return JSON only. Format: {\"questions\": ["
            "{\"text\": str, \"options\": [str], \"answer\": str, "
            "\"explanation\": str, \"difficulty\": int, \"tags\": [str]}]}"
        )
        user = prompt
        resp = self._client.chat.completions.create(
            model=self._config.model_questions,
            messages=[{"role": "system", "content": system}, {"role": "user", "content": user}],
            temperature=self._config.temperature_questions,
            max_tokens=self._config.max_output_tokens,
        )
        content = resp.choices[0].message.content or ""
        data = json.loads(content)
        questions: List[GeneratedQuestion] = []
        for q in data.get("questions", []):
            questions.append(
                GeneratedQuestion(
                    text=str(q.get("text", "")).strip(),
                    options=[str(x) for x in q.get("options", [])],
                    answer=str(q.get("answer", "")).strip(),
                    explanation=str(q.get("explanation", "")).strip(),
                    difficulty=int(q.get("difficulty", 1) or 1),
                    tags=[str(x) for x in q.get("tags", [])],
                )
            )
        return QuestionBatchResult(
            questions=questions,
            model=self._config.model_questions,
            version="",
            tokens=self._config.max_output_tokens,
        )

    def _stub_embeddings(self, texts: List[str]) -> EmbeddingBatchResult:
        items = []
        for t in texts:
            vec = [float(len(t) % 10) / 10.0 for _ in range(8)]
            items.append(
                EmbeddingItem(
                    text=t,
                    embedding=vec,
                    model="openai/text-embedding-3-small",
                    version="stub-0.1",
                    dimension=len(vec),
                )
            )
        return EmbeddingBatchResult(
            items=items,
            model="openai/text-embedding-3-small",
            version="stub-0.1",
            dimension=len(items[0].embedding) if items else 0,
        )

    def _stub_tags(self, text: str, max_tags: int) -> TagExtractionResult:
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

    def _stub_summary(self, text: str, max_tokens: int) -> SummaryResult:
        s = text.strip().replace("\n", " ")
        summary = s[: max_tokens * 4]
        return SummaryResult(
            summary=summary,
            language="en",
            model="openai/gpt-stub",
            version="stub-0.1",
            tokens=min(len(summary) // 4, max_tokens),
        )

    def _stub_merge(self, existing: str, new: str) -> MergeResult:
        parts = [p.strip() for p in (existing or "").split('.') if p.strip()] + [p.strip() for p in (new or "").split('.') if p.strip()]
        seen = set()
        out = []
        for p in parts:
            if p in seen:
                continue
            seen.add(p)
            out.append(p)
        return MergeResult(merged='. '.join(out) + ('.' if out else ''), operations={"added": len(out)})

    def _stub_questions(self, prompt: str, mode: str, count: int) -> QuestionBatchResult:
        questions = []
        for i in range(count):
            questions.append(
                GeneratedQuestion(
                    text=f"({mode}) Question {i + 1}: What does the base text indicate?",
                    options=["Option A", "Option B", "Option C", "Option D"],
                    answer="A",
                    explanation="Sample answer generated by the stub.",
                    difficulty=2,
                    tags=["concept"],
                )
            )
        return QuestionBatchResult(
            questions=questions,
            model="openai/gpt-stub",
            version="stub-0.1",
            tokens=min(len(prompt) // 4, 2048),
        )
        questions = []
        for i in range(count):
            questions.append(
                GeneratedQuestion(
                    text=f"({mode}) Question {i + 1}: What does the base text indicate?",
                    options=["Option A", "Option B", "Option C", "Option D"],
                    answer="A",
                    explanation="Sample answer generated by the stub.",
                    difficulty=2,
                    tags=["concept"]
                )
            )
        return QuestionBatchResult(questions=questions, model="openai/gpt-stub", version="stub-0.1", tokens=min(len(prompt)//4, 2048))
