import importlib
import pkgutil
from pathlib import Path
from typing import List, Optional

import yaml
from sqlalchemy.orm import Session

from app.db.models.module import Module


def discover_modules_in_package(package: str) -> List[str]:
    """Auto-detect modules in a Python package and return importable module names.

    Example: discover_modules_in_package("app.modules") -> ["app.modules.foo", ...]
    """
    results: List[str] = []
    try:
        pkg = importlib.import_module(package)
    except ImportError:
        return results

    if not hasattr(pkg, '__file__') or pkg.__file__ is None:
        return results

    package_path = Path(pkg.__file__).parent
    for finder, name, ispkg in pkgutil.iter_modules([str(package_path)]):
        results.append(f"{package}.{name}")
    return results


def load_modules(package: str) -> None:
    """Import all modules discovered inside the given package."""
    for mod_name in discover_modules_in_package(package):
        try:
            importlib.import_module(mod_name)
        except Exception:
            # ignore modules that fail to import to avoid startup crash
            continue


def discover_module_manifests(modules_path: Optional[Path] = None) -> List[dict]:
    """Discover module metadata by scanning `modules/` folders for <name>.yml files.

    Returns a list of metadata dicts with at least a `path` key.
    """
    base_path = modules_path or Path(__file__).resolve().parent.parent / "modules"
    discovered: List[dict] = []

    if not base_path.exists():
        return discovered

    for module_dir in base_path.iterdir():
        if not module_dir.is_dir():
            continue
        yml_file = module_dir / f"{module_dir.name}.yml"
        if not yml_file.exists():
            continue
        try:
            metadata = yaml.safe_load(yml_file.read_text()) or {}
        except Exception:
            metadata = {}
        metadata["path"] = str(module_dir)
        discovered.append(metadata)
    return discovered


def sync_manifests_with_db(db: Session, modules_path: Optional[Path] = None) -> List[Module]:
    """Sync discovered module manifests with the modules table in the DB.

    For each discovered manifest, create or update a `Module` record. Do not
    automatically enable modules — they remain disabled until explicitly
    activated via `enable_module`.
    Returns the list of Module records created/updated.
    """
    manifests = discover_module_manifests(modules_path)
    results: List[Module] = []
    for meta in manifests:
        name = meta.get("name") or Path(meta.get("path", "")).name
        version = meta.get("version")
        mtype = meta.get("type")
        desc = meta.get("description")

        module_rec = db.query(Module).filter(Module.name == name).one_or_none()
        if module_rec is None:
            module_rec = Module(name=name, version=version, type=mtype, description=desc, enabled=False)
            db.add(module_rec)
        else:
            # update mutable fields but preserve `enabled` as-is
            module_rec.version = version or module_rec.version
            module_rec.type = mtype or module_rec.type
            module_rec.description = desc or module_rec.description
            db.add(module_rec)
        results.append(module_rec)
    db.commit()
    return results


def list_modules_status(db: Optional[Session] = None, modules_path: Optional[Path] = None) -> List[dict]:
    """Return a list of discovered modules with their status.

    Status values: `active`, `inactive`, `incompatible`.
    If `db` is provided, the enabled flag is read from the `modules` table.
    """
    manifests = discover_module_manifests(modules_path)
    out: List[dict] = []
    for meta in manifests:
        path = Path(meta.get("path", ""))
        name = meta.get("name") or path.name
        # compatibility: check for obvious python entry points
        compatible = (path / "__init__.py").exists() or (path / "provider.py").exists()

        status = "incompatible"
        if compatible:
            status = "inactive"
            if db is not None:
                module_rec = db.query(Module).filter(Module.name == name).one_or_none()
                if module_rec and module_rec.enabled:
                    status = "active"
        out.append({
            "name": name,
            "path": str(path),
            "manifest": meta,
            "compatible": compatible,
            "status": status,
        })
    return out


def enable_module(name: str, db: Session) -> Module:
    """Enable a module by name (create record if missing)."""
    module_rec = db.query(Module).filter(Module.name == name).one_or_none()
    if module_rec is None:
        module_rec = Module(name=name, enabled=True)
        db.add(module_rec)
    else:
        module_rec.enabled = True
        db.add(module_rec)
    db.commit()
    return module_rec


def disable_module(name: str, db: Session) -> Module:
    """Disable a module by name."""
    module_rec = db.query(Module).filter(Module.name == name).one_or_none()
    if module_rec is None:
        module_rec = Module(name=name, enabled=False)
        db.add(module_rec)
    else:
        module_rec.enabled = False
        db.add(module_rec)
    db.commit()
    return module_rec
