import { useState } from "react";

export default function ProfileSettingsPage({ theme = "dark" }) {
  const isDark = theme === "dark";
  const cardBg = isDark ? "bg-card-dark" : "bg-white";
  const controlBg = isDark ? "bg-slate-900 text-slate-300" : "bg-white text-slate-900";

  const [displayName, setDisplayName] = useState("Alex Sterling");
  const [email, setEmail] = useState("alex.s@dominia.ai");
  const [bio, setBio] = useState("Senior Neural Architect at Nexus Labs. Specialized in LLM orchestration and vector-based automation systems.");

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h3 className="text-2xl font-bold mb-1">Profile</h3>
        <p className="text-slate-400 text-sm">Manage your personal information and public identity.</p>
      </div>

      <div className={`p-6 rounded-xl ${cardBg} border border-border-cyan space-y-5`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400">Display Name</label>
            <input
              className={`w-full ${controlBg} border border-border-cyan rounded-lg text-sm py-2.5 px-4 outline-none focus:border-primary transition-colors`}
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400">Email Address</label>
            <input
              className={`w-full ${controlBg} border border-border-cyan rounded-lg text-sm py-2.5 px-4 outline-none focus:border-primary transition-colors`}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-400">Professional Bio</label>
          <textarea
            className={`w-full ${controlBg} border border-border-cyan rounded-lg text-sm py-2.5 px-4 outline-none focus:border-primary transition-colors`}
            rows="4"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
