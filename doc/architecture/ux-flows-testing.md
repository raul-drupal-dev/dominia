# Dominia - Flujos UX, Testing y Versionado

## 1. Flujos UX

### 1.1 Home (Dashboard de asignaturas)

**Layout**: Grid de cards mobile-first

**Elementos:**

- **Primera card**: Botón `+` para agregar nueva asignatura (estilo flat-neon, destacado)
- **Cards de asignaturas**:
  - Nombre de la asignatura
  - Icono y color característico
  - Estadística de conocimiento (0% inicial, cálculo TBD en Fase 2)
  - Última nota obtenida (si existe examen previo)

**Header:**

- Título "DominiA"
- Icono de configuración (⚙️) que abre página de configuración

**Acciones:**

- Click en card de asignatura → Página de detalle de asignatura
- Click en `+` → Modal/página para crear nueva asignatura (nombre, color, icono)

**Búsqueda** (nice-to-have):

- Barra de búsqueda sobre contenido de PDFs y preguntas (solo si es fácil implementar)
- Filtrado en tiempo real del grid

---

### 1.2 Página de Asignatura

**Secciones:**

1. **Header**
   - Nombre, color e icono
   - Botón "Crear Examen" (destacado)
   - Botón "PDFs/Recursos" con contador (ej: "📄 12 recursos")

2. **Dashboard interno**
   - Gráfico básico de progreso (nota promedio, % aciertos)
   - Mapa de calor de tags (conocimiento por concepto)

3. **Tabla de exámenes realizados**
   - Columnas: Fecha, Unidades, # Preguntas, Nota, Modo (RAG/Modelo/Mixto), Duración
   - Filtros: por fecha, modo, unidad
   - Click en fila → Detalle del examen

4. **Lista de unidades**
   - Cards/lista con nombre, descripción breve, # documentos
   - Acción: agregar/editar unidad

---

### 1.3 Creación de Examen

**Trigger**: Botón "Crear Examen" desde página de asignatura (asignatura ya seleccionada)

**Flujo multipaso:**

#### Paso 1: Selección de unidades

- Grid/lista de checkboxes con unidades disponibles
- Indicador: "Selecciona al menos 1 unidad"
- Botón "Siguiente"

#### Paso 2: Configuración de parámetros

- **Número de preguntas** (default: 10)
- **Dificultad** (1-5, slider o select)
- **Modo de origen**:
  - RAG (si hay PDFs)
  - Modelo (siempre disponible)
  - Mixto (slider % RAG vs Modelo)
  - Deshabilitar RAG con mensaje si no hay documentos
- **Provider LLM**: Select dinámico con providers activos
  - Cada provider puede tener configuración específica (temperatura, max_tokens, etc.) en expandible
- **Idioma**: Auto-detect (default: español) o manual (es/en)
- **Límite de tiempo**: Switch ON/OFF + input minutos (si activado)
- **Modo de feedback**:
  - Inline (explicación después de cada pregunta)
  - Al final (todas las explicaciones al terminar)
- Botón "Generar Examen"

#### Paso 3: Generación (pantalla de loading)

- **Animación bonita** (spinner, progress bar)
- **Estados visibles**:
  1. "Enviando al LLM..." (2-5s)
  2. "Validando respuestas..." (1-2s)
  3. "Rectificando preguntas mal formadas..." (si aplica, 2-5s)
  4. "¡Listo! Cargando examen..." (1s)
- Si falla: mensaje de error claro + botón "Reintentar"

**Cancelar**: Botón disponible en cualquier paso; si cancela, se pierde todo (sin borrador)

---

### 1.4 Durante el Examen

**Layout:**

- **Header fijo**:
  - Indicador de progreso: "Pregunta 3 de 10"
  - Timer (si configurado):
    - Verde: > 20% tiempo restante
    - Naranja: 10-20% tiempo restante
    - Rojo: < 10% tiempo restante

- **Cuerpo**:
  - Texto de la pregunta
  - 4 opciones (A/B/C/D) como radio buttons
  - Sin botón "Siguiente" visible inicialmente

**Navegación:**

