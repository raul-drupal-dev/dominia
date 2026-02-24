import React from "react";

export default function HomeDashboard() {
  return (
    <div className="min-h-screen font-display text-slate-900 dark:text-slate-100 bg-background-light dark:bg-background-dark">
      <div className="flex h-screen overflow-hidden">
        <aside className="w-64 flex flex-col bg-white dark:bg-surface-dark border-r border-slate-200 dark:border-slate-800 z-20">
          <div className="p-6 flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-background-dark">
              <span className="material-symbols-outlined font-bold">school</span>
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight dark:text-primary">DominiA</h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400 font-bold">Mastery Hub</p>
            </div>
          </div>
          <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary border-l-4 border-primary" href="#">
              <span className="material-symbols-outlined">home</span>
              <span className="text-sm font-semibold">Home</span>
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" href="#">
              <span className="material-symbols-outlined">menu_book</span>
              <span className="text-sm font-medium">Subjects</span>
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" href="#">
              <span className="material-symbols-outlined">auto_awesome</span>
              <span className="text-sm font-medium">Generate Exam</span>
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" href="#">
              <span className="material-symbols-outlined">assignment</span>
              <span className="text-sm font-medium">Exams</span>
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" href="#">
              <span className="material-symbols-outlined">settings</span>
              <span className="text-sm font-medium">Settings</span>
            </a>
          </nav>
          <div className="p-4 mt-auto">
            <button className="w-full flex items-center justify-center gap-2 bg-primary text-background-dark font-bold py-3 rounded-lg text-sm flat-button-cyan">
              <span className="material-symbols-outlined text-sm">bolt</span>
              Quick Generate
            </button>
          </div>
        </aside>

        <main className="flex-1 flex flex-col overflow-hidden relative">
          <header className="h-16 flex items-center justify-between px-8 bg-white/50 dark:bg-background-dark/50 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 dark:text-slate-500 text-sm font-medium">Dashboard</span>
              <span className="material-symbols-outlined text-xs text-slate-400">chevron_right</span>
              <h2 className="text-sm font-bold tracking-wide">Overview</h2>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex bg-slate-100 dark:bg-slate-800 rounded p-0.5">
                <button className="px-3 py-1 text-[10px] font-bold rounded bg-white dark:bg-surface-dark shadow-sm">ES</button>
                <button className="px-3 py-1 text-[10px] font-bold text-slate-400">EN</button>
              </div>
              <button className="w-10 h-10 flex items-center justify-center rounded border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">dark_mode</span>
              </button>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-8 space-y-10">
            <section className="relative overflow-hidden rounded-xl bg-slate-900 dark:bg-surface-dark neon-border-cyan p-10 flex flex-col md:flex-row items-center justify-between">
              <div className="relative z-10 max-w-lg">
                <h1 className="text-4xl font-black text-white leading-tight mb-4">
                  Ready to master your <span className="text-primary neon-text-cyan">subjects?</span>
                </h1>
                <p className="text-slate-300 mb-8 font-light leading-relaxed">
                  Generate custom exams powered by AI, track your mastery levels, and dominate your academic goals with DominiA's neon hub.
                </p>
                <div className="flex gap-4">
                  <button className="bg-primary text-background-dark font-black px-6 py-3 rounded-lg tracking-wide uppercase text-xs flat-button-cyan">Start Learning</button>
                  <button className="border border-slate-700 text-white font-bold px-6 py-3 rounded-lg text-xs hover:bg-white/5 transition-colors">View History</button>
                </div>
              </div>
              <div className="hidden md:block absolute right-0 top-0 h-full w-1/2 opacity-20 pointer-events-none bg-gradient-to-l from-primary/40 to-transparent"></div>
              <div className="relative w-48 h-48 md:w-64 md:h-64 mt-8 md:mt-0 flex items-center justify-center">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
                <span className="material-symbols-outlined text-[120px] text-primary neon-text-cyan">rocket_launch</span>
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold tracking-tight">Your Subjects</h3>
                <a className="text-primary text-xs font-bold hover:underline" href="#">
                  View All Courses
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-surface-dark p-6 rounded-xl neon-border-cyan transition-all hover:-translate-y-1 group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined">calculate</span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active</span>
                  </div>
                  <h4 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">Mathematics</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-500">Mastery</span>
                      <span>75%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: "75%" }}></div>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">12 Exams Generated · Next session tomorrow</p>
                  </div>
                </div>

                <div className="bg-white dark:bg-surface-dark p-6 rounded-xl neon-border-lime transition-all hover:-translate-y-1 group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-neon-lime/20 rounded-lg flex items-center justify-center text-neon-lime">
                      <span className="material-symbols-outlined">precision_manufacturing</span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ongoing</span>
                  </div>
                  <h4 className="text-lg font-bold mb-2 group-hover:text-neon-lime transition-colors">Physics</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-500">Mastery</span>
                      <span>42%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-neon-lime" style={{ width: "42%" }}></div>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">8 Exams Generated · Neon-Lime Theme</p>
                  </div>
                </div>

                <div className="bg-white dark:bg-surface-dark p-6 rounded-xl neon-border-magenta transition-all hover:-translate-y-1 group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-neon-magenta/20 rounded-lg flex items-center justify-center text-neon-magenta">
                      <span className="material-symbols-outlined">auto_stories</span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">New</span>
                  </div>
                  <h4 className="text-lg font-bold mb-2 group-hover:text-neon-magenta transition-colors">Literature</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-500">Mastery</span>
                      <span>18%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-neon-magenta" style={{ width: "18%" }}></div>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">5 Exams Generated · Focus: Post-Modernism</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
              <div className="lg:col-span-2 space-y-6">
                <h3 className="text-xl font-bold tracking-tight">Recent Activity</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-4 p-4 bg-white dark:bg-surface-dark rounded-lg border border-slate-200 dark:border-slate-800">
                    <div className="size-10 rounded bg-primary/10 flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-sm">history_edu</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold">Calculus II Exam Completed</p>
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Mathematics · 2 hours ago</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-primary">85/100</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Great</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-white dark:bg-surface-dark rounded-lg border border-slate-200 dark:border-slate-800">
                    <div className="size-10 rounded bg-neon-lime/10 flex items-center justify-center text-neon-lime">
                      <span className="material-symbols-outlined text-sm">add_task</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold">New Exam Generated: Quantum Theory</p>
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Physics · Yesterday</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-slate-500">15 Questions</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <h3 className="text-xl font-bold tracking-tight">Performance</h3>
                <div className="bg-white dark:bg-surface-dark rounded-xl p-6 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-center mb-6">
                    <div className="relative size-32 flex items-center justify-center">
                      <svg className="size-full -rotate-90">
                        <circle className="text-slate-100 dark:text-slate-800" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" stroke-width="8"></circle>
                        <circle className="text-primary" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" stroke-dasharray="364.4" stroke-dashoffset="91.1" stroke-width="8"></circle>
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-black">75%</span>
                        <span className="text-[8px] uppercase font-bold text-slate-500">Global Skill</span>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                      <p className="text-lg font-black text-primary">24</p>
                      <p className="text-[9px] uppercase font-bold text-slate-400">Total Exams</p>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                      <p className="text-lg font-black text-neon-magenta">15</p>
                      <p className="text-[9px] uppercase font-bold text-slate-400">Day Streak</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="absolute top-1/4 -right-20 size-64 bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-1/4 -left-20 size-64 bg-neon-magenta/5 rounded-full blur-[120px] pointer-events-none"></div>
        </main>
      </div>
    </div>
  );
}
