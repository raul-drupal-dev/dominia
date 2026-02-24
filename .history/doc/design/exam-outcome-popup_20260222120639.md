# Exam outcome popup

## Objetivo

Documentar como se abre y se monta el popup de resultado del examen para reutilizar el patron en otras vistas.

## Puntos de entrada

- La pagina `ExamsHistory` controla el estado local `showPopup` y renderiza el popup de forma condicional en [frontend/src/pages/ExamsHistory.jsx](frontend/src/pages/ExamsHistory.jsx#L5-L131).
- El contenido del popup vive en `ExamOutcomePopup` en [frontend/src/components/ExamOutcomePopup.jsx](frontend/src/components/ExamOutcomePopup.jsx#L3-L149).

## Flujo de apertura

1. El boton "View Outcome" dispara `setShowPopup(true)` en [frontend/src/pages/ExamsHistory.jsx](frontend/src/pages/ExamsHistory.jsx#L96-L102).
2. Cuando `showPopup` es `true`, se monta `ExamOutcomePopup` con el callback `onClose` en [frontend/src/pages/ExamsHistory.jsx](frontend/src/pages/ExamsHistory.jsx#L130).
3. El popup se dibuja con overlay fijo y alto z-index, cubriendo toda la vista en [frontend/src/components/ExamOutcomePopup.jsx](frontend/src/components/ExamOutcomePopup.jsx#L5-L7).

## Flujo de cierre

- El boton "Close Review" ejecuta `onClose`, que apaga el estado y desmonta el popup en [frontend/src/components/ExamOutcomePopup.jsx](frontend/src/components/ExamOutcomePopup.jsx#L137-L140).

## Recomendacion de reuso

- Para otras paginas, replicar el patron de estado local y render condicional con `showPopup` y `onClose` tal como se hace en [frontend/src/pages/ExamsHistory.jsx](frontend/src/pages/ExamsHistory.jsx#L5-L131).
- Mantener el overlay como `fixed inset-0` con `z-[60]` para asegurar que quede por encima de barras y tarjetas en [frontend/src/components/ExamOutcomePopup.jsx](frontend/src/components/ExamOutcomePopup.jsx#L5-L6).