- **Solo hacia adelante**: no hay botón "Anterior"
- Al hacer click en una opción:
  - **Si modo INLINE (feedback inmediato)**:
    1. Se deshabilitan el resto de opciones
    2. Opción seleccionada:
       - Si **CORRECTA** → envoltorio VERDE, dentro explicación de por qué es correcta
       - Si **INCORRECTA** → envoltorio ROJO con ✗, explicación de por qué NO es correcta, más abajo la opción CORRECTA en VERDE con su explicación
    3. Botón "Siguiente Pregunta" aparece debajo para que usuario pueda leer y continuar
    4. Click en "Siguiente" → próxima pregunta
  - **Si modo AL FINAL (sin feedback)**:
    1. Se deshabilitan el resto de opciones
    2. Opción se marca como seleccionada (sin mostrar si es correcta o incorrecta)
    3. Automáticamente pasa a siguiente pregunta después de ~1s
    4. En última pregunta: botón "Ir a Resumen" en lugar de auto-avanzar

**Fin del examen:**

- Al responder última pregunta → pantalla de resumen final con tabla y análisis

---

### 1.5 Resumen Final del Examen

**Estructura de la página:**

#### 1. Resumen rápido (header)

- Nota final (ej: "8/10 - 80%")
- Tiempo total (si había límite)
- Modo utilizado (RAG/Modelo/Mixto)

#### 2. Tabla de preguntas (Falladas vs Acertadas)

**Tabla con columnas:**

- # Pregunta (ej: "3 de 10")
- Texto de la pregunta (resumido o completo)
- Respuesta del usuario (con indicador ✓ para correcta, ✗ para incorrecta)
- Respuesta correcta (solo si falló)
- Filtros/pestañas: "Todas", "Falladas", "Acertadas"

**Al hacer click en una fila:**

- Expandible con:
  - Explicación detallada
  - Atribución de fuente (doc/página si RAG, "modelo" si Modelo)
  - Tags asociados

#### 3. Análisis LLM del desempeño (TBD)

**Sección con análisis generado por LLM:**

- Resumen de cómo fue el examen (puntos débiles, fortalezas)
- Conceptos que fallaste y por qué
- Qué temas deberías repasar más
- Recomendaciones personalizadas

**NOTA**: Implementación específica a detallarse en Fase 2. Por ahora:

- Estructura: tabla → análisis
- Análisis usa LLM para generar insights
- Mantener flexible para agregar más datos (ej: mapa de calor de tags)

**Acciones:**

- Botón "Hacer Otro Examen"
- Botón "Volver a Asignatura"
- Botón "Descargar Resultados" (opcional)

---

### 1.6 Gestión de PDFs/Recursos

**Trigger**: Botón "PDFs/Recursos" desde página de asignatura

**Pantalla:**

- **Header**:
  - Título "Recursos de [Asignatura]"
  - Contador total de recursos
  - Botón "Subir PDF" (abre modal drag & drop)

- **Tabla de recursos**:
  - Columnas: Título, Unidad, Tamaño, Páginas, Tags, Chunks, Fecha subida
  - Acción por fila:
    - Ver PDF (abre en modal/nueva pestaña)
    - Eliminar (con confirmación)
    - Ver chunks extraídos (expandible inline)

**Subida de PDFs:**

- **Opción 1**: Click en "Subir PDF" → modal con drag & drop zone
- **Opción 2**: Drag & drop directamente sobre la tabla → sube automáticamente

**Loading de procesamiento:**

- Animación bonita con pasos:
  1. "Subiendo archivo..." (progress bar)
  2. "Extrayendo texto..." (1-5s)
  3. "Generando chunks..." (2-10s)
  4. "Extrayendo tags..." (3-8s)
  5. "Fusionando descripción de unidad..." (2-5s)
  6. "¡Listo!" → actualiza tabla con nuevo recurso

**Auto-generación de descripción de unidad:**

- Siempre fusionar con descripción existente (manual o de otros PDFs)
- Respetar contenido previo (no sobrescribir, sino enriquecer)

---

### 1.7 Configuración de la App

**Secciones:**

1. **Módulos disponibles**
   - Lista de módulos detectados en `modules/`
   - Información: Nombre, Descripción, Versión (desde .yml)
   - Switch: Habilitar/Deshabilitar
   - Solo módulos habilitados aparecen en select de providers

