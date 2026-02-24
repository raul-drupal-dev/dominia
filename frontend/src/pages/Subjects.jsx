import { useNavigate } from "react-router-dom";

export default function Subjects() {
  const navigate = useNavigate();

  const openSubject = (slug) => {
    navigate(`/subjects/${slug}`);
  };

  return (
    <>
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">Subject Directory</h1>
            <p className="text-slate-500 dark:text-slate-400">Explore and manage 24 specialized course tracks.</p>
          </div>
          <button className="flex items-center justify-center gap-2 bg-primary px-6 py-2.5 rounded-lg text-background-dark font-bold text-sm transition-transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(51,245,255,0.3)]">
            <span className="material-symbols-outlined text-[20px]">add</span>
            New Subject
          </button>
        </div>
        {/* Filters & Search */}
        <div className="flex flex-col gap-4 mb-8">
          {/* Search Input */}
          <div className="relative w-full">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input
              className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary shadow-sm"
              placeholder="Search subjects (e.g. Quantum Physics, Discrete Math...)"
              type="text"
            />
          </div>
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <button className="whitespace-nowrap px-4 py-1.5 rounded-full bg-primary text-background-dark font-semibold text-xs">All Subjects</button>
            <button className="whitespace-nowrap px-4 py-1.5 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 font-medium text-xs transition-colors">STEM</button>
            <button className="whitespace-nowrap px-4 py-1.5 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 font-medium text-xs transition-colors">
              Humanities
            </button>
            <button className="whitespace-nowrap px-4 py-1.5 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 font-medium text-xs transition-colors">
              Social Sciences
            </button>
            <button className="whitespace-nowrap px-4 py-1.5 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 font-medium text-xs transition-colors">
              Languages
            </button>
            <button className="whitespace-nowrap px-4 py-1.5 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 font-medium text-xs transition-colors">
              Arts & Media
            </button>
          </div>
        </div>
        {/* Subjects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Subject Card 1 */}
          <div className="bg-white dark:bg-surface-dark rounded-xl p-6 flex flex-col items-center text-center neon-border-cyan group">
            <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-primary text-3xl">science</span>
            </div>
            <h3 className="text-lg font-bold mb-1">Quantum Physics</h3>
            <p className="text-xs text-slate-500 mb-6 italic">STEM Field • 12 Units</p>
            <button
              className="w-full py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-primary hover:text-background-dark font-bold text-sm transition-all"
              onClick={() => openSubject("quantum-physics")}
              type="button">
              View Units
            </button>
          </div>
          {/* Subject Card 2 */}
          <div className="bg-white dark:bg-surface-dark rounded-xl p-6 flex flex-col items-center text-center neon-border-magenta group">
            <div className="size-16 rounded-full bg-neon-magenta/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-neon-magenta text-3xl">history_edu</span>
            </div>
            <h3 className="text-lg font-bold mb-1">Modern History</h3>
            <p className="text-xs text-slate-500 mb-6 italic">Humanities • 8 Units</p>
            <button
              className="w-full py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-neon-magenta hover:text-white font-bold text-sm transition-all"
              onClick={() => openSubject("modern-history")}
              type="button">
              View Units
            </button>
          </div>
          {/* Subject Card 3 */}
          <div className="bg-white dark:bg-surface-dark rounded-xl p-6 flex flex-col items-center text-center neon-border-cyan group">
            <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-primary text-3xl">functions</span>
            </div>
            <h3 className="text-lg font-bold mb-1">Discrete Mathematics</h3>
            <p className="text-xs text-slate-500 mb-6 italic">STEM Field • 15 Units</p>
            <button
              className="w-full py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-primary hover:text-background-dark font-bold text-sm transition-all"
              onClick={() => openSubject("discrete-mathematics")}
              type="button">
              View Units
            </button>
          </div>
          {/* Subject Card 4 */}
          <div className="bg-white dark:bg-surface-dark rounded-xl p-6 flex flex-col items-center text-center neon-border-cyan group">
            <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-primary text-3xl">psychology</span>
            </div>
            <h3 className="text-lg font-bold mb-1">Neuroscience</h3>
            <p className="text-xs text-slate-500 mb-6 italic">STEM Field • 10 Units</p>
            <button
              className="w-full py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-primary hover:text-background-dark font-bold text-sm transition-all"
              onClick={() => openSubject("neuroscience")}
              type="button">
              View Units
            </button>
          </div>
          {/* Subject Card 5 */}
          <div className="bg-white dark:bg-surface-dark rounded-xl p-6 flex flex-col items-center text-center neon-border-magenta group">
            <div className="size-16 rounded-full bg-neon-magenta/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-neon-magenta text-3xl">translate</span>
            </div>
            <h3 className="text-lg font-bold mb-1">Linguistics</h3>
            <p className="text-xs text-slate-500 mb-6 italic">Humanities • 6 Units</p>
            <button
              className="w-full py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-neon-magenta hover:text-white font-bold text-sm transition-all"
              onClick={() => openSubject("linguistics")}
              type="button">
              View Units
            </button>
          </div>
          {/* Subject Card 6 */}
          <div className="bg-white dark:bg-surface-dark rounded-xl p-6 flex flex-col items-center text-center neon-border-cyan group">
            <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-primary text-3xl">code</span>
            </div>
            <h3 className="text-lg font-bold mb-1">Computer Architecture</h3>
            <p className="text-xs text-slate-500 mb-6 italic">STEM Field • 14 Units</p>
            <button
              className="w-full py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-primary hover:text-background-dark font-bold text-sm transition-all"
              onClick={() => openSubject("computer-architecture")}
              type="button">
              View Units
            </button>
          </div>
          {/* Subject Card 7 */}
          <div className="bg-white dark:bg-surface-dark rounded-xl p-6 flex flex-col items-center text-center neon-border-magenta group">
            <div className="size-16 rounded-full bg-neon-magenta/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-neon-magenta text-3xl">palette</span>
            </div>
            <h3 className="text-lg font-bold mb-1">Fine Art Theory</h3>
            <p className="text-xs text-slate-500 mb-6 italic">Arts • 5 Units</p>
            <button
              className="w-full py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-neon-magenta hover:text-white font-bold text-sm transition-all"
              onClick={() => openSubject("fine-art-theory")}
              type="button">
              View Units
            </button>
          </div>
          {/* Subject Card 8 */}
          <div className="bg-white dark:bg-surface-dark rounded-xl p-6 flex flex-col items-center text-center neon-border-cyan group">
            <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-primary text-3xl">biotech</span>
            </div>
            <h3 className="text-lg font-bold mb-1">Molecular Biology</h3>
            <p className="text-xs text-slate-500 mb-6 italic">STEM Field • 18 Units</p>
            <button
              className="w-full py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-primary hover:text-background-dark font-bold text-sm transition-all"
              onClick={() => openSubject("molecular-biology")}
              type="button">
              View Units
            </button>
          </div>
        </div>
        {/* Pagination */}
        <div className="mt-12 flex justify-center items-center gap-4">
          <button className="size-10 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 opacity-50 cursor-not-allowed" type="button">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <div className="flex items-center gap-2">
            <button className="size-10 flex items-center justify-center rounded-lg bg-primary text-background-dark font-bold" type="button">
              1
            </button>
            <button className="size-10 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" type="button">
              2
            </button>
            <button className="size-10 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" type="button">
              3
            </button>
          </div>
          <button className="size-10 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-primary/20 transition-colors" type="button">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
    </>
  );
}
