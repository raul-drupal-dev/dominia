from app.core.interfaces.llm_provider import EmbeddingBatchResult


def test_provider_embed_contract():
    from backend.modules.openai import provider

    texts = ["hello world", "another text"]
    res = provider.embed_texts(texts)
    assert isinstance(res, EmbeddingBatchResult)
    assert len(res.items) == len(texts)
