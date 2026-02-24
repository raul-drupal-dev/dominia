import os
import types

import pytest

from backend.modules.openai.provider import OpenAIProvider


class _FakeEmbeddings:
    def create(self, model, input):  # noqa: A002
        data = []
        for _ in input:
            data.append(types.SimpleNamespace(embedding=[0.1, 0.2, 0.3]))
        return types.SimpleNamespace(data=data)


class _FakeChat:
    class _Completions:
        def create(self, model, messages, temperature=0.2, max_tokens=200):
            if "questions" in messages[0]["content"]:
                content = (
                    '{"questions": ['
                    '{"text": "Q1", "options": ["A", "B"], "answer": "A", '
                    '"explanation": "E", "difficulty": 2, "tags": ["concept"]}'
                    ']}'
                )
            elif "Extract" in messages[0]["content"]:
                content = '{"tags": [{"name": "concept", "score": 0.9}]}'
            else:
                content = "Summary"
            return types.SimpleNamespace(
                choices=[types.SimpleNamespace(message=types.SimpleNamespace(content=content))]
            )

    def __init__(self):
        self.completions = self._Completions()


class _FakeOpenAIClient:
    def __init__(self, api_key=None, base_url=None, timeout=30, max_retries=2):
        self.embeddings = _FakeEmbeddings()
        self.chat = _FakeChat()


def test_provider_fallback_stub(monkeypatch):
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    provider = OpenAIProvider()

    res = provider.generate_questions(prompt="", mode="model", count=2)
    assert len(res.questions) == 2


def test_provider_real_path_with_mock(monkeypatch):
    monkeypatch.setenv("OPENAI_API_KEY", "test-key")
    monkeypatch.setattr("backend.modules.openai.provider.OpenAI", _FakeOpenAIClient)

    provider = OpenAIProvider()

    emb = provider.embed_texts(["hello"])
    assert emb.dimension == 3

    tags = provider.extract_tags("text", max_tags=5)
    assert tags.tags[0].name == "concept"

    summary = provider.summarize("text", max_tokens=10)
    assert summary.summary == "Summary"

    batch = provider.generate_questions(prompt="context", mode="model", count=1)
    assert batch.questions[0].text == "Q1"
