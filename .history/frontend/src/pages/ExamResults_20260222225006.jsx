import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

// Mock results data
const mockResults = {
  examId: 1,
  title: "Quantum Mechanics Midterm",
  subject: "Physics",
  score: 85,
  totalQuestions: 50,
  correctAnswers: 42,
  timeConsumed: { minutes: 38, seconds: 12 },
  averageTimePerQuestion: 45, // seconds
  passed: true,
  requiredScore: 70,
  performance: "above average",
  aiAnalysis: {
    strengths: "You demonstrated exceptional mastery in Graph Theory and Binary Search Trees. Response time was 30% faster than average.",
    weaknesses: "Difficulty was noted in Dynamic Programming optimizations. Reviewing Memoization strategies is recommended.",
    tips: [
      'Re-watch "Unit 4: DP Recursion"',
      'Practice 5 "Knapsack" variations',
      'Review Heapify complexity'
    ]
  },
  questions: [
    {
      id: 1,
      number: 1,
      question: "What is the worst-case time complexity of a QuickSort algorithm?",
      userAnswer: "O(n²)",
      correctAnswer: "O(n²)",
      isCorrect: true,
      aiInsight: "QuickSort performs poorly when the pivot selection consistently results in unbalanced partitions (like sorting an already sorted array with the first element as pivot). You correctly identified this edge case!"
    },
    {
      id: 2,
      number: 2,
      question: "Which data structure uses the LIFO principle?",
      userAnswer: "Queue",
      correctAnswer: "Stack",
      isCorrect: false,
      aiInsight: "A Queue follows FIFO (First-In, First-Out), like a line at a store. A Stack follows LIFO (Last-In, First-Out), like a stack of plates. Remember: 'Last added is the first out.'"
    }
  ]
};

