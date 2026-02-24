# Dominia - Modelo de Datos (MVP Fase 1)

## Entidades principales

- Subject(id uuid, name, description, icon, color, created_at)
- Unit(id uuid, subject_id, name, description, created_at)
- UnitDescriptionVersion(id uuid, unit_id, content, source {rag|model|manual}, created_at)
- Document(id uuid, unit_id, title, description, path, size_bytes, page_count, status {uploading|extracting|chunking|embedding|analyzing|completed|failed}, progress_percent, error_message, error_detail, processing_started_at, processing_completed_at, created_at)
- Chunk(id uuid, document_id, unit_id, subject_id, text, embedding, embedding_model, embedding_version, embedding_dimension, section_title, page_start, page_end, token_count, created_at)
- Tag(id uuid, subject_id, name, description, origin {rag|model|manual}, created_at)
- TagAlias(id uuid, tag_id, name, created_at)
- Assessment(id uuid, subject_id, unit_id?, mode {rag|model|mixed}, rag_ratio?, model_name, provider, language, time_limit_seconds?, prompt_user, created_at)
- Question(id uuid, assessment_id, subject_id, unit_id?, text, options_json, answer, explanation, difficulty, source_type {rag|model}, source_ref, created_at)
- QuestionTag(question_id, tag_id)
- Response(id uuid, question_id, user_choice, is_correct, latency_ms, created_at)
- Module(id uuid, name, description, version, type {llm|storage|other}, enabled, config_json, created_at)
- AppConfig(key string UNIQUE, value string, updated_at)

## Relaciones clave

- Subject 1—N Unit
- Unit 1—N Document; Document 1—N Chunk
- Unit 1—N UnitDescriptionVersion (para historico/merging de descripcion)
- Subject 1—N Tag; Tag 1—N TagAlias
- Assessment pertenece a una asignatura y opcionalmente a una unidad; define modo (rag/model/mixed) y porcentaje si es mixto.
- Question referencia Assessment y source_type:
  - rag: source_ref puede guardar chunk_ids o doc_id+page range
  - model: source_ref = "model"
- QuestionTag enlaza preguntas con tags de la asignatura (UUID estable; los renombres no rompen la relacion).
- Response enlaza respuestas del usuario con preguntas.

## Notas de diseno

- **Multi-embedding support**: Cada chunk guarda `embedding_model` (ej: "openai/text-embedding-3-small"), `embedding_version` (ej: "2024-01"), y `embedding_dimension` (ej: 1536). Esto permite coexistencia de PDFs con distintos modelos y facilita migraciones futuras. Las búsquedas deben filtrar por modelo compatible.
- **Chunking**: por secciones/titulos cuando existan; ventanas ~900 tokens con solape ~120. Metadatos de pagina/jerarquia para rehidratar contexto. `section_title` es extraído automáticamente pero modificable por usuario.
- **Tagging**: tags son **conceptos específicos del temario** (ej: "Bernoulli", "Binomial"), NO temas generales. Generacion automatica desde RAG (concept extraction) y desde modelo; el usuario puede crear/editar/eliminar. Normalización: minúsculas, trim. Renombrar tag no rompe enlaces gracias al UUID; se puede conservar alias previos en TagAlias. Unique constraint en `(subject_id, name)`.
- **Descripciones**: `Document.description` es generada automáticamente al subir PDF (resumen del documento). `UnitDescriptionVersion` acumula descripciones: cada PDF nuevo hace merge con descripción existente de la unidad (versionado).
- **Mixto**: en modo mixed, Assessment.rag_ratio define la proporcion RAG vs Modelo; cada Question.source_type se marca individualmente.
- **Idioma**: Assessment.language captura el idioma del examen (auto-detec navegador con fallback es/en).
- **Atribucion**: en modo RAG, mostrar doc/pagina; en modelo, mostrar "fuente: modelo"; en mixto, por pregunta.

## Consultas/analitica inicial

- Rendimiento por tag: join QuestionTag -> Tag + Response para % acierto/fallo por concepto.
- Rendimiento por unidad: Responses filtradas por unit_id de la pregunta.
- Historial de examenes: lista de Assessments con conteo de preguntas/respuestas y nota.

## Decisiones pendientes

- Si incluir tabla de sinónimos avanzada o fusion de tags automatica (posponer a Fase 2).
- Nivel de versionado de preguntas/examenes (por ahora flat con timestamps).

## Decisiones de implementación Sprint 2

### Extracción de PDFs - Arquitectura Extensible

**Core**: `pdfplumber` como extractor por defecto.

**Extensibilidad**: Interfaz `PDFExtractor` abstracta permite agregar otros extractores vía módulos:

- Módulo OpenAI Vision (extracción vía API)
- Módulo Claude (PDF parsing vía API)
- Módulo custom OCR

**Requisito**: Comentar bien el código explicando cómo registrar nuevos extractores y puntos de extensión.

### Índices y Constraints

**Chunk**:

- Índice en `(unit_id)` para búsquedas por unidad
- Índice en `(subject_id)` para búsquedas por asignatura
- Índice en `(document_id)` para listar chunks de un PDF
- Índice `ivfflat` o `hnsw` en `embedding` para pgvector (búsquedas semánticas rápidas)
- Índice en `(unit_id, embedding_model)` para filtrar búsquedas por modelo compatible

**Tag**:

- Unique constraint en `(subject_id, name)` para evitar duplicados
- Todas las relaciones usan IDs (no nombres) para permitir renombres sin romper enlaces

### Procesamiento Asíncrono - Document Status

**Estados del documento:**

- `uploading` (0-10%): Subiendo archivo al servidor
- `extracting` (10-30%): Extrayendo texto del PDF
- `chunking` (30-50%): Generando chunks
- `embedding` (50-80%): Calculando embeddings
- `analyzing` (80-95%): Generando descripción y tags
- `completed` (100%): Finalizado exitosamente
- `failed`: Error en algún paso (error_message y error_detail visibles)

**Campos en Document:**

- `status`: Estado actual del procesamiento
- `progress_percent`: 0-100, actualizado en cada paso
- `error_message`: Breve, mostrado en tabla con icono de alerta
- `error_detail`: Completo, mostrado en popup/popover al hacer click en alerta
- `processing_started_at` / `processing_completed_at`: Tracking de tiempo

### Configuración - AppConfig

**Límites configurables (key-value en AppConfig):**

- `max_document_size_mb`: Tamaño máximo de PDF (default: 50)
- `max_documents_per_unit`: PDFs máximos por unidad (default: 100)
- `max_tags_per_document`: Tags máximos a extraer por documento (default: 20)
- `chunk_size_tokens`: Tamaño de chunk en tokens (default: 900)
- `chunk_overlap_tokens`: Solape entre chunks (default: 120)
- `embedding_model`: Modelo de embedding (default: "openai/text-embedding-3-small")
- `embedding_version`: Versión del modelo (default: "2024-01")

**Estos valores pueden modificarse desde Admin sin redeploy.**
