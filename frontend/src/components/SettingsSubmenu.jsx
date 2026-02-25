import { NavLink } from "react-router-dom";

export default function SettingsSubmenu({ sections }) {
  const getItemClass = ({ isActive }) =>
    isActive
      ? "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/5 text-primary border-l-2 border-primary transition-all text-left shadow-neon"
      : "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/5 transition-all text-left";

  return (
    <nav className="w-64 border-r border-border-cyan bg-slate-50 dark:bg-[#0d1321] p-4 space-y-1">
      <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-4 px-3">Configuration</p>

      {sections.map((section) => (
        <NavLink key={section.id} to={section.path} className={getItemClass}>
          <span className="material-symbols-outlined text-xl">{section.icon}</span>
          <span className="text-sm font-medium">{section.label}</span>
        </NavLink>
      ))}

      <div className="mt-8 px-3">
        <div className="rounded-xl border border-border-cyan p-4 bg-primary/5">
          <p className="text-xs font-bold text-primary mb-1">Usage Status</p>
          <p className="text-[10px] text-slate-400 mb-2">84% of tokens used</p>
          <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-primary shadow-neon w-[84%]"></div>
          </div>
        </div>
      </div>
    </nav>
  );
}
