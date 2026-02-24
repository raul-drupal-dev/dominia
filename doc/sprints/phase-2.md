# Fase 2 - Implementación del MVP

## Información del Sprint

- **Fase anterior**: Fase 1 (Definición completa) ✅ CERRADA el 27/01/2026
- **Objetivo**: Implementar el MVP funcional de DominiA según la arquitectura definida en Fase 1
- **Duración estimada**: 5 sprints de 1-2 semanas cada uno
- **Estado actual**: ⏳ EN PROGRESO (Sprint 3 completado, UI pendiente)

---

## Documentación de Referencia

Antes de empezar, revisar:

- [phase-1.md](phase-1.md) - Alcance y requisitos del MVP
- [data-model.md](../architecture/data-model.md) - Modelo de datos completo
- [implementation-details.md](../architecture/implementation-details.md) - Stack, chunking, configuración
- [folder-structure.md](../architecture/folder-structure.md) - Estructura de carpetas
- [ux-flows-testing.md](../architecture/ux-flows-testing.md) - Flujos UX y testing
- [phase-1-review.md](phase-1-review.md) - Checklist y validaciones

---

## Hitos de Implementación

- H1: Sprint 1 - Infraestructura y Core (docker-compose, config, logging, BD). ✅ **COMPLETADO** (27/01/2026)
- H2: Sprint 2 - Ingesta de PDFs (upload, chunking, embeddings, tags). ✅ **COMPLETADO** (27/01/2026)
- H3: Sprint 3 - Módulo OpenAI y Generación (LLMProvider, RAG/Modelo/Mixto). ✅ **COMPLETADO** (07/02/2026)
- H4: Sprint 4 - Frontend Completo (home, creación examen, during exam, config). ⏳ **POR HACER**
- H5: Sprint 5 - Testing y Polish (tests, E2E, coverage >75%, README). ⏳ **POR HACER**

---

## Sprint 3 - Estado final (07/02/2026)

**Completado:**

- LLMProvider extendido con generación de preguntas y tipos normalizados
- Módulo OpenAI real (con fallback stub si no hay API key)
- Prompts por defecto por modo (RAG/Model/Mixed) en el módulo
- Servicio de generación con validación Pydantic + reintento
- Modelos y migraciones para Assessment/Question
- Configuración de prompts por asignatura (Subject.prompt_template)
- Gestión de módulos: activar/desactivar + dependencias
- Configuración de módulos editable en BD (`modules.config_json`) con override de `.env`
- Endpoints admin para config y reset
- Tests: integración de assessments y tests de módulo (mocked)

**Pendiente:**

- UI de administración de módulos/configuración (Sprint 4)
- UX de creación de examen y flujos frontend

**Migraciones añadidas:**

- `002_assessments_and_prompts.py` (assessments, questions, prompt_template)
- `003_module_config_json.py` (modules.config_json)

---

## Notas importantes para la UI (Sprint 4)

### Administración de módulos

- **Listar módulos**: `GET /api/v1/admin/modules`
  - Incluye `config` con `source` (`env|db|default|unset`), `env_override` y `secret`
  - Si `secret=true`, el valor viene oculto cuando está en `env` o `db`
- **Activar/desactivar**:
  - `POST /api/v1/admin/modules/{name}/enable`
  - `POST /api/v1/admin/modules/{name}/disable`
  - Si hay dependencias activas, el backend devuelve 409 con `dependents_active`
  - La UI debe deshabilitar “Desactivar” cuando haya dependientes activos
- **Editar config**:
  - `PATCH /api/v1/admin/modules/{name}/config` con `{ values: { KEY: value } }`
  - `POST /api/v1/admin/modules/{name}/config/reset` para borrar config en BD
- **Prioridad**: `.env` siempre tiene prioridad sobre BD (override)

### Prompts por asignatura

- `GET /api/v1/subjects/{id}` y `PATCH /api/v1/subjects/{id}/prompt`
- El prompt de asignatura se inyecta en generación y no debe ser sobreescrito en UI

