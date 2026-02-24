import React from "react";

export default function ExamOutcomePopup({ onClose }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl max-h-[90vh] bg-surface-dark rounded-2xl flex flex-col overflow-hidden neon-glow-cyan">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-surface-dark/50">
          <div>
            <h2 className="text-2xl font-black tracking-tight flex items-center gap-3 text-white">
              Exam Feedback
              <span className="px-3 py-1 bg-neon-lime/10 text-neon-lime text-xs font-bold rounded-full border border-neon-lime/30 tracking-widest uppercase">Passed</span>
            </h2>
            <p className="text-slate-400 text-sm mt-1">Quantum Physics: Midterm Assessment</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-black text-primary">88%</div>
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Final Grade</div>
          </div>
        </div>
        <div className="px-6 py-4 border-b border-slate-800/50 flex gap-4 bg-surface-dark/30">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xl">search</span>
            <input
              className="w-full bg-background-dark/50 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none text-slate-200"
              placeholder="Search questions or keywords..."
              type="text"
            />
          </div>
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg flex items-center gap-2 transition-colors">
            <span className="material-symbols-outlined text-lg">filter_list</span>
            <span className="text-xs font-bold">Filter</span>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar space-y-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Question 01</span>
                <h4 className="text-slate-200 font-medium leading-relaxed">What principle states that it is impossible to simultaneously know both the exact position and momentum of a particle?</h4>
              </div>
              <div className="flex items-center gap-1.5 text-neon-lime px-2 py-1 rounded bg-neon-lime/5 border border-neon-lime/20 shrink-0">
                <span className="material-symbols-outlined text-[16px] font-bold">check_circle</span>
                <span className="text-[10px] font-black uppercase">Correct</span>
              </div>
            </div>
            <div className="bg-neon-lime/5 border-l-2 border-neon-lime p-4 rounded-r-lg">
              <div className="flex items-center gap-2 mb-2 text-neon-lime">
                <span className="material-symbols-outlined text-sm">lightbulb</span>
                <span className="text-[11px] font-bold uppercase tracking-wide">Feedback</span>
              </div>
              <p className="text-sm text-slate-300">
                Precisely. The Heisenberg Uncertainty Principle is a fundamental limit in quantum mechanics. Your identification of the mathematical relationship between Δx and Δp was also spot on.
              </p>
            </div>
          </div>
          <hr className="border-slate-800/50" />
          <div className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Question 02</span>
                <h4 className="text-slate-200 font-medium leading-relaxed">
                  In the context of the Schrödinger equation, what does the square of the absolute value of the wave function (|ψ|²) represent?
                </h4>
              </div>
              <div className="flex items-center gap-1.5 text-secondary px-2 py-1 rounded bg-secondary/5 border border-secondary/20 shrink-0">
                <span className="material-symbols-outlined text-[16px] font-bold">cancel</span>
                <span className="text-[10px] font-black uppercase">Incorrect</span>
              </div>
            </div>
            <div className="bg-secondary/5 border-l-2 border-secondary p-4 rounded-r-lg">
              <div className="flex items-center gap-2 mb-2 text-secondary">
                <span className="material-symbols-outlined text-sm">info</span>
                <span className="text-[11px] font-bold uppercase tracking-wide">Feedback</span>
              </div>
              <p className="text-sm text-slate-300">
                You selected "The force acting on the particle". However, |ψ|² actually represents the <span className="text-white font-bold italic">probability density</span> of finding the particle
                at a specific point in space. Review the Born interpretation of the wave function.
              </p>
            </div>
          </div>
        </div>
        <div className="p-6 border-t border-slate-800 bg-surface-dark/80">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Performance by Concept</h3>
            <button className="text-xs font-bold text-primary hover:underline transition-all">Review Detailed Report</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-background-dark/50 border border-slate-800 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-primary text-sm">tag</span>
                <span className="text-[10px] font-bold text-slate-400">Uncertainty</span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-lg font-black text-white">100%</span>
                <div className="h-1 flex-1 bg-slate-800 rounded-full mb-2">
                  <div className="h-full bg-primary w-full rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="bg-background-dark/50 border border-slate-800 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-secondary text-sm">analytics</span>
                <span className="text-[10px] font-bold text-slate-400">Wave Functions</span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-lg font-black text-white">65%</span>
                <div className="h-1 flex-1 bg-slate-800 rounded-full mb-2">
                  <div className="h-full bg-secondary w-[65%] rounded-full shadow-[0_0_8px_rgba(255,45,255,0.4)]"></div>
                </div>
              </div>
            </div>
            <div className="bg-background-dark/50 border border-slate-800 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-primary text-sm">link</span>
                <span className="text-[10px] font-bold text-slate-400">Entanglement</span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-lg font-black text-white">92%</span>
                <div className="h-1 flex-1 bg-slate-800 rounded-full mb-2">
                  <div className="h-full bg-primary w-[92%] rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="bg-background-dark/50 border border-slate-800 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-primary text-sm">hub</span>
                <span className="text-[10px] font-bold text-slate-400">Duality</span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-lg font-black text-white">80%</span>
                <div className="h-1 flex-1 bg-slate-800 rounded-full mb-2">
                  <div className="h-full bg-primary w-[80%] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={onClose} className="px-6 py-2.5 rounded-lg border border-slate-700 text-slate-300 font-bold text-xs hover:bg-slate-800 transition-all">
              Close Review
            </button>
            <button className="px-6 py-2.5 rounded-lg bg-primary text-background-dark font-black text-xs hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(61,236,245,0.3)]">
              Continue to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
