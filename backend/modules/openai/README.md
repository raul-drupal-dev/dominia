# OpenAI Module

This module implements the `LLMProvider` contract for OpenAI.

## Overview

The provider supports:

- Question generation (RAG / Model / Mixed)
- Embeddings
- Tag extraction
- Summaries and description merging

It will use real OpenAI API calls when `OPENAI_API_KEY` is set. If not, it falls back to deterministic stub outputs for local development and tests.

## Configuration

Configuration values can be provided from two sources:

1. **Environment variables** (highest priority)
2. **Database config** (`modules.config_json`) edited via the Admin API

If both exist, the environment value always wins.

### Keys

| Key                            | Required | Default                  | Description                                |
| ------------------------------ | -------- | ------------------------ | ------------------------------------------ |
| `OPENAI_API_KEY`               | yes      | -                        | OpenAI API key used for all requests.      |
| `OPENAI_BASE_URL`              | no       | -                        | Optional base URL override.                |
| `OPENAI_TIMEOUT`               | no       | `30`                     | Request timeout in seconds.                |
| `OPENAI_MAX_RETRIES`           | no       | `2`                      | Max retries for API calls.                 |
| `OPENAI_MODEL_QUESTIONS`       | no       | `gpt-4o-mini`            | Model for question generation.             |
| `OPENAI_MODEL_TAGS`            | no       | `gpt-4o-mini`            | Model for tag extraction.                  |
| `OPENAI_MODEL_SUMMARY`         | no       | `gpt-4o-mini`            | Model for summaries and merges.            |
| `OPENAI_MODEL_EMBEDDINGS`      | no       | `text-embedding-3-small` | Model for embeddings.                      |
| `OPENAI_TEMPERATURE_QUESTIONS` | no       | `0.2`                    | Sampling temperature for questions.        |
| `OPENAI_MAX_OUTPUT_TOKENS`     | no       | `800`                    | Max output tokens for question generation. |

## Prompts

Default prompt templates live in:

- `prompts/question_rag.txt`
- `prompts/question_model.txt`
- `prompts/question_mixed.txt`

When the core builds a prompt, it includes:

- Mode metadata
- Context (if RAG / Mixed)
- Subject prompt (if configured)
- User prompt (optional)
- Allowed tag list (if available)

If the final prompt is empty, the provider uses the module prompt file for that mode.

## Admin API

Use these endpoints to view and edit module configuration:

- `GET /api/v1/admin/modules` (includes config and env overrides)
- `PATCH /api/v1/admin/modules/{name}/config` (update DB config)
- `POST /api/v1/admin/modules/{name}/config/reset` (clear DB config)

## Testing

Module tests are located in:

- `backend/modules/openai/tests/test_openai_provider.py`

To run tests for active modules only:

```
make test-modules
```