### Tags en generación

- Las preguntas deben usar **solo** tags existentes de la asignatura
- El backend filtra tags a los permitidos y devuelve siempre `tags: []`

### Endpoints de generación

- `POST /api/v1/assessments` crea examen y guarda preguntas

---

## Alcance de Fase 2

### Dentro del alcance

- ✅ Core funcional (config, logging, seguridad)
- ✅ Base de datos con PostgreSQL + pgvector
- ✅ Módulo OpenAI completo (RAG/Modelo/Mixto)
- ✅ Ingesta de PDFs con chunking y embeddings
- ✅ Generación de preguntas con validación
- ✅ Frontend mobile-first con React 19 + Vite 6
- ✅ Flujo completo: subir PDF → crear examen → responder → ver resultados
- ✅ Tests unitarios del core (coverage 70%+)
- ✅ Docker-compose funcional
- ✅ Migraciones con Alembic

### Fuera del alcance (Fase 3+)

- ❌ Repetición espaciada avanzada
- ❌ Dashboard complejo con analytics
- ❌ Otros módulos LLM (Anthropic, etc.)
- ❌ CI/CD completo
- ❌ Búsqueda full-text avanzada
- ❌ Multi-idioma completo (solo es/en)

---

## División en Sprints

### Sprint 1: Infraestructura y Core (Semana 1-2)

**Objetivo**: Tener la base del proyecto funcionando con configuración, logging y BD.

**Tareas principales:**

1. Crear estructura de carpetas según [folder-structure.md](../architecture/folder-structure.md)
2. Configurar docker-compose con PostgreSQL + pgvector
3. Implementar configuración en cascada (.env → BD → default)
4. Logging JSON estructurado con categorías
5. Alembic setup + primera migración (tablas básicas)
6. Health check endpoint (`/api/v1/health`)
7. Auto-detección de módulos (module_loader.py)

**Entregables:**

- `docker-compose.yml` funcional
- `.env` con todas las variables necesarias
- Backend arranca sin errores
- BD creada con tablas: Subject, Unit, Document, AppConfig, Module
- Logs en JSON en `./logs/dominia.log`
- Tests unitarios de config y logging

**Criterios de aceptación:**

- `docker-compose up` arranca todos los servicios
- `GET /api/v1/health` devuelve status OK
- Configuración lee de .env correctamente
- Logs se escriben en JSON con categorías
- Auto-detección carga módulos de `modules/` (aunque aún vacío)

**Archivos a crear:**

```
backend/
├── app/
│   ├── main.py
│   ├── core/
│   │   ├── config.py
│   │   ├── logging.py
│   │   ├── security.py
│   │   └── module_loader.py
│   ├── db/
│   │   ├── base.py
│   │   ├── session.py
│   │   └── models/
│   │       ├── subject.py
│   │       ├── unit.py
│   │       ├── document.py
│   │       └── module.py
│   ├── api/
│   │   └── v1/
│   │       └── health.py
│   └── schemas/
│       └── health.py
├── alembic/
│   └── versions/
│       └── 001_initial_schema.py
├── tests/
│   └── core/
│       ├── test_config.py
│       └── test_logging.py
├── Dockerfile
├── requirements.txt
└── .env.example
docker-compose.yml
Makefile
```

---

### Sprint 2: Ingesta de PDFs (Semana 3-4)

**Objetivo**: Subir PDFs, extraer chunks, calcular embeddings y guardar en BD.

#### 🎯 Decisiones Clave del Modelo de Datos

**1. Chunk - Multi-embedding Support**

```python
# Modelo Chunk extendido:
Chunk(
    id: uuid,
    document_id: uuid,
    unit_id: uuid,
    subject_id: uuid,
    text: str,  # Texto completo extraído
    embedding: vector,  # El vector
    embedding_model: str,  # "openai/text-embedding-3-small"
    embedding_version: str,  # "v1.0.0" o fecha del modelo
    embedding_dimension: int,  # 1536 para OpenAI
    section_title: str,  # Extraído del PDF, MODIFICABLE por usuario
    page_start: int,
    page_end: int,
    token_count: int,
    created_at: timestamp
)
```

