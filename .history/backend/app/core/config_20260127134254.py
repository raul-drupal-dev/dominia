from functools import lru_cache
from pydantic import Field
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = Field(default="DominiA")
    environment: str = Field(default="development")
    version: str = Field(default="0.1.0")
    database_url: str = Field(default="postgresql://dominia_user:secure_password@db:5432/dominia_db")
    data_path: str = Field(default="./data")
    logs_path: str = Field(default="./logs")
    log_level: str = Field(default="INFO")

    model_config = {
        "env_file": ".env",
        "env_file_encoding": "utf-8",
        "extra": "ignore",
    }


@lru_cache
def get_settings() -> Settings:
    return Settings()
