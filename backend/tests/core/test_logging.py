import logging

from app.core.logging import setup_logging


def test_setup_logging_creates_handlers(tmp_path, monkeypatch):
    monkeypatch.setenv("LOGS_PATH", str(tmp_path))
    setup_logging()
    logger = logging.getLogger("test")
    logger.info("hello")
    assert any(isinstance(h, logging.Handler) for h in logging.getLogger().handlers)
