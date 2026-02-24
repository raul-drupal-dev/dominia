import importlib
import pkgutil
from pathlib import Path
from typing import List, Optional

import yaml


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
