# Dominia - Detalles de Implementación (MVP Fase 1 - Definición)

## 1. Stack tecnológico

### Arquitectura Modular

El sistema se divide en **Core** (funcionalidad base) y **Modules** (funcionalidades enchufables):

**Core** (no modificar):
- Interfaces/contratos abstractos (`LLMProvider`, `EmbeddingProvider`, `StorageProvider`)
- Servicios que usan las interfaces (generation, ingestion, tagging)
- Configuración en cascada (.env → BD → default)
- Logging JSON estructurado

**Modules** (enchufables):
- Implementan las interfaces del core
- Auto-detectados al arrancar (desde carpeta `modules/`)
- Cada módulo tiene archivo `.yml` con metadatos (nombre, versión, descripción)
- Se pueden habilitar/deshabilitar desde UI de configuración
- Solo módulos habilitados están disponibles en la app

### Backend

- Python 3.14 (última versión estable)
- FastAPI para API REST
- PostgreSQL 13.x con pgvector
- Dependencias base:
  - `fastapi`, `uvicorn`
  - `sqlalchemy`, `alembic` (migraciones)
  - `psycopg2-binary`, `pgvector`
  - `pydantic` (validación)
  - `openai` (cliente OpenAI)
  - `pdfplumber` (extracción PDF)
  - `python-dotenv` (config)

### Frontend

- React 19 con Vite 6.x (bundler moderno y rápido)
- React Router 7.x para navegación
- Tailwind CSS para estilos
- Mobile-first, PWA-ready
- Dependencias base:
  - `react`, `react-dom`
  - `react-router-dom`
  - `axios` (cliente HTTP para llamadas a FastAPI)
  - `tailwindcss`, `postcss`, `autoprefixer`
- Rationale: Vite es extremadamente rápido, simple de configurar y suficiente para una SPA que consume la API de FastAPI. No necesitamos SSR ni API routes adicionales.

### Infra

- Docker + docker-compose
- Makefile para comandos comunes
- PostgreSQL 13 en contenedor

## 1.5 Contratos y Módulos

### Interfaces del Core

El core define contratos abstractos que los módulos deben implementar:

**LLMProvider** (`core/interfaces/llm_provider.py`):
```python
from abc import ABC, abstractmethod
from typing import List, Dict, Any
from schemas.question import QuestionResponse

class LLMProvider(ABC):
    @abstractmethod
    async def generate_questions(
        self, 
        context: str,  # chunks de RAG o vacío si modelo
        mode: str,  # "rag", "model", "mixed"
        num_questions: int,
        difficulty: int,
        config: Dict[str, Any]  # temperatura, max_tokens, etc.
    ) -> QuestionResponse:
        """
        Genera preguntas según el modo.
        Debe devolver QuestionResponse del core.
        """
        pass
    
    @abstractmethod
    async def validate_api_key(self) -> bool:
        """Valida que la API key funcione."""
        pass
    
    @abstractmethod
    def get_config_schema(self) -> Dict[str, Any]:
        """Devuelve schema de configuración específica del provider."""
        pass
```

**Schema de respuesta unificado** (`schemas/question.py`):
```python
from pydantic import BaseModel, Field
from typing import List

class Question(BaseModel):
    text: str = Field(..., min_length=10, max_length=500)
    options: List[str] = Field(..., min_items=4, max_items=4)
    answer: str = Field(..., pattern="^[A-D]$")
    explanation: str = Field(..., min_length=20)
    difficulty: int = Field(..., ge=1, le=5)
    tags: List[str] = Field(default_factory=list)

class QuestionResponse(BaseModel):
    questions: List[Question]
    provider: str
    model: str
    tokens_used: int = 0
```

### Metadata de módulos (.yml)

Cada módulo tiene un archivo con su nombre (ej: `openai/openai.yml`):

```yaml
name: OpenAI
description: Provider de LLM usando API de OpenAI (GPT-4, GPT-3.5, etc.)
version: 0.2.0
type: llm
author: DominiA Team
config_schema:
  - key: model
    type: string
    default: gpt-4o-mini
    options: [gpt-4o, gpt-4o-mini, gpt-3.5-turbo]
  - key: temperature
    type: float
    default: 0.7
    min: 0.0
    max: 2.0
  - key: max_tokens
    type: int
    default: 2000
    min: 100
    max: 4000
```

