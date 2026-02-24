from typing import List

def simple_chunk_text(text: str, max_chars: int = 2000, overlap: int = 200) -> List[str]:
    """Very simple chunking by characters with overlap. Replace with token-based chunking later."""
    chunks = []
    start = 0
    length = len(text)
    while start < length:
        end = min(start + max_chars, length)
        chunks.append(text[start:end])
        if end == length:
            break
        start = max(0, end - overlap)
    return chunks
