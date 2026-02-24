from fastapi import FastAPI

from app.api.v1.health import router as health_router
from app.api.v1.documents import router as documents_router
from app.api.v1.admin_modules import router as admin_modules_router
from app.api.v1.modules import router as modules_router
from app.api.v1.assessments import router as assessments_router
from app.api.v1.subjects import router as subjects_router
from app.core.logging import setup_logging
from app.core.module_loader import load_modules

app = FastAPI(title="DominiA", version="0.1.0")

# Initialize structured logging early
setup_logging()

app.include_router(health_router, prefix="/api/v1")
app.include_router(documents_router, prefix="/api/v1")
app.include_router(admin_modules_router, prefix="/api/v1")
app.include_router(modules_router, prefix="/api/v1")
app.include_router(assessments_router, prefix="/api/v1")
app.include_router(subjects_router, prefix="/api/v1")

# Discover modules package if present (admin controls activation)
load_modules("modules")


@app.get("/", tags=["root"])
async def root() -> dict:
    return {"status": "ok"}
