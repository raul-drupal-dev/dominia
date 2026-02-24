import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home", icon: "⌂" },
  { to: "/subject/math", label: "Asignaturas", icon: "✦" },
  { to: "/subject/math/exam/new", label: "Generar examen", icon: "⚡" },
  { to: "/subject/math/exams", label: "Exámenes", icon: "✓" },
  { to: "/settings", label: "Configuración", icon: "⚙" },
];

export default function Sidebar() {
  return (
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
  );
}
