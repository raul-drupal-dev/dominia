from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import List, Optional


@dataclass
class ExtractedChunk:
    text: str
    page_start: Optional[int] = None
    page_end: Optional[int] = None
    section_title: Optional[str] = None


class PDFExtractor(ABC):
    @abstractmethod
    def extract(self, file_path: str) -> List[ExtractedChunk]:
        """Extrae una lista de chunks desde un PDF"""
        raise NotImplementedError()