export default function ExamResults() {
  const navigate = useNavigate();
  const { examId } = useParams();
  const [filterStatus, setFilterStatus] = useState("all"); // 'all', 'correct', 'incorrect'

  const filteredQuestions = mockResults.questions.filter((q) => {
    if (filterStatus === "correct") return q.isCorrect;
    if (filterStatus === "incorrect") return !q.isCorrect;
    return true;
  });

  const incorrectCount = mockResults.questions.filter(q => !q.isCorrect).length;

  return (
    <div className="flex-1 overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2">
          <span className="text-slate-500 text-sm">Exams</span>
          <span className="material-symbols-outlined text-xs text-slate-600">chevron_right</span>
          <span className="font-bold text-white">{mockResults.title}</span>
        </div>

        {/* Hero Summary Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Score Card */}
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex items-center gap-6 shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90">
                <circle
                  className="text-white/5"
                  cx="48"
                  cy="48"
                  fill="transparent"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                ></circle>
                <circle
                  className="text-primary"
                  cx="48"
                  cy="48"
                  fill="transparent"
                  r="40"
                  stroke="currentColor"
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 * (1 - mockResults.score / 100)}
                  strokeLinecap="round"
                  strokeWidth="8"
                ></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-white">{mockResults.score}%</span>
              </div>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Score Summary</p>
              <h3 className="text-2xl font-black text-white">
                {mockResults.correctAnswers} <span className="text-slate-600 text-lg font-normal">/ {mockResults.totalQuestions}</span>
              </h3>
              <p className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 mt-1 uppercase tracking-tighter">
                <span className="material-symbols-outlined text-xs">trending_up</span> {mockResults.performance}
              </p>
            </div>
          </div>

          {/* Pass/Fail Card */}
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex flex-col justify-center items-center shadow-2xl relative overflow-hidden group">
            <div className={`absolute inset-0 bg-gradient-to-br ${mockResults.passed ? 'from-emerald-500/5' : 'from-red-500/5'} to-transparent`}></div>
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-3">Final Outcome</p>
            <div className={`px-8 py-3 ${mockResults.passed ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'} rounded-xl border font-black text-3xl tracking-widest shadow-[0_0_20px_rgba(16,185,129,0.1)]`}>
              {mockResults.passed ? "PASSED" : "FAILED"}
            </div>
            <p className="text-[10px] mt-3 text-slate-500 font-medium">REQUIRED: {mockResults.requiredScore}% MINIMUM</p>
          </div>

          {/* Time Card */}
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex items-center gap-6 shadow-2xl relative overflow-hidden group">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-primary border border-white/10">
              <span className="material-symbols-outlined text-3xl font-light">timer</span>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Time Consumed</p>
              <h3 className="text-2xl font-black text-white">
                {mockResults.timeConsumed.minutes}<span className="text-primary text-sm font-bold ml-1">m</span> {mockResults.timeConsumed.seconds}<span className="text-primary text-sm font-bold ml-1">s</span>
              </h3>
              <p className="text-[10px] text-slate-500 mt-1 font-medium">AVG PER Q: {mockResults.averageTimePerQuestion}S</p>
            </div>
          </div>
        </div>

        {/* AI Performance Analysis */}
        <section className="border border-primary/30 bg-primary/5 p-8 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full -mr-16 -mt-16"></div>
          <div className="flex items-center gap-3 mb-6 relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-[#0b0f1a]">
              <span className="material-symbols-outlined">psychology</span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">AI Performance Analysis</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Strengths */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-widest">
                <span className="material-symbols-outlined text-sm">check_circle</span> STRENGTHS
              </div>
              <p className="text-sm leading-relaxed text-slate-300">{mockResults.aiAnalysis.strengths}</p>
            </div>
            {/* Weaknesses */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                <span className="material-symbols-outlined text-sm">warning</span> AREAS TO IMPROVE
              </div>
              <p className="text-sm leading-relaxed text-slate-300">{mockResults.aiAnalysis.weaknesses}</p>
            </div>
            {/* Tips */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-widest">
                <span className="material-symbols-outlined text-sm">lightbulb</span> ACTIONABLE TIPS
              </div>
              <ul className="text-sm space-y-2 text-slate-300 list-none">
                {mockResults.aiAnalysis.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-primary text-lg leading-none">•</span> {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Question Review List */}
        <section>
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <h2 className="text-xl font-bold">Review Questions</h2>
            <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
              <button
                onClick={() => setFilterStatus("all")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  filterStatus === "all"
                    ? "bg-white/10 text-white shadow-lg border border-white/10"
                    : "text-slate-500 hover:text-white"
                }`}
              >
                All ({mockResults.totalQuestions})
              </button>
              <button
                onClick={() => setFilterStatus("correct")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  filterStatus === "correct"
                    ? "bg-white/10 text-white shadow-lg border border-white/10"
                    : "text-slate-500 hover:text-white"
                }`}
              >
                Correct ({mockResults.correctAnswers})
              </button>
              <button
                onClick={() => setFilterStatus("incorrect")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  filterStatus === "incorrect"
                    ? "bg-white/10 text-white shadow-lg border border-white/10"
                    : "text-slate-500 hover:text-white"
                }`}
              >
                Incorrect ({incorrectCount})
              </button>
            </div>
          </div>

          {/* Question Cards Stack */}
          <div className="space-y-4">
            {filteredQuestions.map((question) => (
              <div
                key={question.id}
                className={`bg-background-dark/40 border rounded-2xl overflow-hidden shadow-sm ${
                  question.isCorrect
                    ? "border-primary/10"
                    : "border-2 border-primary/20 relative"
                }`}
              >
                {!question.isCorrect && <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>}
                <div className="p-6">
                  {/* Question Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold ${
                          question.isCorrect
                            ? "bg-emerald-500/10 text-emerald-500"
                            : "bg-primary/10 text-primary"
                        }`}
                      >
                        {String(question.number).padStart(2, "0")}
                      </span>
                      <h4 className="font-semibold text-lg">{question.question}</h4>
                    </div>
                    <span
                      className={`flex items-center gap-1 text-xs font-bold uppercase tracking-wider ${
                        question.isCorrect ? "text-emerald-500" : "text-primary"
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm">
                        {question.isCorrect ? "check" : "close"}
                      </span>{" "}
                      {question.isCorrect ? "Correct" : "Incorrect"}
                    </span>
                  </div>

                  {/* Answers Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {/* User Answer */}
                    <div
                      className={`p-4 rounded-xl border ${
                        question.isCorrect
                          ? "border-emerald-500/20 bg-emerald-500/5"
                          : "border-primary/20 bg-primary/5"
                      }`}
                    >
                      <p className="text-xs text-slate-500 mb-1 uppercase font-bold">Your Answer</p>
                      <p className={`font-medium ${!question.isCorrect ? "text-primary" : ""}`}>
                        {question.userAnswer}
                      </p>
                    </div>
                    {/* Correct Answer */}
                    <div
                      className={`p-4 rounded-xl border ${
                        question.isCorrect
                          ? "border-primary/5 bg-primary/5 opacity-60"
                          : "border-emerald-500/20 bg-emerald-500/5"
                      }`}
                    >
                      <p className="text-xs text-slate-500 mb-1 uppercase font-bold">Correct Answer</p>
                      <p className="font-medium">{question.correctAnswer}</p>
                    </div>
                  </div>

                  {/* AI Insight */}
                  <div className="p-4 rounded-xl bg-cyan-500/5 border-l-4 border-cyan-500">
                    <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 mb-2 font-bold text-xs uppercase">
                      <span className="material-symbols-outlined text-sm">auto_awesome</span> AI Insight
                    </div>
                    <p className="text-sm text-slate-300">{question.aiInsight}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Action Bar */}
        <footer className="mt-12 pt-8 border-t border-primary/10 flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => navigate(`/exams/${examId}`)}
            className="px-8 py-3 rounded-xl border border-primary/20 font-bold hover:bg-primary/5 transition-all"
          >
            Retake Exam
          </button>
          <button
            onClick={() => navigate("/")}
            className="px-8 py-3 rounded-xl border border-primary text-primary font-bold hover:bg-primary/10 transition-all"
          >
            Go to Dashboard
          </button>
          <button
            onClick={() => navigate("/subjects")}
            className="px-8 py-3 rounded-xl bg-primary text-slate-900 font-bold shadow-lg shadow-primary/30 hover:opacity-90 transition-all"
          >
            Review Subject
          </button>
        </footer>
      </div>
    </div>
  );
}
