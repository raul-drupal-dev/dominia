from pydantic import BaseModel, Field
from typing import Any


class ModuleConfigItem(BaseModel):
    key: str
    value: str | None = None
    default: str | None = None
    required: bool = False
    secret: bool = False
    description: str | None = None
    source: str = "unset"  # env|db|default|unset
    env_override: bool = False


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
    config: list[ModuleConfigItem] = Field(default_factory=list)
    manifest: dict[str, Any] | None = None


class ModuleListResponse(BaseModel):
    items: list[ModuleAdminItem]


class ModuleToggleResponse(BaseModel):
    name: str
    enabled: bool


class ModuleConfigUpdateRequest(BaseModel):
    values: dict[str, str | None]


class ModuleConfigUpdateResponse(BaseModel):
    name: str
    config: list[ModuleConfigItem]
