import { useState, useEffect } from "react";

// Mock exam data
const mockExam = {
  id: 1,
  title: "Quantum Mechanics Midterm",
  subject: "Physics",
  date: "October 24, 2023 • 14:30",
  timeLimit: 90, // minutes, null for no limit
  showSolutionsMode: "inline", // 'inline' or 'end'
  questions: [
    {
      id: 1,
      type: "multiple-choice",
      question: "Explain the primary mechanism behind Quantum Entanglement as it relates to Bell's Inequality.",
      description: "Select the statement that most accurately describes the relationship between local realism and the experimental violations of Bell's Theorem.",
      options: [
        { id: "A", text: "Entanglement requires sub-luminal communication between particles to synchronize states." },
        { id: "B", text: "Experimental violations prove that local hidden variable theories are inconsistent with quantum mechanics." },
        { id: "C", text: "Bell's Inequality only applies to particles with zero spin and cannot be tested experimentally." },
        { id: "D", text: "Entanglement is a purely mathematical construct that has no physical counterpart in non-local systems." },
      ],
      correctAnswer: "B",
      explanation:
        "The violation of Bell's Inequality implies that the universe cannot be both 'local' (no faster-than-light signals) and 'real' (properties exist before measurement) as per Einstein's EPR paradox. When we measure one entangled particle, the state of the other is instantly known, regardless of distance, which contradicts classical local realism.",
    },
    {
      id: 2,
      type: "multiple-choice",
      question: "What is the Heisenberg Uncertainty Principle?",
      description: "Choose the most accurate description of this fundamental principle.",
      options: [
        { id: "A", text: "It is impossible to know both position and momentum of a particle simultaneously with perfect precision." },
        { id: "B", text: "Quantum particles do not have definite properties until measured." },
        { id: "C", text: "Energy and time cannot be measured at the same instant." },
        { id: "D", text: "All measurements in quantum mechanics are inherently flawed." },
      ],
      correctAnswer: "A",
      explanation:
        "The Heisenberg Uncertainty Principle states that there is a fundamental limit to the precision with which certain pairs of physical properties (like position and momentum) can be simultaneously known. This is not due to measurement limitations but is a fundamental property of quantum systems.",
    },
    // Add more questions as needed
  ],
};

