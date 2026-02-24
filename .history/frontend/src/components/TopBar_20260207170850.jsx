export default function TopBar({ title, subtitle, language, onLanguageChange, theme, onToggleTheme }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-neon-cyan/30 pb-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{subtitle}</p>
        <h1 className="text-2xl font-semibold text-white md:text-3xl">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl border border-neon-cyan/50 bg-ink-850/80 px-3 py-2 text-xs text-slate-200">
          <span className="text-slate-400">Idioma</span>
          <button
            onClick={() => onLanguageChange('en')}
            className={`rounded-lg px-2 py-1 text-xs font-semibold transition ${
              language === 'en' ? 'bg-neon-cyan/20 text-white' : 'text-slate-400'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => onLanguageChange('es')}
            className={`rounded-lg px-2 py-1 text-xs font-semibold transition ${
              language === 'es' ? 'bg-neon-magenta/20 text-white' : 'text-slate-400'
            }`}
          >
            ES
          </button>
        </div>
        <button
          onClick={onToggleTheme}
          className="flat-button"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? 'Modo oscuro' : 'Modo claro'}
        </button>
      </div>
    </header>
  )
}