### Auto-detección de módulos

En startup (`core/module_loader.py`):

```python
def discover_modules() -> List[Module]:
    modules_path = Path("app/modules")
    discovered = []
    
    for module_dir in modules_path.iterdir():
        if module_dir.is_dir():
            yml_file = module_dir / f"{module_dir.name}.yml"
            if yml_file.exists():
                metadata = yaml.safe_load(yml_file.read_text())
                discovered.append(Module(**metadata, path=str(module_dir)))
    
    return discovered

# Cargar en BD
modules = discover_modules()
for mod in modules:
    db.merge(Module(name=mod.name, version=mod.version, ...))
```

### Gestión desde UI

**Endpoint**: `GET /api/v1/modules`
- Devuelve lista de módulos detectados con estado (habilitado/deshabilitado)

**Endpoint**: `POST /api/v1/modules/{module_id}/toggle`
- Habilita/deshabilita módulo
- Registra en logs

**UI**: Página de configuración → Tab "Módulos" → switch por cada módulo

### Selección dinámica en generación de examen

Al crear assessment:
1. Frontend consulta: `GET /api/v1/modules?type=llm&enabled=true`
2. Muestra select con providers disponibles
3. Al seleccionar, carga config específica del provider (desde `config_schema` del .yml)
4. Usuario ajusta temperatura, max_tokens, modelo, etc.
5. Al generar, backend usa el provider seleccionado

## 2. Ingesta y chunking

### Extracción de secciones/títulos

- `pdfplumber` para extraer texto con metadatos de página
- Detección de títulos por heurística (font size, bold, mayúsculas, numeración)
- Fallback a texto plano por párrafo (split por `\n\n`) si no hay estructura clara

### Estrategia de chunking

- Cortar por secciones cuando existen; dentro, ventanas de ~900 tokens con solape de 120 tokens
- Usar tiktoken (encoding `cl100k_base`) para conteo de tokens
- Metadatos por chunk: `document_id`, `unit_id`, `subject_id`, `section_title`, `page_start`, `page_end`, `token_count`

### Merging de UnitDescription

- Política: **fusionar siempre** (mantener lo existente + actualizar con nuevo)
- Método: concatenar descripción previa + extracto del nuevo PDF → prompt IA para resumir y fusionar coherentemente
- Salida: nueva versión en `UnitDescriptionVersion` con `source=rag` y timestamp
- Prompt (definir en `prompts/unit_description_merge.txt`): "Fusiona la descripción existente con el nuevo contenido; mantén temas previos y agrega nuevos conceptos relevantes. Salida: descripción unificada por párrafo."

## 3. Generación de preguntas

### Prompts

- Archivo `prompts/` con templates por modo (RAG, Modelo, Mixto)
- Formato de salida: JSON con esquema validado vía Pydantic
- Definir prompts en Fase 2 según necesidad; por ahora especificar estructura de salida:
  ```json
  {
    "questions": [
      {
        "text": "...",
        "options": ["A", "B", "C", "D"],
        "answer": "B",
        "explanation": "...",
        "difficulty": 3,
        "tags": ["tag1", "tag2"]
      }
    ]
  }
  ```

### Validación

- **Obligatorio**: 4 opciones por pregunta
- Si falta alguna opción o respuesta incorrecta no está en las 4, marcar como mal formada
- Reintentar generación de preguntas mal formadas **una vez** (llamada adicional con solo las mal formadas)
- Si segundo intento falla, devolver error al usuario

### Flujo de generación

- Llamada única al LLM para generar todas las preguntas del assessment (por defecto 10)
- Validar estructura JSON y campos obligatorios
- Si hay mal formadas, extraer solo esas y reintentar en batch
- Reemplazar en el resultado final las corregidas
- Si persisten errores, fallar con mensaje claro

## 4. Tags

### Extracción automática

- Prompts específicos para extracción de conceptos desde PDFs (NER + concept extraction)
- Prompts específicos para generación desde modelo (el LLM proporciona tags como parte del JSON de preguntas)
- Definir prompts en `prompts/tag_extraction.txt` cuando sea necesario

