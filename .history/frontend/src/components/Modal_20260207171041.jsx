export default function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/70 backdrop-blur">
      <div className="w-full max-w-lg rounded-2xl border border-neon-magenta/60 bg-ink-850/95 p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <button className="flat-button" onClick={onClose}>
            Cerrar
          </button>
        </div>
        <div className="mt-6 space-y-4 text-sm text-slate-300">{children}</div>
      </div>
    </div>
  );
}
