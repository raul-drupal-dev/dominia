import importlib
import pkgutil
from pathlib import Path
from typing import List


def discover_modules(package: str) -> List[str]:
    """Auto-detect modules in given package folder and return module names."""
    results: List[str] = []
    try:
        pkg = importlib.import_module(package)
    except ImportError:
        return results

    package_path = Path(pkg.__file__).parent
    for finder, name, ispkg in pkgutil.iter_modules([str(package_path)]):
        results.append(f"{package}.{name}")
    return results


def load_modules(package: str) -> None:
    for mod_name in discover_modules(package):
        importlib.import_module(mod_name)
from pathlib import Path
from typing import List

import yaml


def discover_modules(modules_path: Path | None = None) -> List[dict]:
    base_path = modules_path or Path(__file__).resolve().parent.parent / "modules"
    discovered: List[dict] = []

    if not base_path.exists():
        return discovered

    for module_dir in base_path.iterdir():
        if module_dir.is_dir():
            yml_file = module_dir / f"{module_dir.name}.yml"
            if yml_file.exists():
                metadata = yaml.safe_load(yml_file.read_text()) or {}
                metadata["path"] = str(module_dir)
                discovered.append(metadata)
    return discovered