### Gestión

- No hay límite de tags por asignatura, pero asegurar que son **conceptos clave** (no resúmenes ni frases largas)
- Normalización: convertir a slug (minúsculas, sin espacios, sin acentos) para comparación y evitar duplicados visuales
- TagAlias para sinónimos/renombres; al renombrar, crear alias del nombre previo
- Warning en UI al renombrar: "El nombre cambia pero el ID permanece; todas las relaciones se mantienen."

## 5. Atribución y source_ref

### Formato de source_ref

- **RAG**: JSON `{"chunk_ids": ["uuid1", "uuid2"], "doc_id": "uuid", "pages": [3, 4]}`
- **Modelo**: string `"model"`
- Guardar como JSONB en PostgreSQL para queries eficientes

### Relación chunks-conceptos

- Tabla `QuestionTag` enlaza pregunta con tags
- Tabla `Chunk` tiene `unit_id` y `subject_id` para trazar origen
- Permitir queries tipo: "preguntas del concepto X en la unidad Y"

## 6. Configuración

### Estrategia de cascada: .env → BD → Default

Toda configuración sigue este orden de precedencia:

1. **Variables en `.env`**: cargar al arrancar; toman precedencia absoluta
2. **AppConfig en BD**: si no existe en .env, buscar en tabla `AppConfig(key, value_json, updated_at)`
3. **Default en código**: si tampoco existe en BD, usar valor hardcodeado

```python
# Pseudocódigo
def get_config(key: str, default: Any) -> Any:
    # 1. .env
    if key in os.environ:
        return parse_env(os.environ[key])

    # 2. BD
    db_config = db.query(AppConfig).filter_by(key=key).first()
    if db_config:
        return parse_json(db_config.value_json)

    # 3. Default
    return default
```

### Separación de responsabilidades

**Solo en `.env` (secretos, no modificables en la app):**

- Credentials de base de datos (DATABASE_URL)
- API keys de proveedores (OPENAI_API_KEY, ANTHROPIC_API_KEY, etc.)
- Hashes/tokens de seguridad (JWT_SECRET, si hay)
- Ambiente (ENVIRONMENT: development | production)

**En `.env` + modificables en `AppConfig` (valores de negocio):**

- Parámetros de modelos (temperatura, max_tokens, modelo por defecto)
- Límites generales (MAX_PDF_MB, MAX_CHUNK_TOKENS, CHUNK_OVERLAP)
- Configuración de logging (LOG_LEVEL, ANONYMIZE)
- Alertas y umbrales (TOKEN_ALERT_WEEKLY_MB, etc.)
- Idiomas soportados, dificultades, modos de generación

**Flujo en la app:**

- Al arrancar: cargar todos los secretos de .env (fallar si falta alguno crítico)
- Endpoints de configuración: permitir modificar `AppConfig`, no .env
- Cambios: registrar en logs quién cambió qué

### Variables mínimas en .env

```bash
# === SECRETOS (no modificables en app, .env only) ===

# Database
DATABASE_URL=postgresql://dominia_user:secure_password@db:5432/dominia_db

# OpenAI
OPENAI_API_KEY=sk-...
OPENAI_ORG_ID=org-...  # opcional

# Ambiente
ENVIRONMENT=development  # development | production

# Path de datos
DATA_PATH=./data
LOGS_PATH=./logs

# === VALORES POR DEFECTO (modificables en AppConfig via UI) ===

# Limits
MAX_PDF_MB=10
MAX_CHUNK_TOKENS=900
CHUNK_OVERLAP=120

# LLM Configuration
OPENAI_MODEL=gpt-4o-mini
OPENAI_TEMPERATURE=0.7
OPENAI_MAX_TOKENS_RAG=2000
OPENAI_MAX_TOKENS_MODEL=1500
OPENAI_MAX_TOKENS_EXPLANATION=1000

# Logging
LOG_LEVEL=INFO  # DEBUG, INFO, WARNING, ERROR
ANONYMIZE_LOGS=false

# Alertas
TOKEN_ALERT_WEEKLY_MB=100
TOKEN_ALERT_MONTHLY_MB=500
TOKEN_ALERT_ENABLED=true

# UI defaults
DEFAULT_QUESTIONS_PER_ASSESSMENT=10
DEFAULT_DIFFICULTY=3  # 1-5
DEFAULT_MODE=mixed  # rag, model, mixed
DEFAULT_LANGUAGE=es  # es, en

# Seguridad básica
RATE_LIMIT_LLM_CALLS_PER_MINUTE=30
PDF_VALIDATION_ENABLED=true
```

