import { Link, useNavigate, useParams } from "react-router-dom";

export default function Subject() {
  const { subjectId } = useParams();
  const subjectSlug = subjectId ?? "subject";
  const navigate = useNavigate();
  const examBuilderSubjectId = 1;
  return (
    <>
      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        {/* Subject Header & AI Insight Banner */}
        <div className="mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight">Advanced Mathematics II</h1>
              <p className="text-slate-600 dark:text-slate-400 mt-1 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-primary">local_fire_department</span>
                85% Mastery • Advanced Proficiency Level
              </p>
            </div>
            <button
              className="bg-primary text-background-dark px-6 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-white hover:shadow-[0_0_20px_rgba(51,245,255,0.4)] transition-all"
              onClick={() => navigate(`/exam-builder?subjectId=${examBuilderSubjectId}`)}
              type="button">
              <span className="material-symbols-outlined">quiz</span>
              Generate Exam
            </button>
          </div>
          {/* AI Insight Banner */}
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/10 rounded-xl blur-md"></div>
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-xl border border-primary/30 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-xl overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="bg-primary/20 p-3 rounded-full border border-primary/40 text-primary">
                  <span className="material-symbols-outlined text-3xl">psychology</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">AI Insight: You're mastering Calculus!</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                    "Focus on
                    <span className="text-primary font-semibold italic">Differential Equations</span>
                    to boost your overall subject score by
                    <span className="text-success font-bold underline">15%</span>. Your retention in Trigonometry is at an all-time high!"
                  </p>
                </div>
              </div>
              <a
                className="whitespace-nowrap flex items-center gap-2 bg-slate-100/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 hover:border-primary/50 px-4 py-2 rounded-lg text-sm font-bold text-slate-900 dark:text-slate-100 transition-all"
                href="#">
                View Study Plan
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </a>
            </div>
          </div>
          {/* Core Analytics Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-surface-dark border border-slate-200/70 dark:border-white/5 rounded-xl p-6 flex flex-col items-center text-center group hover:border-primary/30 dark:hover:border-primary/30 transition-all">
              <div className="relative mb-4 flex items-center justify-center">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle className="text-slate-200 dark:text-white/5" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="6"></circle>
                  <circle
                    className="text-primary drop-shadow-[0_0_8px_rgba(51,245,255,0.6)]"
                    cx="48"
                    cy="48"
                    fill="transparent"
                    r="40"
                    stroke="currentColor"
                    strokeDasharray="251.2"
                    strokeDashoffset="37.6"
                    strokeWidth="6"></circle>
                </svg>
                <span className="absolute text-xl font-black text-slate-900 dark:text-slate-100">85%</span>
              </div>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-tighter">Learning Progress</p>
              <p className="text-xs text-success mt-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">trending_up</span>
                +5.2% this week
              </p>
            </div>
            <div className="bg-white dark:bg-surface-dark border border-slate-200/70 dark:border-white/5 rounded-xl p-6 flex flex-col justify-between group hover:border-secondary/30 dark:hover:border-secondary/30 transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="material-symbols-outlined text-3xl text-secondary">verified</span>
                <span className="bg-secondary/10 text-secondary text-[10px] font-bold px-2 py-0.5 rounded">EXCELLENT</span>
              </div>
              <div>
                <p className="text-4xl font-black text-slate-900 dark:text-slate-100 mb-1">92%</p>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-tighter">Exams Approval Rate</p>
              </div>
              <div className="w-full bg-slate-200/80 dark:bg-white/5 h-1 rounded-full mt-4 overflow-hidden">
                <div className="bg-secondary h-full rounded-full" style={{ width: "92%" }}></div>
              </div>
            </div>
            <div className="bg-white dark:bg-surface-dark border border-slate-200/70 dark:border-white/5 rounded-xl p-6 flex flex-col justify-between group hover:border-primary/30 dark:hover:border-primary/30 transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="material-symbols-outlined text-3xl text-primary">schedule</span>
                <span className="text-slate-500 text-[10px] font-bold">TOTAL</span>
              </div>
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-900 dark:text-slate-100">12</span>
                  <span className="text-sm font-bold text-slate-500 dark:text-slate-400">h</span>
                  <span className="text-4xl font-black text-slate-900 dark:text-slate-100 ml-1">45</span>
                  <span className="text-sm font-bold text-slate-500 dark:text-slate-400">m</span>
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-tighter">Time Spent Learning</p>
              </div>
              <p className="text-xs text-slate-500 mt-4 italic">Focused: 78% of time</p>
            </div>
          </div>
          {/* Main Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Recent Exams & Flashcards */}
            <div className="lg:col-span-7 space-y-8">
              {/* Recent Exams */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">history_edu</span>
                    Recent Exams
                  </h4>
                  <a className="text-xs text-primary hover:underline" href="#">
                    See history
                  </a>
                </div>
                <div className="space-y-3">
                  <div className="bg-white/80 dark:bg-surface-dark/50 border border-slate-200/70 dark:border-white/5 rounded-lg p-4 flex items-center justify-between hover:bg-white dark:hover:bg-surface-dark transition-all group cursor-pointer border-l-4 border-l-success">
                    <div className="flex items-center gap-4">
                      <div className="size-10 bg-success/10 rounded flex items-center justify-center text-success">
                        <span className="material-symbols-outlined font-bold">check_circle</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Integral Calculus Fundamentals</p>
                        <div className="flex items-center gap-3 text-[10px] text-slate-500 mt-1">
                          <span>May 12, 2024</span>
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">bolt</span>
                            Hard
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black text-success">18/20</p>
                      <span className="bg-success text-background-dark text-[10px] font-bold px-2 py-0.5 rounded uppercase">Passed</span>
                    </div>
                  </div>
                  <div className="bg-white/80 dark:bg-surface-dark/50 border border-slate-200/70 dark:border-white/5 rounded-lg p-4 flex items-center justify-between hover:bg-white dark:hover:bg-surface-dark transition-all group cursor-pointer border-l-4 border-l-secondary">
                    <div className="flex items-center gap-4">
                      <div className="size-10 bg-secondary/10 rounded flex items-center justify-center text-secondary">
                        <span className="material-symbols-outlined font-bold">cancel</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Linear Algebra Theory</p>
                        <div className="flex items-center gap-3 text-[10px] text-slate-500 mt-1">
                          <span>May 10, 2024</span>
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">waves</span>
                            Medium
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black text-secondary">09/20</p>
                      <span className="bg-secondary text-background-dark text-[10px] font-bold px-2 py-0.5 rounded uppercase">Failed</span>
                    </div>
                  </div>
                  <div className="bg-white/80 dark:bg-surface-dark/50 border border-slate-200/70 dark:border-white/5 rounded-lg p-4 flex items-center justify-between hover:bg-white dark:hover:bg-surface-dark transition-all group cursor-pointer border-l-4 border-l-success">
                    <div className="flex items-center gap-4">
                      <div className="size-10 bg-success/10 rounded flex items-center justify-center text-success">
                        <span className="material-symbols-outlined font-bold">check_circle</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Limit Theory &amp; Series</p>
                        <div className="flex items-center gap-3 text-[10px] text-slate-500 mt-1">
                          <span>May 05, 2024</span>
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">bolt</span>
                            Hard
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black text-success">20/20</p>
                      <span className="bg-success text-background-dark text-[10px] font-bold px-2 py-0.5 rounded uppercase">Perfect</span>
                    </div>
                  </div>
                </div>
              </section>
              {/* Recent Questions (Flashcards) */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary">style</span>
                    Critical Review Questions
                  </h4>
                  <span className="text-[10px] bg-slate-100 dark:bg-white/5 px-2 py-1 rounded text-slate-600 dark:text-slate-400">REVISION REQUIRED</span>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/80 dark:bg-surface-dark/40 border border-slate-200/70 dark:border-white/5 rounded-xl p-5 group hover:border-primary/20 transition-all">
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">CALCULUS II • SERIES</span>
                      <button className="text-slate-500 hover:text-slate-100" type="button">
                        <span className="material-symbols-outlined text-lg">more_horiz</span>
                      </button>
                    </div>
                    <p className="text-slate-900 dark:text-slate-100 font-medium mb-6">"What is the condition for the convergence of a geometric series $\sum ar^n$?"</p>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex-1 bg-slate-50 dark:bg-surface-dark rounded-lg p-4 mr-4 relative overflow-hidden">
                        <div className="absolute inset-0 bg-slate-50 dark:bg-surface-dark flex items-center justify-center text-primary text-xs font-bold group-hover:hidden transition-all duration-300 backdrop-blur-sm z-10">
                          <span className="material-symbols-outlined mr-2">visibility_off</span>
                          ANSWER HIDDEN
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 blur-sm group-hover:blur-0 transition-all duration-500">
                          The series converges if and only if $|r| &lt; 1$. If $|r| \ge 1$, the series diverges.
                        </p>
                      </div>
                      <button className="p-2 rounded-full border border-white/10 text-slate-500 hover:text-primary hover:border-primary transition-colors" type="button">
                        <span className="material-symbols-outlined">toggle_off</span>
                      </button>
                    </div>
                  </div>
                  <div className="bg-white/80 dark:bg-surface-dark/40 border border-slate-200/70 dark:border-white/5 rounded-xl p-5 group hover:border-primary/20 transition-all">
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">DIFFERENTIAL EQ</span>
                      <button className="text-slate-500 hover:text-slate-100" type="button">
                        <span className="material-symbols-outlined text-lg">more_horiz</span>
                      </button>
                    </div>
                    <p className="text-slate-900 dark:text-slate-100 font-medium mb-6">"Define a homogeneous linear differential equation of the first order."</p>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex-1 bg-slate-50 dark:bg-surface-dark rounded-lg p-4 mr-4 relative overflow-hidden">
                        <div className="absolute inset-0 bg-slate-50 dark:bg-surface-dark flex items-center justify-center text-primary text-xs font-bold group-hover:hidden transition-all duration-300 backdrop-blur-sm z-10">
                          <span className="material-symbols-outlined mr-2">visibility_off</span>
                          ANSWER HIDDEN
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 blur-sm group-hover:blur-0 transition-all duration-500">
                          An equation that can be written in the form $y' + p(x)y = 0$.
                        </p>
                      </div>
                      <button className="p-2 rounded-full border border-white/10 text-slate-500 hover:text-primary hover:border-primary transition-colors" type="button">
                        <span className="material-symbols-outlined">toggle_off</span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </div>
            {/* Right Column: Curriculum Units */}
            <div className="lg:col-span-5">
              <section className="sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">format_list_bulleted</span>
                    Curriculum Units
                  </h4>
                  <span className="text-xs text-slate-500 dark:text-slate-400">8 Units Total</span>
                </div>
                <div className="bg-white dark:bg-surface-dark border border-slate-200/70 dark:border-white/5 rounded-xl overflow-hidden divide-y divide-slate-200/60 dark:divide-white/5">
                  <Link className="p-4 hover:bg-slate-100/70 dark:hover:bg-white/[0.02] transition-colors cursor-pointer group block" to={`/subjects/${subjectSlug}/units/u1`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">U1</div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors">Complex Numbers</p>
                          <p className="text-[10px] text-slate-500">156 Questions • 12 Lessons</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-primary">100%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200/70 dark:bg-surface-dark rounded-full overflow-hidden">
                      <div className="bg-primary h-full rounded-full" style={{ width: "100%" }}></div>
                    </div>
                  </Link>
                  <Link className="p-4 hover:bg-slate-100/70 dark:hover:bg-white/[0.02] transition-colors cursor-pointer group block" to={`/subjects/${subjectSlug}/units/u2`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">U2</div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors">Integral Calculus</p>
                          <p className="text-[10px] text-slate-500">240 Questions • 18 Lessons</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-primary">82%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200/70 dark:bg-surface-dark rounded-full overflow-hidden">
                      <div className="bg-primary h-full rounded-full shadow-[0_0_8px_rgba(51,245,255,0.4)]" style={{ width: "82%" }}></div>
                    </div>
                  </Link>
                  <Link className="p-4 hover:bg-slate-100/70 dark:hover:bg-white/[0.02] transition-colors cursor-pointer group block" to={`/subjects/${subjectSlug}/units/u3`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 font-bold text-xs">U3</div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors">Differential Equations</p>
                          <p className="text-[10px] text-slate-500">188 Questions • 14 Lessons</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-slate-500">45%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200/70 dark:bg-surface-dark rounded-full overflow-hidden">
                      <div className="bg-primary h-full rounded-full opacity-60" style={{ width: "45%" }}></div>
                    </div>
                  </Link>
                  <Link className="p-4 hover:bg-slate-100/70 dark:hover:bg-white/[0.02] transition-colors cursor-pointer group block" to={`/subjects/${subjectSlug}/units/u4`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 font-bold text-xs">U4</div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors">Multivariate Analysis</p>
                          <p className="text-[10px] text-slate-500">312 Questions • 20 Lessons</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-slate-500">12%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200/70 dark:bg-surface-dark rounded-full overflow-hidden">
                      <div className="bg-primary h-full rounded-full opacity-30" style={{ width: "12%" }}></div>
                    </div>
                  </Link>
                  <div className="p-4 bg-primary/5 text-center">
                    <button className="text-xs font-bold text-primary flex items-center justify-center w-full gap-2" type="button">
                      Explore All Units
                      <span className="material-symbols-outlined text-sm">expand_more</span>
                    </button>
                  </div>
                </div>
                {/* Performance Trend Mini Card */}
                <div className="mt-8 p-6 bg-gradient-to-r from-white to-slate-50 dark:from-surface-dark dark:to-ink-900 border border-slate-200/70 dark:border-white/5 rounded-xl">
                  <h5 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Study Streak</h5>
                  <div className="flex justify-between items-end h-16 gap-2">
                    <div className="flex-1 bg-slate-200/70 dark:bg-white/5 rounded-t-sm h-1/2"></div>
                    <div className="flex-1 bg-slate-200/70 dark:bg-white/5 rounded-t-sm h-3/4"></div>
                    <div className="flex-1 bg-primary/40 rounded-t-sm h-2/3"></div>
                    <div className="flex-1 bg-primary rounded-t-sm h-full shadow-[0_0_10px_rgba(51,245,255,0.2)]"></div>
                    <div className="flex-1 bg-slate-200/70 dark:bg-white/5 rounded-t-sm h-1/3"></div>
                    <div className="flex-1 bg-slate-200/70 dark:bg-white/5 rounded-t-sm h-2/5"></div>
                    <div className="flex-1 bg-primary/20 rounded-t-sm h-4/5"></div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-4 text-center">
                    You're more active between
                    <span className="text-slate-100 font-bold underline decoration-primary">18:00 - 20:00</span>
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
        <div className="h-12"></div>
      </div>
    </>
  );
}
