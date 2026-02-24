<footer className="max-w-[1440px] mx-auto px-6 py-12 border-t border-slate-800 mt-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 opacity-50">
          <span className="material-symbols-outlined text-primary text-lg">rocket_launch</span>
          <span className="text-sm font-bold tracking-tight">DominiA v2.4.1</span>
        </div>
        <div className="flex gap-8 text-xs text-slate-500 font-medium uppercase tracking-widest">
          <a className="hover:text-primary" href="#">
            Support
          </a>
          <a className="hover:text-primary" href="#">
            Privacy
          </a>
          <a className="hover:text-primary" href="#">
            API Docs
          </a>
        </div>
        <p className="text-xs text-slate-600">© 2024 DominiA Education Technologies.</p>
      </footer>
export default function TopBar({ currentPage, theme, onToggleTheme }) {
  const labels = PAGE_LABELS[currentPage] ?? PAGE_LABELS.home;

  return (
    <>
      {/* Top Header */}
      <header className="h-16 flex items-center justify-between px-8 bg-white/50 dark:bg-background-dark/50 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-slate-400 dark:text-slate-500 text-sm font-medium">{labels.parent}</span>
          <span className="material-symbols-outlined text-xs text-slate-400">chevron_right</span>
          <h2 className="text-sm font-bold tracking-wide">{labels.title}</h2>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex bg-slate-100 dark:bg-slate-800 rounded p-0.5">
            <button className="px-3 py-1 text-[10px] font-bold rounded bg-white dark:bg-surface-dark shadow-sm">ES</button>
            <button className="px-3 py-1 text-[10px] font-bold text-slate-400">EN</button>
          </div>
          <button
            onClick={onToggleTheme}
            className="w-10 h-10 flex items-center justify-center rounded border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle theme">
            <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">{theme === "dark" ? "dark_mode" : "light_mode"}</span>
          </button>
        </div>
      </header>
    </>
  );
}