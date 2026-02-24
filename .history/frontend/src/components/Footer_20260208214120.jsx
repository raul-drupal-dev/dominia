
export default function TopBar({ currentPage, theme, onToggleTheme }) {
  const labels = PAGE_LABELS[currentPage] ?? PAGE_LABELS.home;

  return (
    <>
      {/* Top Header */}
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
    </>
  );
}