2. **Configuración general**
   - Límites (MAX_PDF_MB, MAX_CHUNK_TOKENS, etc.)
   - Logging (LOG_LEVEL, ANONYMIZE_LOGS)
   - Alertas (TOKEN_ALERT_WEEKLY_MB, etc.)
   - Idioma por defecto

3. **Configuración de providers**
   - Tabs por cada provider habilitado
   - Parámetros específicos: temperatura, max_tokens, modelo
   - Validación de API keys (botón "Probar conexión")

---

## 2. Testing

### 2.1 Estrategia

**Arquitectura modular:**

- **Core**: funcionalidad base (servicios, schemas, interfaces)
- **Modules**: funcionalidades enchufables (OpenAI, Anthropic, storage, etc.)
- **Tests**: solo ejecutar tests del core + módulos activos

### 2.2 Tipos de tests

#### Tests unitarios (Core)

- `tests/core/test_chunking.py`: cortar por secciones, solape, tokens
- `tests/core/test_validation.py`: schemas Pydantic, preguntas mal formadas
- `tests/core/test_tagging.py`: deduplicación, normalización
- `tests/core/test_config.py`: cascada .env → BD → default

#### Tests unitarios (Módulos)

Cada módulo tiene su carpeta `tests/` opcional:

- `modules/openai/tests/test_provider.py`: mock de respuestas, contratos
- `modules/anthropic/tests/test_provider.py`: (futuro)

#### Tests de integración

- `tests/integration/test_ingestion_flow.py`: PDF → chunks → embeddings → BD
- `tests/integration/test_assessment_flow.py`: crear assessment → preguntas → respuestas
- `tests/integration/test_config_cascade.py`: .env override BD override default

#### Tests E2E (frontend)

- `frontend/tests/e2e/test_assessment_creation.py`: flujo completo desde UI
- `frontend/tests/e2e/test_pdf_upload.py`: drag & drop → procesamiento → tabla actualizada

### 2.3 Cobertura objetivo

- **Core**: 80% mínimo (crítico)
- **Módulos**: 70% mínimo (cada módulo independiente)
- **Integración**: casos principales cubiertos (happy path + errores comunes)

### 2.4 Herramientas

**Backend:**

- `pytest` para runner
- `pytest-cov` para cobertura
- `pytest-mock` para mocks
- `pytest-asyncio` para async tests

**Frontend:**

- `Vitest` para unit tests
- `Cypress` o `Playwright` para E2E

### 2.5 Mock de LLM

**Estrategia:**

- Crear fixtures con respuestas esperadas en `tests/fixtures/llm_responses.json`
- Cada módulo LLM debe adaptar su respuesta al schema del core
- Mock siempre en tests unitarios; tests reales opcionales en CI/CD

**Ejemplo de mock:**

```python
# tests/fixtures/llm_responses.json
{
  "question_generation_rag": {
    "questions": [
      {
        "text": "¿Cuál es la capital de Francia?",
        "options": ["Madrid", "París", "Londres", "Berlín"],
        "answer": "B",
        "explanation": "París es la capital de Francia desde...",
        "difficulty": 2,
        "tags": ["geografía", "europa"]
      }
    ]
  }
}
```

### 2.6 Ejecución de tests

```bash
# Solo core
pytest tests/core --cov=app/core

# Core + módulos activos (detectar automáticamente)
pytest tests/core tests/modules/openai --cov=app

# Integración
pytest tests/integration

# E2E
npm run test:e2e  # (frontend)
```

### 2.7 CI/CD (opcional Fase 2)

- GitHub Actions para ejecutar tests en cada push/PR
- Reportes de cobertura con Codecov
- Fallar build si cobertura < 70%

---

## 3. Versionado

### 3.1 Semantic Versioning

Formato: `MAJOR.MINOR.PATCH`

- **v0.1.0**: Fase 1 - Definición completa (documentación)
- **v0.2.0**: Fase 2 - Implementación básica (core funcional, OpenAI module)
- **v0.3.0**: Fase 2+ - Features adicionales (tags avanzados, analytics)
- **v1.0.0**: MVP completo y estable

**Incremento:**

