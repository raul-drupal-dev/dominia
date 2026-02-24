export default function Subject() {
  return (
    <>
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        {/* Hero Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded uppercase tracking-wider border border-primary/30">Active Subject</span>
              <span className="text-slate-500 text-xs font-medium">Updated 2 days ago</span>
            </div>
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">Advanced Mathematics II</h2>
            <p className="text-slate-500 max-w-2xl">Advanced calculus, linear algebra applications, and complex variable theory for engineering students.</p>
          </div>
          <button className="neon-border-cyan flex items-center justify-center gap-2 h-14 px-8 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-background-dark transition-all group">
            <span className="material-symbols-outlined group-hover:scale-110 transition-transform">bolt</span>
            GENERATE EXAM
          </button>
        </div>
        {/* Stats Bar */}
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
        {/* Units List Section */}
        <section className="space-y-4">
          {/* Units Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">Curriculum Units</h3>
            <button className="text-primary hover:underline text-sm font-medium flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">add_circle</span>
              Add New Unit
            </button>
          </div>
          {/* Unit Cards */}
          <div className="space-y-3">
            {/* Unit Card 1 */}
            <div className="group flex items-center justify-between p-5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl hover:border-primary/50 transition-all cursor-pointer">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 rounded-lg flex items-center justify-center text-slate-400 font-bold group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                  01
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Linear Algebra Foundations</h4>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">list_alt</span>
                      140 Questions
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">schedule</span>4 Lectures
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
            {/* Unit Card 2 */}
            <div className="group flex items-center justify-between p-5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl hover:border-primary/50 transition-all cursor-pointer">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 rounded-lg flex items-center justify-center text-slate-400 font-bold group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                  02
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Multivariable Calculus</h4>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">list_alt</span>
                      210 Questions
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">schedule</span>6 Lectures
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
            {/* Unit Card 3 */}
            <div className="group flex items-center justify-between p-5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl hover:border-primary/50 transition-all cursor-pointer">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 rounded-lg flex items-center justify-center text-slate-400 font-bold group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                  03
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Differential Equations</h4>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">list_alt</span>
                      185 Questions
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">schedule</span>5 Lectures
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
            {/* Unit Card 4 */}
            <div className="group flex items-center justify-between p-5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl hover:border-primary/50 transition-all cursor-pointer">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 rounded-lg flex items-center justify-center text-slate-400 font-bold group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                  04
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Complex Variables</h4>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">list_alt</span>
                      95 Questions
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">schedule</span>3 Lectures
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
          </div>
          {/* Load More */}
          <div className="pt-4 flex justify-center">
            <button className="px-6 py-2 border border-slate-200 dark:border-white/10 rounded-lg text-slate-500 hover:text-primary hover:border-primary/30 transition-all text-sm font-medium">
              View Remaining 8 Units
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
