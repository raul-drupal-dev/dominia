import os
from app.services.ingestion import IngestionService


def test_ingest_missing_file_raises():
    ing = IngestionService()
    try:
        ing.ingest("/path/that/does/not/exist.pdf")
    except FileNotFoundError:
        return
    assert False, "Expected FileNotFoundError"