**¿Por qué?** Distintos PDFs pueden usar distintos modelos de embedding. Al guardar `model + version + dimension`, garantizamos:

- Búsquedas correctas (comparar embeddings del mismo modelo)
- Trazabilidad (saber qué chunks necesitan re-embedding si cambiamos modelo)
- Coexistencia (PDFs antiguos con embedding-v1, nuevos con embedding-v2)

**Índices necesarios:**

- `(unit_id, embedding_model)` para búsquedas por unidad y modelo
- `ivfflat` o `hnsw` en `embedding` para pgvector

---

**2. Extracción de PDFs - Arquitectura Extensible**

**Core:** `pdfplumber` como extractor por defecto.

**Diseño modular:** Interfaz `PDFExtractor` abstracta para permitir otros extractores vía módulos:

```python
# app/core/interfaces/pdf_extractor.py
class PDFExtractor(ABC):
    @abstractmethod
    def extract(self, file_path: str) -> ExtractedContent:
        """Extrae texto, metadata, secciones del PDF"""
        pass
```

**Extractores posibles (futuro):**

- `pdfplumber` (default, core)
- Módulo OpenAI Vision (extracción vía API)
- Módulo Claude (PDF parsing vía API)
- Módulo custom OCR

**📝 IMPORTANTE:** Todo el código de extracción debe estar bien comentado explicando:

- Cómo registrar nuevos extractores
- Cómo el módulo OpenAI podría usar la API para extraer PDFs
- Puntos de extensión

---

**3. Procesamiento Asíncrono con Colas**

**Arquitectura:** Cola de trabajos para procesamiento asíncrono (Celery/RQ).

**¿Por qué?** Múltiples PDFs pueden subirse simultáneamente; el procesamiento no debe bloquear la UI.

**Estados del documento (Document.status):**

```python
class DocumentStatus(str, Enum):
    UPLOADING = "uploading"          # 0-10%: Subiendo archivo
    EXTRACTING = "extracting"        # 10-30%: Extrayendo texto del PDF
    CHUNKING = "chunking"            # 30-50%: Generando chunks
    EMBEDDING = "embedding"          # 50-80%: Calculando embeddings
    ANALYZING = "analyzing"          # 80-95%: Generando descripción y tags
    COMPLETED = "completed"          # 100%: Finalizado exitosamente
    FAILED = "failed"                # Error en algún paso
```

**Modelo Document extendido:**

```python
Document(
    ...
    status: DocumentStatus,
    progress_percent: int,           # 0-100
    error_message: str | None,       # Texto breve del error
    error_detail: str | None,        # Detalle completo (para popup)
    processing_started_at: timestamp | None,
    processing_completed_at: timestamp | None
)
```

**Límites configurables (AppConfig):**

- `max_document_size_mb`: Tamaño máximo de PDF (default: 50MB)
- `max_documents_per_unit`: PDFs máximos por unidad (default: 100)
- `max_tags_per_document`: Tags máximos por documento (default: 20)

**Manejo de errores:**

- PDF corrupto/no válido → `status = FAILED`, error_message visible
- Usuario puede: **Retry manual** (vuelve a intentar) o **Delete** (elimina el documento)
- No se permite editar ni usar documentos con `status = FAILED`

**Progreso en tiempo real:**

- WebSocket o polling cada 2s para actualizar progreso en frontend
- Tabla muestra status + progress bar + texto del estado

---

**4. Tags - Conceptos del Temario**

**Definición:** Los tags son **conceptos/componentes** del temario, NO temas generales.

**Ejemplo:**

- ❌ Tags incorrectos: "Capítulo 1", "Tema probabilidad"
- ✅ Tags correctos: "Bernoulli", "Binomial", "Normal", "Esperanza", "Varianza"

