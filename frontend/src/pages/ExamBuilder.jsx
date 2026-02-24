import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

// Mock data for subjects (replace with actual API call)
const availableSubjects = [
  { id: 1, name: "Matemáticas", units: ["Álgebra", "Geometría", "Cálculo", "Estadística"] },
  { id: 2, name: "Física", units: ["Mecánica", "Termodinámica", "Electromagnetismo", "Óptica"] },
  { id: 3, name: "Química", units: ["Química Orgánica", "Química Inorgánica", "Bioquímica"] },
  { id: 4, name: "Historia", units: ["Edad Media", "Edad Moderna", "Edad Contemporánea"] },
];

export default function ExamBuilder() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // AI Parameters State
  const [modelEngine, setModelEngine] = useState("GPT-4o (Standard)");
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(2048);

  // Question Types State
  const [questionTypes, setQuestionTypes] = useState({
    multipleChoice: true,
    trueFalse: false,
    shortAnswer: true,
    essay: false,
    matching: false,
    fillInBlanks: false,
    ordering: false,
  });
  const [showSolutionsMode, setShowSolutionsMode] = useState("end"); // 'end' or 'inline'
  const [essayLevels, setEssayLevels] = useState(["intermediate"]);
  const [numQuestions, setNumQuestions] = useState(20);
  const [difficulty, setDifficulty] = useState("medium");
  const [timeLimitEnabled, setTimeLimitEnabled] = useState(false);
  const [timeLimit, setTimeLimit] = useState(60); // in minutes

  // Generation State
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [consoleLogs, setConsoleLogs] = useState([{ time: "14:22:01", message: "System initialized. Awaiting user input parameters..." }]);

  // Source Material State - Initialize from URL params if available
  const getInitialSourceMode = () => {
    const subjectId = searchParams.get("subjectId");
    return subjectId ? "subject" : "ai";
  };

  const getInitialSelectedSubjects = () => {
    const subjectId = searchParams.get("subjectId");
    const unitName = searchParams.get("unit");

    if (subjectId) {
      const subject = availableSubjects.find((s) => s.id === parseInt(subjectId));
      if (subject) {
        const units = unitName ? [unitName] : [];
        return [{ subjectId: subject.id, subjectName: subject.name, units }];
      }
    }
    return [];
  };

  const [sourceMode, setSourceMode] = useState(getInitialSourceMode);
  const [aiPrompt, setAiPrompt] = useState("");
  const [selectedSubjects, setSelectedSubjects] = useState(getInitialSelectedSubjects);

  // Handle question type changes with mutual exclusion
  const handleQuestionTypeChange = (type, checked) => {
    const newTypes = { ...questionTypes, [type]: checked };

    // Mutual exclusion: true/false and multiple choice
    if (type === "trueFalse" && checked) {
      newTypes.multipleChoice = false;
    } else if (type === "multipleChoice" && checked) {
      newTypes.trueFalse = false;
    }

    setQuestionTypes(newTypes);
  };

  // Add a new subject/unit combination
  const addSubjectSelection = () => {
    setSelectedSubjects([...selectedSubjects, { subjectId: null, subjectName: "", units: [] }]);
  };

  // Update subject selection
  const updateSubjectSelection = (index, subjectId) => {
    const subject = availableSubjects.find((s) => s.id === parseInt(subjectId));
    const newSelections = [...selectedSubjects];
    newSelections[index] = { subjectId: subject.id, subjectName: subject.name, units: [] };
    setSelectedSubjects(newSelections);
  };

  // Add unit to subject
  const addUnitToSubject = (subjectIndex, unit) => {
    const newSelections = [...selectedSubjects];
    if (!newSelections[subjectIndex].units.includes(unit)) {
      newSelections[subjectIndex].units.push(unit);
      setSelectedSubjects(newSelections);
    }
  };

  // Remove unit from subject
  const removeUnitFromSubject = (subjectIndex, unit) => {
    const newSelections = [...selectedSubjects];
    newSelections[subjectIndex].units = newSelections[subjectIndex].units.filter((u) => u !== unit);
    setSelectedSubjects(newSelections);
  };

  // Remove subject selection
  const removeSubjectSelection = (index) => {
    setSelectedSubjects(selectedSubjects.filter((_, i) => i !== index));
  };

  // Handle Generate Exam button
  const handleGenerateExam = () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    setConsoleLogs([{ time: "08:14:02", message: "Initializing secure session...", status: "OK" }]);

    // Simulate generation process
    const simulations = [
      { delay: 500, progress: 12, log: { time: "08:14:05", message: "Extracting PDF structures (3 files)..." } },
      { delay: 1500, progress: 25, log: { time: "08:14:12", message: "Mapping conceptual semantic hierarchy..." } },
      { delay: 2500, progress: 42, log: { time: "08:14:28", message: "Generating AI-validated questions..." } },
      { delay: 4000, progress: 65, log: { time: "08:14:45", message: "Applying Bloom's Taxonomy filtering..." } },
      { delay: 5500, progress: 84, log: { time: "08:15:10", message: "Randomizing distractor values..." } },
    ];

    simulations.forEach(({ delay, progress, log }) => {
      setTimeout(() => {
        setGenerationProgress(progress);
        setConsoleLogs((prev) => [...prev, log]);
      }, delay);
    });

    // Complete generation after 6 seconds
    setTimeout(() => {
      setGenerationProgress(100);
      setConsoleLogs((prev) => [...prev, { time: "08:15:30", message: "Exam generation complete! Ready to proceed." }]);
    }, 6000);
  };

  return (
    <>
      {/* Exam Builder Layout */}
      <div className="flex-1 h-full overflow-hidden">
        <div className="flex h-full overflow-hidden">
          {/* Form Content */}
          <div className="flex-1 overflow-y-auto p-8">
            {isGenerating ? (
              // Generation Screen
              <div className="h-full flex flex-col items-center justify-center relative overflow-hidden">
                {/* Abstract Background */}
                <div className="absolute inset-0 z-0 pointer-events-none opacity-20 dark:opacity-40">
                  <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-primary/20 blur-[100px]"></div>
                  <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-primary/10 blur-[100px]"></div>
                </div>

                <div className="z-10 flex flex-col items-center max-w-2xl text-center">
                  {/* Neuro-tech Animation Circle */}
                  <div className="relative mb-12">
                    <div className="absolute inset-0 rounded-full bg-primary/20 animate-pulse-ring"></div>
                    <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm">
                      <span className="material-symbols-outlined text-6xl text-primary neon-text">psychology</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h1 className="mb-4 text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                    Architecting Your <span className="text-primary">Neural Assessment</span>
                  </h1>
                  <p className="mb-12 text-lg text-slate-600 dark:text-primary/60 max-w-lg mx-auto leading-relaxed">
                    DominiAI is synthesizing your provided materials into a custom-tailored challenge using advanced neuro-tech logic.
                  </p>

                  {/* Progress Bar Container */}
                  <div className="w-full max-w-md space-y-3 mb-16">
                    <div className="flex justify-between text-sm font-medium">
                      <span className="text-slate-600 dark:text-primary/80">Neural Link Processing</span>
                      <span className="text-primary font-bold">{generationProgress}%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-primary/10">
                      <div className="h-full bg-primary rounded-full neon-glow transition-all duration-1000" style={{ width: `${generationProgress}%` }}></div>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-primary/40 italic">Synthesizing multi-modal question clusters...</p>
                  </div>

                  {/* Main Action Button */}
                  <button
                    onClick={() => generationProgress === 100 && navigate("/exams/1")}
                    className={`group relative flex items-center justify-center gap-3 overflow-hidden rounded-xl px-12 py-5 text-xl font-bold transition-all duration-500 ${
                      generationProgress === 100
                        ? "bg-primary hover:bg-cyan-400 text-black shadow-[0_0_12px_rgba(51,245,255,0.25)]"
                        : "bg-slate-800 dark:bg-primary/10 text-slate-500 dark:text-primary/20 opacity-60 cursor-not-allowed"
                    }`}
                    disabled={generationProgress !== 100}>
                    <span className="material-symbols-outlined text-2xl">rocket_launch</span>
                    START EXAM
                    <div className="absolute inset-0 -z-10 bg-primary opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  </button>
                  <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-slate-400 dark:text-slate-600">Please Wait For Completion</p>

                  {/* Provisional Back Button for Testing */}
                  <button
                    onClick={() => setIsGenerating(false)}
                    className="mt-8 px-6 py-2 text-xs font-bold uppercase tracking-tighter bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white rounded-lg transition-all"
                    type="button">
                    ← Back to Edit
                  </button>
                </div>
              </div>
            ) : (
              // Form Screen
              <div className="">
                {/* Page Intro */}
                <div>
                  <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Exam Builder</h2>
                  <p className="text-slate-500 dark:text-slate-400 mt-1">Configure AI parameters and upload source materials to generate a new high-fidelity exam.</p>
                </div>
                {/* AI Configuration Section */}
                <section className="space-y-6 pt-10">
                  <div className="flex items-center gap-2 text-primary">
                    <span className="material-symbols-outlined">tune</span>
                    <h3 className="text-sm font-bold uppercase tracking-widest">AI Parameters</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Model Engine</label>
                      <div className="relative">
                        <select
                          value={modelEngine}
                          onChange={(e) => setModelEngine(e.target.value)}
                          className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white px-4 py-3 appearance-none focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all">
                          <option>GPT-4o (Standard)</option>
                          <option>Claude 3.5 Sonnet</option>
                          <option>DeepSeek R1</option>
                        </select>
                        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">expand_more</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Creativity (Temp)</label>
                      <div className="flex items-center gap-4 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-3">
                        <input
                          className="flex-1 accent-primary h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer"
                          type="range"
                          min="0"
                          max="2"
                          step="0.1"
                          value={temperature}
                          onChange={(e) => setTemperature(parseFloat(e.target.value))}
                        />
                        <span className="text-primary font-mono font-bold">{temperature.toFixed(1)}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Max Tokens</label>
                      <div className="flex items-center gap-4 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-3">
                        <input
                          className="flex-1 accent-primary h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer"
                          type="range"
                          min="256"
                          max="4096"
                          step="256"
                          value={maxTokens}
                          onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                        />
                        <span className="text-primary font-mono font-bold">{maxTokens}</span>
                      </div>
                    </div>
                  </div>
                </section>
                {/* Question Type Section */}
                <section className="space-y-6 pt-10">
                  <div className="flex items-center gap-2 text-primary">
                    <span className="material-symbols-outlined">list_alt</span>
                    <h3 className="text-sm font-bold uppercase tracking-widest">Question Types</h3>
                  </div>

                  {/* Question Type Cards */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <label className={`relative group ${questionTypes.trueFalse ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}>
                      <input
                        checked={questionTypes.multipleChoice}
                        onChange={(e) => handleQuestionTypeChange("multipleChoice", e.target.checked)}
                        disabled={questionTypes.trueFalse}
                        className="peer hidden"
                        type="checkbox"
                      />
                      <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50 peer-disabled:cursor-not-allowed">
                        <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">check_circle</span>
                        <span className="text-xs font-bold uppercase tracking-tighter">Multiple Choice</span>
                      </div>
                    </label>

                    <label className={`relative group ${questionTypes.multipleChoice ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}>
                      <input
                        checked={questionTypes.trueFalse}
                        onChange={(e) => handleQuestionTypeChange("trueFalse", e.target.checked)}
                        disabled={questionTypes.multipleChoice}
                        className="peer hidden"
                        type="checkbox"
                      />
                      <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                        <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">rule</span>
                        <span className="text-xs font-bold uppercase tracking-tighter">True / False</span>
                      </div>
                    </label>

                    <label className="relative group cursor-pointer">
                      <input checked={questionTypes.shortAnswer} onChange={(e) => handleQuestionTypeChange("shortAnswer", e.target.checked)} className="peer hidden" type="checkbox" />
                      <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                        <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">short_text</span>
                        <span className="text-xs font-bold uppercase tracking-tighter">Short Answer</span>
                      </div>
                    </label>

                    <label className="relative group cursor-pointer">
                      <input checked={questionTypes.essay} onChange={(e) => handleQuestionTypeChange("essay", e.target.checked)} className="peer hidden" type="checkbox" />
                      <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                        <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">article</span>
                        <span className="text-xs font-bold uppercase tracking-tighter">Essay Questions</span>
                      </div>
                    </label>

                    <label className="relative group cursor-pointer">
                      <input checked={questionTypes.matching} onChange={(e) => handleQuestionTypeChange("matching", e.target.checked)} className="peer hidden" type="checkbox" />
                      <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                        <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">swap_horiz</span>
                        <span className="text-xs font-bold uppercase tracking-tighter">Matching</span>
                      </div>
                    </label>

                    <label className="relative group cursor-pointer">
                      <input checked={questionTypes.fillInBlanks} onChange={(e) => handleQuestionTypeChange("fillInBlanks", e.target.checked)} className="peer hidden" type="checkbox" />
                      <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                        <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">edit_note</span>
                        <span className="text-xs font-bold uppercase tracking-tighter">Fill in Blanks</span>
                      </div>
                    </label>

                    <label className="relative group cursor-pointer">
                      <input checked={questionTypes.ordering} onChange={(e) => handleQuestionTypeChange("ordering", e.target.checked)} className="peer hidden" type="checkbox" />
                      <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                        <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">format_list_numbered</span>
                        <span className="text-xs font-bold uppercase tracking-tighter">Ordering</span>
                      </div>
                    </label>
                  </div>

                  {/* Additional Question Options */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Show Solutions Mode */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Show Solutions</label>
                      <div className="flex items-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg p-1">
                        <button
                          type="button"
                          onClick={() => setShowSolutionsMode("inline")}
                          className={`flex-1 py-2 px-3 rounded flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-tighter transition-all ${
                            showSolutionsMode === "inline" ? "bg-primary/10 text-primary border border-primary/20" : "text-slate-400 hover:text-slate-900 dark:hover:text-white"
                          }`}>
                          <span className="material-symbols-outlined text-sm">visibility</span>
                          Inline
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowSolutionsMode("end")}
                          className={`flex-1 py-2 px-3 rounded flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-tighter transition-all ${
                            showSolutionsMode === "end" ? "bg-primary/10 text-primary border border-primary/20" : "text-slate-400 hover:text-slate-900 dark:hover:text-white"
                          }`}>
                          <span className="material-symbols-outlined text-sm">assignment_turned_in</span>
                          At End
                        </button>
                      </div>
                    </div>

                    {/* Number of Questions */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Number of Questions</label>
                      <div className="flex items-center gap-4 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-3">
                        <input
                          className="flex-1 accent-primary h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer"
                          type="range"
                          min="5"
                          max="50"
                          step="5"
                          value={numQuestions}
                          onChange={(e) => setNumQuestions(parseInt(e.target.value))}
                        />
                        <span className="text-primary font-mono font-bold">{numQuestions}</span>
                      </div>
                    </div>

                    {/* Difficulty Level */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Difficulty Level</label>
                      <div className="relative">
                        <select
                          value={difficulty}
                          onChange={(e) => setDifficulty(e.target.value)}
                          className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white px-4 py-3 appearance-none focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all">
                          <option value="easy">Easy</option>
                          <option value="medium">Medium</option>
                          <option value="hard">Hard</option>
                          <option value="mixed">Mixed</option>
                        </select>
                        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">expand_more</span>
                      </div>
                    </div>
                  </div>

                  {/* Time Limit Section */}
                  <div className="space-y-4 mt-6">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Time Limit</label>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={timeLimitEnabled} onChange={(e) => setTimeLimitEnabled(e.target.checked)} className="sr-only peer" />
                        <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        <span className="ml-3 text-xs font-medium text-slate-900 dark:text-slate-300">Enable</span>
                      </label>
                    </div>

                    {timeLimitEnabled && (
                      <div className="space-y-4">
                        {/* Preset Buttons */}
                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => setTimeLimit(30)}
                            className={`flex-1 py-3 px-4 rounded-lg text-sm font-bold uppercase tracking-tighter transition-all ${
                              timeLimit === 30
                                ? "bg-primary/10 text-primary border-2 border-primary/30"
                                : "bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-primary/50"
                            }`}>
                            30 min
                          </button>
                          <button
                            type="button"
                            onClick={() => setTimeLimit(60)}
                            className={`flex-1 py-3 px-4 rounded-lg text-sm font-bold uppercase tracking-tighter transition-all ${
                              timeLimit === 60
                                ? "bg-primary/10 text-primary border-2 border-primary/30"
                                : "bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-primary/50"
                            }`}>
                            1 hora
                          </button>
                          <button
                            type="button"
                            onClick={() => setTimeLimit(90)}
                            className={`flex-1 py-3 px-4 rounded-lg text-sm font-bold uppercase tracking-tighter transition-all ${
                              timeLimit === 90
                                ? "bg-primary/10 text-primary border-2 border-primary/30"
                                : "bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-primary/50"
                            }`}>
                            1:30 h
                          </button>
                        </div>

                        {/* Custom Slider */}
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Custom Time</label>
                          <div className="flex items-center gap-4 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-3">
                            <input
                              className="flex-1 accent-primary h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer"
                              type="range"
                              min="5"
                              max="180"
                              step="5"
                              value={timeLimit}
                              onChange={(e) => setTimeLimit(parseInt(e.target.value))}
                            />
                            <span className="text-primary font-mono font-bold min-w-[60px] text-right">{timeLimit} min</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Essay Levels (only show if essay is selected) */}
                  {questionTypes.essay && (
                    <div className="space-y-2 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-sm">school</span>
                        Essay Complexity Levels
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {["basic", "intermediate", "advanced", "expert"].map((level) => (
                          <label key={level} className="relative group cursor-pointer">
                            <input
                              checked={essayLevels.includes(level)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setEssayLevels([...essayLevels, level]);
                                } else {
                                  setEssayLevels(essayLevels.filter((l) => l !== level));
                                }
                              }}
                              className="peer hidden"
                              type="checkbox"
                            />
                            <div className="h-16 flex items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg peer-checked:border-primary peer-checked:bg-primary/10 transition-all group-hover:border-primary/50">
                              <span className="text-xs font-bold uppercase tracking-tighter capitalize">{level}</span>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </section>
                {/* Upload Area */}
                <section className="space-y-6 pt-10">
                  <div className="flex items-center gap-2 text-primary">
                    <span className="material-symbols-outlined">upload_file</span>
                    <h3 className="text-sm font-bold uppercase tracking-widest">Source Material</h3>
                  </div>

                  {/* Source Mode Selection */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className="relative group cursor-pointer">
                      <input type="radio" name="sourceMode" value="ai" checked={sourceMode === "ai"} onChange={(e) => setSourceMode(e.target.value)} className="peer hidden" />
                      <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                        <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">auto_awesome</span>
                        <span className="text-xs font-bold uppercase tracking-tighter">AI Generation</span>
                      </div>
                    </label>

                    <label className="relative group cursor-pointer">
                      <input type="radio" name="sourceMode" value="subject" checked={sourceMode === "subject"} onChange={(e) => setSourceMode(e.target.value)} className="peer hidden" />
                      <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                        <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">menu_book</span>
                        <span className="text-xs font-bold uppercase tracking-tighter">Subject / Units</span>
                      </div>
                    </label>

                    <label className="relative group cursor-pointer">
                      <input type="radio" name="sourceMode" value="pdf" checked={sourceMode === "pdf"} onChange={(e) => setSourceMode(e.target.value)} className="peer hidden" />
                      <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                        <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">picture_as_pdf</span>
                        <span className="text-xs font-bold uppercase tracking-tighter">Upload PDF</span>
                      </div>
                    </label>
                  </div>

                  {/* AI Prompt Mode */}
                  {sourceMode === "ai" && (
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Custom AI Prompt</label>
                      <textarea
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="Example: Generate questions about advanced calculus, focusing on derivatives and integrals. Include real-world application problems suitable for engineering students."
                        rows={6}
                        className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                      />
                      <p className="text-xs text-slate-400">Describe the topic, context, and specific focus areas for the AI to generate relevant exam questions.</p>
                    </div>
                  )}

                  {/* Subject/Units Mode */}
                  {sourceMode === "subject" && (
                    <div className="space-y-4">
                      {selectedSubjects.map((selection, index) => (
                        <div key={index} className="p-4 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg space-y-4">
                          {/* Subject and Units Selectors in Same Row */}
                          <div className="flex items-start gap-3">
                            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Subject Selector */}
                              <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Subject {selectedSubjects.length > 1 ? `${index + 1}` : ""}</label>
                                <div className="relative">
                                  <select
                                    value={selection.subjectId || ""}
                                    onChange={(e) => updateSubjectSelection(index, e.target.value)}
                                    className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white px-4 py-3 appearance-none focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all">
                                    <option value="">Select a subject...</option>
                                    {availableSubjects.map((subject) => (
                                      <option key={subject.id} value={subject.id}>
                                        {subject.name}
                                      </option>
                                    ))}
                                  </select>
                                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">expand_more</span>
                                </div>
                              </div>

                              {/* Units Selector */}
                              {selection.subjectId && (
                                <div className="space-y-2">
                                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Select Units</label>
                                  <div className="relative">
                                    <select
                                      onChange={(e) => {
                                        if (e.target.value) {
                                          addUnitToSubject(index, e.target.value);
                                          e.target.value = "";
                                        }
                                      }}
                                      className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white px-4 py-3 appearance-none focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all">
                                      <option value="">Add a unit...</option>
                                      {availableSubjects
                                        .find((s) => s.id === selection.subjectId)
                                        ?.units.filter((unit) => !selection.units.includes(unit))
                                        .map((unit) => (
                                          <option key={unit} value={unit}>
                                            {unit}
                                          </option>
                                        ))}
                                    </select>
                                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">expand_more</span>
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Delete Button */}
                            {selectedSubjects.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeSubjectSelection(index)}
                                className="mt-7 p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                title="Remove subject">
                                <span className="material-symbols-outlined">delete</span>
                              </button>
                            )}
                          </div>

                          {/* Info Message */}
                          {selection.subjectId && (
                            <div className="flex items-start gap-2 px-3 py-2 bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800/30 rounded-lg">
                              <span className="material-symbols-outlined text-blue-500 text-sm mt-0.5">info</span>
                              <p className="text-xs text-blue-700 dark:text-blue-400">
                                If you don't select any units, <strong>all units</strong> from this subject will be used.
                              </p>
                            </div>
                          )}

                          {/* Selected Units Tags */}
                          {selection.subjectId && selection.units.length > 0 && (
                            <div className="flex flex-wrap gap-2 p-3 bg-primary/5 border border-primary/20 rounded-lg">
                              {selection.units.map((unit) => (
                                <span key={unit} className="inline-flex items-center gap-1 bg-primary/10 border border-primary/30 text-primary px-3 py-1 rounded-full text-xs font-bold">
                                  {unit}
                                  <button type="button" onClick={() => removeUnitFromSubject(index, unit)} className="hover:bg-primary/20 rounded-full p-0.5 transition-colors">
                                    <span className="material-symbols-outlined text-sm">close</span>
                                  </button>
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}

                      {/* Add Another Subject Button */}
                      <button
                        type="button"
                        onClick={addSubjectSelection}
                        className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg text-slate-500 dark:text-slate-400 hover:border-primary hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">add_circle</span>
                        <span className="text-sm font-bold uppercase tracking-tighter">Add Another Subject</span>
                      </button>
                    </div>
                  )}

                  {/* PDF Upload Mode */}
                  {sourceMode === "pdf" && (
                    <div className="relative h-64 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden group hover:border-primary transition-colors cursor-pointer flex flex-col items-center justify-center bg-white/50 dark:bg-surface-dark/40">
                      {/* Upload Background */}
                      <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center overflow-hidden">
                        <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent"></div>
                      </div>
                      <div className="z-10 text-center space-y-4">
                        <div className="size-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto border border-primary/20">
                          <span className="material-symbols-outlined text-primary text-4xl">picture_as_pdf</span>
                        </div>
                        <div className="space-y-1">
                          <p className="text-lg font-bold">Drop PDF or Text files here</p>
                          <p className="text-sm text-slate-400">Up to 50MB per file • High-fidelity extraction enabled</p>
                        </div>
                        <button className="bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50 px-6 py-2 rounded-lg text-sm font-bold transition-all" type="button">
                          Browse Files
                        </button>
                      </div>
                    </div>
                  )}
                </section>
                {/* Submit CTA */}
                <div className="pt-6">
                  <button
                    onClick={handleGenerateExam}
                    className="w-full bg-primary hover:bg-cyan-400 text-black font-black py-5 rounded-lg text-lg uppercase tracking-widest transition-all shadow-[0_0_12px_rgba(51,245,255,0.25)] flex items-center justify-center gap-3"
                    type="button">
                    <span className="material-symbols-outlined">auto_awesome</span>
                    Generate Exam
                  </button>
                </div>
              </div>
            )}
          </div>
          {/* Generation Status Panel */}
          <aside className="w-80 h-full border-l border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-surface-dark flex flex-col">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">terminal</span>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Console Output</h3>
                </div>
                {isGenerating && (
                  <div className="flex gap-1">
                    <div className="h-2 w-2 rounded-full bg-primary/40"></div>
                    <div className="h-2 w-2 rounded-full bg-primary/40 animate-pulse"></div>
                  </div>
                )}
              </div>
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter text-slate-400">
                  <span>Task Progress</span>
                  <span className="text-primary">{isGenerating ? generationProgress : 0}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-200 dark:bg-background-dark rounded-full overflow-hidden border border-slate-200 dark:border-slate-800">
                  <div className="h-full bg-primary transition-all duration-500 shadow-[0_0_10px_rgba(51,245,255,0.6)]" style={{ width: `${isGenerating ? generationProgress : 0}%` }}></div>
                </div>
              </div>
              {/* Current Phase Indicator */}
              {isGenerating && generationProgress < 100 && (
                <div className="mt-4 flex items-center gap-3 px-3 py-2 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="size-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(51,245,255,0.6)]"></div>
                  <span className="text-[11px] font-bold uppercase tracking-tight text-slate-900 dark:text-white">Processing...</span>
                </div>
              )}
            </div>
            {/* Terminal Log */}
            <div className="flex-1 overflow-y-auto p-4 font-mono text-[10px] space-y-3">
              {consoleLogs.map((log, idx) => (
                <div key={idx} className="text-slate-500 leading-relaxed">
                  <span className="text-primary">[{log.time}]</span> {log.message}
                  {log.status && <span className="text-green-500"> {log.status}</span>}
                </div>
              ))}
              {isGenerating && generationProgress < 100 && <div className="text-primary animate-pulse">_ processing...</div>}
              <div className="h-4"></div>
            </div>
            {/* Actions */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-background-light/50 dark:bg-background-dark/50">
              <div className="flex gap-2">
                <button
                  className="flex-1 py-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 rounded transition-colors"
                  type="button">
                  Export Log
                </button>
                <button
                  onClick={() => setIsGenerating(false)}
                  className="flex-1 py-2 text-[10px] font-bold uppercase tracking-widest text-red-500/80 hover:text-red-400 border border-red-200/50 dark:border-red-900/50 rounded transition-colors"
                  type="button">
                  Halt Process
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