export default function ExamPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { questionId: selectedOptionId }
  const [showExplanations, setShowExplanations] = useState({}); // { questionId: boolean }
  const [timeRemaining, setTimeRemaining] = useState(mockExam.timeLimit ? mockExam.timeLimit * 60 : null); // in seconds
  const [isChatOpen, setIsChatOpen] = useState(true);
  const [chatMessages, _setChatMessages] = useState([
    {
      type: "ai",
      message: `Hello! I see you are on Question ${currentQuestionIndex + 1}. This is about ${mockExam.questions[currentQuestionIndex].question.substring(0, 50)}... Do you need any hints?`,
      timestamp: "Just now",
    },
  ]);

  const currentQuestion = mockExam.questions[currentQuestionIndex];

  // Timer countdown
  useEffect(() => {
    if (timeRemaining === null || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // Handle exam timeout
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining]);

  // Format time as MM:SS
  const formatTime = (seconds) => {
    if (seconds === null) return "∞";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Handle answer selection
  const handleAnswerSelect = (optionId) => {
    const questionId = currentQuestion.id;
    setAnswers({ ...answers, [questionId]: optionId });

    // Show explanation immediately if inline mode
    if (mockExam.showSolutionsMode === "inline") {
      setShowExplanations({ ...showExplanations, [questionId]: true });
    }
  };

  // Navigate to next/previous question
  const goToQuestion = (index) => {
    if (index >= 0 && index < mockExam.questions.length) {
      setCurrentQuestionIndex(index);
    }
  };

  // Determine answer status for a question
  const getQuestionStatus = (questionId) => {
    const answer = answers[questionId];
    if (!answer) return "unanswered";
    const question = mockExam.questions.find((q) => q.id === questionId);
    return answer === question.correctAnswer ? "correct" : "incorrect";
  };

  // Get option styling
  const getOptionClass = (optionId) => {
    const questionId = currentQuestion.id;
    const selectedAnswer = answers[questionId];
    const isSelected = selectedAnswer === optionId;
    const isCorrect = optionId === currentQuestion.correctAnswer;
    const showResult = showExplanations[questionId];

    if (!selectedAnswer) {
      // Not answered yet
      return "border-2 border-slate-200 dark:border-slate-800 hover:border-primary bg-white dark:bg-slate-900";
    }

    if (showResult) {
      // Show results
      if (isCorrect) {
        return "border-2 border-[#39ff14] bg-[#39ff14]/5";
      }
      if (isSelected && !isCorrect) {
        return "border-2 border-[#ff4fd8] bg-[#ff4fd8]/5";
      }
    }

    if (isSelected) {
      return "border-2 border-primary bg-primary/5";
    }

    return "border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 opacity-50";
  };

  return (
    <div className="flex-1 h-full overflow-hidden flex">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Question Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-12">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span>Dashboard</span>
              <span className="material-symbols-outlined text-[10px]">chevron_right</span>
              <span>Exams</span>
              <span className="material-symbols-outlined text-[10px]">chevron_right</span>
              <span className="text-slate-900 dark:text-slate-100">Active Exam</span>
            </div>

            {/* Exam Title */}
            <div>
              <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">{mockExam.title}</h1>
              <p className="text-sm text-slate-400 mt-1">{mockExam.date}</p>
            </div>

            {/* Question Navigation Paginator */}
            <div className="flex items-center gap-2 flex-wrap p-4 bg-slate-50 dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mr-2">Questions:</span>
              {mockExam.questions.map((q, idx) => {
                const status = getQuestionStatus(q.id);
                const isCurrent = idx === currentQuestionIndex;
                return (
                  <button
                    key={q.id}
                    onClick={() => goToQuestion(idx)}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold transition-all ${
                      isCurrent
                        ? "bg-primary text-black shadow-lg shadow-primary/20"
                        : status === "correct"
                          ? "bg-[#39ff14]/20 border border-[#39ff14]/50 text-[#39ff14]"
                          : status === "incorrect"
                            ? "bg-[#ff4fd8]/20 border border-[#ff4fd8]/50 text-[#ff4fd8]"
                            : "border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:border-primary"
                    }`}>
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Question Section */}
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest border border-primary/20">
                Question {currentQuestionIndex + 1}
              </span>
              <h3 className="text-3xl font-bold leading-tight text-slate-900 dark:text-primary">{currentQuestion.question}</h3>
              {currentQuestion.description && <p className="text-slate-500 dark:text-slate-400 text-lg max-w-3xl">{currentQuestion.description}</p>}
            </div>

            {/* Answer Options - Vertical Layout */}
            <div className="space-y-3">
              {currentQuestion.options.map((option) => {
                const questionId = currentQuestion.id;
                const selectedAnswer = answers[questionId];
                const isSelected = selectedAnswer === option.id;
                const isCorrect = option.id === currentQuestion.correctAnswer;
                const showResult = showExplanations[questionId];

                return (
                  <button
                    key={option.id}
                    onClick={() => handleAnswerSelect(option.id)}
                    disabled={!!selectedAnswer}
                    className={`w-full flex items-start gap-4 p-5 rounded-xl text-left transition-all ${getOptionClass(option.id)}`}>
                    <div
                      className={`w-10 h-10 flex-shrink-0 rounded-lg flex items-center justify-center font-bold border-2 ${
                        showResult && isCorrect
                          ? "border-[#39ff14] text-[#39ff14]"
                          : showResult && isSelected && !isCorrect
                            ? "border-[#ff4fd8] text-[#ff4fd8]"
                            : isSelected
                              ? "border-primary text-primary"
                              : "border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                      }`}>
                      {option.id}
                    </div>
                    <div className="flex-grow">
                      <p className="text-sm font-semibold mb-1 text-slate-900 dark:text-slate-100">{option.text}</p>
                      {showResult && isCorrect && (
                        <span className="text-xs text-[#39ff14] font-bold flex items-center gap-1 mt-2">
                          <span className="material-symbols-outlined text-sm">check_circle</span>
                          Correct Answer
                        </span>
                      )}
                      {showResult && isSelected && !isCorrect && (
                        <span className="text-xs text-[#ff4fd8] font-bold flex items-center gap-1 mt-2">
                          <span className="material-symbols-outlined text-sm">close</span>
                          Incorrect Selection
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Explanation Block */}
            {showExplanations[currentQuestion.id] && (
              <div className="p-6 rounded-xl space-y-3 bg-primary/5 border border-primary/20">
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined">info</span>
                  <h4 className="font-bold text-sm uppercase tracking-wider">Concept Explanation</h4>
                </div>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{currentQuestion.explanation}</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Navigation - Fixed */}
        <footer className="p-6 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center bg-white dark:bg-background-dark">
          <button
            onClick={() => goToQuestion(currentQuestionIndex - 1)}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-800 hover:border-primary transition-all font-bold disabled:opacity-50 disabled:cursor-not-allowed">
            <span className="material-symbols-outlined">arrow_back</span>
            Previous
          </button>
          <button
            onClick={() => goToQuestion(currentQuestionIndex + 1)}
            disabled={currentQuestionIndex === mockExam.questions.length - 1}
            className="flex items-center gap-2 px-8 py-2.5 rounded-xl bg-primary text-slate-900 hover:opacity-90 transition-all font-bold disabled:opacity-50 disabled:cursor-not-allowed">
            Next Question
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </footer>
      </div>

      {/* Right Sidebar - AI Chat Panel + Timer */}
      <aside className={`flex-shrink-0 border-l border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-surface-dark flex flex-col transition-all duration-300 ${isChatOpen ? "w-80" : "w-16"}`}>
        {/* Header with Toggle */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          {isChatOpen && (
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">smart_toy</span>
              <span className="text-sm font-bold uppercase tracking-widest">AI Assistant</span>
            </div>
          )}
          <button onClick={() => setIsChatOpen(!isChatOpen)} className="p-1 hover:bg-slate-200 dark:hover:bg-primary/10 rounded-lg">
            <span className="material-symbols-outlined text-sm">{isChatOpen ? "close" : "chat"}</span>
          </button>
        </div>

        {isChatOpen && (
          <>
            {/* Timer Display */}
            {mockExam.timeLimit && (
              <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                <div className="text-center p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">Time Remaining</div>
                  <div className={`text-3xl font-black font-mono ${timeRemaining < 300 ? "text-red-500" : "text-primary"}`}>{formatTime(timeRemaining)}</div>
                </div>
              </div>
            )}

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
                  placeholder="Ask for a hint..."
                  type="text"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
              <p className="text-[9px] text-slate-400 mt-2 text-center">AI hints are recorded for performance monitoring.</p>
            </div>
          </>
        )}

        {/* Collapsed State */}
        {!isChatOpen && (
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <span className="material-symbols-outlined text-primary text-2xl">smart_toy</span>
            {mockExam.timeLimit && <div className="transform -rotate-90 text-xs font-mono font-bold text-primary whitespace-nowrap">{formatTime(timeRemaining)}</div>}
          </div>
        )}
      </aside>
    </div>
  );
}
