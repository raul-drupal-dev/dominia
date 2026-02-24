import React from "react";
import ExamOutcomePopup from "../components/ExamOutcomePopup";

export default function ExamPage() {
  const [showPopup, setShowPopup] = React.useState(false);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-black tracking-tight text-primary">Quantum Mechanics Midterm</h1>
        <p className="text-sm text-slate-400">October 24, 2023 • 14:30</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="col-span-2 bg-surface-dark p-6 rounded-lg border border-border-dark">
          <h2 className="text-lg font-bold mb-2 text-slate-100">Summary</h2>
          <p className="text-slate-300">Detailed breakdown of questions, answers and explanations will appear here. Use this page to review the exam in depth.</p>
        </div>
        <aside className="bg-surface-dark p-4 rounded-lg border border-border-dark">
          <div className="mb-4">
            <div className="text-3xl font-black text-primary">88%</div>
            <div className="text-[10px] text-slate-500 uppercase tracking-tighter">Final Grade</div>
          </div>
          <button onClick={() => setShowPopup(true)} className="w-full px-4 py-2 rounded-lg bg-primary text-background-dark font-bold">
            View Outcome
          </button>
        </aside>
      </div>

      <div className="bg-surface-dark rounded-xl border border-border-dark p-6">
        <h3 className="text-lg font-bold mb-3 text-slate-100">Questions</h3>
        <ul className="space-y-4 text-slate-300">
          <li>Question 1 — Correct</li>
          <li>Question 2 — Incorrect</li>
          <li>Question 3 — Correct</li>
        </ul>
      </div>

      {showPopup && <ExamOutcomePopup onClose={() => setShowPopup(false)} />}
    </div>
  );
}
