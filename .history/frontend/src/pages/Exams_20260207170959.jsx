import TopBar from '../components/TopBar'
import { exams } from '../data/mockData'

export default function Exams({ language, onLanguageChange, theme, onToggleTheme }) {
  return (
    <section className="space-y-10">
      <TopBar
        title="Exámenes"
        subtitle="Asignatura · Matemáticas"
        language={language}
        onLanguageChange={onLanguageChange}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      <div className="neon-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase text-slate-400">Historial</p>
            <h2 className="text-xl font-semibold text-white">Resultados</h2>
          </div>
          <button className="flat-button">Nuevo examen</button>
        </div>

        <div className="mt-6 grid gap-4">
          {exams.map((exam) => (
            <div key={exam.id} className="rounded-2xl border border-neon-cyan/40 bg-ink-800/70 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">{exam.date}</p>
                  <p className="text-xs text-slate-400">{exam.units}</p>
                </div>
                <div className="text-right">
                  <p className="text-neon-cyan">{exam.score}/10</p>
                  <p className="text-xs text-slate-400">{exam.questions} preguntas · {exam.mode}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <span className="rounded-full border border-neon-magenta/50 px-3 py-1 text-xs text-neon-magenta">{exam.duration}</span>
                <button className="flat-button">Ver detalle</button>
                <button className="flat-button flat-button-magenta">Repetir examen</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
