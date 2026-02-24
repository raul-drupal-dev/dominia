import pytest

from app.schemas.question import QuestionItem


def test_question_defaults() -> None:
    item = QuestionItem(text="What is 2+2?", options=["3", "4"], answer="4")
    assert item.difficulty == 1
    assert item.tags == []


def test_tags_normalization() -> None:
    item = QuestionItem(
        text="Question",
        options=["A", "B"],
        answer="A",
        tags=[" Tag One ", "TAGtwo", ""],
    )
    assert item.tags == ["tagone", "tagtwo"]


def test_answer_letter_allowed() -> None:
    item = QuestionItem(text="Question", options=["Option 1", "Option 2"], answer="B")
    assert item.answer == "B"


def test_invalid_answer_raises() -> None:
    with pytest.raises(ValueError):
        QuestionItem(text="Question", options=["Option 1", "Option 2"], answer="C")
