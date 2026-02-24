# Contrato de Módulos LLM (LLM_CONTRACT)

Este documento especifica el formato normalizado (contrato) que deben devolver los módulos LLM implementados en `backend/modules/` para que el `core` pueda persistir y consumir los resultados de forma consistente.

Principios:

- El core no debe conocer detalles internos del proveedor LLM. Los módulos devuelven payloads normalizados.
- Todos los objetos devueltos deben incluir metadata del modelo (`model`, `version`, `dimension`) cuando aplique.
- El core ofrece fallbacks heurísticos si no hay módulos registrados.

1. Embeddings

Endpoint/función esperada: `embed_texts(texts: List[str]) -> EmbeddingBatchResult`

Formato `EmbeddingBatchResult` (JSON ejemplo):

```json
{
  "items": [
    {
      "text": "Texto original...",
      "embedding": [0.00123, -0.233, ...],
      "model": "openai/text-embedding-3-small",
      "version": "2025-11-01",
      "dimension": 1536
    }
  ],
  "model": "openai/text-embedding-3-small",
  "version": "2025-11-01",
  "dimension": 1536
}
```

Notas:

- `embedding` debe ser un arreglo de floats (no serializado a bytes) — el core puede convertir/serializar según DB (ej. pgvector).
- Debe conservar el orden de `texts` y tener un item por entrada.

2. Extracción de tags (conceptos)

Función esperada: `extract_tags(text: str, max_tags: int) -> TagExtractionResult`

Formato `TagExtractionResult` (JSON ejemplo):

```json
{
  "tags": [
    { "name": "binomial", "score": 0.93, "origin": "llm" },
    { "name": "esperanza", "score": 0.88, "origin": "llm" }
  ]
}
```

Notas:

- `name` normalizado (minúsculas, sin espacios innecesarios).
- `score` opcional [0..1] para ordenamiento.
- `origin` puede ser `llm` o `heuristic`.

3. Resumen / Descripción

Función esperada: `summarize(text: str, max_tokens: int) -> SummaryResult`

Formato `SummaryResult` (JSON ejemplo):

```json
{
  "summary": "Resumen en español...",
  "language": "es",
  "model": "openai/gpt-4o-mini",
  "version": "2025-10-20",
  "tokens": 256
}
```

Notas:

- `summary` es texto plano listo para almacenarse en `document.description` o usarse para merge en `unit.description`.

4. Merge de descripciones

Función esperada: `merge_descriptions(existing: str, new: str) -> MergeResult`

Formato `MergeResult` (JSON ejemplo):

```json
{
  "merged": "Texto combinado...",
  "operations": ["added_sentences": 3, "removed_duplicates": 2]
}
```

5. Errores y contrato de fallbacks

- Si el módulo falla debe lanzar una excepción con mensaje útil; el core capturará y marcará `Document.status = FAILED`.
- Si no hay módulos registrados, el core usará sus fallbacks heurísticos (implementados en `app/services/`).

6. Versionado y trazabilidad

- Los módulos deben devolver `model` y `version` en respuestas relevantes para permitir re-embedding y trazabilidad.
- Los embeddings deben incluir `dimension`.

7. Tests

- Cada módulo debe incluir tests que verifiquen que las salidas cumplen el contrato descrito aquí.

---

Este archivo sirve como referencia para desarrolladores de módulos y para los tests de integración.
