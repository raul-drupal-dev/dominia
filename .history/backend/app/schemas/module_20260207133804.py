from pydantic import BaseModel, Field
from typing import Any


class ModuleAdminItem(BaseModel):
    name: str
    enabled: bool = Field(default=False)
    status: str
    compatible: bool
    version: str | None = None
    type: str | None = None
    description: str | None = None
    dependencies: list[str] = Field(default_factory=list)
    dependents_active: list[str] = Field(default_factory=list)
    manifest: dict[str, Any] | None = None


class ModuleListResponse(BaseModel):
    items: list[ModuleAdminItem]


class ModuleToggleResponse(BaseModel):
    name: str
    enabled: bool
