from app.core.config import get_settings


def test_default_settings():
    settings = get_settings()
    assert settings.database_url.startswith("postgresql://")
    assert settings.environment in {"development", "production", "test"}
