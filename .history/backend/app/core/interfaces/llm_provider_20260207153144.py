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
    """Interfaz que deben implementar los módulos LLM en `backend/modules/`.

    Documentación y contrato detallado en: `backend/modules/LLM_CONTRACT.md`.

    Recomendación: las implementaciones deben devolver estructuras con los tipos
    arriba (embeddings como lista de floats, tags normalizados, summaries como texto).
    El `core` será responsable de serializar/almacenar en la base de datos (ej. convertir
    embeddings a formato pgvector si es necesario).
    """

    @property
    @abstractmethod
    def name(self) -> str:
        """Nombre del módulo/proveedor (ej. 'openai', 'anthropic', 'internal-fallback')."""

    @abstractmethod
    def embed_texts(self, texts: Sequence[str]) -> EmbeddingBatchResult:
        """Genera embeddings para una lista de `texts`.

        Debe devolver `EmbeddingBatchResult` con un item por texto en el mismo orden.
        """

    @abstractmethod
    def extract_tags(self, text: str, max_tags: int = 20) -> TagExtractionResult:
        """Extrae conceptos/tags relevantes del texto."""

    @abstractmethod
    def summarize(self, text: str, max_tokens: int = 256) -> SummaryResult:
        """Genera un resumen/descripción del texto."""

    @abstractmethod
    def merge_descriptions(self, existing: str, new: str) -> MergeResult:
        """Combina `existing` con `new` y retorna `MergeResult`."""

    @abstractmethod
    def generate_questions(
        self,
        prompt: str,
        mode: str,
        count: int = 10,
        language: Optional[str] = None,
    ) -> QuestionBatchResult:
        """Genera preguntas a partir de un prompt ya construido."""
