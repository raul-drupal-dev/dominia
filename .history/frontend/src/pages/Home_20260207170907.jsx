import TopBar from '../components/TopBar'
import { subjects } from '../data/mockData'

export default function Home({ language, onLanguageChange, theme, onToggleTheme }) {
  return (
    <section className="space-y-8">
      <TopBar
        title="Home"
        subtitle="Asignaturas"
        language={language}
        onLanguageChange={onLanguageChange}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <button className="neon-card-magenta flex min-h-[200px] flex-col items-center justify-center gap-4 border-dashed text-neon-magenta transition hover:neon-glow-magenta">
          <span className="text-4xl">＋</span>
          <span className="text-sm font-semibold">Nueva asignatura</span>
        </button>
        {subjects.map((subject) => (
          <div key={subject.id} className="neon-card p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{subject.icon}</span>
                <div>
                  <p className="text-lg font-semibold text-white">{subject.name}</p>
                  <p className="text-xs text-slate-400">{subject.units} unidades · {subject.resources} recursos</p>
                </div>
              </div>
              <span className="rounded-full border border-neon-cyan/50 px-3 py-1 text-xs text-neon-cyan">IA</span>
            </div>
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Progreso</span>
                <span className="text-neon-cyan">{subject.progress}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-ink-800">
                <div className="h-2 rounded-full bg-neon-cyan" style={{ width: `${subject.progress}%` }} />
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Última nota</span>
                <span className="text-white">{subject.lastScore}%</span>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <button className="flat-button flex-1">Entrar</button>
              <button className="flat-button flat-button-magenta flex-1">Crear examen</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
