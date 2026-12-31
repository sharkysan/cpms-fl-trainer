import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type {
  ExamQuestion,
  ModuleId,
  QuestionCategory,
  StudyModule,
  StudyProgress,
} from '../types/cpms';

interface ExamViewProps {
  modules: StudyModule[];
  questions: ExamQuestion[];
  progress: StudyProgress;
  initialModuleFilter: ModuleId | 'all';
  initialMode?: 'practice' | 'simulation';
  onRecordAnswer: (questionId: string, selectedIndex: number, correct: boolean) => void;
  onCompleteExam: (score: number, total: number, passed: boolean, durationSeconds: number) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const PASS_THRESHOLD = 0.6;

function formatTimer(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ExamView({
  modules,
  questions,
  progress,
  initialModuleFilter,
  initialMode = 'practice',
  onRecordAnswer,
  onCompleteExam,
}: ExamViewProps) {
  const [mode, setMode] = useState<'practice' | 'simulation'>(initialMode);
  const [moduleFilter, setModuleFilter] = useState<ModuleId | 'all'>(initialModuleFilter);
  const [categoryFilter, setCategoryFilter] = useState<'all' | QuestionCategory>('all');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);

  // Practice mode state
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [selectedPracticeOption, setSelectedPracticeOption] = useState<number | null>(null);
  const [practiceFinished, setPracticeFinished] = useState(false);

  // Simulation mode state
  const [simState, setSimState] = useState<'setup' | 'running' | 'finished'>('setup');
  const [simPreset, setSimPreset] = useState<'standard' | 'scenario' | 'all'>('standard');
  const [simQuestions, setSimQuestions] = useState<ExamQuestion[]>([]);
  const [simIndex, setSimIndex] = useState(0);
  const [simAnswers, setSimAnswers] = useState<Record<string, number>>({});
  const [simElapsed, setSimElapsed] = useState(0);
  const [simTimeLimit, setSimTimeLimit] = useState(3600);

  useEffect(() => {
    setModuleFilter(initialModuleFilter);
    setPracticeIndex(0);
    setSelectedPracticeOption(null);
    setPracticeFinished(false);
  }, [initialModuleFilter]);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const moduleMap = useMemo(() => {
    const map = new Map<string, StudyModule>();
    modules.forEach((m) => map.set(m.id, m));
    return map;
  }, [modules]);

  const practicePool = useMemo(() => {
    return questions.filter((q) => {
      if (moduleFilter !== 'all' && q.moduleId !== moduleFilter) return false;
      if (categoryFilter !== 'all' && q.category !== categoryFilter) return false;
      if (onlyUnmastered && progress.answeredQuestions[q.id]?.correct) return false;
      return true;
    });
  }, [questions, moduleFilter, categoryFilter, onlyUnmastered, progress.answeredQuestions]);

  const safePracticeIndex = Math.min(practiceIndex, Math.max(0, practicePool.length - 1));
  const currentPracticeQ = practicePool[safePracticeIndex];

  // Timer for simulation
  useEffect(() => {
    if (mode !== 'simulation' || simState !== 'running') return;
    const interval = window.setInterval(() => {
      setSimElapsed((prev) => {
        if (prev + 1 >= simTimeLimit) {
          window.clearInterval(interval);
          return simTimeLimit;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [mode, simState, simTimeLimit]);

  // Auto-submit if time expires
  useEffect(() => {
    if (simState === 'running' && simElapsed >= simTimeLimit && simQuestions.length > 0) {
      finishSimulation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [simElapsed, simTimeLimit, simState]);

  const scenarioPoolCount = useMemo(
    () => questions.filter((q) => q.category === 'Szenario').length,
    [questions]
  );

  const startSimulation = () => {
    const sourcePool =
      simPreset === 'scenario'
        ? questions.filter((q) => q.category === 'Szenario')
        : [...questions];
    const pool = [...sourcePool];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const chosen = simPreset === 'standard' ? pool.slice(0, Math.min(32, pool.length)) : pool;
    setSimQuestions(chosen);
    setSimAnswers({});
    setSimIndex(0);
    setSimElapsed(0);
    if (simPreset === 'standard') {
      setSimTimeLimit(60 * 60);
    } else if (simPreset === 'scenario') {
      setSimTimeLimit(40 * 60);
    } else {
      setSimTimeLimit(chosen.length * 90);
    }
    setSimState('running');
  };

  const finishSimulation = () => {
    let score = 0;
    simQuestions.forEach((q) => {
      const ans = simAnswers[q.id];
      const isRight = ans === q.correctIndex;
      if (isRight) score += 1;
      if (typeof ans === 'number') {
        onRecordAnswer(q.id, ans, isRight);
      }
    });
    const total = simQuestions.length;
    const passed = total > 0 && score / total >= PASS_THRESHOLD;
    onCompleteExam(score, total, passed, simElapsed);
    setSimState('finished');
  };

  const isLastPracticeQuestion = safePracticeIndex >= practicePool.length - 1;

  const goToNextPractice = () => {
    setSelectedPracticeOption(null);
    if (isLastPracticeQuestion) {
      setPracticeFinished(true);
    } else {
      setPracticeIndex((prev) => Math.min(practicePool.length - 1, prev + 1));
    }
  };

  const goToPrevPractice = () => {
    if (safePracticeIndex <= 0) return;
    setSelectedPracticeOption(null);
    setPracticeIndex((prev) => Math.max(0, prev - 1));
  };

  const handleSelectPracticeOption = (idx: number) => {
    if (!currentPracticeQ || selectedPracticeOption !== null) return;
    setSelectedPracticeOption(idx);
    onRecordAnswer(currentPracticeQ.id, idx, idx === currentPracticeQ.correctIndex);
  };

  // Keyboard shortcuts in Practice Mode (A-D to answer, ArrowRight for next, ArrowLeft for prev)
  useEffect(() => {
    if (mode !== 'practice' || !currentPracticeQ || practiceFinished) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      const key = e.key.toUpperCase();
      const optIdx = OPTION_LETTERS.indexOf(key as (typeof OPTION_LETTERS)[number]);
      if (optIdx !== -1 && selectedPracticeOption === null) {
        handleSelectPracticeOption(optIdx);
      } else if (e.code === 'ArrowRight') {
        goToNextPractice();
      } else if (e.code === 'ArrowLeft') {
        goToPrevPractice();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const simScore = useMemo(() => {
    return simQuestions.reduce(
      (acc, q) => acc + (simAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
  }, [simQuestions, simAnswers]);

  const simDomainBreakdown = useMemo(() => {
    const byMod = new Map<string, { title: string; correct: number; total: number }>();
    simQuestions.forEach((q) => {
      const mod = moduleMap.get(q.moduleId);
      const entry = byMod.get(q.moduleId) || {
        title: mod ? `${mod.number}. ${mod.shortTitle}` : q.moduleId,
        correct: 0,
        total: 0,
      };
      entry.total += 1;
      if (simAnswers[q.id] === q.correctIndex) entry.correct += 1;
      byMod.set(q.moduleId, entry);
    });
    return Array.from(byMod.values());
  }, [simQuestions, simAnswers, moduleMap]);

  const practiceProgressPct =
    practicePool.length > 0 ? Math.round(((safePracticeIndex + 1) / practicePool.length) * 100) : 0;
  const remainingSeconds = Math.max(0, simTimeLimit - simElapsed);
  const isLowTime = remainingSeconds < 300;

  return (
    <div className="space-y-8">
      {/* Mode & Filter Bar */}
      <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 sm:px-6 sm:py-4 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.06)] lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex rounded-xl bg-[#EEF3F7] p-1 self-start">
          <button
            type="button"
            onClick={() => setMode('practice')}
            className={`whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 ${
              mode === 'practice'
                ? 'bg-white text-[#0F2942] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Übungsmodus (Sofort-Feedback)
          </button>
          <button
            type="button"
            onClick={() => setMode('simulation')}
            className={`whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 ${
              mode === 'simulation'
                ? 'bg-white text-[#0F2942] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Prüfungssimulation (Zeitlimit)
          </button>
        </div>

        {mode === 'practice' && (
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Themengebiet filtern"
              value={moduleFilter}
              onChange={(e) => {
                setModuleFilter(e.target.value);
                setPracticeIndex(0);
                setSelectedPracticeOption(null);
                setPracticeFinished(false);
              }}
              className="rounded-xl border border-slate-200 bg-[#F6F8FA] px-3 py-2 text-xs font-semibold text-slate-800 focus:border-[#0B5CAD] focus:bg-white focus:outline-none"
            >
              <option value="all">Alle Themengebiete ({questions.length} Fragen)</option>
              {modules.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.number}. {m.title} ({questions.filter((q) => q.moduleId === m.id).length})
                </option>
              ))}
            </select>

            <div className="inline-flex rounded-xl bg-[#EEF3F7] p-1">
              {(['all', 'Verständnis', 'Szenario'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategoryFilter(cat);
                    setPracticeIndex(0);
                    setSelectedPracticeOption(null);
                    setPracticeFinished(false);
                  }}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    categoryFilter === cat
                      ? 'bg-white text-[#0F2942] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat === 'all' ? 'Alle Typen' : cat}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setOnlyUnmastered((prev) => !prev);
                setPracticeIndex(0);
                setSelectedPracticeOption(null);
                setPracticeFinished(false);
              }}
              className={`whitespace-nowrap shrink-0 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                onlyUnmastered
                  ? 'border-[#0B5CAD] bg-[#EEF4F9] text-[#0F2942]'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              Nur offene / falsche
            </button>
          </div>
        )}
      </div>

      {/* PRACTICE MODE */}
      {mode === 'practice' && (
        <>
          {practiceFinished && practicePool.length > 0 ? (
            (() => {
              const masteredInPool = practicePool.filter(
                (q) => progress.answeredQuestions[q.id]?.correct
              ).length;
              const remainingWrong = practicePool.length - masteredInPool;
              const pct = Math.round((masteredInPool / practicePool.length) * 100);
              const activeModTitle =
                moduleFilter === 'all'
                  ? 'Alle Themengebiete'
                  : moduleMap.get(moduleFilter)?.title || 'Ausgewähltes Modul';

              return (
                <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 sm:p-10 text-center shadow-[0_8px_28px_-12px_rgba(15,23,42,0.09)]">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-[#059669]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-mono text-xs text-slate-500">
                    Übungsrunde abgeschlossen · {activeModTitle}
                  </p>
                  <h2 className="mt-1.5 text-2xl font-bold text-[#0F2942] tabular-nums">
                    {masteredInPool} von {practicePool.length} Fragen richtig ({pct} %)
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {remainingWrong === 0
                      ? 'Alle Fragen in dieser Auswahl sind grün beantwortet. Für 100 % Modulfortschritt kannst du als Nächstes die zugehörigen Lernkarten durchgehen.'
                      : `Es sind noch ${remainingWrong} offene oder falsch beantwortete Fragen in dieser Auswahl.`}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    {remainingWrong > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setOnlyUnmastered(true);
                          setPracticeIndex(0);
                          setSelectedPracticeOption(null);
                          setPracticeFinished(false);
                        }}
                        className="rounded-xl bg-[#0B5CAD] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#08478A]"
                      >
                        Offene / falsche wiederholen ({remainingWrong})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setPracticeIndex(0);
                        setSelectedPracticeOption(null);
                        setPracticeFinished(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Runde noch einmal üben
                    </button>
                    {moduleFilter !== 'all' && (
                      <button
                        type="button"
                        onClick={() => {
                          setModuleFilter('all');
                          setOnlyUnmastered(false);
                          setPracticeIndex(0);
                          setSelectedPracticeOption(null);
                          setPracticeFinished(false);
                        }}
                        className="rounded-xl bg-[#0F2942] px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
                      >
                        Alle Themengebiete üben
                      </button>
                    )}
                  </div>
                </div>
              );
            })()
          ) : !currentPracticeQ ? (
            <div className="mx-auto max-w-2xl rounded-2xl bg-white p-12 text-center shadow-[0_2px_16px_-4px_rgba(15,23,42,0.06)]">
              <p className="text-base font-semibold text-slate-900">
                {onlyUnmastered
                  ? 'Alle Fragen in diesem Filter wurden bereits richtig beantwortet.'
                  : 'Keine Fragen für diese Filterkombination vorhanden.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setModuleFilter('all');
                  setCategoryFilter('all');
                  setOnlyUnmastered(false);
                  setPracticeFinished(false);
                }}
                className="mt-5 rounded-lg bg-[#0B5CAD] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#08478A]"
              >
                Filter zurücksetzen
              </button>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-5">
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                  <div>
                    <span>
                      Frage{' '}
                      <strong className="font-semibold text-slate-900">
                        {safePracticeIndex + 1}
                      </strong>{' '}
                      von {practicePool.length}
                    </span>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span>{moduleMap.get(currentPracticeQ.moduleId)?.title || 'CPMS-FL'}</span>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span>{currentPracticeQ.category}</span>
                  </div>
                  <span className="font-mono text-xs text-slate-500">
                    {currentPracticeQ.normRef}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                  <div
                    className="h-full rounded-full bg-[#0B5CAD] transition-all duration-300"
                    style={{ width: `${practiceProgressPct}%` }}
                  />
                </div>
              </div>

              <article className="rounded-2xl bg-white p-6 sm:p-9 shadow-[0_8px_28px_-12px_rgba(15,23,42,0.09)]">
                <h3 className="text-lg font-bold leading-relaxed text-[#0F2942] sm:text-xl">
                  {currentPracticeQ.question}
                </h3>

                <div className="mt-7 space-y-3" role="radiogroup" aria-label="Antwortoptionen">
                  {currentPracticeQ.options.map((opt, idx) => {
                    const isAnswered = selectedPracticeOption !== null;
                    const isSelected = selectedPracticeOption === idx;
                    const isCorrectOption = idx === currentPracticeQ.correctIndex;

                    let cardStyle =
                      'border-slate-200 bg-white text-slate-800 hover:border-[#0B5CAD]/60 hover:bg-[#F8FBFE]';
                    let letterStyle = 'border-slate-200 bg-[#F6F8FA] text-slate-700';

                    if (isAnswered) {
                      if (isCorrectOption) {
                        cardStyle = 'border-[#059669] bg-emerald-50/70 text-slate-950';
                        letterStyle = 'border-[#059669] bg-[#059669] text-white';
                      } else if (isSelected && !isCorrectOption) {
                        cardStyle = 'border-[#DC2626] bg-red-50/70 text-slate-950';
                        letterStyle = 'border-[#DC2626] bg-[#DC2626] text-white';
                      } else {
                        cardStyle = 'border-slate-100 bg-slate-50/50 text-slate-500';
                        letterStyle = 'border-slate-200 bg-white text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectPracticeOption(idx)}
                        className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left text-[15px] leading-relaxed transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5CAD] ${cardStyle}`}
                      >
                        <span
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold ${letterStyle}`}
                        >
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span className="flex-1 pt-0.5">{opt}</span>
                        {isAnswered && isCorrectOption && (
                          <span className="inline-flex items-center gap-1 pt-0.5 text-xs font-semibold text-[#059669] shrink-0">
                            <CheckCircle2 className="h-4 w-4" />
                            Richtig
                          </span>
                        )}
                        {isAnswered && isSelected && !isCorrectOption && (
                          <span className="inline-flex items-center gap-1 pt-0.5 text-xs font-semibold text-[#DC2626] shrink-0">
                            <XCircle className="h-4 w-4" />
                            Falsch
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedPracticeOption !== null && (
                  <div className="mt-6 rounded-xl bg-[#EEF4F9] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                          selectedPracticeOption === currentPracticeQ.correctIndex
                            ? 'text-[#059669]'
                            : 'text-[#DC2626]'
                        }`}
                      >
                        {selectedPracticeOption === currentPracticeQ.correctIndex ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" />
                            Korrekt beantwortet ({OPTION_LETTERS[currentPracticeQ.correctIndex]})
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4" />
                            Lösung: {OPTION_LETTERS[currentPracticeQ.correctIndex]}
                          </>
                        )}
                      </span>
                      <span className="font-mono text-xs text-slate-600">
                        Normen-Bezug: {currentPracticeQ.normRef}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-800">
                      {currentPracticeQ.explanation}
                    </p>
                  </div>
                )}

                <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    disabled={safePracticeIndex === 0}
                    onClick={goToPrevPractice}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Vorherige Frage
                  </button>

                  <span className="hidden text-xs text-slate-400 sm:inline">
                    Tastatur: A–D zum Antworten · ← / → zum Blättern
                  </span>

                  <button
                    type="button"
                    onClick={goToNextPractice}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl px-5 py-2.5 text-xs font-semibold text-white transition-colors ${
                      isLastPracticeQuestion
                        ? 'bg-[#059669] hover:bg-[#047857]'
                        : 'bg-[#0B5CAD] hover:bg-[#08478A]'
                    }`}
                  >
                    {isLastPracticeQuestion ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Runde abschließen
                      </>
                    ) : (
                      <>
                        Nächste Frage
                        <ChevronRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </article>
            </div>
          )}
        </>
      )}

      {/* SIMULATION MODE: SETUP */}
      {mode === 'simulation' && simState === 'setup' && (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          <div className="rounded-2xl bg-white p-7 sm:p-9 shadow-[0_2px_16px_-4px_rgba(15,23,42,0.06)] lg:col-span-8">
            <p className="font-mono text-xs text-[#0B5CAD] font-semibold">
              CPMS-FL Zertifizierungssimulation · Bestehensgrenze 60 % (20 von 32 Punkten)
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#0F2942]">
              Prüfung unter realistischen Bedingungen absolvieren
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600">
              Die Fragen werden zufällig aus allen prüfungsrelevanten Themengebieten
              zusammengestellt. Während der Prüfung gibt es kein Sofort-Feedback – die vollständige
              Auswertung mit Normen-Bezug und Modul-Statistik erfolgt direkt nach der Abgabe.
            </p>

            <div className="mt-7">
              <p className="text-xs font-semibold text-slate-800">Simulationsmodus wählen</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    id: 'standard' as const,
                    count: Math.min(32, questions.length),
                    label: 'Standard-Prüfung',
                    min: '60 Min.',
                    sub: 'Offizielles CPMS-FL Format',
                  },
                  {
                    id: 'scenario' as const,
                    count: scenarioPoolCount,
                    label: 'Szenario-Intensiv',
                    min: '40 Min.',
                    sub: 'Praxis- & Fallbeispiele',
                  },
                  {
                    id: 'all' as const,
                    count: questions.length,
                    label: 'Vollständiger Pool',
                    min: `${Math.round((questions.length * 90) / 60)} Min.`,
                    sub: 'Alle verfügbaren Fragen',
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSimPreset(opt.id)}
                    className={`rounded-xl border p-4 text-left transition-colors duration-150 ${
                      simPreset === opt.id
                        ? 'border-[#0B5CAD] bg-[#EEF4F9]'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="text-sm font-semibold text-[#0F2942]">{opt.label}</div>
                    <div className="mt-1 font-mono text-xs font-medium text-[#0B5CAD] tabular-nums">
                      {opt.count} Fragen · {opt.min}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">{opt.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={startSimulation}
                className="rounded-xl bg-[#0B5CAD] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#08478A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5CAD]"
              >
                Prüfungssimulation jetzt starten
              </button>
            </div>
          </div>

          <aside className="rounded-2xl bg-white p-6 shadow-[0_2px_16px_-4px_rgba(15,23,42,0.06)] lg:col-span-4">
            <h3 className="text-sm font-semibold text-slate-900">Letzte Simulationsergebnisse</h3>
            {progress.completedExams.length === 0 ? (
              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                Noch keine Prüfungssimulation abgeschlossen. Starte deine erste Simulation, um deine
                Bestehensquote zu verfolgen.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-slate-100">
                {progress.completedExams.slice(0, 6).map((run) => {
                  const pct = Math.round((run.score / run.total) * 100);
                  return (
                    <li
                      key={run.id}
                      className="flex items-center justify-between py-3 text-xs tabular-nums"
                    >
                      <div>
                        <div className="font-semibold text-slate-900">
                          {run.score} / {run.total} ({pct} %)
                        </div>
                        <div className="text-slate-500">{run.date}</div>
                      </div>
                      <span
                        className={`font-semibold ${
                          run.passed ? 'text-[#059669]' : 'text-[#DC2626]'
                        }`}
                      >
                        {run.passed ? 'Bestanden' : 'Nicht bestanden'}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </aside>
        </div>
      )}

      {/* SIMULATION MODE: RUNNING */}
      {mode === 'simulation' && simState === 'running' && simQuestions[simIndex] && (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          <div className="rounded-2xl bg-white p-6 sm:p-9 shadow-[0_8px_28px_-12px_rgba(15,23,42,0.09)] lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 text-xs text-slate-600 tabular-nums">
              <div>
                Frage <strong className="font-semibold text-slate-900">{simIndex + 1}</strong> von{' '}
                {simQuestions.length} · {simQuestions[simIndex].category}
              </div>
              <div
                className={`inline-flex items-center gap-1.5 font-mono font-semibold ${
                  isLowTime ? 'text-[#DC2626]' : 'text-[#0F2942]'
                }`}
              >
                <Clock className="h-3.5 w-3.5" />
                Restzeit: {formatTimer(remainingSeconds)}
                {isLowTime ? ' · Weniger als 5 Min.' : ''}
              </div>
            </div>

            <h3 className="mt-6 text-lg font-bold leading-relaxed text-[#0F2942] sm:text-xl">
              {simQuestions[simIndex].question}
            </h3>

            <div className="mt-6 space-y-3">
              {simQuestions[simIndex].options.map((opt, idx) => {
                const isSelected = simAnswers[simQuestions[simIndex].id] === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setSimAnswers((prev) => ({
                        ...prev,
                        [simQuestions[simIndex].id]: idx,
                      }))
                    }
                    className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left text-[15px] leading-relaxed transition-colors duration-150 ${
                      isSelected
                        ? 'border-[#0B5CAD] bg-[#EEF4F9] text-slate-950'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold ${
                        isSelected
                          ? 'border-[#0B5CAD] bg-[#0B5CAD] text-white'
                          : 'border-slate-200 bg-[#F6F8FA] text-slate-700'
                      }`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="pt-0.5">{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
              <button
                type="button"
                disabled={simIndex === 0}
                onClick={() => setSimIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                Zurück
              </button>

              {simIndex < simQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setSimIndex((i) => i + 1)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl bg-[#0B5CAD] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#08478A]"
                >
                  Weiter
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finishSimulation}
                  className="whitespace-nowrap shrink-0 rounded-xl bg-[#059669] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#047857]"
                >
                  Prüfung abgeben
                </button>
              )}
            </div>
          </div>

          <aside className="rounded-2xl bg-white p-6 shadow-[0_2px_16px_-4px_rgba(15,23,42,0.06)] lg:col-span-4 lg:sticky lg:top-20">
            <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
              <span className="font-semibold text-slate-900">Fragenübersicht</span>
              <span>
                {Object.keys(simAnswers).length} / {simQuestions.length} beantwortet
              </span>
            </div>

            <div className="mt-4 grid grid-cols-6 gap-2">
              {simQuestions.map((q, idx) => {
                const answered = typeof simAnswers[q.id] === 'number';
                const active = idx === simIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setSimIndex(idx)}
                    className={`h-9 rounded-lg border font-mono text-xs font-semibold tabular-nums transition-colors ${
                      active
                        ? 'border-[#0B5CAD] bg-[#0B5CAD] text-white'
                        : answered
                          ? 'border-[#0B5CAD]/30 bg-[#EEF4F9] text-[#0F2942]'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={finishSimulation}
              className="mt-6 w-full rounded-xl border border-slate-200 bg-[#F6F8FA] px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100"
            >
              Simulation jetzt auswerten
            </button>
          </aside>
        </div>
      )}

      {/* SIMULATION MODE: FINISHED */}
      {mode === 'simulation' && simState === 'finished' && (
        <div className="space-y-8">
          <div className="rounded-2xl bg-[#0F2942] p-7 sm:p-9 text-white shadow-[0_14px_34px_-16px_rgba(15,41,66,0.45)]">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-xs text-sky-200/90">
                  Auswertung · Bestehensgrenze 60 % · Dauer {formatTimer(simElapsed)}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-4">
                  <h2 className="font-display text-3xl font-bold tabular-nums text-white">
                    {simScore} / {simQuestions.length} richtig (
                    {Math.round((simScore / Math.max(1, simQuestions.length)) * 100)} %)
                  </h2>
                  <span
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                      simScore / Math.max(1, simQuestions.length) >= PASS_THRESHOLD
                        ? 'text-emerald-300'
                        : 'text-rose-300'
                    }`}
                  >
                    {simScore / Math.max(1, simQuestions.length) >= PASS_THRESHOLD ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Bestanden
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-4 w-4" />
                        Nicht bestanden
                      </>
                    )}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSimState('setup')}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2942] hover:bg-sky-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Neue Simulation
              </button>
            </div>

            <div className="mt-7 grid gap-3 border-t border-white/15 pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {simDomainBreakdown.map((item) => {
                const pct = Math.round((item.correct / item.total) * 100);
                return (
                  <div key={item.title} className="rounded-xl bg-white/10 p-4 tabular-nums">
                    <div className="text-xs text-slate-200">{item.title}</div>
                    <div className="mt-1.5 flex items-baseline justify-between">
                      <span className="font-mono text-base font-semibold text-white">
                        {item.correct} / {item.total}
                      </span>
                      <span className="font-mono text-xs text-sky-200">{pct} %</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-[0_2px_16px_-4px_rgba(15,23,42,0.06)]">
            <h3 className="border-b border-slate-200/80 pb-4 text-lg font-bold text-[#0F2942]">
              Detaillierter Lösungsschlüssel mit Normen-Bezug
            </h3>
            <div className="divide-y divide-slate-200/80">
              {simQuestions.map((q, idx) => {
                const userChoice = simAnswers[q.id];
                const isRight = userChoice === q.correctIndex;
                return (
                  <article key={q.id} className="py-5 first:pt-5 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="tabular-nums font-mono">
                        Frage {idx + 1} · {q.category} · {q.normRef}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          isRight ? 'text-[#059669]' : 'text-[#DC2626]'
                        }`}
                      >
                        {isRight ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Richtig
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5" />
                            {typeof userChoice === 'number'
                              ? `Gewählt: ${OPTION_LETTERS[userChoice]} · Lösung: ${OPTION_LETTERS[q.correctIndex]}`
                              : `Unbeantwortet · Lösung: ${OPTION_LETTERS[q.correctIndex]}`}
                          </>
                        )}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm font-semibold text-slate-900">{q.question}</p>
                    <p className="mt-2 text-xs text-slate-800">
                      <strong className="font-semibold text-[#0F2942]">
                        Korrekte Antwort ({OPTION_LETTERS[q.correctIndex]}):
                      </strong>{' '}
                      {q.options[q.correctIndex]}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{q.explanation}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