**Características:**

- Extracción automática con LLM (concept extraction)
- Máximo configurable: 20 tags por documento (default, ajustable en AppConfig)
- Normalización: minúsculas, sin espacios extra, trim
- Relación: `Tag(id, subject_id, name, origin)` con unique en `(subject_id, name)`
- Modificación: Usuario puede renombrar, pero ID prevalece (no rompe relaciones)
- **Gestión manual:** Usuario decide cuáles tags eliminar/conservar desde UI

**Prompt:** Por definir/afinar en implementación (proponer default durante desarrollo).

---

**5. Descripción - PDF vs Unit**

**Dos tipos de descripción:**

1. **Document.description** (por PDF):
   - Generada automáticamente al finalizar procesamiento del PDF
   - Resume el contenido del documento específico
   - Es estática (no se mergea con otros PDFs)

2. **Unit.description** (por Unidad):
   - Se **actualiza** (no versiona) con cada PDF nuevo
   - Es acumulativa: cada PDF nuevo enriquece la descripción de la unidad
   - Merging inteligente: fusiona sin duplicar contenido

**Flujo:**

1. Usuario sube PDF a Unit X
2. Al finalizar procesamiento, se genera `Document.description` (resumen general del PDF)
3. Con ese resumen, se actualiza `Unit.description` (merge con descripción anterior)
4. La unidad tiene ahora una descripción más completa

**Prompt:** Por definir/afinar en implementación (proponer default durante desarrollo).

**Nota:** UnitDescriptionVersion puede agregarse en el futuro si se necesita historial.

---

**5. Índices y Constraints**

- **Chunk:** Índice en `(unit_id)`, `(subject_id)`, `(document_id)`, pgvector index en `embedding`
- **Tag:** Unique constraint en `(subject_id, name)` normalizado
- **Todas las relaciones:** Usar siempre IDs, nunca nombres (nombres son modificables)

---

**Tareas principales:**

1. Configurar cola de trabajos asíncrona (Celery/RQ + Redis)
2. Implementar upload de PDFs (endpoint `/api/v1/documents`) con validación de límites
3. Servicio de ingesta asíncrono con estados y progreso (diseño extensible con interfaz `PDFExtractor`)
4. Chunking con solape (900 tokens, 120 overlap)
5. Embeddings con tracking de modelo (OpenAI text-embedding-3-small + version)
6. Guardar chunks en BD con pgvector + metadata de embedding
7. Generación de descripción de PDF + actualización de descripción de Unit (merging)
8. Extracción de tags (conceptos) con límite configurable y normalización
9. Endpoint para progreso en tiempo real (WebSocket o polling)
10. Frontend: tabla con estados, progress bar, manejo de errores, y gestión de tags
11. Configuración de límites en AppConfig (max_document_size_mb, max_tags_per_document)

**Entregables:**

- API REST para subir PDFs con tracking de modelo de embedding
- Chunks almacenados en BD con embeddings + metadata (model, version, dimension)
- Interfaz `PDFExtractor` para extensibilidad futura
- Descripción de PDF generada + merging de descripción de Unit
- Tags (conceptos) extraídos automáticamente con normalización
- Tabla en frontend mostrando PDFs con opción de editar section_title

**Criterios de aceptación:**

- Subir PDF de 5MB → procesamiento asíncrono, no bloquea UI
- Estados visibles en tiempo real: uploading → extracting → chunking → embedding → analyzing → completed
- Progress bar muestra 0-100% según estado
- Cada chunk guarda `embedding_model`, `embedding_version`, `embedding_dimension`
- Búsquedas filtran por modelo de embedding correcto
- Descripción de Unit se actualiza (merge) con resumen del PDF
- Tags son conceptos específicos (ej: "Bernoulli"), máximo 20 (configurable), normalizados
- Usuario puede eliminar/conservar tags desde UI
- Unique constraint en `Tag(subject_id, name)` evita duplicados
- PDF corrupto → status = FAILED, error_message visible, botones: Retry / Delete
- Frontend muestra tabla con: nombre, tamaño, páginas, chunks, estado, progreso
- Errores: icono de alerta con popup/popover mostrando error_detail
- Usuario puede editar `section_title` desde el frontend
- Límites configurables respetados (max_document_size_mb, max_tags_per_document)
- Código de extracción bien comentado explicando cómo extender

