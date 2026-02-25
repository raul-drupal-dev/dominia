import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import SettingsSubmenu from "../components/SettingsSubmenu";

export default function Settings({ sections }) {
  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        <SettingsSubmenu sections={sections} />

        <section className="flex-1 overflow-y-auto custom-scrollbar p-8 bg-background-light dark:bg-background-dark">
          <Suspense fallback={<div className="text-sm text-slate-400">Loading settings...</div>}>
            <Outlet />
          </Suspense>
        </section>
      </div>
    </div>
  );
}
