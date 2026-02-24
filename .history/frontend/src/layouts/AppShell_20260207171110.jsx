import Sidebar from "../components/Sidebar";

export default function AppShell({ children }) {
  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-ink-900">
      <div className="pointer-events-none absolute inset-0 bg-grid bg-[length:48px_48px] opacity-40 dark:opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-glow" />
      <Sidebar />
      <main className="relative ml-64 min-h-screen px-8 py-8">
        <div className="mx-auto max-w-6xl space-y-10">{children}</div>
      </main>
    </div>
  );
}