**Archivos a crear:**

```
backend/
├── app/
│   ├── core/
│   │   └── interfaces/
│   │       └── pdf_extractor.py  # Interfaz abstracta para extensibilidad
│   ├── services/
│   │   ├── ingestion.py          # Orquesta todo el flujo asíncrono
│   │   ├── extractors/
│   │   │   ├── __init__.py
│   │   │   └── pdfplumber_extractor.py  # Default extractor
│   │   ├── chunking.py           # Chunking con overlap
│   │   ├── embedding.py          # Calcula embeddings + tracking
│   │   ├── tagging.py            # Extracción de conceptos
│   │   └── description.py        # Generación y merging
│   ├── workers/
│   │   ├── __init__.py
│   │   └── document_processor.py  # Celery/RQ tasks
│   ├── api/v1/
│   │   ├── documents.py          # CRUD de documentos + upload
│   │   ├── units.py              # Ver/editar unidades y descripción
│   │   ├── tags.py               # Gestión de tags (eliminar/conservar)
│   │   └── progress.py           # WebSocket o polling para progreso
│   ├── db/models/
│   │   ├── chunk.py              # + embedding_model, version, dimension
│   │   ├── document.py           # + status, progress_percent, error_message, error_detail
│   │   ├── tag.py                # + unique constraint (subject_id, name)
│   │   └── tag_alias.py          # Para renombres históricos
│   └── schemas/
│       ├── document.py           # + DocumentStatus enum
│       ├── chunk.py
│       ├── tag.py
│       └── unit.py
├── prompts/
│   ├── document_description.txt   # Para describir un PDF
│   ├── unit_description_merge.txt # Para mergear descripción de unit
│   └── tag_extraction.txt         # Para extraer conceptos
└── tests/
    └── core/
        ├── test_chunking.py
        ├── test_ingestion.py
        ├── test_embedding_tracking.py
        ├── test_pdf_extractor.py
        └── test_async_processing.py

frontend/
├── src/
│   ├── pages/
│   │   ├── Documents.tsx          # Lista y gestión de PDFs con estados
│   │   └── DocumentDetail.tsx     # Ver chunks y editar section_title
│   └── components/
│       ├── DocumentUpload.tsx     # Drag & drop con progreso
│       ├── DocumentTable.tsx      # Tabla con status, progress bar, errores
│       ├── DocumentStatusBadge.tsx # Badge con estado + color
│       ├── ErrorAlert.tsx         # Icono + popup/popover con error_detail
│       ├── ProgressBar.tsx        # Progress bar 0-100%
│       ├── ChunkList.tsx          # Lista de chunks del PDF
│       ├── SectionTitleEditor.tsx # Editar section_title inline
│       └── TagManager.tsx         # Gestión de tags (eliminar/conservar)
└── package.json

docker-compose.yml  # + Redis para Celery/RQ
requirements.txt    # + celery/rq, redis
```

---

### Sprint 3: Módulo OpenAI y Generación (Semana 5-6)

**Objetivo**: Implementar módulo OpenAI y generar preguntas en modo RAG/Modelo/Mixto.

**Tareas principales:**

1. Crear interface LLMProvider (abstract base class)
2. Implementar módulo OpenAI con openai.yml
3. Generación de preguntas en modo RAG
4. Generación de preguntas en modo Modelo
5. Generación de preguntas en modo Mixto
6. Validación de JSON de respuesta con Pydantic
7. Reintentos de preguntas mal formadas (1 reintento)
8. Guardar Assessment y Questions en BD

**Entregables:**