### Tabla AppConfig en BD

```sql
CREATE TABLE app_config (
    key VARCHAR(255) PRIMARY KEY,
    value_json JSONB NOT NULL,
    description TEXT,
    data_type VARCHAR(50),  -- string, number, boolean, json
    updated_at TIMESTAMP DEFAULT NOW(),
    updated_by VARCHAR(100),  -- quién hizo el cambio (para auditoría)
    created_at TIMESTAMP DEFAULT NOW()
);
```

**Ejemplo de registros iniciales:**

```sql
INSERT INTO app_config VALUES
('OPENAI_MODEL', '"gpt-4o-mini"', 'Modelo OpenAI por defecto', 'string', NOW(), 'system', NOW()),
('OPENAI_TEMPERATURE', '0.7', 'Temperatura del modelo', 'number', NOW(), 'system', NOW()),
('MAX_PDF_MB', '10', 'Tamaño máximo de PDF en MB', 'number', NOW(), 'system', NOW()),
('TOKEN_ALERT_WEEKLY_MB', '100', 'Alerta semanal de tokens en MB', 'number', NOW(), 'system', NOW());
```

### Endpoints de configuración

**GET `/api/v1/config`**

- Devuelve todas las configuraciones actuales (desde cascada)
- No incluye secrets

**POST `/api/v1/config/{key}`**

- Actualiza valor en AppConfig
- Registra cambio en logs con timestamp y "updated_by"
- Valida tipo de dato antes de guardar

**GET `/api/v1/config/secrets-check`**

- Verifica que secretos críticos estén cargados (no devuelve valores)
- Útil en startup health check

## 7. Flujo de Assessment

### Parámetros por defecto

- Número de preguntas: **10**
- Modo de generación: RAG (si hay PDFs), Modelo (sin PDFs), Mixto (configurable)
- Dificultad: distribuida (ej. 3 fáciles, 4 medias, 3 difíciles) o seleccionada por usuario
- Idioma: auto-detección del navegador con fallback español → inglés

### Generación

- Una llamada al LLM con todas las preguntas
- Validar estructura JSON de respuesta
- Si hay preguntas mal formadas, extraer y reintentar **una vez** en batch
- Reemplazar preguntas corregidas; si aún hay errores, fallar con mensaje

### Parámetros LLM (desde AppConfig)

- Modelo por defecto: `gpt-4o-mini`
- Temperatura: 0.7 (balance creatividad/consistencia)
- max_tokens por modo:
  - RAG: 2000 (context + generación)
  - Modelo: 1500
  - Explicación: 1000 por pregunta

## 8. Selección de contenido para RAG

### Pool de chunks

- Si usuario elige múltiples unidades: **unificar pool** de chunks de todas las unidades seleccionadas
- Beneficio: mayor diversidad de preguntas, evita repetición si una unidad es pequeña

### Estrategia de retrieval

- `top_k` dinámico según cantidad de chunks disponibles: min(top_k_config, total_chunks / 2)
- Exponer como opción user-friendly: "Variedad de fuentes" (baja=top_k:3, media=5, alta=10)
- Activar MMR (Maximum Marginal Relevance) y diversity penalty como opciones en configuración del examen:
  - "Diversidad de preguntas: Alta / Media / Baja"

## 9. UX/UI (detalles completos en Fase 2)

### Flujo de examen

- **Multipaso**: cada pregunta en una pantalla
- Selección de respuesta: radio button (respuesta única), checkbox (respuesta múltiple) según tipo de pregunta
- Dos modos de feedback:
  1. **Inline**: usuario elige respuesta → "Siguiente" → explicación aparece debajo → "Siguiente pregunta"
  2. **Al final**: usuario elige respuesta → "Siguiente" → siguiente pregunta → al completar todas → pantalla final con nota, preguntas, respuestas y explicaciones (desplegables)
