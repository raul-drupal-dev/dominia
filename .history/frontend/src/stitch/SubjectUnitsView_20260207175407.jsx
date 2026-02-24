import React from "react";

export default function SubjectUnitsView() {
  return (
    <div className="min-h-screen flex overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
      <aside className="w-64 border-r border-slate-200 dark:border-white/10 flex flex-col bg-white dark:bg-background-dark/50 backdrop-blur-md">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-background-dark">
            <span className="material-symbols-outlined font-bold">school</span>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">DominiA</h1>
            <p className="text-[10px] uppercase tracking-widest text-primary font-bold">Education Dashboard</p>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors group" href="#">
            <span className="material-symbols-outlined text-slate-500 group-hover:text-primary">dashboard</span>
            <span className="text-sm font-medium">Dashboard</span>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 border border-primary/20 text-primary transition-colors" href="#">
            <span className="material-symbols-outlined">book</span>
            <span className="text-sm font-medium">Subjects</span>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors group" href="#">
            <span className="material-symbols-outlined text-slate-500 group-hover:text-primary">assignment_turned_in</span>
            <span className="text-sm font-medium">Results</span>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors group" href="#">
            <span className="material-symbols-outlined text-slate-500 group-hover:text-primary">settings</span>
            <span className="text-sm font-medium">Settings</span>
          </a>
        </nav>
        <div className="p-4 border-t border-slate-200 dark:border-white/10">
          <div className="flex items-center gap-3 p-2">
            <div
              className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBuJVyJYrLx3F6lXFuRVs2C-Eyn5dhGwCZsMgEqq1nYkOxv_Ffxzh8P-pkXbJ_x_Z45XBdFjsKLNRdlfp_fxEnxTFEWkgnje6QhKmPL1nrYHvhllJKjN3_lsFLko1yafjRySTPtAOXIvFJMiDTZuOLQTQBNmKywH1SPxPWQ12QcqtdIKdbgNSXc3jyJw3rwnJ8xRlMaZlk_YYdowLtsZqAR9kXQc0XSzI6fX8R3ay2-PgQVJe7iHxNEvjmAgV4RbpVqhXFOEhSOD8P0')",
              }}></div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate">Prof. Anderson</p>
              <p className="text-xs text-slate-500 truncate">Senior Lecturer</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 border-b border-slate-200 dark:border-white/10 flex items-center justify-between px-8 bg-white/50 dark:bg-background-dark/50 backdrop-blur-md">
          <div className="flex items-center gap-2 text-sm">
            <a className="text-slate-500 hover:text-primary transition-colors" href="#">
              Subjects
            </a>
            <span className="material-symbols-outlined text-xs text-slate-400">chevron_right</span>
            <span className="font-medium text-slate-900 dark:text-white">Advanced Mathematics II</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative group">
              <span className="material-symbols-outlined p-2 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 cursor-pointer hover:text-primary">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span>
            </div>
            <button className="bg-primary/10 border border-primary/30 text-primary text-xs font-bold py-1.5 px-3 rounded-lg hover:bg-primary hover:text-background-dark transition-all">
              HELP CENTER
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded uppercase tracking-wider border border-primary/30">Active Subject</span>
                <span className="text-slate-500 text-xs font-medium">Updated 2 days ago</span>
              </div>
              <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">Advanced Mathematics II</h2>
              <p className="text-slate-500 max-w-2xl">Advanced calculus, linear algebra applications, and complex variable theory for engineering students.</p>
            </div>
            <button className="neon-border flex items-center justify-center gap-2 h-14 px-8 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-background-dark transition-all group">
              <span className="material-symbols-outlined group-hover:scale-110 transition-transform">bolt</span>
              GENERATE EXAM
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-6 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl flex flex-col gap-1">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Total Units</span>
              <span className="text-3xl font-bold text-slate-900 dark:text-white">12 Units</span>
            </div>
            <div className="p-6 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl flex flex-col gap-1">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Questions Banked</span>
              <span className="text-3xl font-bold text-slate-900 dark:text-white">1,420 Items</span>
            </div>
            <div className="p-6 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl flex flex-col gap-1">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Last Exam</span>
              <span className="text-3xl font-bold text-slate-900 dark:text-white">Oct 24, 2023</span>
            </div>
          </div>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Curriculum Units</h3>
              <button className="text-primary hover:underline text-sm font-medium flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">add_circle</span> Add New Unit
              </button>
            </div>

            <div className="space-y-3">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="group flex items-center justify-between p-5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl hover:border-primary/50 transition-all cursor-pointer">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 rounded-lg flex items-center justify-center text-slate-400 font-bold group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                      {String(n).padStart(2, "0")}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">
                        {n === 1 ? "Linear Algebra Foundations" : n === 2 ? "Multivariable Calculus" : n === 3 ? "Differential Equations" : "Complex Variables"}
                      </h4>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">list_alt</span> {n * 100 + 40} Questions
                        </span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">schedule</span> {n + 2} Lectures
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg text-slate-400 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg text-slate-400 hover:text-red-400 transition-colors">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                    <span className="material-symbols-outlined text-primary ml-2">chevron_right</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 flex justify-center">
              <button className="px-6 py-2 border border-slate-200 dark:border-white/10 rounded-lg text-slate-500 hover:text-primary hover:border-primary/30 transition-all text-sm font-medium">
                View Remaining 8 Units
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