- Módulo OpenAI funcional e integrado
- Schema QuestionResponse unificado
- Generación en los 3 modos (RAG/Modelo/Mixto)
- Validación con reintentos
- Assessments guardados en BD con metadata

**Criterios de aceptación:**

- Generar 10 preguntas en modo RAG en < 10s
- Validación detecta preguntas mal formadas
- Reintento funciona correctamente (max 1)
- source_ref correcto por modo (JSONB para RAG, "model" para Modelo)
- Módulo aparece en lista de módulos disponibles

**Archivos a crear:**

```
backend/
├── app/
│   ├── core/interfaces/
│   │   └── llm_provider.py
│   ├── modules/
│   │   └── openai/
│   │       ├── openai.yml
│   │       ├── __init__.py
│   │       ├── provider.py
│   │       ├── config.py
│   │       ├── prompts/
│   │       │   ├── question_rag.txt
│   │       │   ├── question_model.txt
│   │       │   └── question_mixed.txt
│   │       └── tests/
│   │           └── test_openai_provider.py
│   ├── services/
│   │   └── generation.py
│   ├── api/v1/
│   │   ├── assessments.py
│   │   └── modules.py
│   ├── db/models/
│   │   ├── assessment.py
│   │   └── question.py
│   └── schemas/
│       ├── question.py
│       ├── assessment.py
│       └── module.py
└── tests/
    ├── fixtures/
    │   └── llm_responses.json
    └── integration/
        └── test_assessment_flow.py
```

---

### Sprint 4: Frontend Completo (Semana 7-8)

**Objetivo**: Implementar UI mobile-first con todos los flujos UX definidos.

**Tareas principales:**

1. Home con grid de asignaturas (+ para agregar, cards con color/icono)
2. Página de asignatura (dashboard, tabla examenes)
3. Creación de examen multipaso (unidades → config → loading animado)
4. During exam con dos modalidades de feedback:
   - **Inline**: click en opción → evaluación inmediata con verde/rojo + explicación → botón siguiente
   - **Al final**: click en opción → pasa automáticamente a siguiente (sin botón visible) → último va a resumen
5. Resumen final con tabla de preguntas falladas/acertadas + análisis LLM (TBD)
6. Configuración de la app (módulos, parámetros)
7. Responsive mobile-first con Tailwind
8. Drag & drop para PDFs

**Entregables:**

- Home funcional con grid de asignaturas
- Flujo completo de creación de examen
- Examen con timer y dos modalidades de feedback (inline vs al final)
- Resumen final con tabla de aciertos/fallos + análisis LLM
- Configuración de módulos desde UI
- UI responsive en 3 breakpoints (mobile, tablet, desktop)

**Criterios de aceptación:**

- Grid de asignaturas muestra color, icono y última nota
- Multipaso de creación funciona sin errores
- Timer cambia de color (verde/naranja/rojo)
- **Feedback inline**: click en opción → envoltorio verde (correcto) o rojo (incorrecto) con explicación inmediata → botón siguiente aparece después
- **Feedback al final**: click en opción → avanza automáticamente a siguiente sin botón visible, última pregunta muestra "Ir a Resumen"
- Respuestas incorrectas muestran: explicación de por qué no es correcta + respuesta correcta en verde con su explicación
- Resumen final muestra tabla con preguntas falladas y acertadas
- Resumen final incluye análisis LLM del desempeño (qué falló, qué entender, qué repasar)
- Drag & drop sube PDFs correctamente

**Archivos a crear:**

