import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        {/* Main Content Area */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          <TopBar />
          <Home />
        </main>
      </div>
    </div>
  );
}
