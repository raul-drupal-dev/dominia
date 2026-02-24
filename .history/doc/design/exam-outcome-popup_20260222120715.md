# Exam outcome popup

## Goal

Document how the exam outcome popup is opened and mounted so the same pattern can be reused in other views.

## Entry points

- The `ExamsHistory` page controls the local `showPopup` state and conditionally renders the popup in [frontend/src/pages/ExamsHistory.jsx](frontend/src/pages/ExamsHistory.jsx#L5-L131).
- The popup content lives in `ExamOutcomePopup` in [frontend/src/components/ExamOutcomePopup.jsx](frontend/src/components/ExamOutcomePopup.jsx#L3-L149).

## Open flow

1. The "View Outcome" button triggers `setShowPopup(true)` in [frontend/src/pages/ExamsHistory.jsx](frontend/src/pages/ExamsHistory.jsx#L96-L102).
2. When `showPopup` is `true`, `ExamOutcomePopup` is mounted with the `onClose` callback in [frontend/src/pages/ExamsHistory.jsx](frontend/src/pages/ExamsHistory.jsx#L130).
3. The popup renders with a fixed overlay and high z-index, covering the full view in [frontend/src/components/ExamOutcomePopup.jsx](frontend/src/components/ExamOutcomePopup.jsx#L5-L7).

## Close flow

- The "Close Review" button calls `onClose`, which clears the state and unmounts the popup in [frontend/src/components/ExamOutcomePopup.jsx](frontend/src/components/ExamOutcomePopup.jsx#L137-L140).

## Reuse guidance

- For other pages, replicate the local state pattern and conditional render with `showPopup` and `onClose` as shown in [frontend/src/pages/ExamsHistory.jsx](frontend/src/pages/ExamsHistory.jsx#L5-L131).
- Keep the overlay as `fixed inset-0` with `z-[60]` so it stays above bars and cards in [frontend/src/components/ExamOutcomePopup.jsx](frontend/src/components/ExamOutcomePopup.jsx#L5-L6).
