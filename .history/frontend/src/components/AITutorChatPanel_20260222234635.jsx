export default function AITutorChatPanel({
  isOpen,
  onToggle,
  headerTitle = "AI Tutor",
  messages = [],
  placeholder = "Ask something...",
  footerNote,
  contextLabel,
  showTimer = false,
  timeRemaining,
  formatTime,
  collapsedLabel = "AI Tutor",
  collapsedSubLabel,
}) {
  const timerText = showTimer && typeof formatTime === "function" ? formatTime(timeRemaining) : null;
  const collapsedSecondary = collapsedSubLabel || timerText;

  return (
    <aside
      className={`flex-shrink-0 border-l border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-surface-dark flex flex-col transition-all duration-300 ${
        isOpen ? "w-80" : "w-16"
      }`}>
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        {isOpen && (
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">smart_toy</span>
            <span className="text-sm font-bold uppercase tracking-widest">{headerTitle}</span>
          </div>
        )}
        <button onClick={onToggle} className="p-1 hover:bg-slate-200 dark:hover:bg-primary/10 rounded-lg">
          <span className="material-symbols-outlined text-sm">{isOpen ? "close" : "chat"}</span>
        </button>
      </div>

      {isOpen && (
        <>
          {contextLabel && (
            <div className="p-4 bg-primary/5 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-sm mt-0.5">info</span>
                <p className="text-[10px] uppercase font-bold text-slate-500 leading-tight">
                  Session Context: <span className="text-primary">{contextLabel}</span>
                </p>
              </div>
            </div>
          )}

          {showTimer && (
            <div className="p-4 border-b border-slate-200 dark:border-slate-800">
              <div className="text-center p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">Time Remaining</div>
                <div className={`text-3xl font-black font-mono ${timeRemaining < 300 ? "text-red-500" : "text-primary"}`}>
                  {timerText}
                </div>
              </div>
            </div>
          )}

          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-tighter text-center py-2 border-b border-dashed border-slate-200 dark:border-slate-800">
              Connection established :: secure_node_v12
            </div>
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col gap-2 ${msg.type === "user" ? "items-end ml-auto" : ""} max-w-[90%]`}>
                <div
                  className={`p-3 rounded-xl ${
                    msg.type === "ai" ? "bg-slate-900 border border-primary/10 rounded-tl-none" : "bg-slate-200 dark:bg-slate-800 rounded-tr-none"
                  }`}>
                  <p className="text-xs leading-relaxed text-slate-800 dark:text-slate-200">{msg.message}</p>
                </div>
                <span className="text-[10px] text-slate-400 ml-1">
                  {msg.type === "ai" ? "DominiA AI" : "You"} • {msg.timestamp}
                </span>
              </div>
            ))}
          </div>

          <div className="p-4 bg-slate-100 dark:bg-primary/5">
            <div className="relative">
              <input
                className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 focus:border-primary focus:ring-0 rounded-xl py-3 px-4 text-xs pr-12 text-slate-900 dark:text-slate-300"
                placeholder={placeholder}
                type="text"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
            {footerNote && <p className="text-[9px] text-slate-400 mt-2 text-center">{footerNote}</p>}
          </div>
        </>
      )}

      {!isOpen && (
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <span className="material-symbols-outlined text-primary text-2xl">smart_toy</span>
          {collapsedSecondary && <div className="transform -rotate-90 text-xs font-mono font-bold text-primary whitespace-nowrap">{collapsedSecondary}</div>}
          {collapsedLabel && !collapsedSecondary && (
            <div className="transform -rotate-90 text-xs font-mono font-bold text-primary whitespace-nowrap">{collapsedLabel}</div>
          )}
        </div>
      )}
    </aside>
  );
}
