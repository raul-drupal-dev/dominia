from pathlib import Path
from typing import List

from app.core.interfaces.pdf_extractor import ExtractedChunk
from app.services.extractors.pdfplumber_extractor import PDFPlumberExtractor


class IngestionService:
    def __init__(self):
        self.extractor = PDFPlumberExtractor()

    def ingest(self, file_path: str) -> List[ExtractedChunk]:
        p = Path(file_path)
        if not p.exists():
            raise FileNotFoundError(file_path)
        chunks = self.extractor.extract(file_path)
        # Here, chunking/overlap and downstream embedding would occur
        return chunks
