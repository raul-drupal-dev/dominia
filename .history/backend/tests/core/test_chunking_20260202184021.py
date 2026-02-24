from app.services.chunking import simple_chunk_text


def test_simple_chunk_text_splits():
    text = "".join(["a" * 100 for _ in range(30)])  # 3000 chars
    chunks = simple_chunk_text(text, max_chars=1000, overlap=100)
    assert len(chunks) >= 3
    # ensure overlap is preserved
    assert chunks[0][-50:] == chunks[1][:50]