```
frontend/
├── src/
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── SubjectDashboard.tsx
│   │   ├── AssessmentCreate.tsx
│   │   ├── AssessmentTake.tsx
│   │   ├── AssessmentSummary.tsx
│   │   └── Config.tsx
│   ├── components/
│   │   ├── SubjectCard.tsx
│   │   ├── AssessmentWizard.tsx
│   │   ├── QuestionCard.tsx
│   │   ├── Timer.tsx
│   │   ├── ProgressIndicator.tsx
│   │   ├── LoadingAnimation.tsx
│   │   └── ModuleToggle.tsx
│   ├── lib/
│   │   ├── api.ts
│   │   └── utils.ts
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

---

### Sprint 5: Testing y Polish (Semana 9-10)

**Objetivo**: Alcanzar cobertura de tests, pulir detalles y cerrar MVP.

**Tareas principales:**

1. Tests unitarios del core (alcanzar 75%+ coverage)
2. Tests de integración (flujos completos)
3. Tests E2E con Cypress (flujo principal)
4. Manejo de errores y loading states
5. Validaciones frontend
6. Mejoras de UX (animaciones, transiciones)
7. Documentación de deployment
8. README.md con instrucciones de uso

**Entregables:**

- Cobertura de tests > 75%
- Tests E2E del flujo principal
- Manejo robusto de errores
- Loading states en todas las acciones
- README.md completo
- Instrucciones de deployment

**Criterios de aceptación:**

- `pytest --cov` muestra > 75% coverage
- Tests E2E pasan sin errores
- Errores de API se muestran claramente en UI
- Loading animations funcionan en todos los flujos
- README.md permite a un nuevo usuario arrancar el proyecto

**Archivos a crear:**

```
backend/
└── tests/
    ├── core/
    │   ├── test_security.py
    │   └── test_module_loader.py
    ├── integration/
    │   ├── test_full_flow.py
    │   └── test_config_cascade.py
    └── conftest.py

frontend/
└── tests/
    └── e2e/
        ├── assessment.spec.ts
        └── pdf_upload.spec.ts

README.md
DEPLOYMENT.md
```

---

## Tecnologías y Versiones

### Backend

- Python 3.14
- FastAPI 0.115+
- PostgreSQL 13.x
- pgvector 0.7+
- SQLAlchemy 2.0+
- Alembic 1.13+
- Pydantic 2.10+
- pdfplumber 0.11+
- openai 1.58+
- tiktoken 0.8+

### Frontend

- React 19
- Vite 6.x
- React Router 7.x
- Tailwind CSS 4.x
- Axios 1.7+
- TypeScript 5.7+

### Testing

- pytest 8.x
- pytest-cov 6.x
- pytest-asyncio 0.24+
- Vitest 2.x
- Cypress 13.x

### Infra

- Docker 27.x
- Docker Compose 2.30+

---

## Comandos Clave

### Desarrollo

```bash
# Arrancar todo
make dev

# Arrancar solo backend
make backend

# Arrancar solo frontend
make frontend

# Ver logs
make logs

# Ejecutar migraciones
make migrate

# Crear nueva migración
make migration name="descripcion"
```

### Testing

```bash
# Backend: tests unitarios
make test-unit

# Backend: tests de integración
make test-integration

# Backend: coverage
make test-coverage

# Frontend: tests
make test-frontend

# Frontend: E2E
make test-e2e
```

### Utilidades

```bash
# Limpiar todo
make clean

# Rebuild contenedores
make rebuild

# Acceder a shell de BD
make db-shell

# Ver módulos detectados
make list-modules
```

---

## Estructura de Commits

Seguir [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: nueva funcionalidad
fix: corrección de bug
docs: cambios en documentación
style: formato, espacios (no afecta funcionalidad)
refactor: refactorización sin cambiar comportamiento
test: agregar o modificar tests
chore: tareas de mantenimiento
```

**Ejemplos:**

```
feat(openai): implement question generation in RAG mode
fix(chunking): correct token overlap calculation
docs(readme): update installation instructions
test(core): add unit tests for config cascade
chore(deps): update fastapi to 0.115.0
```

---

## Definición de "Done"

Una tarea está "done" cuando:

- ✅ Código implementado y funcional
- ✅ Tests escritos (unitarios mínimo)
- ✅ Coverage del código nuevo > 70%
- ✅ Logs apropiados agregados
- ✅ Errores manejados gracefully
- ✅ Code review aprobado (si aplica)
- ✅ Documentación actualizada (si aplica)
- ✅ Funciona en docker-compose