- **MAJOR**: cambios incompatibles con versión anterior (breaking changes)
- **MINOR**: nuevas funcionalidades compatibles hacia atrás
- **PATCH**: bug fixes y mejoras menores

### 3.2 CHANGELOG.md

Formato inspirado en [Keep a Changelog](https://keepachangelog.com/):

```markdown
# Changelog

## [Unreleased]

### Added

- Nueva feature X

## [0.2.0] - 2026-02-15

### Added

- Módulo OpenAI funcional
- Ingesta de PDFs con chunking
- Generación de preguntas en modo RAG/Modelo/Mixto
- UI mobile-first con React 19 + Vite

### Changed

- Migración de estructura de carpetas a arquitectura modular

### Fixed

- Bug en validación de preguntas con caracteres especiales

## [0.1.0] - 2026-01-27

### Added

- Documentación completa de arquitectura
- Modelo de datos con PostgreSQL + pgvector
- Especificación de .env, logging y seguridad
- Flujos UX y estrategia de testing
```

### 3.3 Migraciones de base de datos

**Estrategia tipo Drupal:**

- Sistema de migraciones automáticas con Alembic
- Cada versión tiene script de migración en `alembic/versions/`
- Al arrancar, verificar versión actual vs target y ejecutar migraciones pendientes

**Flujo:**

1. Developer crea nueva migración: `alembic revision -m "add_token_usage_table"`
2. Script genera en `alembic/versions/xxxx_add_token_usage_table.py`
3. Al desplegar, backend ejecuta: `alembic upgrade head`
4. Si falla, rollback: `alembic downgrade -1`

**Backup automático:**

- Script pre-migración: dump de BD → `backups/db_pre_v0.3.0.sql`
- Retener últimos 5 backups

### 3.4 Git Workflow

**Branches:**

- `main`: producción estable (solo merges desde dev)
- `dev`: desarrollo activo (branch principal de trabajo)
- `feature/*`: features específicas (mergeadas a dev)

**Workflow:**

1. Crear feature branch: `git checkout -b feature/openai-module dev`
2. Desarrollar y commitear: `git commit -m "feat: implement OpenAI provider"`
3. Push y PR: `git push origin feature/openai-module` → crear PR a `dev`
4. Review + merge a `dev`
5. Cuando `dev` está estable → PR a `main` + tag de versión

**Tags:**

- Crear tag por cada versión: `git tag -a v0.2.0 -m "Release v0.2.0"`
- Push tags: `git push origin --tags`
- GitHub Releases automático desde tags

### 3.5 Convenciones de commits

Inspirado en [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: nueva funcionalidad
fix: corrección de bug
docs: cambios en documentación
style: formato, espacios (no afecta funcionalidad)
refactor: refactorización sin cambiar comportamiento
test: agregar o modificar tests
chore: tareas de mantenimiento (deps, config)
```

**Ejemplos:**

```
feat(openai): implement question generation in RAG mode
fix(chunking): correct token overlap calculation
docs(readme): update installation instructions
test(core): add unit tests for validation module
```

### 3.6 Documentación de breaking changes

En cada release con breaking changes:

1. **CHANGELOG.md**: sección `### BREAKING CHANGES`
2. **MIGRATION.md**: guía paso a paso de upgrade
3. **GitHub Release notes**: destacar cambios incompatibles

**Ejemplo:**

```markdown
## BREAKING CHANGES in v1.0.0

- La tabla `AppConfig` ahora requiere columna `data_type`
- Las API keys deben estar hasheadas en .env

### Migración desde v0.3.0:

1. Backup de BD: `pg_dump dominia > backup.sql`
2. Ejecutar migración: `alembic upgrade head`
3. Actualizar .env con nuevas variables (ver .env.example)
4. Reiniciar contenedores: `docker-compose up -d`
```

---

## 4. Decisiones diferidas a Fase 2+

- Cálculo de estadística de conocimiento por asignatura (algoritmo TBD)
- Búsqueda full-text sobre PDFs y preguntas
- Dashboard avanzado con analytics (mapa de calor de tags)
- CI/CD completo con GitHub Actions
- Sistema de notificaciones/alertas en UI
- Multi-idioma completo (i18n)

---

**Estado**: H4 completado. Fase 1 cerrada.
