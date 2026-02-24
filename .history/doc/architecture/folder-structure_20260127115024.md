# Dominia - Arquitectura de Carpetas

## Estructura del proyecto

```
DominiA/
├── backend/                    # FastAPI application
│   ├── app/
│   │   ├── api/               # API routes
│   │   │   ├── v1/
│   │   │   │   ├── subjects.py
│   │   │   │   ├── units.py
│   │   │   │   ├── documents.py
│   │   │   │   ├── assessments.py
│   │   │   │   ├── tags.py
│   │   │   │   └── config.py
│   │   │   └── deps.py        # Dependencies
│   │   ├── core/
│   │   │   ├── config.py      # Settings from .env
│   │   │   ├── security.py    # Validation, sanitization
│   │   │   └── logging.py     # Logging setup
│   │   ├── db/
│   │   │   ├── base.py
│   │   │   ├── session.py
│   │   │   └── models/        # SQLAlchemy models
│   │   ├── schemas/           # Pydantic schemas
│   │   ├── services/
│   │   │   ├── ingestion.py   # PDF processing
│   │   │   ├── chunking.py
│   │   │   ├── embedding.py
│   │   │   ├── generation.py  # Question generation
│   │   │   ├── tagging.py
│   │   │   └── models/        # AI model providers
│   │   │       ├── base.py
│   │   │       └── openai.py
│   │   ├── prompts/           # Prompt templates
│   │   │   ├── question_rag.txt
│   │   │   ├── question_model.txt
│   │   │   ├── question_mixed.txt
│   │   │   ├── unit_description_merge.txt
│   │   │   └── tag_extraction.txt
│   │   └── main.py
│   ├── alembic/               # DB migrations
│   ├── tests/
│   ├── Dockerfile
│   └── requirements.txt
│
├── frontend/                  # React + Vite application
│   ├── src/
│   │   ├── pages/            # React Router pages
│   │   │   ├── Home.tsx      # Home (subjects grid)
│   │   │   ├── SubjectDashboard.tsx
│   │   │   ├── Units.tsx
│   │   │   ├── Assessment.tsx
│   │   │   └── Tags.tsx
│   │   ├── components/
│   │   ├── lib/
│   │   │   ├── api.ts        # API client (axios)
│   │   │   └── utils.ts
│   │   ├── styles/
│   │   ├── App.tsx           # Router setup
│   │   └── main.tsx          # Entry point
│   ├── public/
│   ├── index.html
│   ├── vite.config.ts
│   ├── Dockerfile
│   └── package.json
│
├── data/                      # Local storage (mounted volume)
│   └── {subject_id}/
│       └── {unit_id}/
│           └── {document_id}.pdf
│
├── logs/                      # Application logs
│   └── dominia.log
│
├── doc/                       # Documentation
│   ├── general/
│   ├── architecture/
│   ├── design/
│   ├── dev/
│   └── sprints/
│
├── docker-compose.yml
├── Makefile
├── .env.example
└── README.md
```

## Flujo de datos

1. **Ingesta**: Usuario sube PDF → backend `/api/v1/documents` → guarda en `data/{subject_id}/{unit_id}/` → procesa con `services/ingestion.py` → genera chunks con `services/chunking.py` → calcula embeddings con `services/embedding.py` → guarda en DB (Chunk table con pgvector).

2. **Generación de descripción de unidad**: Al agregar documento → extrae conceptos → fusiona con descripción existente usando prompt → guarda nueva versión en `UnitDescriptionVersion`.

3. **Extracción de tags**: Durante ingesta → extrae conceptos clave con prompt → normaliza y deduplicar → guarda en `Tag` table → relaciona con chunks/documentos.

4. **Generación de examen**: Usuario configura assessment → selecciona unidades, modo (RAG/Modelo/Mixto), dificultad, idioma → backend llama a `services/generation.py` → retrieval de chunks relevantes (si RAG) → construye prompt → llama al LLM → valida JSON de respuesta → reintenta mal formadas → guarda en `Assessment` y `Question`.

5. **Respuesta de usuario**: Usuario responde pregunta → frontend envía a `/api/v1/assessments/{id}/responses` → backend valida y guarda en `Response` → calcula si es correcta → asocia tags con `QuestionTag`.

6. **Dashboard**: Frontend consulta `/api/v1/subjects/{id}/stats` → backend agrega datos de `Response` + `QuestionTag` → devuelve % acierto por tag, unidad, examen.

## Decisiones clave

- Backend y frontend en contenedores separados, orquestados por docker-compose.
- PostgreSQL con pgvector en contenedor propio.
- Volumen `data/` compartido para persistencia de PDFs.
- Logs en volumen `logs/` para acceso externo.
- Migraciones con Alembic; ejecutar en startup del backend.
