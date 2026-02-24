import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

// Mock data for subjects (replace with actual API call)
const availableSubjects = [
  { id: 1, name: 'Matemáticas', units: ['Álgebra', 'Geometría', 'Cálculo', 'Estadística'] },
  { id: 2, name: 'Física', units: ['Mecánica', 'Termodinámica', 'Electromagnetismo', 'Óptica'] },
  { id: 3, name: 'Química', units: ['Química Orgánica', 'Química Inorgánica', 'Bioquímica'] },
  { id: 4, name: 'Historia', units: ['Edad Media', 'Edad Moderna', 'Edad Contemporánea'] }
];

export default function ExamBuilder() {
  const [searchParams] = useSearchParams();
  
  // AI Parameters State
  const [modelEngine, setModelEngine] = useState('GPT-4o (Standard)');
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
    ordering: false
  });
  const [showSolutionsMode, setShowSolutionsMode] = useState('end'); // 'end' or 'inline'
  const [essayLevels, setEssayLevels] = useState(['intermediate']);
  const [numQuestions, setNumQuestions] = useState(20);
  const [difficulty, setDifficulty] = useState('medium');
  
  // Source Material State - Initialize from URL params if available
  const getInitialSourceMode = () => {
    const subjectId = searchParams.get('subjectId');
    return subjectId ? 'subject' : 'ai';
  };
  
  const getInitialSelectedSubjects = () => {
    const subjectId = searchParams.get('subjectId');
    const unitName = searchParams.get('unit');
    
    if (subjectId) {
      const subject = availableSubjects.find(s => s.id === parseInt(subjectId));
      if (subject) {
        const units = unitName ? [unitName] : [];
        return [{ subjectId: subject.id, subjectName: subject.name, units }];
      }
    }
    return [];
  };
  
  const [sourceMode, setSourceMode] = useState(getInitialSourceMode);
  const [aiPrompt, setAiPrompt] = useState('');
  const [selectedSubjects, setSelectedSubjects] = useState(getInitialSelectedSubjects);
  
  // Handle question type changes with mutual exclusion
  const handleQuestionTypeChange = (type, checked) => {
    const newTypes = { ...questionTypes, [type]: checked };
    
    // Mutual exclusion: true/false and multiple choice
    if (type === 'trueFalse' && checked) {
      newTypes.multipleChoice = false;
    } else if (type === 'multipleChoice' && checked) {
      newTypes.trueFalse = false;
    }
    
    setQuestionTypes(newTypes);
  };
  
  // Add a new subject/unit combination
  const addSubjectSelection = () => {
    setSelectedSubjects([...selectedSubjects, { subjectId: null, subjectName: '', units: [] }]);
  };
  
  // Update subject selection
  const updateSubjectSelection = (index, subjectId) => {
    const subject = availableSubjects.find(s => s.id === parseInt(subjectId));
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
    newSelections[subjectIndex].units = newSelections[subjectIndex].units.filter(u => u !== unit);
    setSelectedSubjects(newSelections);
  };
  
  // Remove subject selection
  const removeSubjectSelection = (index) => {
    setSelectedSubjects(selectedSubjects.filter((_, i) => i !== index));
  };
  
  return (
    <>
      {/* Exam Builder Layout */}
      <div className="flex-1 overflow-hidden">
        <div className="flex h-full overflow-hidden">
          {/* Form Content */}
          <div className="flex-1 overflow-y-auto p-8">
            <div className="">
              {/* Page Intro */}
              <div>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Exam Builder</h2>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Configure AI parameters and upload source materials to generate a new high-fidelity exam.</p>
              </div>
              {/* AI Configuration Section */}
              <section className="space-y-6">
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
              <section className="space-y-6">
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined">list_alt</span>
                  <h3 className="text-sm font-bold uppercase tracking-widest">Question Types</h3>
                </div>
                
                {/* Question Type Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <label className={`relative group ${questionTypes.trueFalse ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}>
                    <input 
                      checked={questionTypes.multipleChoice}
                      onChange={(e) => handleQuestionTypeChange('multipleChoice', e.target.checked)}
                      disabled={questionTypes.trueFalse}
                      className="peer hidden" 
                      type="checkbox" 
                    />
                    <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50 peer-disabled:cursor-not-allowed">
                      <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">check_circle</span>
                      <span className="text-xs font-bold uppercase tracking-tighter">Multiple Choice</span>
                    </div>
                  </label>
                  
                  <label className={`relative group ${questionTypes.multipleChoice ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}>
                    <input 
                      checked={questionTypes.trueFalse}
                      onChange={(e) => handleQuestionTypeChange('trueFalse', e.target.checked)}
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
                    <input 
                      checked={questionTypes.shortAnswer}
                      onChange={(e) => handleQuestionTypeChange('shortAnswer', e.target.checked)}
                      className="peer hidden" 
                      type="checkbox" 
                    />
                    <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                      <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">short_text</span>
                      <span className="text-xs font-bold uppercase tracking-tighter">Short Answer</span>
                    </div>
                  </label>
                  
                  <label className="relative group cursor-pointer">
                    <input 
                      checked={questionTypes.essay}
                      onChange={(e) => handleQuestionTypeChange('essay', e.target.checked)}
                      className="peer hidden" 
                      type="checkbox" 
                    />
                    <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                      <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">article</span>
                      <span className="text-xs font-bold uppercase tracking-tighter">Essay Questions</span>
                    </div>
                  </label>
                  
                  <label className="relative group cursor-pointer">
                    <input 
                      checked={questionTypes.matching}
                      onChange={(e) => handleQuestionTypeChange('matching', e.target.checked)}
                      className="peer hidden" 
                      type="checkbox" 
                    />
                    <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                      <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">swap_horiz</span>
                      <span className="text-xs font-bold uppercase tracking-tighter">Matching</span>
                    </div>
                  </label>
                  
                  <label className="relative group cursor-pointer">
                    <input 
                      checked={questionTypes.fillInBlanks}
                      onChange={(e) => handleQuestionTypeChange('fillInBlanks', e.target.checked)}
                      className="peer hidden" 
                      type="checkbox" 
                    />
                    <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                      <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">edit_note</span>
                      <span className="text-xs font-bold uppercase tracking-tighter">Fill in Blanks</span>
                    </div>
                  </label>
                  
                  <label className="relative group cursor-pointer">
                    <input 
                      checked={questionTypes.ordering}
                      onChange={(e) => handleQuestionTypeChange('ordering', e.target.checked)}
                      className="peer hidden" 
                      type="checkbox" 
                    />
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
                        onClick={() => setShowSolutionsMode('inline')}
                        className={`flex-1 py-2 px-3 rounded flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-tighter transition-all ${
                          showSolutionsMode === 'inline'
                            ? 'bg-primary/10 text-primary border border-primary/20'
                            : 'text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <span className="material-symbols-outlined text-sm">visibility</span>
                        Inline
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowSolutionsMode('end')}
                        className={`flex-1 py-2 px-3 rounded flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-tighter transition-all ${
                          showSolutionsMode === 'end'
                            ? 'bg-primary/10 text-primary border border-primary/20'
                            : 'text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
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
                
                {/* Essay Levels (only show if essay is selected) */}
                {questionTypes.essay && (
                  <div className="space-y-2 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-sm">school</span>
                      Essay Complexity Levels
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {['basic', 'intermediate', 'advanced', 'expert'].map((level) => (
                        <label key={level} className="relative group cursor-pointer">
                          <input 
                            checked={essayLevels.includes(level)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setEssayLevels([...essayLevels, level]);
                              } else {
                                setEssayLevels(essayLevels.filter(l => l !== level));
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
              <section className="space-y-6">
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined">upload_file</span>
                  <h3 className="text-sm font-bold uppercase tracking-widest">Source Material</h3>
                </div>
                
                {/* Source Mode Selection */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <label className="relative group cursor-pointer">
                    <input 
                      type="radio"
                      name="sourceMode"
                      value="ai"
                      checked={sourceMode === 'ai'}
                      onChange={(e) => setSourceMode(e.target.value)}
                      className="peer hidden" 
                    />
                    <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                      <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">auto_awesome</span>
                      <span className="text-xs font-bold uppercase tracking-tighter">AI Generation</span>
                    </div>
                  </label>
                  
                  <label className="relative group cursor-pointer">
                    <input 
                      type="radio"
                      name="sourceMode"
                      value="subject"
                      checked={sourceMode === 'subject'}
                      onChange={(e) => setSourceMode(e.target.value)}
                      className="peer hidden" 
                    />
                    <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                      <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">menu_book</span>
                      <span className="text-xs font-bold uppercase tracking-tighter">Subject / Units</span>
                    </div>
                  </label>
                  
                  <label className="relative group cursor-pointer">
                    <input 
                      type="radio"
                      name="sourceMode"
                      value="pdf"
                      checked={sourceMode === 'pdf'}
                      onChange={(e) => setSourceMode(e.target.value)}
                      className="peer hidden" 
                    />
                    <div className="h-24 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 transition-all group-hover:border-primary/50">
                      <span className="material-symbols-outlined text-slate-500 peer-checked:text-primary">picture_as_pdf</span>
                      <span className="text-xs font-bold uppercase tracking-tighter">Upload PDF</span>
                    </div>
                  </label>
                </div>
                
                {/* AI Prompt Mode */}
                {sourceMode === 'ai' && (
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
                {sourceMode === 'subject' && (
                  <div className="space-y-4">
                    {selectedSubjects.map((selection, index) => (
                      <div key={index} className="p-4 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 space-y-2">
                            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">
                              Subject {selectedSubjects.length > 1 ? `${index + 1}` : ''}
                            </label>
                            <div className="relative">
                              <select
                                value={selection.subjectId || ''}
                                onChange={(e) => updateSubjectSelection(index, e.target.value)}
                                className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white px-4 py-3 appearance-none focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                              >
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
                          
                          {selectedSubjects.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeSubjectSelection(index)}
                              className="mt-7 p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                              title="Remove subject"
                            >
                              <span className="material-symbols-outlined">delete</span>
                            </button>
                          )}
                        </div>
                        
                        {/* Units Selection */}
                        {selection.subjectId && (
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Select Units</label>
                            <div className="relative">
                              <select
                                onChange={(e) => {
                                  if (e.target.value) {
                                    addUnitToSubject(index, e.target.value);
                                    e.target.value = '';
                                  }
                                }}
                                className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white px-4 py-3 appearance-none focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                              >
                                <option value="">Add a unit...</option>
                                {availableSubjects
                                  .find(s => s.id === selection.subjectId)
                                  ?.units.filter(unit => !selection.units.includes(unit))
                                  .map((unit) => (
                                    <option key={unit} value={unit}>
                                      {unit}
                                    </option>
                                  ))}
                              </select>
                              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">expand_more</span>
                            </div>
                            
                            {/* Selected Units Tags */}
                            {selection.units.length > 0 && (
                              <div className="flex flex-wrap gap-2 p-3 bg-primary/5 border border-primary/20 rounded-lg">
                                {selection.units.map((unit) => (
                                  <span
                                    key={unit}
                                    className="inline-flex items-center gap-1 bg-primary/10 border border-primary/30 text-primary px-3 py-1 rounded-full text-xs font-bold"
                                  >
                                    {unit}
                                    <button
                                      type="button"
                                      onClick={() => removeUnitFromSubject(index, unit)}
                                      className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                                    >
                                      <span className="material-symbols-outlined text-sm">close</span>
                                    </button>
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                    
                    {/* Add Another Subject Button */}
                    <button
                      type="button"
                      onClick={addSubjectSelection}
                      className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg text-slate-500 dark:text-slate-400 hover:border-primary hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined">add_circle</span>
                      <span className="text-sm font-bold uppercase tracking-tighter">Add Another Subject</span>
                    </button>
                  </div>
                )}
                
                {/* PDF Upload Mode */}
                {sourceMode === 'pdf' && (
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
                  className="w-full bg-primary hover:bg-cyan-400 text-black font-black py-5 rounded-lg text-lg uppercase tracking-widest transition-all shadow-[0_0_12px_rgba(51,245,255,0.25)] flex items-center justify-center gap-3"
                  type="button">
                  <span className="material-symbols-outlined">auto_awesome</span>
                  Generate Exam
                </button>
              </div>
            </div>
          </div>
          {/* Generation Status Panel */}
          <aside className="w-80 border-l border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-surface-dark flex flex-col">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-6">Console Output</h3>
              {/* Progress Bar */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter text-slate-400">
                  <span>Task Progress</span>
                  <span className="text-primary">68%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-200 dark:bg-background-dark rounded-full overflow-hidden border border-slate-200 dark:border-slate-800">
                  <div className="h-full bg-primary w-[68%] transition-all duration-500 shadow-[0_0_10px_rgba(51,245,255,0.6)]"></div>
                </div>
              </div>
              {/* Current Phase Indicator */}
              <div className="flex items-center gap-3 px-3 py-2 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="size-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(51,245,255,0.6)]"></div>
                <span className="text-[11px] font-bold uppercase tracking-tight text-slate-900 dark:text-white">Extracting Semantic Nodes...</span>
              </div>
            </div>
            {/* Terminal Log */}
            <div className="flex-1 overflow-y-auto p-4 font-mono text-[10px] space-y-3">
              <div className="text-slate-500 leading-relaxed">
                <span className="text-primary">[14:22:01]</span> System initialized. Awaiting user input parameters...
              </div>
              <div className="text-slate-500 leading-relaxed">
                <span className="text-primary">[14:23:45]</span> Connection to GPT-4o established. Ping: 22ms.
              </div>
              <div className="text-slate-500 leading-relaxed">
                <span className="text-primary">[14:23:50]</span> PDF 'Chemistry_Advanced_Unit3.pdf' received.
              </div>
              <div className="text-slate-300 leading-relaxed">
                <span className="text-primary">[14:23:52]</span> <span className="text-yellow-400">INFO:</span> Scanning 48 pages of technical text.
              </div>
              <div className="text-slate-300 leading-relaxed">
                <span className="text-primary">[14:23:58]</span> Extracting 122 semantic entities from document.
              </div>
              <div className="text-slate-300 leading-relaxed">
                <span className="text-primary">[14:24:05]</span> Mapping conceptual hierarchy for "Organic Synthesis".
              </div>
              <div className="text-slate-300 leading-relaxed">
                <span className="text-primary">[14:24:12]</span> Generating Multiple Choice candidates (30/30).
              </div>
              <div className="text-slate-300 leading-relaxed">
                <span className="text-primary">[14:24:18]</span> Validating distractors against source context.
              </div>
              <div className="text-primary animate-pulse">
                <span className="text-primary">[14:24:25]</span> _ generating short answer responses...
              </div>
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
