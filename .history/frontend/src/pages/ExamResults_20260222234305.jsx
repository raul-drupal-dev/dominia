import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

// Mock exam attempts history
const mockExamAttempts = [
  {
    attemptNumber: 1,
    date: "Feb 18, 2026",
    score: 65,
    totalQuestions: 50,
    correctAnswers: 32,
    timeConsumed: { minutes: 42, seconds: 35 },
    averageTimePerQuestion: 51,
    passed: false,
    requiredScore: 70,
    performance: "below average",
    aiAnalysis: {
      strengths: "Good understanding of basic concepts and terminology.",
      weaknesses: "Struggled with Dynamic Programming and Graph Theory. Time management needs improvement.",
      tips: ['Review "Unit 3: DP Fundamentals"', "Practice graph traversal problems", "Work on speed with timed quizzes"],
    },
    questions: [
      {
        id: 1,
        number: 1,
        question: "What is the worst-case time complexity of a QuickSort algorithm?",
        userAnswer: "O(n log n)",
        correctAnswer: "O(n²)",
        isCorrect: false,
        aiInsight: "Remember that QuickSort's worst case occurs with poor pivot selection, resulting in quadratic time complexity.",
      },
      {
        id: 2,
        number: 2,
        question: "Which data structure uses the LIFO principle?",
        userAnswer: "Stack",
        correctAnswer: "Stack",
        isCorrect: true,
        aiInsight: "Correct! A Stack follows Last-In, First-Out principle.",
      },
    ],
  },
  {
    attemptNumber: 2,
    date: "Feb 20, 2026",
    score: 75,
    totalQuestions: 50,
    correctAnswers: 37,
    timeConsumed: { minutes: 40, seconds: 18 },
    averageTimePerQuestion: 48,
    passed: true,
    requiredScore: 70,
    performance: "average",
    aiAnalysis: {
      strengths: "Improved on Dynamic Programming questions. Better time management.",
      weaknesses: "Still some confusion with advanced graph algorithms.",
      tips: ['Review "Unit 5: Advanced Graphs"', "Practice more DP variations", "Review complexity analysis"],
    },
    questions: [
      {
        id: 1,
        number: 1,
        question: "What is the worst-case time complexity of a QuickSort algorithm?",
        userAnswer: "O(n²)",
        correctAnswer: "O(n²)",
        isCorrect: true,
        aiInsight: "Great improvement! You correctly identified the worst-case scenario.",
      },
      {
        id: 2,
        number: 2,
        question: "Which data structure uses the LIFO principle?",
        userAnswer: "Queue",
        correctAnswer: "Stack",
        isCorrect: false,
        aiInsight: "Be careful - Queue is FIFO (First-In, First-Out), while Stack is LIFO.",
      },
    ],
  },
  {
    attemptNumber: 3,
    date: "Feb 22, 2026",
    score: 85,
    totalQuestions: 50,
    correctAnswers: 42,
    timeConsumed: { minutes: 38, seconds: 12 },
    averageTimePerQuestion: 45,
    passed: true,
    requiredScore: 70,
    performance: "above average",
    aiAnalysis: {
      strengths: "You demonstrated exceptional mastery in Graph Theory and Binary Search Trees. Response time was 30% faster than average.",
      weaknesses: "Difficulty was noted in Dynamic Programming optimizations. Reviewing Memoization strategies is recommended.",
      tips: ['Re-watch "Unit 4: DP Recursion"', 'Practice 5 "Knapsack" variations', "Review Heapify complexity"],
    },
    questions: [
      {
        id: 1,
        number: 1,
        question: "What is the worst-case time complexity of a QuickSort algorithm?",
        userAnswer: "O(n²)",
        correctAnswer: "O(n²)",
        isCorrect: true,
        aiInsight:
          "QuickSort performs poorly when the pivot selection consistently results in unbalanced partitions (like sorting an already sorted array with the first element as pivot). You correctly identified this edge case!",
      },
      {
        id: 2,
        number: 2,
        question: "Which data structure uses the LIFO principle?",
        userAnswer: "Queue",
        correctAnswer: "Stack",
        isCorrect: false,
        aiInsight: "A Queue follows FIFO (First-In, First-Out), like a line at a store. A Stack follows LIFO (Last-In, First-Out), like a stack of plates. Remember: 'Last added is the first out.'",
      },
    ],
  },
];

