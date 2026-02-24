import React, { useState } from "react";
import EditSessionModal from "../components/EditSessionModal";

export default function UnitEditor({ onNavigate }) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingSession, setEditingSession] = useState(null);

  const handleEditSession = (session) => {
    setEditingSession(session);
    setIsEditModalOpen(true);
  };

  const handleSaveSession = (updatedSession) => {
    // Aquí iría la lógica para guardar la sesión
    console.log("Saving session:", updatedSession);
  };

  return (
    <>
      {/* Main Navigation */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/5 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-background-dark">
                <span className="material-symbols-outlined font-bold">rocket_launch</span>
              </div>
              <h1 className="text-xl font-bold tracking-tight text-primary">DominiA</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <button
                onClick={() => onNavigate('home')}
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                Dashboard
              </button>
              <button
                onClick={() => onNavigate('unit-editor')}
                className="text-sm font-medium text-primary border-b-2 border-primary py-5"
              >
                Unit Editor
              </button>
              <button
                onClick={() => onNavigate('subjects')}
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                Library
              </button>
              <button
                onClick={() => onNavigate('analytics')}
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                Analytics
              </button>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden lg:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
              <input className="bg-slate-100 dark:bg-slate-800 border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-primary w-64" placeholder="Search resources..." type="text" />
            </div>
            <button className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              <span className="material-symbols-outlined text-xl">notifications</span>
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-neon-magenta p-0.5">
              <img
                alt="Profile"
                className="w-full h-full rounded-full border-2 border-background-dark"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVlvz7PdhxwGrmLyZ9Anc7X15sC3vsUO69Y9DpX9eED8zY_WiJmvQ6Mn06_YykWMAIGKF5SfDR4YN5rYjOBDaW3YNzwPRlBdq46AmZ5dbhc5fxrvlrl-236uuK-KqlDArXwQt7YzuZKSVMgsyXYvU2y2vi4Dc7sRXNHgb5QG_0YJ7nTcaNX-x_-7Lg4JPyhFPaZjA2t56Y3REbfcwuy4qK-_TJf9O5T0Adtz8ZEHHJE362Nowwo2VlYmrNfslIal6T28WJaSmRjj74"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-6 py-8 flex flex-col gap-8">
        {/* Unit Header Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider">Physics Core</span>
              <span className="text-slate-400 text-sm">Unit ID: QM-402 • Last edit: 2h ago</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">Advanced Quantum Mechanics</h2>
            <p className="text-slate-400 mt-4 max-w-2xl leading-relaxed">
              Exploring wave-particle duality, Schrödinger's equation, and quantum entanglement. Manage your session documents and track student mastery below.
            </p>
          </div>
          <div className="lg:col-span-4 flex items-center justify-around bg-slate-800/40 p-6 rounded-xl border border-slate-700/50">
            {/* Circular Progress */}
            <div className="flex flex-col items-center gap-2">
              <div className="relative w-28 h-28 circular-progress rounded-full flex items-center justify-center">
                <span className="text-2xl font-black text-neon-lime">85%</span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Comprehension</span>
            </div>
            {/* Stats Cards */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 mb-1">Answered</span>
                <div className="flex items-end gap-2">
                  <span className="text-2xl font-black text-primary">142</span>
                  <span className="text-xs text-slate-500">/180</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 mb-1">Failed</span>
                <div className="flex items-end gap-2">
                  <span className="text-2xl font-black text-neon-magenta">38</span>
                  <span className="text-xs text-slate-500">/180</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Document Grid Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">folder_open</span>
              Unit Resources
            </h3>
            <button className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
              View all
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Add New Session Card */}
            <div className="dashed-border min-h-[180px] rounded-xl flex flex-col items-center justify-center gap-3 cursor-pointer group hover:bg-primary/5 transition-all">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">add</span>
              </div>
              <div className="text-center">
                <p className="font-bold text-primary">Add Session / PDF</p>
                <p className="text-xs text-slate-500">Drag and drop or click</p>
              </div>
            </div>

            {/* PDF Card 1 */}
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5 hover:border-primary/50 transition-all hover:shadow-neon-cyan group">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center">
                  <span className="material-symbols-outlined">picture_as_pdf</span>
                </div>
                <button
                  onClick={() => handleEditSession({ name: "Quantum_Basics_V2.pdf", description: "", categoryColor: "Neon Magenta", icon: "science", tags: ["Theory", "Intro"] })}
                  className="text-slate-500 hover:text-white transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
              <h4 className="font-bold text-slate-100 truncate mb-1">Quantum_Basics_V2.pdf</h4>
              <div className="flex items-center gap-3 text-[10px] text-slate-400 mb-4 font-medium uppercase tracking-tighter">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">schedule</span>
                  2h ago
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">data_usage</span>
                  45KB
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-0.5 rounded-full bg-neon-magenta/10 text-neon-magenta text-[9px] font-bold border border-neon-magenta/20 shadow-neon-magenta">Theory</span>
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[9px] font-bold border border-primary/20">Intro</span>
              </div>
            </div>

            {/* PDF Card 2 */}
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5 hover:border-primary/50 transition-all hover:shadow-neon-cyan group">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center">
                  <span className="material-symbols-outlined">picture_as_pdf</span>
                </div>
                <button
                  onClick={() => handleEditSession({ name: "Wave_Function_Notes.pdf", description: "", categoryColor: "Neon Lime", icon: "science", tags: ["Equations", "Math"] })}
                  className="text-slate-500 hover:text-white transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
              <h4 className="font-bold text-slate-100 truncate mb-1">Wave_Function_Notes.pdf</h4>
              <div className="flex items-center gap-3 text-[10px] text-slate-400 mb-4 font-medium uppercase tracking-tighter">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">schedule</span>
                  5h ago
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">data_usage</span>
                  67KB
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-0.5 rounded-full bg-neon-lime/10 text-neon-lime text-[9px] font-bold border border-neon-lime/20 shadow-neon-lime">Equations</span>
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[9px] font-bold border border-primary/20">Math</span>
              </div>
            </div>

            {/* PDF Card 3 */}
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5 hover:border-primary/50 transition-all hover:shadow-neon-cyan group">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center">
                  <span className="material-symbols-outlined">picture_as_pdf</span>
                </div>
                <button
                  onClick={() => handleEditSession({ name: "Heisenberg_Principle.pdf", description: "", categoryColor: "Primary", icon: "science", tags: ["History", "Advanced"] })}
                  className="text-slate-500 hover:text-white transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
              <h4 className="font-bold text-slate-100 truncate mb-1">Heisenberg_Principle.pdf</h4>
              <div className="flex items-center gap-3 text-[10px] text-slate-400 mb-4 font-medium uppercase tracking-tighter">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">schedule</span>
                  1d ago
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">data_usage</span>
                  52KB
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[9px] font-bold border border-primary/20">History</span>
                <span className="px-2 py-0.5 rounded-full bg-neon-magenta/10 text-neon-magenta text-[9px] font-bold border border-neon-magenta/20">Advanced</span>
              </div>
            </div>
          </div>
        </section>

        {/* History and Analytics Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Recent Questions History */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-neon-magenta">history</span>
                Recent Performance
              </h3>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded bg-slate-800 text-xs font-medium text-slate-300">All Tags</span>
                <span className="px-3 py-1 rounded bg-slate-800 text-xs font-medium text-slate-300">Newest</span>
              </div>
            </div>
            <div className="space-y-3">
              {/* History Item 1 */}
              <div className="bg-slate-800/30 border border-slate-700/30 rounded-lg overflow-hidden transition-all hover:bg-slate-800/50">
                <div className="p-4 flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-neon-lime/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-neon-lime">check_circle</span>
                    </div>
                    <div>
                      <p className="font-bold text-white">Wave function normalization question</p>
                      <p className="text-xs text-slate-400">Answered correctly • 2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 rounded bg-neon-lime/10 text-neon-lime text-[10px] font-bold">Correct</span>
                    <span className="material-symbols-outlined text-slate-400">expand_more</span>
                  </div>
                </div>
              </div>

              {/* History Item 2 (Expanded Example) */}
              <div className="bg-slate-800/30 border border-primary/30 rounded-lg overflow-hidden">
                <div className="p-4 flex items-center justify-between border-b border-slate-700/30">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-neon-magenta/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-neon-magenta">cancel</span>
                    </div>
                    <div>
                      <p className="font-bold text-white">Heisenberg uncertainty principle</p>
                      <p className="text-xs text-slate-400">Incorrect answer • 4 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 rounded bg-neon-magenta/10 text-neon-magenta text-[10px] font-bold">Incorrect</span>
                    <span className="material-symbols-outlined text-slate-400">expand_less</span>
                  </div>
                </div>
                <div className="p-4 bg-slate-900/50">
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Your Answer</p>
                      <p className="text-sm text-slate-300">Δx * Δp ≥ h/4π</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Correct Answer</p>
                      <p className="text-sm text-neon-lime">Δx * Δp ≥ ħ/2</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Explanation</p>
                      <p className="text-sm text-slate-300">The Heisenberg uncertainty principle states that the product of the uncertainties in position and momentum is at least h-bar over 2.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* History Item 3 */}
              <div className="bg-slate-800/30 border border-slate-700/30 rounded-lg overflow-hidden transition-all hover:bg-slate-800/50">
                <div className="p-4 flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-neon-lime/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-neon-lime">check_circle</span>
                    </div>
                    <div>
                      <p className="font-bold text-white">Schrödinger equation derivation</p>
                      <p className="text-xs text-slate-400">Answered correctly • 6 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 rounded bg-neon-lime/10 text-neon-lime text-[10px] font-bold">Correct</span>
                    <span className="material-symbols-outlined text-slate-400">expand_more</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Side Information Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">analytics</span>
                Unit Analytics
              </h3>
              <div className="mb-6">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-3">Score History</p>
                <div className="h-20 flex items-end gap-1 px-1">
                  <div className="bg-neon-lime w-4 rounded-t" style={{ height: "60%" }}></div>
                  <div className="bg-neon-lime w-4 rounded-t" style={{ height: "75%" }}></div>
                  <div className="bg-neon-magenta w-4 rounded-t" style={{ height: "45%" }}></div>
                  <div className="bg-neon-lime w-4 rounded-t" style={{ height: "80%" }}></div>
                  <div className="bg-neon-lime w-4 rounded-t" style={{ height: "70%" }}></div>
                  <div className="bg-primary w-4 rounded-t" style={{ height: "85%" }}></div>
                  <div className="bg-neon-lime w-4 rounded-t" style={{ height: "90%" }}></div>
                </div>
                <div className="flex justify-between mt-2 text-[10px] text-slate-500 font-medium">
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-3">Top Weaknesses</p>
                <ul className="space-y-3">
                  <li className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">Mathematical derivations</span>
                    <span className="text-xs text-neon-magenta font-bold">8 fails</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">Quantum concepts</span>
                    <span className="text-xs text-neon-magenta font-bold">6 fails</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">Unit conversions</span>
                    <span className="text-xs text-neon-magenta font-bold">4 fails</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-neon-magenta/10 border border-primary/20 rounded-xl p-6 relative overflow-hidden group">
              <div className="relative z-10">
                <h4 className="font-bold text-primary mb-2">Ready for a Mock Exam?</h4>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">Generate a practice test based on all 3 session PDFs and your recent weak spots.</p>
                <button className="px-4 py-2 bg-primary text-white rounded-lg font-bold text-sm hover:bg-primary/80 transition-colors">Generate Exam</button>
              </div>
              <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-7xl opacity-10 text-primary rotate-12 group-hover:scale-110 transition-transform">school</span>
            </div>
          </div>
        </section>
      </main>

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

      {/* Edit Session Modal */}
      <EditSessionModal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} sessionData={editingSession} onSave={handleSaveSession} />
    </>
  );
}
