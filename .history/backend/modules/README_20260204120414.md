# Modules Directory

This folder contains pluggable extensions for the application core. Modules can implement any additional functionality or integrations (LLM providers, extractors, exporters, OCR adapters, analytics connectors, etc.).

Guidelines:

- Each module should live inside its own folder (e.g. `openai/`).
- A module should expose a manifest file named `<module_name>.yml` which will be
  detected by the core's `module_loader`.
- Module code should implement the appropriate interface(s) defined in
  `app/core/interfaces/` (for LLM modules see `llm_provider.py`). Modules that
  are not LLMs can expose different entrypoints but must document their API in
  the module folder.
- Tests for the module must live inside the module folder under `tests/`.

Behavior:

- The core will discover modules via `module_loader` and can register or use
  them at runtime. If no suitable module is available, the core falls back to
  built-in heuristic implementations under `app/services/`.

Notes:

- Keep module responsibilities focused and independent. Modules should return
  normalized payloads where applicable (see `doc/architecture/LLM_CONTRACT.md`
  for the LLM contract).

implemented under `app/services/`.
