export default function SecuritySettingsPage({ theme = "dark" }) {
  const isDark = theme === "dark";
  const cardBg = isDark ? "bg-card-dark" : "bg-white";

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h3 className="text-2xl font-bold mb-1">Security</h3>
        <p className="text-slate-400 text-sm">Security modules and advanced options will be attached dynamically in this section.</p>
      </div>

      <div className={`p-6 rounded-xl ${cardBg} border border-border-cyan`}>
        <p className="text-sm text-slate-400">Placeholder ready for Password, 2FA, sessions and module-provided security controls.</p>
      </div>
    </div>
  );
}
