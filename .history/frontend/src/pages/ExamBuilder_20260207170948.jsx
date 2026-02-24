import { useState } from 'react'
import TopBar from '../components/TopBar'
import { units } from '../data/mockData'

const providers = ['OpenAI', 'Anthropic', 'Local']

export default function ExamBuilder({ language, onLanguageChange, theme, onToggleTheme }) {
  const [mode, setMode] = useState('Mixto')
  const [answerMode, setAnswerMode] = useState('Única')
  const [feedback, setFeedback] = useState('Inline')
  const [selectedUnits, setSelectedUnits] = useState(['unit-1'])

  const toggleUnit = (id) => {
    setSelectedUnits((prev) =>
      prev.includes(id) ? prev.filter((unit) => unit !== id) : [...prev, id]
    )
  }

  return (
    <section className="space-y-10">
      <TopBar
        title="Generar examen"
        subtitle="Asignatura · Matemáticas"
        language={language}
        onLanguageChange={onLanguageChange}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="neon-card p-6">
          <h2 className="text-xl font-semibold text-white">Configuración rápida</h2>
          <p className="mt-2 text-sm text-slate-400">
            Selecciona unidades, modo y formato de respuesta. Menos escritura, más foco.
          </p>

          <div className="mt-6 space-y-6">
            <div>
              <p className="text-xs uppercase text-slate-400">Unidades</p>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {units.map((unit) => (
                  <button
                    key={unit.id}
                    onClick={() => toggleUnit(unit.id)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                      selectedUnits.includes(unit.id)
                        ? 'border-neon-cyan/80 bg-ink-800/80 text-white neon-glow'
                        : 'border-neon-cyan/30 bg-ink-850/60 text-slate-300'
                    }`}
                  >
                    {unit.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-xs uppercase text-slate-400">Modo de generación</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {['RAG', 'Modelo', 'Mixto'].map((item) => (
                    <button
                      key={item}
                      onClick={() => setMode(item)}
                      className={`flat-button ${
                        mode === item ? 'neon-glow border-neon-cyan' : ''
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs uppercase text-slate-400">Tipo de respuesta</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {['Única', 'Múltiple'].map((item) => (
                    <button
                      key={item}
                      onClick={() => setAnswerMode(item)}
                      className={`flat-button ${
                        answerMode === item ? 'neon-glow-magenta border-neon-magenta' : ''
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <p className="text-xs uppercase text-slate-400">Preguntas</p>
                <input
                  type="number"
                  min="5"
                  max="30"
                  defaultValue="10"
                  className="mt-2 w-full rounded-xl border border-neon-cyan/30 bg-ink-800/80 px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <p className="text-xs uppercase text-slate-400">Dificultad</p>
                <input
                  type="range"
                  min="1"
                  max="5"
                  defaultValue="3"
                  className="mt-4 w-full"
                />
              </div>
              <div>
                <p className="text-xs uppercase text-slate-400">Proveedor</p>
                <select className="mt-2 w-full rounded-xl border border-neon-cyan/30 bg-ink-800/80 px-3 py-2 text-sm text-white">
                  {providers.map((provider) => (
                    <option key={provider}>{provider}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-xs uppercase text-slate-400">Idioma</p>
                <div className="mt-3 flex gap-3">
                  {['EN', 'ES'].map((item) => (
                    <button
                      key={item}
                      className="flat-button"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs uppercase text-slate-400">Feedback</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {['Inline', 'Final'].map((item) => (
                    <button
                      key={item}
                      onClick={() => setFeedback(item)}
                      className={`flat-button ${
                        feedback === item ? 'neon-glow border-neon-cyan' : ''
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="neon-card-magenta p-6">
          <h2 className="text-xl font-semibold text-white">Resumen</h2>
          <p className="mt-2 text-sm text-slate-400">Todo listo para empezar.</p>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Unidades</span>
              <span className="text-white">{selectedUnits.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Modo</span>
              <span className="text-white">{mode}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Respuesta</span>
              <span className="text-white">{answerMode}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Feedback</span>
              <span className="text-white">{feedback}</span>
            </div>
          </div>
          <button className="mt-8 w-full flat-button flat-button-magenta">Generar examen</button>
          <button className="mt-3 w-full flat-button">Guardar preset</button>
        </div>
      </div>
    </section>
  )
}
