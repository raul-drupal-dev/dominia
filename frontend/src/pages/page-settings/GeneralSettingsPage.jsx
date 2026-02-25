export default function GeneralSettingsPage({ theme = "dark", setTheme }) {
  const isDark = theme === "dark";
  const cardBg = isDark ? "bg-card-dark" : "bg-white";
  const controlBg = isDark ? "bg-slate-900 text-slate-300" : "bg-white text-slate-900";

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h3 className="text-2xl font-bold mb-1">General</h3>
        <p className="text-slate-400 text-sm">Core interface settings. This section is ready to be extended dynamically by modules.</p>
      </div>

      <div className={`p-6 rounded-xl ${cardBg} border border-border-cyan space-y-6`}>
        <div className="space-y-3">
          <label className="text-sm font-semibold">Interface Theme</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setTheme?.("light")}
              className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                !isDark ? "border-primary bg-primary/5 shadow-neon text-primary" : `border-border-cyan ${isDark ? "bg-card-dark" : "bg-white"}`
              }`}>
              <span className={`material-symbols-outlined text-3xl ${!isDark ? "text-primary" : "text-slate-500"}`}>light_mode</span>
              <span className={`text-xs font-medium ${!isDark ? "text-primary" : ""}`}>Light</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme?.("dark")}
              className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                isDark ? "border-primary bg-primary/5 shadow-neon text-primary" : `border-border-cyan ${isDark ? "bg-card-dark" : "bg-white"}`
              }`}>
              <span className={`material-symbols-outlined text-3xl ${isDark ? "text-primary" : "text-slate-500"}`}>dark_mode</span>
              <span className={`text-xs font-medium ${isDark ? "text-primary" : ""}`}>Dark</span>
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold">Language Preference</label>
          <select className={`w-full ${controlBg} border border-border-cyan rounded-lg text-sm py-3 px-4 outline-none focus:ring-1 focus:ring-primary`} defaultValue="English (US)">
            <option>English (US)</option>
            <option>Spanish (ES)</option>
            <option>Japanese (JP)</option>
            <option>German (DE)</option>
          </select>
          <p className="text-[10px] text-slate-500">Design-only mode: changes are local and not persisted yet.</p>
        </div>
      </div>
    </div>
  );
}
