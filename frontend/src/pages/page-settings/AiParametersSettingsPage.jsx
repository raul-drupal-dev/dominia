import { useState } from "react";

export default function AiParametersSettingsPage({ theme = "dark" }) {
  const isDark = theme === "dark";
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(2048);
  const [model, setModel] = useState("GPT-4o (Omni) - Fastest & Smartest");
  const [autoCorrect, setAutoCorrect] = useState(true);
  const [detailedExplanations, setDetailedExplanations] = useState(false);

  const controlBg = isDark ? "bg-slate-900 text-slate-300" : "bg-white text-slate-900";
  const cardBg = isDark ? "bg-card-dark" : "bg-white";

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h3 className="text-2xl font-bold mb-1">AI Parameters</h3>
        <p className="text-slate-400 text-sm">Fine-tune how DominiA processes your requests and generates responses.</p>
      </div>

      <div className={`p-6 rounded-xl ${cardBg} border border-border-cyan space-y-4`}>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-semibold flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-sm">auto_awesome</span>
            Model Selection
          </label>
          <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded uppercase font-bold tracking-tighter">Pro Feature</span>
        </div>
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className={`w-full ${controlBg} border border-border-cyan rounded-lg text-sm focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 outline-none`}>
          <option>GPT-4o (Omni) - Fastest &amp; Smartest</option>
          <option>Claude 3.5 Sonnet - Creative &amp; Detailed</option>
          <option>Llama 3 70B - Open Source Standard</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`p-6 rounded-xl ${cardBg} border border-border-cyan`}>
          <div className="flex justify-between mb-4">
            <label className="text-sm font-semibold text-slate-300">Temperature</label>
            <span className="text-primary font-bold text-sm">{temperature}</span>
          </div>
          <input className="w-full" max="1" min="0" step="0.1" type="range" value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} />
          <p className="text-[10px] text-slate-500 mt-3">Higher values make output more random.</p>
        </div>
        <div className={`p-6 rounded-xl ${cardBg} border border-border-cyan`}>
          <div className="flex justify-between mb-4">
            <label className="text-sm font-semibold text-slate-300">Max Tokens</label>
            <span className="text-primary font-bold text-sm">{maxTokens}</span>
          </div>
          <input className="w-full" max="4096" min="256" step="128" type="range" value={maxTokens} onChange={(e) => setMaxTokens(Number(e.target.value))} />
          <p className="text-[10px] text-slate-500 mt-3">Limit length of the generated response.</p>
        </div>
      </div>

      <div className={`p-6 rounded-xl ${cardBg} border border-border-cyan space-y-6`}>
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <p className="text-sm font-semibold">Auto-correct responses</p>
            <p className="text-xs text-slate-500">Automatically fix grammar in generated code or text.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input className="sr-only" type="checkbox" checked={autoCorrect} onChange={(e) => setAutoCorrect(e.target.checked)} />
            <div className={`w-11 h-6 rounded-full ${isDark ? "bg-slate-800" : "bg-slate-200"} relative`}>
              <div className={`absolute top-[2px] left-[2px] bg-slate-300 rounded-full h-5 w-5 transition-transform ${autoCorrect ? "translate-x-[20px] bg-background-dark" : ""}`}></div>
            </div>
          </label>
        </div>

        <div className="flex items-center justify-between border-t border-primary/50 pt-6">
          <div className="space-y-0.5">
            <p className="text-sm font-semibold">Detailed explanations</p>
            <p className="text-xs text-slate-500">Include reasoning steps for complex problems.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input className="sr-only" type="checkbox" checked={detailedExplanations} onChange={(e) => setDetailedExplanations(e.target.checked)} />
            <div className={`w-11 h-6 rounded-full ${isDark ? "bg-slate-800" : "bg-slate-200"} relative`}>
              <div className={`absolute top-[2px] left-[2px] bg-slate-300 rounded-full h-5 w-5 transition-transform ${detailedExplanations ? "translate-x-[20px] bg-background-dark" : ""}`}></div>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
}
