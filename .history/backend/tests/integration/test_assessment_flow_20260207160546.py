import uuid

from fastapi.testclient import TestClient

from app.main import app
from app.db.base import Base
from app.db.session import SessionLocal, engine
from app.db.models.module import Module
from app.db.models.subject import Subject
from app.db.models.unit import Unit
from app.db.models.tag import Tag


def _ensure_schema() -> None:
    Base.metadata.create_all(bind=engine)


def _ensure_openai_enabled(db) -> None:
    rec = db.query(Module).filter(Module.name == "openai").one_or_none()
    if rec is None:
        rec = Module(name="openai", enabled=True, type="llm")
        db.add(rec)
    else:
        rec.enabled = True
        rec.type = rec.type or "llm"
        db.add(rec)
    db.commit()


def test_assessment_generation_flow() -> None:
    _ensure_schema()
    client = TestClient(app)

    with SessionLocal() as db:
        _ensure_openai_enabled(db)

        subject = Subject(name=f"Subject-{uuid.uuid4()}")
        db.add(subject)
        db.commit()
        db.refresh(subject)

        unit = Unit(subject_id=subject.id, name=f"Unit-{uuid.uuid4()}")
        db.add(unit)
        db.commit()
        db.refresh(unit)

        tag = Tag(subject_id=subject.id, name="concept", origin="llm")
        db.add(tag)
        db.commit()

        payload = {
            "subject_id": str(subject.id),
            "unit_id": str(unit.id),
            "mode": "model",
            "question_count": 2,
        }

    response = client.post("/api/v1/assessments", json=payload)
    assert response.status_code == 201
    data = response.json()
    assert data["mode"] == "model"
    assert len(data["questions"]) == 2
    for q in data["questions"]:
        assert isinstance(q["tags"], list)
        assert q["tags"] == ["concept"]
        assert 1 <= q["difficulty"] <= 5