- Ambos modos terminan en la misma pantalla de resumen final

### Wireframes/mockups

- Definir en Fase 2 con descripción textual de layouts y flujos

## 10. Almacenamiento local

### Estructura de carpetas

```
./data/
  {subject_id}/
    {unit_id}/
      {document_id}.pdf
      {document_id}_metadata.json
```

### Gestión de archivos

- Al eliminar documento: **borrar PDF y metadatos**
- Sin soft-delete en archivos (solo en DB)
- Sin límite de almacenamiento total (responsabilidad del usuario)

## 11. Logging

### Arquitectura

- **Formato**: JSON estructurado (un objeto JSON por línea)
- **Destinos**:
  - Console (stdout) en desarrollo
  - Archivo `./logs/dominia.log` (rotación diaria, máximo 7 días)
  - JSON para máxima parsabilidad y filtrado

### Niveles y categorías

Combinación de nivel + categoría para filtrado granular:

```
Nivel: DEBUG | INFO | WARNING | ERROR

Categorías (key: "category"):
- system        → arranque, conexión BD, config
- ingestion     → procesamiento PDFs, chunking
- llm_calls     → llamadas a modelos IA (OpenAI, etc.)
- generation    → generación de preguntas/tags
- validation    → validación de datos
- api           → requests/responses HTTP
- db            → queries SQL, transacciones
- security      → intentos de acceso, validación
- alert         → alertas de tokens, recursos
```

### Estructura de log JSON

```json
{
  "timestamp": "2026-01-27T15:30:45.123Z",
  "level": "INFO",
  "category": "llm_calls",
  "provider": "openai",
  "action": "question_generation",
  "assessment_id": "uuid",
  "mode": "rag",
  "tokens_estimated": 2850,
  "latency_ms": 3200,
  "retry_attempt": 0,
  "status": "success",
  "message": "Generated 10 questions successfully",
  "user_context": "anonymized" | "personal",
  "error": null
}
```

### Eventos clave a loguear

**Ingestion**

- Inicio/fin de upload PDF (size, páginas)
- Inicio/fin de chunking (chunks generados, tokens totales)
- Merging de descripción de unidad (versiones fusionadas)
- Errores de extracción (PDF corrupto, sin estructura)

**LLM Calls**

- Solicitud: modelo, temperatura, max_tokens, tipo (RAG/Modelo/Mixto)
- Respuesta: tokens usados, latencia, status
- Reintentos: razón del reintento, intento N de M
- Errores: timeout, API error, respuesta mal formada

**Generation**

- Creación de assessment (parámetros, unidades seleccionadas)
- Generación de preguntas (cantidad, validación, reintentos)
- Extracción y creación de tags (conceptos identificados)
- Fallos de validación (qué campos fallaron)

**Validation**

- Validación de PDF (magic bytes, tamaño, estructura)
- Validación de JSON de LLM (campos faltantes, tipos)
- Sanitización de inputs (truncado, caracteres invalidados)

**API**

- GET/POST a endpoints sensibles (assessment, config)
- Errores HTTP (400, 500, timeouts)
- User-Agent y timestamps para trazabilidad

**Configuration**

- Cambios en AppConfig (qué variable, valor anterior → nuevo)
- Lectura de .env (clave→tipo, sin valores)
- Fallbacks activados (.env vacío → BD → default)

**Alertas**

- Consumo de tokens semanal/mensual (umbrales configurables)
- Disponibilidad de modelos/API keys (validación al arrancar)
- Errores persistentes de una categoría

### Rotación y retención

- Rotación: diaria o por tamaño (máx 100MB)
- Retención: últimos 30 días en logs/; antiguo comprimido y archivado
- Compresión: gzip automático de archivos rotados

### Filtrado en desarrollo

Ejemplos de queries útiles sobre logs JSON:

```bash
# Todas las llamadas OpenAI fallidas
grep -E '"provider":"openai".*"status":"error"' logs/dominia.log

# Preguntas generadas ayer
grep -E '"category":"generation".*"action":"question_generation"' logs/dominia.log | grep "2026-01-26"

# Latencias altas
grep -E '"latency_ms":[0-9]{5,}' logs/dominia.log

# Alertas de tokens
grep -E '"category":"alert"' logs/dominia.log
```

