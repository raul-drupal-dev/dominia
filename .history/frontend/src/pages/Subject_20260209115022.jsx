import { useNavigate, useParams } from "react-router-dom";

export default function Subject({ onGenerateExam }) {
  const { subjectId } = useParams();
  const navigate = useNavigate();

  const editUnit = (unitId) => {
    navigate(`/subjects/${subjectId}/units/${unitId}`);
  };
  return (
    <>
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        {/* Hero Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded uppercase tracking-wider border border-primary/30">Active Subject</span>
              <span className="text-slate-500 text-xs font-medium uppercase">Last Synced: Today</span>
            </div>
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">{subjectId ? subjectId.replace(/-/g, " ") : "Subject"}</h2>
            <p className="text-slate-400 max-w-2xl">Visualizing progress and curriculum mastery for engineering students.</p>
          </div>
          <button
            className="neon-border flex items-center justify-center gap-2 h-14 px-8 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-background-dark transition-all group"
            onClick={onGenerateExam}
            type="button">
            <span className="material-symbols-outlined group-hover:scale-110 transition-transform">bolt</span>
            GENERATE EXAM
          </button>
        </div>
        {/* Progress & Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Progress Chart */}
          <div className="lg:col-span-8 p-6 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl relative overflow-hidden group">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Learning Progress</h3>
                <p className="text-2xl font-bold text-slate-900 dark:text-white neon-text-cyan">84.2% Completion</p>
              </div>
              <div className="flex gap-2">
                <span className="px-2 py-1 rounded bg-primary/10 text-primary text-[10px] font-bold uppercase">Weekly</span>
                <span className="px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 text-[10px] font-bold uppercase cursor-pointer">Monthly</span>
              </div>
            </div>
            <div className="h-48 w-full relative flex items-end justify-between px-2">
              <svg className="absolute inset-0 w-full h-full p-4" preserveAspectRatio="none" viewBox="0 0 400 100">
                <defs>
                  <linearGradient id="cyan-gradient" x1="0%" x2="0%" y1="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(51, 245, 255, 0.2)" />
                    <stop offset="100%" stopColor="rgba(51, 245, 255, 0)" />
                  </linearGradient>
                </defs>
                <path className="chart-glow" d="M0,80 Q50,60 100,70 T200,30 T300,50 T400,10" fill="none" stroke="#33f5ff" strokeWidth="2.5" />
                <path d="M0,80 Q50,60 100,70 T200,30 T300,50 T400,10 V100 H0 Z" fill="url(#cyan-gradient)" />
                <circle cx="200" cy="30" fill="#33f5ff" r="4" />
                <circle cx="400" cy="10" fill="#33f5ff" r="4" />
              </svg>
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 px-4 py-4">
                <div className="border-t border-slate-600 w-full" />
                <div className="border-t border-slate-600 w-full" />
                <div className="border-t border-slate-600 w-full" />
              </div>
            </div>
            <div className="flex justify-between text-[10px] font-bold text-slate-600 uppercase mt-4 px-2">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
          {/* Stats Cards */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl flex flex-col justify-between h-[calc(50%-12px)]">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">Subject Scope</span>
              <div>
                <span className="text-4xl font-bold text-slate-900 dark:text-white">12</span>
                <span className="text-sm font-medium text-slate-500 ml-1">Total Units</span>
              </div>
              <div className="mt-4 w-full bg-slate-100 dark:bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[75%] rounded-full shadow-[0_0_8px_rgba(51,245,255,0.6)]" />
              </div>
            </div>
            <div className="p-6 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl flex flex-col justify-between h-[calc(50%-12px)]">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">Exams Activity</span>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Approved</p>
                  <span className="text-3xl font-bold text-neon-lime neon-text-lime">24</span>
                </div>
                <div className="h-10 w-[1px] bg-slate-200 dark:bg-white/10 mx-4" />
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Total</p>
                  <span className="text-3xl font-bold text-neon-magenta neon-text-magenta">32</span>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 mt-4 text-center uppercase font-bold">75% Approval Rate</p>
            </div>
          </div>
        </div>
        {/* Units List Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">segment</span>
              Curriculum Units
            </h3>
            <button className="text-primary hover:text-white transition-colors text-sm font-bold flex items-center gap-1 group">
              <span className="material-symbols-outlined text-sm">add_circle</span>
              <span className="border-b border-primary group-hover:border-white">ADD NEW UNIT</span>
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {/* Unit Card 1 */}
            <div
              onClick={() => editUnit("01")}
              className="group flex items-center justify-between p-5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl hover:border-primary/50 hover:bg-slate-100 dark:hover:bg-white/10 transition-all cursor-pointer">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-lg flex items-center justify-center text-slate-500 font-bold group-hover:text-primary group-hover:border-primary/30 transition-all">
                  01
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">Linear Algebra Foundations</h4>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">list_alt</span>
                      140 Questions
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">history_edu</span>4 Sessions
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => editUnit("01")} className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">edit</span>
                </button>
                <button className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg text-slate-400 hover:text-red-400 transition-colors">
                  <span className="material-symbols-outlined">delete</span>
                </button>
                <span className="material-symbols-outlined text-primary ml-2">chevron_right</span>
              </div>
            </div>
            {/* Unit Card 2 */}
            <div className="group flex items-center justify-between p-5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl hover:border-primary/50 hover:bg-slate-100 dark:hover:bg-white/10 transition-all cursor-pointer">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-lg flex items-center justify-center text-slate-500 font-bold group-hover:text-primary group-hover:border-primary/30 transition-all">
                  02
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">Multivariable Calculus</h4>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">list_alt</span>
                      210 Questions
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">history_edu</span>6 Sessions
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => editUnit("02")} className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">edit</span>
                </button>
                <button className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg text-slate-400 hover:text-red-400 transition-colors">
                  <span className="material-symbols-outlined">delete</span>
                </button>
                <span className="material-symbols-outlined text-primary ml-2">chevron_right</span>
              </div>
            </div>
            {/* Unit Card 3 */}
            <div className="group flex items-center justify-between p-5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl hover:border-primary/50 hover:bg-slate-100 dark:hover:bg-white/10 transition-all cursor-pointer">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-lg flex items-center justify-center text-slate-500 font-bold group-hover:text-primary group-hover:border-primary/30 transition-all">
                  03
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">Differential Equations</h4>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">list_alt</span>
                      185 Questions
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">history_edu</span>5 Sessions
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => editUnit("03")} className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg text-slate-400 hover:text-primary transition-colors">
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
            <button className="px-8 py-3 border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 rounded-lg text-slate-500 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all text-sm font-bold uppercase tracking-widest">
              View All Units
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
