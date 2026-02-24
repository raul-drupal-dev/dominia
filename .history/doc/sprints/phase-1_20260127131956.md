# Fase 1 - Definición completa del MVP

## Objetivo

Cerrar la definición técnica completa del MVP sin ambigüedades ni gaps: arquitectura, stack, modelo de datos, flujos, configuración, seguridad y criterios de aceptación. Esta fase NO incluye implementación; el desarrollo arranca en Fase 2.

## Alcance

- Infra: contenedor unico (docker-compose/make), configuracion por .env minima (clave modelo obligatoria, idioma, limite paginas PDF/10MB configurable, ruta de datos). Sin clave de modelo, el sistema no opera.
- Modelos: arquitectura modular de proveedores; incluir clase OpenAI; deteccion automatica de proveedores disponibles; configuracion (temperatura, max_tokens, modelo) expuesta via UI y .env.
- Estructura: Asignatura > Unidades > Documentos (PDFs/texto). Cada unidad tiene descripcion (temario/contenido) generada por IA al procesar PDFs o creada/editada manualmente; merging cuando se agregan nuevos documentos.
- Ingesta: subida de PDF/texto a una unidad, limite por defecto 10MB (configurable). Limpieza basica, chunking hibrido: cortar por secciones/titulos cuando existan y, dentro, ventanas de ~900 tokens con solape ~120 para preservar contexto. Metadatos de pagina/jerarquia, almacenamiento local.
- Modos de generacion examen: (a) RAG (desde PDFs de la unidad), (b) Modelo (conocimiento propio del IA), (c) Mixto (porcentaje configurable de cada uno). Cada modo habilitado segun si hay PDFs cargados (RAG deshabilitado con mensaje si no hay documentos).
- Generacion examen: UI mobile-first. Home como grid de asignaturas (cards); dentro de cada asignatura, tablero con grafico basico de progreso, lista de examenes realizados (fecha, preguntas, nota, origen RAG/Modelo), acceso a detalle de examen (preguntas, respuestas, explicaciones con atribuciones de fuente). Flujo de configuracion: elegir unidades, dificultad, modo de origen (RAG/Modelo/Mixto + %), modelo, prompt adicional, idioma (auto-detec navegador -> es; si no, en), limite de tiempo opcional, modo de explicacion (inmediata/final). Preguntas tipo A/B/C/D con opciones barajadas.
- Tags: generacion y gestion de tags por asignatura (UUID estables, nombres editables). Extraccion automatica desde PDFs y desde el modelo; edicion/creacion/eliminacion manual. Uso de tags para clasificar preguntas y filtrar examenes.
- Persistencia: guardar assessments, preguntas generadas, respuestas del usuario y explicaciones; marcar fuente por pregunta (rag_document_id + seccion | modelo). IDs internas con UUID para documentos, asignaturas, unidades, examenes, preguntas. Base por defecto Postgres con pgvector; alternativa SQLite local si se desea (sin vector).

## Fuera de alcance

- Dashboard avanzado de dominio y retencion (solo graficos basicos por asignatura en fase 1).
- Roles adicionales, proctoring o integraciones externas.
- Repeticion espaciada y score avanzado (llegan en fase 2).
- Refinamiento automatico de descripcion de unidades via machine learning (iteracion manual y re-generacion en Fase 2).

## Entregables

- Documento de arquitectura completo: modelo de datos, relaciones, tipos.
- Documento de detalles de implementación: stack tecnológico, chunking, prompts, validación, configuración, seguridad, logging, testing.
- Especificación de .env con variables mínimas y valores por defecto.
- Definición de estructura de carpetas de datos y almacenamiento.
- Especificación de flujos UX (multipaso, feedback inline/final).
- Criterios de validación de preguntas y tags.
- Plan de logging y eventos a registrar.
- Esquema inicial de tablas con tipos y relaciones (Postgres).

## Criterios de aceptacion

- Todas las decisiones técnicas documentadas sin ambigüedades en `doc/architecture/`.
- Modelo de datos completo con tipos, relaciones y constraints definidos.
- Stack tecnológico especificado con versiones (Python 3.14, PostgreSQL 13, React 19 + Vite 6).
- Estrategia de chunking, merging y tagging documentada con algoritmos y políticas claras.
- Formato de source_ref, validación de preguntas y flujo de reintentos definidos.
- Variables .env vs configuración en DB claramente separadas.
- Flujos UX (multipaso, inline/final) descritos textualmente.
- Plan de logging, seguridad y testing especificado.
- Sin código implementado; solo documentación de diseño.

## Riesgos y mitigaciones

- Latencia/costo de modelo: permitir ajustar `max_tokens` y temperatura en .env; elegir modelo base (p.ej. gpt-4o-mini) y documentar. Limites estrictos en modo Modelo (ej. max_tokens=500) para evitar respuestas largas.
- PDFs ruidosos: fallback a texto plano si no hay estructura clara; limite de paginas/MB configurable.
- Portabilidad: usar dependencias ligeras; documentar requisitos minimos.
- Vector store: con Postgres usar pgvector; si se usa SQLite, ingesta se limita a busquedas por texto/keyword (documentarlo).
- Arquitectura de carpetas: asignatura/unidad/documento en disco; mantener metadatos con UUID para no depender solo de nombres.
- Descripcion de unidad: merging de nuevos documentos puede generar descripciones inconsistentes; usar IA para resumir y fusionar iterativamente (documentar proceso).
- Atribucion: garantizar que feedback en modo RAG cita doc/pagina y en modo Modelo dice "fuente: modelo"; en mixto, indicar origen de cada respuesta.
- Tags: riesgo de proliferacion/duplicados; mitigar con normalizacion, sugerencias de fusion, y TagAlias para sinónimos/renombres.

## Hitos sugeridos

- H1: Documento de arquitectura (modelo de datos, relaciones, tipos). ✅ **COMPLETADO** ([data-model.md](../architecture/data-model.md))
- H2: Documento de detalles de implementación (stack, chunking, prompts, validación, configuración). ✅ **COMPLETADO** ([implementation-details.md](../architecture/implementation-details.md))
- H3: Especificación de .env, estructura de datos, logging y seguridad. ✅ **COMPLETADO** ([implementation-details.md](../architecture/implementation-details.md))
- H4: Definición de flujos UX, criterios de testing y plan de versionado. ✅ **COMPLETADO** ([ux-flows-testing.md](../architecture/ux-flows-testing.md))
- H5: Revisión final de documentación y cierre de gaps pendientes. ✅ **COMPLETADO** ([phase-1-review.md](phase-1-review.md))

---

## Estado Final

**FASE 1 CERRADA** ✅  
Fecha: 27 de enero de 2026  
Todos los hitos completados sin ambigüedades.  
Listo para Fase 2 - Implementación.
