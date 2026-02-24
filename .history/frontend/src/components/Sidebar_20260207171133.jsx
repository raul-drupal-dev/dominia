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
    <aside className="fixed left-0 top-0 z-40 h-full w-64 border-r border-neon-cyan/40 bg-white/95 px-6 py-6 text-slate-900 dark:bg-ink-950/95 dark:text-slate-100">
      <div className="mb-10 flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl border border-neon-magenta/70 bg-white/90 text-center text-xl leading-10 text-neon-magenta neon-glow-magenta dark:bg-ink-850/90">
        <div>
          <p className="text-lg font-semibold tracking-wide">DominiA</p>
          <p className="text-xs uppercase text-slate-400">Study OS</p>
        </div>
      </div>
      <nav className="space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                isActive ? "border border-neon-cyan/80 bg-ink-850/80 text-white neon-glow" : "text-slate-300 hover:border hover:border-neon-cyan/40 hover:bg-ink-850/60"
              }`
            }>
                  ? 'border border-neon-cyan/80 bg-white/80 text-slate-900 neon-glow dark:bg-ink-850/80 dark:text-white'
            <span>{item.label}</span>
                  : 'text-slate-500 hover:border hover:border-neon-cyan/40 hover:bg-white/70 dark:text-slate-300 dark:hover:bg-ink-850/60'
          </NavLink>
        ))}
      </nav>
      <div className="mt-12 rounded-2xl border border-neon-magenta/50 bg-ink-850/80 p-4">
        <p className="text-xs uppercase text-slate-400">Quick actions</p>
        <button className="mt-3 w-full flat-button flat-button-magenta">Subir PDF</button>
        <button className="mt-3 w-full flat-button">Nuevo examen</button>
      </div>
      <div className="mt-12 rounded-2xl border border-neon-magenta/50 bg-white/80 p-4 dark:bg-ink-850/80">
  );
}
