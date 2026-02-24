import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import Home from "./pages/Home";
import ExamBuilder from "./pages/ExamBuilder";
import Subject from "./pages/Subject";
import Subjects from "./pages/Subjects";
import UnitEditor from "./pages/UnitEditor";
import ExamsHistory from "./pages/ExamsHistory";
import ExamPage from "./pages/ExamPage";
import ExamResults from "./pages/ExamResults";

export default function App() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        {/* Main Content Area */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          <TopBar theme={theme} onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
          <div className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/subjects" element={<Subjects />} />
              <Route path="/subjects/:subjectId" element={<Subject />} />
              <Route path="/subjects/:subjectId/units/:unitId" element={<UnitEditor />} />
              <Route path="/generate" element={<ExamBuilder />} />
              <Route path="/exams" element={<ExamsHistory />} />
              <Route path="/exams/:examId" element={<ExamPage />} />
              <Route path="/exams/:examId/results" element={<ExamResults />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}
