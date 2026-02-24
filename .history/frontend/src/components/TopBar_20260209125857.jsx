import { Link, useLocation } from "react-router-dom";

function humanizeSegment(segment) {
  if (!segment) return "";
  return segment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function TopBar({ theme, onToggleTheme }) {
  const location = useLocation();
  const parts = location.pathname.split("/").filter(Boolean);

  let parentLabel = "Dashboard";
  let titleLabel = "Overview";
  if (parts.length > 0) {
    parentLabel = humanizeSegment(parts[0]);
    titleLabel = parts.length > 1 ? humanizeSegment(parts[1]) : "Directory";
  }

  // Build breadcrumb links. Skip adding a clickable 'units' segment —
  // the following segment (unit id) will be shown as plain text.
  const crumbs = [];
  let pathAcc = "";
  crumbs.push({ name: "Dashboard", to: "/" });
  let sawUnits = false;
  parts.forEach((p) => {
    if (p === "units") {
      sawUnits = true;
      pathAcc += `/${p}`;
      return;
    }

    pathAcc += `/${p}`;
    if (sawUnits) {
      // this is the unit segment; render as non-clickable
      crumbs.push({ name: humanizeSegment(p), to: null });
      sawUnits = false;
    } else {
      crumbs.push({ name: humanizeSegment(p), to: pathAcc });
    }
  });

  return (
    <>
      {/* Top Header */}
      <header className="h-16 flex items-center justify-between px-6 lg:px-10 bg-white/50 dark:bg-background-dark/50 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <nav className="flex items-center gap-2 text-sm text-slate-500">
            {crumbs.map((c, idx) => (
              <span key={c.to ?? `${c.name}-${idx}`} className="flex items-center gap-2">
                {c.to ? (
                  <Link to={c.to} className="hover:underline text-slate-500">
                    {c.name}
                  </Link>
                ) : (
                  <span className="text-slate-500">{c.name}</span>
                )}
                {idx < crumbs.length - 1 && <span className="material-symbols-outlined text-xs text-slate-400">chevron_right</span>}
              </span>
            ))}
          </nav>
          <h2 className="text-sm font-bold tracking-wide ml-4">{titleLabel}</h2>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex bg-slate-100 dark:bg-slate-800 rounded p-0.5">
            <button className="px-3 py-1 text-[10px] font-bold rounded bg-white dark:bg-surface-dark shadow-sm">ES</button>
            <button className="px-3 py-1 text-[10px] font-bold text-slate-400">EN</button>
          </div>
          <button
            onClick={onToggleTheme}
            className="w-10 h-10 flex items-center justify-center rounded border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle theme">
            <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">{theme === "dark" ? "dark_mode" : "light_mode"}</span>
          </button>
        </div>
      </header>
    </>
  );
}
