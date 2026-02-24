from app.services.embedding import compute_dummy_embedding


def test_compute_dummy_embedding_length():
    texts = ["hello world", "another text"]
    embs = compute_dummy_embedding(texts)
    assert len(embs) == len(texts)
    assert all(isinstance(e, (bytes, bytearray)) for e in embs)