## 12. Testing y validación

### Validación de preguntas

- Esquema Pydantic con validadores:
  - 4 opciones obligatorias
  - `answer` debe estar en el rango A-D
  - `difficulty` entre 1 y 5
  - `explanation` no vacía
  - `tags` lista no vacía

### Casos de prueba (unitarios)

- Chunking: PDF con/sin estructura, solape correcto
- Extracción de tags: deduplicación, normalización
- Generación de preguntas: validación de JSON, reintentos
- Atribución: source_ref correcto según modo

### Criterios de aceptación (integración)

- PDF → chunks → embeddings → assessment → preguntas válidas → respuestas guardadas

## 13. Versionado y migraciones

### Versión inicial

- v0.1.0 (MVP Fase 1 - Definición)
- v0.2.0 (MVP Fase 2 - Implementación)

### Migraciones de DB

- Alembic para migraciones de schema
- En desarrollo: OK resetear BD si es necesario
- Futuro (post-MVP): sistema de migraciones automáticas con backup previo

### Compatibilidad

- Documentar breaking changes en CHANGELOG.md
- Plan de migración de datos para Fase 2+

## 14. Seguridad

### Validación de API keys

- Al arrancar, hacer call de prueba (ej. `openai.models.list()`)
- Si falla, mostrar error claro en logs y deshabilitar generación de exámenes
- Endpoint de health check: `GET /api/v1/health` devuelve status de DB, LLM, storage

### Validación de PDFs

- **Magic bytes**: verificar que archivo comience con PDF signature (`%PDF-`)
- **Tamaño**: rechazar si > MAX_PDF_MB
- **Estructura**: intentar abrir con pdfplumber; si falla, registrar WARNING y permitir fallback a texto plano
- **Sanitización de filename**: remover caracteres especiales, límite 255 chars

### Sanitización de inputs

- **Nombres de asignaturas/unidades/tags**:
  - Longitud: 1-255 caracteres
  - Caracteres: alfanuméricos, espacios, guiones, acentos permitidos
  - Escapar SQL/HTML caracteres especiales
- **Prompts de usuario**:
  - Longitud máxima: 500 caracteres
  - Escapar caracteres especiales antes de pasar al LLM
  - Log del prompt limpio (sin datos sensibles)

- **JSON validation**: Pydantic para schemas, rechazar si no coincide estructura esperada

### Headers de seguridad

- Configurar CORS: origen permitido = frontend (localhost:5173 en dev, dominio en prod)
- Headers de respuesta:
  ```
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  X-XSS-Protection: 1; mode=block
  Strict-Transport-Security: max-age=31536000 (solo HTTPS en prod)
  ```

### Rate limiting

- Opcional, configurable en `.env`:
  - Máximo N llamadas al LLM por minuto (default: 30)
  - Si se alcanza, responder con 429 "Too Many Requests"
  - Loguear como WARNING cuando se activa rate limit

### Acceso a archivos

- PDFs almacenados en `./data/{subject_id}/{unit_id}/` sin acceso directo HTTP
- Solo acceso via `/api/v1/documents/{id}/chunks` → busca en BD
- No permitir path traversal (validar que IDs sean UUIDs válidos)

### Secretos en logs

- **Nunca loguear**:
  - API keys completas (loguear solo primeros 4 chars: `sk-****`)
  - Contraseñas
  - DATABASE_URL completa
  - Contenido completo de prompts del usuario

- **Si ANONYMIZE_LOGS=true**:
  - Reemplazar nombre de asignaturas/unidades con hashes
  - No incluir contenido de PDFs en logs
  - IDs siguen siendo UUID (necesarios para debuggeo)

## 15. Monitoreo y Alertas

### Alertas de consumo de tokens

**Tabla de tracking:**

```sql
CREATE TABLE token_usage (
    id UUID PRIMARY KEY,
    provider VARCHAR(50),  -- openai, anthropic, etc.
    model VARCHAR(100),
    tokens_input INT,
    tokens_output INT,
    tokens_total INT,
    cost_usd DECIMAL(10, 6),
    created_at TIMESTAMP,
    assessment_id UUID,  -- para trazabilidad

    FOREIGN KEY (assessment_id) REFERENCES assessment(id)
);
```

