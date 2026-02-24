import json
import logging
from logging import LogRecord
from pathlib import Path

from app.core.config import get_settings


class JsonFormatter(logging.Formatter):
    def format(self, record: LogRecord) -> str:  # type: ignore[override]
        payload = {
            "level": record.levelname,
            "message": record.getMessage(),
            "logger": record.name,
            "timestamp": self.formatTime(record, self.datefmt),
        }
        if record.exc_info:
            payload["exc_info"] = self.formatException(record.exc_info)
        return json.dumps(payload)


def setup_logging() -> None:
    settings = get_settings()
    Path(settings.logs_path).mkdir(parents=True, exist_ok=True)
    log_file = Path(settings.logs_path) / "dominia.log"

    handler = logging.FileHandler(log_file)
    handler.setFormatter(JsonFormatter())

    logging.basicConfig(
        level=settings.log_level,
        handlers=[handler, logging.StreamHandler()],
        force=True,
    )
