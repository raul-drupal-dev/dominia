# Dominia - Descripcion General (MVP local)

## Vision

Aplicacion web/app (mobile-first) de tutorias basadas en IA para que un estudiante practique por su cuenta y domine materias mediante examenes dinamicos generados desde sus propios recursos.

## Alcance y publico

- Uso individual (sin roles profesor/admin en MVP).
- Idiomas iniciales: espanol e ingles; expandible.
- Curriculum agnostico; pensado para cualquier pais.
- Uso local via Docker; sin servicios en la nube por defecto.

## Despliegue y configuracion

- Ejecucion en un contenedor Docker unico (docker-compose y make).
- Configuracion por archivo .env minimo: claves de modelo (ej. OpenAI), idioma por defecto, limite de paginas PDF, ruta de almacenamiento local.
- Base de datos local en el contenedor (por defecto SQLite; parametrizable a Postgres si se desea).
- Sin integraciones externas obligatorias; cada usuario mantiene su propio repositorio y datos.

## Modelos de IA (diseño modular)

- Arquitectura por clases/proveedores de modelo. Cada proveedor define sus credenciales y configuracion (temperatura, modelo, max_tokens, coste/latencia esperada).
- Descubrimiento automatico: agregar una clase en el modulo de modelos la hace disponible sin tocar el core.
- Modos de generacion: RAG (PDFs del usuario), Modelo (conocimiento del LLM) o Mixto con porcentaje configurable.
- MVP incluye proveedor OpenAI; estructura lista para agregar otros (Claude, modelos locales, etc.).

## Contenido e ingesta

- Fuentes: PDF y texto libre del usuario.
- Limite recomendado de tamano por documento (evitar libros completos); valor configurable en .env.
- Limpieza basica (encabezados/pies) y segmentacion en secciones/chunks para preservar contexto.
- Metadatos por seccion (pagina, titulo, jerarquia) para trazabilidad en las preguntas y explicaciones.
- Estructura: Asignatura > Unidades > Documentos; descripcion de unidad generada por IA y editable.

## Generacion de examenes

- Formato de pregunta: opcion multiple (A, B, C, D) con orden aleatorio de respuestas.
- Pantalla de configuracion previa permite elegir: dificultad, unidades/temas disponibles, modelo de IA, prompt adicional del usuario, idioma, limite de tiempo (opcional), modo de explicacion (inmediata o al final), y origen (RAG/Modelo/Mixto con %).
- Evitar repeticion de preguntas y opciones; soporte para variaciones con el mismo concepto.
- Tags por asignatura para clasificar conceptos; generados automaticamente desde PDFs o por el modelo y editables por el usuario.

## Almacenamiento de historico y personalizacion

- Persistencia de preguntas generadas, respuestas correctas e incorrectas, tiempo de respuesta y explicacion mostrada.
- Repeticion de preguntas falladas en sesiones futuras; mezcla con preguntas nuevas y de refuerzo.
- Calculo de un puntaje de dominio por concepto (metrica simple para MVP, mejorable en fases posteriores).

## Experiencia de usuario

- Mobile-first; interfaz ligera para subir PDF, seleccionar temas y rendir examenes.
- Feedback inmediato por pregunta (configurable); dashboard basico con estado de dominio por tema y progreso reciente.

## Limitaciones del MVP

- Sin proctoring ni deteccion de trampas.
- Sin roles multiples ni colaboracion.
- Sin almacenamiento ni procesamiento en la nube (solo local a menos que el usuario configure otro destino).
- Sin integraciones SSO/LMS en la primera version.

## Roadmap y organizacion

- Las fases y sprints se documentaran en la carpeta `doc/sprints/`.
- Este README sirve como referencia general para decisiones de arquitectura y priorizacion del MVP.
