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