export default function ExamResults() {
  const navigate = useNavigate();
  const { examId } = useParams();
  const [selectedAttempt, setSelectedAttempt] = useState(mockExamAttempts.length - 1); // Default to latest
  const [filterStatus, setFilterStatus] = useState("all"); // 'all', 'correct', 'incorrect'
  const [isChatOpen, setIsChatOpen] = useState(true);
  const [chatMessages, setChatMessages] = useState([
    {
      type: "ai",
      message: "Congratulations on completing the exam! I can see you've improved significantly from your previous attempts. Would you like me to explain any of your mistakes or create a study plan?",
      timestamp: "Just now",
    },
  ]);

  const handleAskMore = (question) => {
    setIsChatOpen(true);
    setChatMessages((prev) => [
      ...prev,
      {
        type: "user",
        message: `Explain more about question ${question.number}: ${question.question}`,
        timestamp: "Just now",
      },
      {
        type: "ai",
        message: `Sure - here's a deeper explanation of why the correct answer is "${question.correctAnswer}". ${question.aiInsight} If you want, I can also provide a step-by-step example.`,
        timestamp: "Just now",
      },
    ]);
  };

  const mockResults = mockExamAttempts[selectedAttempt];

  const filteredQuestions = mockResults.questions.filter((q) => {
    if (filterStatus === "correct") return q.isCorrect;
    if (filterStatus === "incorrect") return !q.isCorrect;
    return true;
  });

  const incorrectCount = mockResults.questions.filter((q) => !q.isCorrect).length;

  return (
    <div className="flex-1 h-full overflow-hidden flex">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Breadcrumb with Attempt Selector */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"></div>
              <div className="relative group">
                <select
                  value={selectedAttempt}
                  onChange={(e) => setSelectedAttempt(Number(e.target.value))}
                  className="appearance-none bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg py-2 pl-4 pr-10 text-sm font-bold text-slate-900 dark:text-white focus:ring-1 focus:ring-primary focus:border-primary cursor-pointer">
                  {mockExamAttempts.map((attempt, idx) => (
                    <option key={idx} value={idx}>
                      Attempt #{attempt.attemptNumber} - {attempt.score}% ({attempt.date})
                    </option>
                  ))}
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">expand_more</span>
              </div>
            </div>

            {/* Hero Summary Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Score Card */}
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex items-center gap-6 shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90">
                    <circle className="text-white/5" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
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
                      strokeWidth="8"></circle>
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
                <div className={`absolute inset-0 bg-gradient-to-br ${mockResults.passed ? "from-emerald-500/5" : "from-red-500/5"} to-transparent`}></div>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-3">Final Outcome</p>
                <div
                  className={`px-8 py-3 ${mockResults.passed ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"} rounded-xl border font-black text-3xl tracking-widest shadow-[0_0_20px_rgba(16,185,129,0.1)]`}>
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
                    {mockResults.timeConsumed.minutes}
                    <span className="text-primary text-sm font-bold ml-1">m</span> {mockResults.timeConsumed.seconds}
                    <span className="text-primary text-sm font-bold ml-1">s</span>
                  </h3>
                  <p className="text-[10px] text-slate-500 mt-1 font-medium">AVG PER Q: {mockResults.averageTimePerQuestion}S</p>
                </div>
              </div>
            </div>

            {/* Attempts History & AI Analysis Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Attempts History Graph */}
              <div className="lg:col-span-4 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">analytics</span>
                    Attempts History
                  </h3>
                  <span className="text-xs text-slate-500">{mockExamAttempts.length} total attempts</span>
                </div>
                <div className="mb-6">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-4">Score Progress</p>
                  <div className="h-32 flex items-end gap-3 px-1 justify-center">
                    {mockExamAttempts.map((attempt, idx) => {
                      const height = attempt.score;
                      const isSelected = idx === selectedAttempt;
                      const isPassed = attempt.passed;
                      return (
                        <div
                          key={idx}
                          className={`w-4 rounded-t transition-all cursor-pointer ${isPassed ? "bg-[#39ff14]" : "bg-[#ff4fd8]"} ${
                            isSelected ? "ring-2 ring-primary ring-offset-2 dark:ring-offset-surface-dark" : "opacity-60 hover:opacity-80"
                          }`}
                          style={{ height: `${height}%` }}
                          onClick={() => setSelectedAttempt(idx)}
                          title={`Attempt #${attempt.attemptNumber}: ${attempt.score}%`}></div>
                      );
                    })}
                  </div>
                  <div className="flex justify-center gap-8 mt-3 text-[10px] text-slate-500 font-medium">
                    {mockExamAttempts.map((attempt, idx) => (
                      <span key={idx} className={idx === selectedAttempt ? "text-primary font-bold" : ""}>
                        #{attempt.attemptNumber}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-center gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-[#39ff14]"></div>
                    <span className="text-slate-400">Passed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-[#ff4fd8]"></div>
                    <span className="text-slate-400">Failed</span>
                  </div>
                </div>
              </div>

              {/* AI Performance Analysis */}
              <section className="lg:col-span-8 border border-primary/30 bg-primary/5 p-8 rounded-2xl relative overflow-hidden">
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
            </div>

            {/* Question Review List */}
            <section>
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                <h2 className="text-xl font-bold">Review Questions</h2>
                <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
                  <button
                    onClick={() => setFilterStatus("all")}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      filterStatus === "all" ? "bg-white/10 text-white shadow-lg border border-white/10" : "text-slate-500 hover:text-white"
                    }`}>
                    All ({mockResults.totalQuestions})
                  </button>
                  <button
                    onClick={() => setFilterStatus("correct")}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      filterStatus === "correct" ? "bg-white/10 text-white shadow-lg border border-white/10" : "text-slate-500 hover:text-white"
                    }`}>
                    Correct ({mockResults.correctAnswers})
                  </button>
                  <button
                    onClick={() => setFilterStatus("incorrect")}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      filterStatus === "incorrect" ? "bg-white/10 text-white shadow-lg border border-white/10" : "text-slate-500 hover:text-white"
                    }`}>
                    Incorrect ({incorrectCount})
                  </button>
                </div>
              </div>

              {/* Question Cards Stack */}
              <div className="space-y-4">
                {filteredQuestions.map((question) => (
                  <div
                    key={question.id}
                    className={`bg-white dark:bg-surface-dark border rounded-2xl overflow-hidden shadow-sm ${question.isCorrect ? "border-primary/10" : "border-2 border-[#ff4fd8]/20 relative"}`}>
                    {!question.isCorrect && <div className="absolute top-0 left-0 w-1 h-full bg-[#ff4fd8]"></div>}
                    <div className="p-6">
                      {/* Question Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold ${question.isCorrect ? "bg-emerald-500/10 text-emerald-500" : "bg-[#ff4fd8]/10 text-[#ff4fd8]"}`}>
                            {String(question.number).padStart(2, "0")}
                          </span>
                          <h4 className="font-semibold text-lg">{question.question}</h4>
                        </div>
                        <span className={`flex items-center gap-1 text-xs font-bold uppercase tracking-wider ${question.isCorrect ? "text-emerald-500" : "text-[#ff4fd8]"}`}>
                          <span className="material-symbols-outlined text-sm">{question.isCorrect ? "check" : "close"}</span> {question.isCorrect ? "Correct" : "Incorrect"}
                        </span>
                      </div>

                      {/* Answers Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {/* User Answer */}
                        <div className={`p-4 rounded-xl border ${question.isCorrect ? "border-emerald-500/20 bg-emerald-500/5" : "border-[#ff4fd8]/20 bg-[#ff4fd8]/5"}`}>
                          <p className="text-xs text-slate-500 mb-1 uppercase font-bold">Your Answer</p>
                          <p className={`font-medium ${!question.isCorrect ? "text-[#ff4fd8]" : ""}`}>{question.userAnswer}</p>
                        </div>
                        {/* Correct Answer */}
                        <div className={`p-4 rounded-xl border ${question.isCorrect ? "border-primary/5 bg-primary/5 opacity-60" : "border-emerald-500/20 bg-emerald-500/5"}`}>
                          <p className="text-xs text-slate-500 mb-1 uppercase font-bold">Correct Answer</p>
                          <p className="font-medium">{question.correctAnswer}</p>
                        </div>
                      </div>

                      {/* AI Insight */}
                      <div className="p-4 rounded-xl bg-cyan-500/5 border-l-4 border-cyan-500">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-bold text-xs uppercase">
                            <span className="material-symbols-outlined text-sm">auto_awesome</span> AI Insight
                          </div>
                          <button
                            type="button"
                            onClick={() => handleAskMore(question)}
                            className="w-8 h-8 rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/20 transition"
                            aria-label={`Ask AI to explain question ${question.number} in more depth`}
                            title="Ask AI to go deeper">
                            <span className="material-symbols-outlined text-sm">forum</span>
                          </button>
                        </div>
                        <p className="text-sm text-slate-300">{question.aiInsight}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
        {/* Bottom Action Bar */}
        <footer className="p-6 border-t border-slate-200 dark:border-slate-800 flex justify-center items-center gap-4 bg-white dark:bg-background-dark sticky bottom-0 z-10">
          <button
            onClick={() => navigate(`/exams/${examId}`)}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-800 hover:border-primary transition-all font-bold">
            <span className="material-symbols-outlined">refresh</span>
            Retake Exam
          </button>
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-800 hover:border-primary transition-all font-bold">
            <span className="material-symbols-outlined">home</span>
            Go to Dashboard
          </button>
          <button onClick={() => navigate("/subjects")} className="flex items-center gap-2 px-8 py-2.5 rounded-xl bg-primary text-slate-900 hover:opacity-90 transition-all font-bold">
            <span className="material-symbols-outlined">assignment</span>
            Create Study Plan
          </button>
        </footer>
      </div>

      {/* Right Sidebar - AI Chat Panel */}
      <aside className={`flex-shrink-0 border-l border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-surface-dark flex flex-col transition-all duration-300 ${isChatOpen ? "w-80" : "w-16"}`}>
        {/* Header with Toggle */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          {isChatOpen && (
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">smart_toy</span>
              <span className="text-sm font-bold uppercase tracking-widest">AI Tutor</span>
            </div>
          )}
          <button onClick={() => setIsChatOpen(!isChatOpen)} className="p-1 hover:bg-slate-200 dark:hover:bg-primary/10 rounded-lg">
            <span className="material-symbols-outlined text-sm">{isChatOpen ? "close" : "chat"}</span>
          </button>
        </div>

        {isChatOpen && (
          <>
            {/* Context Header */}
            <div className="p-4 bg-primary/5 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-sm mt-0.5">info</span>
                <p className="text-[10px] uppercase font-bold text-slate-500 leading-tight">
                  Session Context: <span className="text-primary">Exam Results Review</span>
                </p>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              <div className="text-[10px] font-mono text-slate-400 uppercase tracking-tighter text-center py-2 border-b border-dashed border-slate-200 dark:border-slate-800">
                Connection established :: secure_node_v12
              </div>
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex flex-col gap-2 ${msg.type === "user" ? "items-end ml-auto" : ""} max-w-[90%]`}>
                  <div className={`p-3 rounded-xl ${msg.type === "ai" ? "bg-slate-900 border border-primary/10 rounded-tl-none" : "bg-slate-200 dark:bg-slate-800 rounded-tr-none"}`}>
                    <p className="text-xs leading-relaxed text-slate-800 dark:text-slate-200">{msg.message}</p>
                  </div>
                  <span className="text-[10px] text-slate-400 ml-1">
                    {msg.type === "ai" ? "DominiA AI" : "You"} • {msg.timestamp}
                  </span>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="p-4 bg-slate-100 dark:bg-primary/5">
              <div className="relative">
                <input
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 focus:border-primary focus:ring-0 rounded-xl py-3 px-4 text-xs pr-12 text-slate-900 dark:text-slate-300"
                  placeholder="Ask about your results..."
                  type="text"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
            </div>
          </>
        )}

        {/* Collapsed State */}
        {!isChatOpen && (
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <span className="material-symbols-outlined text-primary text-2xl">smart_toy</span>
            <div className="transform -rotate-90 text-xs font-mono font-bold text-primary whitespace-nowrap">AI Tutor</div>
          </div>
        )}
      </aside>
    </div>
  );
}
