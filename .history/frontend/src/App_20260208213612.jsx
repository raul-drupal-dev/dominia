import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import Home from "./pages/Home";
import ExamBuilder from "./pages/ExamBuilder";
import Subject from "./pages/Subject";
import Subjects from "./pages/Subjects";
import UnitEditor from "./pages/UnitEditor";

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [activePage, setActivePage] = useState(() => {
    // Recuperar la página activa del localStorage o usar "home" por defecto
    return localStorage.getItem("activePage") || "home";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Guardar la página activa en localStorage cuando cambie
  useEffect(() => {
    localStorage.setItem("activePage", activePage);
  }, [activePage]);

  const renderPage = () => {
    switch (activePage) {
      case "subjects":
        return <Subjects onOpenSubject={() => setActivePage("subject")} />;
      case "subject":
        return <Subject onGenerateExam={() => setActivePage("generate")} onEditUnit={() => setActivePage("unit-editor")} />;
      case "unit-editor":
        return <UnitEditor />;
      case "analytics":
        return (
          <div className="flex-1 flex items-center justify-center">
            <h1 className="text-2xl font-bold">Analytics Page</h1>
          </div>
        );
      case "generate":
        return <ExamBuilder />;
      case "home":
      default:
        return <Home />;
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
      <div className="flex h-screen overflow-hidden">
        <Sidebar activePage={activePage} onNavigate={setActivePage} />
        {/* Main Content Area */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          <TopBar currentPage={activePage} theme={theme} onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
