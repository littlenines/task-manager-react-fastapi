from functools import lru_cache

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    cors_origins: list[str]

    jwt_secret_key: str
    access_token_expire_minutes: int = 30
    
    database_url: str

    @field_validator("cors_origins")
    @classmethod
    def clean_cors_origins(cls, origins: list[str]) -> list[str]:
        cleaned = [origin.strip().rstrip("/") for origin in origins]
        if "*" in cleaned:
            raise ValueError('"*" is not allowed: list each origin explicitly')
        return cleaned


@lru_cache
def get_settings() -> Settings:
    return Settings()
