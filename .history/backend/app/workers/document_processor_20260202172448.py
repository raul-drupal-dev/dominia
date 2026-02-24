from app.services.ingestion import IngestionService
from app.services.chunking import simple_chunk_text
from app.services.embedding import compute_dummy_embedding


def process_document(file_path: str) -> dict:
    """Orchestrate processing for a document. This is a synchronous placeholder for a worker task."""
    ingestor = IngestionService()
    extracted = ingestor.ingest(file_path)

    all_chunks = []
    for ec in extracted:
        # further chunk by characters as placeholder
        pieces = simple_chunk_text(ec.text)
        for p in pieces:
            all_chunks.append(p)

    embeddings = compute_dummy_embedding(all_chunks)

    # Return a simple report; persisting to DB should be implemented in real task
    return {
        "file": file_path,
        "chunks": len(all_chunks),
        "embeddings": len(embeddings),
    }