---

## Riesgos y Mitigaciones

### Riesgo 1: Latencia de OpenAI

**Impacto**: Generación lenta de preguntas  
**Mitigación**:

- Usar gpt-4o-mini por defecto
- Limitar max_tokens
- Mostrar loading animado con pasos
- Implementar timeout de 30s

### Riesgo 2: Chunks muy grandes o muy pequeños

**Impacto**: Embeddings ineficientes  
**Mitigación**:

- Validar token count (min 100, max 1200)
- Ajustar window size dinámicamente
- Loguear chunks fuera de rango

### Riesgo 3: PDFs corruptos o mal formados

**Impacto**: Ingesta falla  
**Mitigación**:

- Validar magic bytes
- Try-catch en extracción
- Fallback a texto plano
- Mensaje claro al usuario

### Riesgo 4: Frontend lento en mobile

**Impacto**: UX degradada  
**Mitigación**:

- Lazy loading de componentes
- Virtual scrolling para listas largas
- Optimización de bundle con Vite
- Medir performance con Lighthouse

### Riesgo 5: Cobertura de tests insuficiente

**Impacto**: Bugs en producción  
**Mitigación**:

- Sprint dedicado a testing (Sprint 5)
- Coverage gate en CI/CD (75% mínimo)
- Tests prioritarios: core, generation, ingestion

---

## Métricas de Éxito

### Performance

- ✅ Subir PDF 5MB → chunks en < 30s
- ✅ Generar 10 preguntas RAG en < 10s
- ✅ Responder pregunta → guardar en < 500ms
- ✅ Cargar home con 10 asignaturas en < 2s

### Calidad

- ✅ Cobertura de tests > 75%
- ✅ 0 errores críticos en E2E
- ✅ Logs parseables sin errores
- ✅ Validación captura 100% de preguntas mal formadas

### UX

- ✅ Mobile responsive en 3 breakpoints
- ✅ Loading states en todas las acciones
- ✅ Errores con mensajes claros
- ✅ Timer funciona sin bugs

---

## Siguientes Pasos (Fase 3+)

Después de MVP:

1. **Repetición espaciada**: algoritmo de SRS (Spaced Repetition System)
2. **Dashboard avanzado**: analytics detallado, gráficos interactivos
3. **Módulos adicionales**: Anthropic, Ollama local, Google Gemini
4. **Búsqueda full-text**: sobre contenido de PDFs y preguntas
5. **Multi-idioma**: i18n completo (francés, alemán, etc.)
6. **CI/CD**: GitHub Actions con deploy automático
7. **Optimizaciones**: cache de embeddings, preguntas pre-generadas

---

## Checklist de Inicio de Sprint

Antes de empezar cada sprint:

- [ ] Revisar documentación de referencia
- [ ] Crear branch `dev` si no existe
- [ ] Verificar que docker-compose funciona (`make dev`)
- [ ] Leer criterios de aceptación del sprint
- [ ] Preparar entorno de desarrollo (`cp .env.example .env` y configurar)
- [ ] **RECORDAR**: TODO se ejecuta en Docker, NUNCA en local (ver [DOCKER_ONLY.md](../dev/DOCKER_ONLY.md))
- [ ] Crear issues/tareas en gestor (opcional)

---

## Contacto y Recursos

- Documentación: `doc/`
- Issues/bugs: crear en `doc/dev/issues.md` (si aplica)
- Preguntas técnicas: referirse a `phase-1-review.md`

---

**Nota**: Este documento es el punto de partida para la implementación. Se puede ajustar durante el desarrollo, pero la arquitectura base (definida en Fase 1) debe respetarse.

---

## Estado Actual

**Sprint activo**: Ninguno (Fase 2 por iniciar)  
**Última actualización**: 27 de enero de 2026  
**Listo para**: Iniciar Sprint 1 - Infraestructura y Core
