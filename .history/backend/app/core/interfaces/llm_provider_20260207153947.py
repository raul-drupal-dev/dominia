from __future__ import annotations
from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import Any, List, Optional, Sequence


@dataclass
class EmbeddingItem:
    text: str
    embedding: List[float]
    model: str
    version: str
    dimension: int


@dataclass
class EmbeddingBatchResult:
    items: List[EmbeddingItem]
    model: str
    version: str
    dimension: int


@dataclass
class TagItem:
    name: str
    score: Optional[float] = None
    origin: Optional[str] = None  # 'llm' or 'heuristic'


@dataclass
class TagExtractionResult:
    tags: List[TagItem]


@dataclass
class SummaryResult:
    summary: str
    language: Optional[str] = None
    model: Optional[str] = None
    version: Optional[str] = None
    tokens: Optional[int] = None


@dataclass
class MergeResult:
    merged: str
    operations: Optional[dict] = None


@dataclass
class GeneratedQuestion:
    text: str
    options: List[str]
    answer: str
    explanation: str
    difficulty: int
    tags: Optional[List[str]] = None
    source_type: Optional[str] = None
    source_ref: Optional[Any] = None


@dataclass
class QuestionBatchResult:
    questions: List[GeneratedQuestion]
    model: Optional[str] = None
    version: Optional[str] = None
    tokens: Optional[int] = None


class LLMProvider(ABC):
    """Interface that LLM modules must implement in `backend/modules/`.

    Detailed contract: `backend/modules/LLM_CONTRACT.md`.

    Recommendation: implementations should return the typed structures above
    (embeddings as lists of floats, normalized tags, summaries as plain text).
    The core is responsible for serialization/storage (e.g. pgvector) if needed.
    """

    @property
    @abstractmethod
    def name(self) -> str:
        """Provider/module name (e.g. 'openai', 'anthropic', 'internal-fallback')."""

    @abstractmethod
    def embed_texts(self, texts: Sequence[str]) -> EmbeddingBatchResult:
        """Generate embeddings for a list of `texts`.

        Must return `EmbeddingBatchResult` with one item per text in the same order.
        """

    @abstractmethod
    def extract_tags(self, text: str, max_tags: int = 20) -> TagExtractionResult:
        """Extract relevant concepts/tags from text."""

    @abstractmethod
    def summarize(self, text: str, max_tokens: int = 256) -> SummaryResult:
        """Generate a summary/description of the text."""

    @abstractmethod
    def merge_descriptions(self, existing: str, new: str) -> MergeResult:
        """Merge `existing` with `new` and return a `MergeResult`."""

    @abstractmethod
    def generate_questions(
        self,
        prompt: str,
        mode: str,
        count: int = 10,
        language: Optional[str] = None,
    ) -> QuestionBatchResult:
        """Generate questions from an already-built prompt."""
