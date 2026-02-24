import React, { useState } from "react";
import EditSessionModal from "../components/EditSessionModal";

export default function UnitEditor() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);

  const sessions = [
    {
      id: 1,
      name: "Quantum_Basics_V2.pdf",
      tokens: "1.2k",
      chunks: 45,
      tags: ["Theory", "Intro"],
    },
    {
      id: 2,
      name: "Wave_Function_Notes.pdf",
      tokens: "3.8k",
      chunks: 112,
      tags: ["Equations", "Math"],
    },
    {
      id: 3,
      name: "Heisenberg_Principle.pdf",
      tokens: "850",
      chunks: 28,
      tags: ["History", "Advanced"],
    },
  ];

  const handleEditSession = (session) => {
    setSelectedSession(session);
    setIsModalOpen(true);
  };

  const handleSaveSession = (updatedSession) => {
    // Aquí puedes actualizar el estado o llamar a una API
    console.log("Saved session:", updatedSession);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen">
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
              <a className="text-sm font-medium hover:text-primary transition-colors" href="#">
                Dashboard
              </a>
              <a className="text-sm font-medium text-primary border-b-2 border-primary py-5" href="#">
                Unit Editor
              </a>
              <a className="text-sm font-medium hover:text-primary transition-colors" href="#">
                Library
              </a>
              <a className="text-sm font-medium hover:text-primary transition-colors" href="#">
                Analytics
              </a>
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
            <div className="flex flex-col items-center gap-2">
              <div
                className="relative w-28 h-28 rounded-full flex items-center justify-center"
                style={{ background: "radial-gradient(closest-side, #0f172a 79%, transparent 80% 100%), conic-gradient(#32ff7e 85%, #1e293b 0)" }}>
                <span className="text-2xl font-black text-neon-lime">85%</span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Comprehension</span>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 mb-1">Answered</span>
                <div className="flex items-end gap-2">
                  <span className="text-2xl font-bold text-primary">1,240</span>
                  <span className="text-xs text-neon-lime mb-1">+12%</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 mb-1">Failed</span>
                <div className="flex items-end gap-2">
                  <span className="text-2xl font-bold text-red-500">142</span>
                  <span className="text-xs text-slate-500 mb-1">-2%</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">folder_open</span>
              Unit Resources
            </h3>
            <button className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
              View all <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              className="min-h-[180px] rounded-xl flex flex-col items-center justify-center gap-3 cursor-pointer group hover:bg-primary/5 transition-all"
              style={{
                backgroundImage:
                  "url(https://lh3.googleusercontent.com/aida-public/AB6AXuALVrSIcATGpwKSAS7DQmxAK16iMzIf2SCmQo9YAJxYFbPRirPQ3g0b9K27mGBDIW8-FisCMtKsEokTtlwsuGoQ5nKwqhIgGrxIdirQtHmHUDh1zWzTI3vr0KyN2U_1bNYh3sSQpTNAgWEp25fdNziesc6F2REXNt3f1UNMcQNFONtHvWsBGG_TxNWg9DhzdT24FHcE7bRtlIx8dMNFYzPVkNXwjGfFqYCNtunUjUhaji5fAsxfGteMIInHzD2zUx3BFUjyL8VqGNHq)",
              }}>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">add</span>
              </div>
              <div className="text-center">
                <p className="font-bold text-primary">Add Session / PDF</p>
                <p className="text-xs text-slate-500">Drag and drop or click</p>
              </div>
            </div>
            {sessions.map((session) => (
              <div key={session.id} className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5 hover:border-primary/50 transition-all hover:shadow-neon-cyan group">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center">
                    <span className="material-symbols-outlined">description</span>
                  </div>
                  <button onClick={() => handleEditSession(session)} className="text-slate-500 hover:text-white transition-colors">
                    <span className="material-symbols-outlined">more_vert</span>
                  </button>
                </div>
                <h4 className="font-bold text-slate-100 truncate mb-1">{session.name}</h4>
                <div className="flex items-center gap-3 text-[10px] text-slate-400 mb-4 font-medium uppercase tracking-tighter">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[12px]">token</span> {session.tokens} tokens
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[12px]">segment</span> {session.chunks} chunks
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {session.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[9px] font-bold border border-primary/20">
                      {" "}
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        {/* Otras secciones como History y Analytics aquí, pero omitidas por brevedad */}
      </main>
      <EditSessionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} sessionData={selectedSession} onSave={handleSaveSession} />
    </div>
  );
}
