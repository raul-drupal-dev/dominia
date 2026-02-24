import TopBar from '../components/TopBar'
import { exams, units } from '../data/mockData'

export default function Subject({ language, onLanguageChange, theme, onToggleTheme }) {
  return (
    <section className="space-y-10">
      <TopBar
        title="Matemáticas"
        subtitle="Asignatura"
        language={language}
        onLanguageChange={onLanguageChange}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="neon-card p-6">
          <p className="text-xs uppercase text-slate-400">Resumen</p>
          <p className="mt-2 text-3xl font-semibold text-white">78%</p>
          <p className="mt-1 text-sm text-slate-400">Media de aciertos</p>
        </div>
        <div className="neon-card p-6">
          <p className="text-xs uppercase text-slate-400">Tags dominados</p>
          <p className="mt-2 text-3xl font-semibold text-white">24</p>
          <p className="mt-1 text-sm text-slate-400">Conceptos identificados</p>
        </div>
        <div className="neon-card p-6">
          <p className="text-xs uppercase text-slate-400">Recursos</p>
          <p className="mt-2 text-3xl font-semibold text-white">12</p>
          <p className="mt-1 text-sm text-slate-400">PDFs y material</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="neon-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase text-slate-400">Exámenes recientes</p>
              <h2 className="text-xl font-semibold text-white">Historial</h2>
            </div>
            <button className="flat-button">Ver todos</button>
          </div>
          <div className="mt-6 space-y-4 text-sm">
            {exams.map((exam) => (
              <div key={exam.id} className="flex items-center justify-between rounded-xl border border-neon-cyan/30 bg-ink-800/80 px-4 py-3">
                <div>
                  <p className="text-white">{exam.date}</p>
                  <p className="text-xs text-slate-400">{exam.units}</p>
                </div>
                <div className="text-right">
                  <p className="text-neon-cyan">{exam.score}/10</p>
                  <p className="text-xs text-slate-400">{exam.questions} preguntas · {exam.mode}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="neon-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase text-slate-400">Unidades</p>
              <h2 className="text-xl font-semibold text-white">Contenido</h2>
            </div>
            <button className="flat-button flat-button-magenta">Nueva unidad</button>
          </div>
          <div className="mt-6 space-y-4">
            {units.map((unit) => (
              <div key={unit.id} className="rounded-xl border border-neon-magenta/40 bg-ink-800/70 p-4">
                <p className="text-sm font-semibold text-white">{unit.name}</p>
                <p className="mt-1 text-xs text-slate-400">{unit.description}</p>
                <p className="mt-3 text-xs text-neon-magenta">{unit.documents} documentos</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
