from typing import List

from app.core.interfaces.pdf_extractor import PDFExtractor, ExtractedChunk


class PDFPlumberExtractor(PDFExtractor):
    def extract(self, file_path: str) -> List[ExtractedChunk]:
        try:
            import pdfplumber
        except Exception:
            # Fallback: return entire file as single chunk if pdfplumber not available
            return [ExtractedChunk(text=f"Failed to import pdfplumber for {file_path}")]

        chunks: List[ExtractedChunk] = []
        with pdfplumber.open(file_path) as pdf:
            for i, page in enumerate(pdf.pages, start=1):
                text = page.extract_text() or ""
                if text.strip():
                    chunks.append(ExtractedChunk(text=text, page_start=i, page_end=i))
        return chunks
