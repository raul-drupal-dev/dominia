# Dominia - Control de Fases y Sprints

Este archivo centraliza las fases de construccion del MVP y enlaza los sprints/detalles.

## Fases del MVP

- Fase 1 (✅ Completada): Definición técnica completa del proyecto sin ambigüedades. Especificación completa.
- Fase 2 (⏳ En Curso): Implementación del backend (FastAPI), ingesta, RAG y generación de exámenes.
  - Sprint 2: Ingesta de PDFs y embeddings
  - Sprint 3: Módulo OpenAI y generación de preguntas
- Fase 3 (🔄 Próxima): Implementación del frontend (React + Vite), UX, dashboard y configuración.
  - Sprint 4: Frontend completo y flujo de exámenes
- Fase 4 (🔄 Próxima): Testing, hardening, empaquetado Docker y documentación de usuario.

## Detalle de Fases y Sprints

### Fase 1 - Definición y Especificación

- [phase-1.md](phase-1.md) - Especificación completa del MVP
- [phase-1-review.md](phase-1-review.md) - Checklist y validaciones

**Estado**: ✅ COMPLETADA (27/01/2026)

### Fase 2 - Implementación Backend

- [phase-2.md](phase-2.md) - Documentación de Fase 2 (Sprints 1 y 2)
  - Sprint 1: Infraestructura y Core ✅ COMPLETADO
  - Sprint 2: Ingesta de PDFs ✅ COMPLETADO
- [phase-2.md#sprint-3-módulo-openai-y-generación-semana-5-6](phase-2.md#sprint-3-módulo-openai-y-generación-semana-5-6) - Documentación de Sprint 3 (Módulo OpenAI)
  - Sprint 3: Módulo OpenAI y generación ⏳ POR INICIAR

### Fase 3 - Implementación Frontend (Próxima)

- [phase-4.md](phase-4.md) - Documentación de Sprint 4 (Frontend)
  - Sprint 4: Frontend completo 🔄 PLANIFICADO

---

## Estado Actual

**Fase 2 - Sprint 3**: Módulo OpenAI y Generación de Preguntas

Próximo paso: Implementar `LLMProvider`, módulo OpenAI y endpoints de generación de assessments.
