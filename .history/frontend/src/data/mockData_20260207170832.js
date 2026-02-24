export const subjects = [
  {
    id: 'math',
    name: 'Matemáticas',
    icon: '∑',
    color: 'neon-cyan',
    progress: 42,
    lastScore: 78,
    units: 6,
    resources: 12,
  },
  {
    id: 'history',
    name: 'Historia',
    icon: '⌛',
    color: 'neon-magenta',
    progress: 61,
    lastScore: 86,
    units: 4,
    resources: 9,
  },
  {
    id: 'biology',
    name: 'Biología',
    icon: '🧬',
    color: 'neon-lime',
    progress: 28,
    lastScore: 70,
    units: 5,
    resources: 7,
  },
]

export const exams = [
  {
    id: 'ex-1',
    date: '07 Feb 2026',
    units: 'Unidad 1, 2',
    questions: 12,
    score: 8.5,
    mode: 'Mixto',
    duration: '18m',
  },
  {
    id: 'ex-2',
    date: '05 Feb 2026',
    units: 'Unidad 3',
    questions: 10,
    score: 7.2,
    mode: 'RAG',
    duration: '12m',
  },
]

export const units = [
  {
    id: 'unit-1',
    name: 'Unidad 1 · Fundamentos',
    description: 'Bases, definiciones y conceptos clave.',
    documents: 3,
  },
  {
    id: 'unit-2',
    name: 'Unidad 2 · Problemas',
    description: 'Ejercicios típicos y técnicas de resolución.',
    documents: 5,
  },
  {
    id: 'unit-3',
    name: 'Unidad 3 · Avanzado',
    description: 'Teoremas, demostraciones y casos complejos.',
    documents: 2,
  },
]

export const modules = [
  {
    id: 'openai',
    name: 'OpenAI',
    description: 'Proveedor LLM principal para generación de exámenes.',
    status: 'enabled',
    version: '0.2.0',
  },
  {
    id: 'pdfplumber',
    name: 'PDFPlumber',
    description: 'Extractor de PDFs del core.',
    status: 'enabled',
    version: '1.0.0',
  },
  {
    id: 'claude',
    name: 'Claude',
    description: 'Proveedor alternativo (desactivado).',
    status: 'disabled',
    version: '0.1.0',
  },
]
