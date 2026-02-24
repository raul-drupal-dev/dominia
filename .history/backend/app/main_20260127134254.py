from fastapi import FastAPI

from app.api.v1.health import router as health_router
from app.core.logging import setup_logging

app = FastAPI(title="DominiA", version="0.1.0")

# Initialize structured logging early
setup_logging()

app.include_router(health_router, prefix="/api/v1")


@app.get("/", tags=["root"])
async def root() -> dict:
    return {"status": "ok"}
