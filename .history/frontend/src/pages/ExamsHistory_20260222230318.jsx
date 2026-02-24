import React from "react";
import { useNavigate } from "react-router-dom";
import ExamOutcomePopup from "../components/ExamOutcomePopup";

// Contenido extraído de stitch/dominia_exams_history/code.html
export default function ExamsHistory() {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = React.useState(false);

  return (
    <div className="flex-1 overflow-y-auto p-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2 uppercase italic text-primary">Exams History</h1>
          <p className="text-slate-400">Review your past performance and analyze results.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center justify-center gap-2 bg-slate-800 border border-border-dark px-4 py-2.5 rounded-lg text-white font-bold text-sm transition-all hover:border-primary/50">
            <span className="material-symbols-outlined text-[20px]">download</span>
            Export PDF
          </button>
          <button className="flex items-center justify-center gap-2 bg-primary px-6 py-2.5 rounded-lg text-background-dark font-bold text-sm transition-transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(61,236,245,0.3)]">
            <span className="material-symbols-outlined text-[20px]">play_arrow</span>
            New Exam
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="md:col-span-2 relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">search</span>
          <input
            className="w-full bg-surface-dark border border-border-dark rounded-lg py-3 pl-12 pr-4 text-sm focus:ring-1 focus:ring-primary focus:border-primary transition-all text-slate-200"
            placeholder="Search by exam title..."
            type="text"
          />
        </div>
        <div className="relative group">
          <select className="w-full appearance-none bg-surface-dark border border-border-dark rounded-lg py-3 px-4 text-sm focus:ring-1 focus:ring-primary focus:border-primary text-slate-300">
            <option>All Subjects</option>
            <option>Quantum Physics</option>
            <option>Discrete Mathematics</option>
            <option>Neuroscience</option>
          </select>
          <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">expand_more</span>
        </div>
        <div className="relative group">
          <select className="w-full appearance-none bg-surface-dark border border-border-dark rounded-lg py-3 px-4 text-sm focus:ring-1 focus:ring-primary focus:border-primary text-slate-300">
            <option>All Tags</option>
            <option>Midterm</option>
            <option>Finals</option>
            <option>Mock</option>
            <option>Practice</option>
          </select>
          <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">expand_more</span>
        </div>
      </div>

      <div className="bg-surface-dark rounded-xl border-border-dark overflow-hidden">
        <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-4 border-b border-border-dark text-[10px] font-bold uppercase tracking-widest text-slate-500">
          <div className="col-span-3">Exam Details</div>
          <div className="col-span-1 text-center">Status</div>
          <div className="col-span-2">Stats</div>
          <div className="col-span-1 text-center">Config</div>
          <div className="col-span-3">Subjects &amp; Tags</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>
        <div className="divide-y divide-border-dark">
          {/* Sample rows - extract/replace with real data later */}
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center px-6 py-5 neon-row-hover border-l-2 border-l-transparent hover:border-l-primary">
              <div className="col-span-3">
                <h4 className="font-bold text-slate-100">Sample Exam {i}</h4>
                <p className="text-xs text-slate-500 mt-1">October 24, 2023 • 14:30</p>
              </div>
              <div className="col-span-1 flex justify-center">
                <span className="px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-tighter bg-neon-lime/10 text-neon-lime border border-neon-lime/30">Passed</span>
              </div>
              <div className="col-span-2">
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-bold text-slate-200 italic">Score: {80 + i}%</span>
                  <span className="text-[11px] text-slate-500">{16 + i}/20 Correct</span>
                </div>
              </div>
              <div className="col-span-1 flex justify-center gap-2">
                <span className="text-sm" title="Hard">
                  🔥
                </span>
                <span className="text-sm" title="Quiz">
                  📝
                </span>
              </div>
              <div className="col-span-3 flex flex-wrap gap-2 items-center">
                <span className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-medium">Physics</span>
                <span className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-medium">STEM</span>
                <button className="size-6 flex items-center justify-center rounded-full bg-slate-800 text-slate-400 text-[10px] font-bold border border-slate-700">+2</button>
              </div>
              <div className="col-span-2 flex justify-end gap-3">
                <button onClick={() => navigate(`/exams/${i}/results`)} className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-primary hover:bg-primary/10 transition-all" title="View Exam">
                  <span className="material-symbols-outlined text-[20px]">visibility</span>
                </button>
                <button onClick={() => setShowPopup(true)} className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-secondary hover:bg-secondary/10 transition-all" title="View Outcome">
                  <span className="material-symbols-outlined text-[20px]">bar_chart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-between items-center">
        <p className="text-xs text-slate-500">
          Showing <span className="text-slate-300 font-bold">1-10</span> of <span className="text-slate-300 font-bold">48</span> exams
        </p>
        <div className="flex items-center gap-2">
          <button className="size-9 flex items-center justify-center rounded-lg bg-slate-800 border border-border-dark opacity-50 cursor-not-allowed">
            <span className="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>
          <div className="flex items-center gap-1">
            <button className="size-9 flex items-center justify-center rounded-lg bg-primary text-background-dark font-bold text-sm">1</button>
            <button className="size-9 flex items-center justify-center rounded-lg border border-border-dark hover:bg-slate-800 transition-colors text-sm">2</button>
            <button className="size-9 flex items-center justify-center rounded-lg border border-border-dark hover:bg-slate-800 transition-colors text-sm">3</button>
            <span className="px-2 text-slate-600">...</span>
            <button className="size-9 flex items-center justify-center rounded-lg border border-border-dark hover:bg-slate-800 transition-colors text-sm">12</button>
          </div>
          <button className="size-9 flex items-center justify-center rounded-lg bg-slate-800 border border-border-dark hover:border-primary/50 transition-colors">
            <span className="material-symbols-outlined text-[20px]">chevron_right</span>
          </button>
        </div>
      </div>

      {showPopup && <ExamOutcomePopup onClose={() => setShowPopup(false)} />}
    </div>
  );
}