**Agregaciones (en AppConfig o cálculo en runtime):**

- Semanal: SUM(tokens_total) WHERE created_at >= NOW() - INTERVAL 7 days
- Mensual: SUM(tokens_total) WHERE created_at >= NOW() - INTERVAL 30 days
- Por modelo: agrupar por `provider` + `model`

**Lógica de alerta:**

```python
def check_token_alerts():
    weekly_usage = get_token_usage(period="weekly")
    monthly_usage = get_token_usage(period="monthly")

    weekly_threshold = config.get("TOKEN_ALERT_WEEKLY_MB", 100)
    monthly_threshold = config.get("TOKEN_ALERT_MONTHLY_MB", 500)

    if weekly_usage > weekly_threshold:
        log(level="WARNING", category="alert",
            message=f"Weekly token usage: {weekly_usage}MB (threshold: {weekly_threshold}MB)")

    if monthly_usage > monthly_threshold:
        log(level="WARNING", category="alert",
            message=f"Monthly token usage: {monthly_usage}MB (threshold: {monthly_threshold}MB)")
```

**Endpoint de métricas:**

- `GET /api/v1/metrics/tokens`: devuelve uso semanal, mensual, por modelo
- `GET /api/v1/metrics/health`: status de BD, LLM, almacenamiento

### Logging de alertas

Eventos que generan log.category="alert":

- Consumo de tokens supera umbral semanal/mensual
- API key de LLM expira o falla validación
- Espacio en disco bajo (< 100MB disponible)
- Error persistente de BD (N intentos fallidos consecutivos)
- Tasa de error en generación de preguntas > 20%

## 16. Estructura de .env.example

```bash
# ========================================
# DOMINIA - MVP FASE 1 - CONFIGURACIÓN
# ========================================

# === SECRETOS (NO MODIFICAR EN APP) ===

# Base de datos
DATABASE_URL=postgresql://dominia_user:your_secure_password_here@localhost:5432/dominia_db

# Modelos de IA
OPENAI_API_KEY=sk-your-key-here
OPENAI_ORG_ID=  # opcional

# Seguridad
ENVIRONMENT=development

# === PATHS ===

DATA_PATH=./data
LOGS_PATH=./logs

# === LÍMITES Y CONFIGURACIÓN LLM (modificables via UI) ===

# PDF y chunking
MAX_PDF_MB=10
MAX_CHUNK_TOKENS=900
CHUNK_OVERLAP=120

# Modelo OpenAI (valores iniciales)
OPENAI_MODEL=gpt-4o-mini
OPENAI_TEMPERATURE=0.7
OPENAI_MAX_TOKENS_RAG=2000
OPENAI_MAX_TOKENS_MODEL=1500
OPENAI_MAX_TOKENS_EXPLANATION=1000

# === LOGGING Y DEBUG ===

LOG_LEVEL=INFO
ANONYMIZE_LOGS=false

# === ALERTAS ===

TOKEN_ALERT_ENABLED=true
TOKEN_ALERT_WEEKLY_MB=100
TOKEN_ALERT_MONTHLY_MB=500

# === UI DEFAULTS ===

DEFAULT_QUESTIONS_PER_ASSESSMENT=10
DEFAULT_DIFFICULTY=3
DEFAULT_MODE=mixed
DEFAULT_LANGUAGE=es

# === SEGURIDAD ===

RATE_LIMIT_LLM_CALLS_PER_MINUTE=30
PDF_VALIDATION_ENABLED=true

# === DESARROLLO ===

DEBUG=false
RELOAD=true  # recargar en cambios
```

## Decisiones diferidas a Fase 2

- Prompts específicos (crear según necesidad)
- Wireframes/mockups detallados de UI
- Refinamiento de algoritmos de retrieval (MMR, diversity)
- Repetición espaciada y skill scores
- Dashboard avanzado de analíticas
- Sistema de migraciones robusto

---

**Estado**: Definición completa. Fase 1 cerrada sin ambigüedades. Fase 2 = implementación.
