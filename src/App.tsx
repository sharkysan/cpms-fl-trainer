import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Layers } from 'lucide-react';
import { INITIAL_FLASHCARDS, INITIAL_MODULES, INITIAL_QUESTIONS } from './data/cpmsData';
import type {
  CardMastery,
  CpmsDataBundle,
  ExamQuestion,
  Flashcard,
  ModuleId,
  StudyModule,
  StudyProgress,
} from './types/cpms';
import { ModulesView } from './components/ModulesView';
import { FlashcardsView } from './components/FlashcardsView';
import { ExamView } from './components/ExamView';
import { DataExportView } from './components/DataExportView';

type ActiveView = 'modules' | 'flashcards' | 'exam' | 'data';

const STORAGE_DATA_KEY = 'cpms_fl_v3_data_clean_60';
const STORAGE_PROGRESS_KEY = 'cpms_fl_v3_progress';

const EMPTY_PROGRESS: StudyProgress = {
  cardStatus: {},
  answeredQuestions: {},
  completedExams: [],
};

function loadStoredData(): {
  modules: StudyModule[];
  flashcards: Flashcard[];
  questions: ExamQuestion[];
} {
  try {
    const raw = window.localStorage.getItem(STORAGE_DATA_KEY);
    if (!raw) {
      return {
        modules: INITIAL_MODULES,
        flashcards: INITIAL_FLASHCARDS,
        questions: INITIAL_QUESTIONS,
      };
    }
    const parsed = JSON.parse(raw);
    return {
      modules:
        Array.isArray(parsed.modules) && parsed.modules.length > 0
          ? parsed.modules
          : INITIAL_MODULES,
      flashcards:
        Array.isArray(parsed.flashcards) && parsed.flashcards.length > 0
          ? parsed.flashcards
          : INITIAL_FLASHCARDS,
      questions:
        Array.isArray(parsed.questions) && parsed.questions.length > 0
          ? parsed.questions
          : INITIAL_QUESTIONS,
    };
  } catch {
    return {
      modules: INITIAL_MODULES,
      flashcards: INITIAL_FLASHCARDS,
      questions: INITIAL_QUESTIONS,
    };
  }
}

function loadStoredProgress(): StudyProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_PROGRESS_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      cardStatus: parsed.cardStatus || {},
      answeredQuestions: parsed.answeredQuestions || {},
      completedExams: Array.isArray(parsed.completedExams) ? parsed.completedExams : [],
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export default function App() {
  const initialData = useMemo(() => loadStoredData(), []);
  const [modules, setModules] = useState<StudyModule[]>(initialData.modules);
  const [flashcards, setFlashcards] = useState<Flashcard[]>(initialData.flashcards);
  const [questions, setQuestions] = useState<ExamQuestion[]>(initialData.questions);
  const [progress, setProgress] = useState<StudyProgress>(() => loadStoredProgress());

  const [activeView, setActiveView] = useState<ActiveView>('modules');
  const [selectedModuleId, setSelectedModuleId] = useState<ModuleId>('m1-regulatorik');
  const [flashcardModuleFilter, setFlashcardModuleFilter] = useState<ModuleId | 'all'>('all');
  const [examModuleFilter, setExamModuleFilter] = useState<ModuleId | 'all'>('all');
  const [examInitialMode, setExamInitialMode] = useState<'practice' | 'simulation'>('practice');

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_DATA_KEY,
        JSON.stringify({ modules, flashcards, questions })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [modules, flashcards, questions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const handleUpdateCardStatus = (cardId: string, status: CardMastery) => {
    setProgress((prev) => ({
      ...prev,
      cardStatus: {
        ...prev.cardStatus,
        [cardId]: status,
      },
    }));
  };

  const handleRecordAnswer = (questionId: string, selectedIndex: number, correct: boolean) => {
    setProgress((prev) => ({
      ...prev,
      answeredQuestions: {
        ...prev.answeredQuestions,
        [questionId]: {
          selectedIndex,
          correct,
          timestamp: Date.now(),
        },
      },
    }));
  };

  const handleCompleteExam = (
    score: number,
    total: number,
    passed: boolean,
    durationSeconds: number
  ) => {
    const formattedDate = new Intl.DateTimeFormat('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());

    setProgress((prev) => ({
      ...prev,
      completedExams: [
        {
          id: `exam-${Date.now()}`,
          date: formattedDate,
          score,
          total,
          passed,
          durationSeconds,
        },
        ...prev.completedExams,
      ].slice(0, 20),
    }));
  };

  const handleImportJsonBundle = (
    bundle: Partial<CpmsDataBundle> & {
      summarySections?: StudyModule['sections'];
      moduleId?: string;
      packTitle?: string;
    }
  ) => {
    let addedCards = 0;
    let addedQuestions = 0;
    let addedSections = 0;

    if (Array.isArray(bundle.flashcards)) {
      const existingIds = new Set(flashcards.map((f) => f.id));
      const newCards: Flashcard[] = [];
      bundle.flashcards.forEach((fc, idx) => {
        if (!fc || !fc.front || !fc.back) return;
        const id = fc.id && !existingIds.has(fc.id) ? fc.id : `imp-fc-${Date.now()}-${idx}`;
        existingIds.add(id);
        newCards.push({
          id,
          moduleId: fc.moduleId || bundle.moduleId || 'm1-regulatorik',
          front: String(fc.front),
          back: String(fc.back),
          exampleOrMnemonic: String(fc.exampleOrMnemonic || ''),
          normRef: String(fc.normRef || 'ICPMSB v3.0'),
          isCustom: true,
        });
      });
      if (newCards.length > 0) {
        setFlashcards((prev) => [...newCards, ...prev]);
        addedCards = newCards.length;
      }
    }

    if (Array.isArray(bundle.questions)) {
      const existingIds = new Set(questions.map((q) => q.id));
      const newQs: ExamQuestion[] = [];
      bundle.questions.forEach((q, idx) => {
        if (!q || !q.question || !Array.isArray(q.options) || q.options.length < 4) return;
        const id = q.id && !existingIds.has(q.id) ? q.id : `imp-q-${Date.now()}-${idx}`;
        existingIds.add(id);
        const safeIdx = Math.min(3, Math.max(0, Number(q.correctIndex) || 0)) as 0 | 1 | 2 | 3;
        newQs.push({
          id,
          moduleId: q.moduleId || bundle.moduleId || 'm1-regulatorik',
          category: q.category === 'Szenario' ? 'Szenario' : 'Verständnis',
          question: String(q.question),
          options: q.options.slice(0, 4).map(String) as [string, string, string, string],
          correctIndex: safeIdx,
          explanation: String(q.explanation || ''),
          normRef: String(q.normRef || 'ICPMSB v3.0'),
          isCustom: true,
        });
      });
      if (newQs.length > 0) {
        setQuestions((prev) => [...newQs, ...prev]);
        addedQuestions = newQs.length;
      }
    }

    if (Array.isArray(bundle.summarySections) && bundle.summarySections.length > 0) {
      const targetId = bundle.moduleId || selectedModuleId;
      const validSections = bundle.summarySections.filter((s) => s && s.title);
      if (validSections.length > 0) {
        setModules((prev) =>
          prev.map((m) =>
            m.id === targetId ? { ...m, sections: [...m.sections, ...validSections] } : m
          )
        );
        addedSections = validSections.length;
      }
    }

    return { addedCards, addedQuestions, addedSections };
  };

  const knownCardsCount = flashcards.filter((c) => progress.cardStatus[c.id] === 'known').length;
  const reviewCardsCount = flashcards.filter((c) => progress.cardStatus[c.id] === 'review').length;
  const answeredCount = Object.keys(progress.answeredQuestions).length;
  const correctQuestionsCount = questions.filter(
    (q) => progress.answeredQuestions[q.id]?.correct
  ).length;
  const overallReadiness = Math.round(
    ((knownCardsCount + correctQuestionsCount) /
      Math.max(1, flashcards.length + questions.length)) *
      100
  );
  const lastExam = progress.completedExams[0];

  const ringRadius = 32;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - overallReadiness / 100);

  const navItems: Array<{ id: ActiveView; label: string }> = [
    { id: 'modules', label: 'Lernmodule' },
    { id: 'flashcards', label: 'Lernkarten' },
    { id: 'exam', label: 'Prüfung' },
    { id: 'data', label: 'Daten & Export' },
  ];

  return (
    <div className="min-h-screen bg-[#F6F8FA] text-[#0F172A] flex flex-col">
      {/* Top Bar Contract: Single-line Wordmark — 4 concise nav links — 1 primary CTA */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setActiveView('modules')}
            className="font-display text-lg font-bold tracking-tight text-[#0F2942] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5CAD]"
          >
            CPMS-FL Trainer
          </button>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium"
            aria-label="Hauptnavigation"
          >
            {navItems.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveView(item.id);
                    if (item.id === 'exam') setExamInitialMode('practice');
                  }}
                  className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5CAD] ${
                    active ? 'text-[#0B5CAD] font-semibold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-[#0B5CAD]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => {
                setExamModuleFilter('all');
                setExamInitialMode('simulation');
                setActiveView('exam');
              }}
              className="whitespace-nowrap shrink-0 rounded-lg bg-[#0B5CAD] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#08478A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5CAD]"
            >
              Prüfung starten
            </button>
          </div>
        </div>

        {/* Compact mobile navigation strip (keeps sticky header under 15% mobile height) */}
        <div className="flex items-center gap-5 overflow-x-auto border-t border-slate-100 px-4 py-2 md:hidden">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveView(item.id);
                if (item.id === 'exam') setExamInitialMode('practice');
              }}
              className={`whitespace-nowrap shrink-0 text-xs font-medium ${
                activeView === item.id ? 'text-[#0B5CAD] font-semibold' : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Editorial Hero Anchor shown on primary overview (Lernmodule) */}
        {activeView === 'modules' && (
          <section className="mb-10 overflow-hidden rounded-2xl bg-[#0F2942] text-white shadow-[0_14px_34px_-16px_rgba(15,41,66,0.45)]">
            <div className="grid gap-8 p-7 sm:p-9 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs text-sky-200/90">
                  ICPMSB Lehrplan Version 3.0 · 32 Prüfungsfragen · 60 Min. · 60 % Bestehensgrenze
                </p>
                <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl leading-[1.18]">
                  Strukturiert vorbereitet auf die CPMS-FL Zertifizierung
                </h1>
                <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-200/90 sm:text-base">
                  Kompakte Normen-Zusammenfassungen, prüfungsnahe Lernkarten und realistische
                  Szenario-Prüfungen für medizinische Software in EU, Schweiz (MepV) und USA.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setExamModuleFilter('all');
                      setExamInitialMode('practice');
                      setActiveView('exam');
                    }}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2942] transition-colors duration-150 hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Übungsmodus ({questions.length} Fragen)
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFlashcardModuleFilter('all');
                      setActiveView('flashcards');
                    }}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    Lernkarten ({flashcards.length})
                  </button>
                </div>
              </div>

              {/* Readiness Visual & Compact Metrics */}
              <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
                <div className="flex items-center gap-5">
                  <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
                    <svg
                      className="h-20 w-20 -rotate-90"
                      viewBox="0 0 80 80"
                      aria-hidden="true"
                    >
                      <circle
                        cx="40"
                        cy="40"
                        r={ringRadius}
                        fill="none"
                        stroke="rgba(255,255,255,0.16)"
                        strokeWidth="6"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r={ringRadius}
                        fill="none"
                        stroke="#38BDF8"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                        className="transition-all duration-300"
                      />
                    </svg>
                    <span className="absolute font-mono text-base font-bold tabular-nums text-white">
                      {overallReadiness}%
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-sky-200/90">Gesamtfortschritt</p>
                    <p className="mt-0.5 text-lg font-semibold text-white tabular-nums">
                      {knownCardsCount + correctQuestionsCount} von{' '}
                      {flashcards.length + questions.length} gemeistert
                    </p>
                    <p className="mt-1 text-xs text-slate-300 tabular-nums">
                      {lastExam
                        ? `Letzte Simulation: ${lastExam.score}/${lastExam.total} (${Math.round(
                            (lastExam.score / lastExam.total) * 100
                          )} %)`
                        : 'Noch keine Simulation abgeschlossen'}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/15 pt-5 tabular-nums">
                  <div>
                    <div className="text-xs text-slate-300">Karten gewusst</div>
                    <div className="mt-1 font-mono text-base font-semibold text-white">
                      {knownCardsCount} / {flashcards.length}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">Fragen richtig</div>
                    <div className="mt-1 font-mono text-base font-semibold text-white">
                      {correctQuestionsCount} / {questions.length}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">Wiederholen</div>
                    <div className="mt-1 font-mono text-base font-semibold text-amber-300">
                      {reviewCardsCount}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Streamlined Workspace Context Header for Focus Views */}
        {activeView !== 'modules' && (
          <div className="mb-7 flex flex-col gap-3 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs text-slate-500">
                {activeView === 'flashcards'
                  ? 'Aktives Wiederholen · Leertaste zum Umdrehen · Tasten 1 & 2 zum Bewerten'
                  : activeView === 'exam'
                    ? 'CPMS-FL Prüfungstraining · 60 % Bestehensgrenze · Normen-Bezug'
                    : 'Offline-Paket · JSON-Backup & Datenverwaltung'}
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                {activeView === 'flashcards'
                  ? 'Lernkarten-Training'
                  : activeView === 'exam'
                    ? 'Prüfungsfragen & Simulation'
                    : 'Daten, Offline-App & Export'}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-600 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-[#0B5CAD]" />
                Karten:{' '}
                <strong className="font-semibold text-slate-900">
                  {knownCardsCount}/{flashcards.length}
                </strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />
                Richtig:{' '}
                <strong className="font-semibold text-slate-900">
                  {correctQuestionsCount}/{answeredCount || questions.length}
                </strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-slate-500" />
                Lernstand:{' '}
                <strong className="font-semibold text-[#0B5CAD]">{overallReadiness} %</strong>
              </span>
            </div>
          </div>
        )}

        {/* Active View */}
        {activeView === 'modules' && (
          <ModulesView
            modules={modules}
            flashcards={flashcards}
            questions={questions}
            progress={progress}
            selectedModuleId={selectedModuleId}
            onSelectModule={setSelectedModuleId}
            onJumpToFlashcards={(modId) => {
              setFlashcardModuleFilter(modId);
              setActiveView('flashcards');
            }}
            onJumpToQuiz={(modId) => {
              setExamModuleFilter(modId);
              setExamInitialMode('practice');
              setActiveView('exam');
            }}
          />
        )}

        {activeView === 'flashcards' && (
          <FlashcardsView
            modules={modules}
            flashcards={flashcards}
            progress={progress}
            initialModuleFilter={flashcardModuleFilter}
            onUpdateCardStatus={handleUpdateCardStatus}
          />
        )}

        {activeView === 'exam' && (
          <ExamView
            modules={modules}
            questions={questions}
            progress={progress}
            initialModuleFilter={examModuleFilter}
            initialMode={examInitialMode}
            onRecordAnswer={handleRecordAnswer}
            onCompleteExam={handleCompleteExam}
          />
        )}

        {activeView === 'data' && (
          <DataExportView
            modules={modules}
            flashcards={flashcards}
            questions={questions}
            onImportJsonBundle={handleImportJsonBundle}
            onResetProgress={() => setProgress(EMPTY_PROGRESS)}
            onResetAllData={() => {
              setModules(INITIAL_MODULES);
              setFlashcards(INITIAL_FLASHCARDS);
              setQuestions(INITIAL_QUESTIONS);
              setProgress(EMPTY_PROGRESS);
              window.localStorage.removeItem(STORAGE_DATA_KEY);
              window.localStorage.removeItem(STORAGE_PROGRESS_KEY);
            }}
          />
        )}
      </main>

      <footer className="mt-14 border-t border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>CPMS-FL Prüfungstrainer · ICPMSB Lehrplan Version 3.0</span>
          <span>
            EU-MDR · IVDR · MepV · EN ISO 13485 · EN ISO 14971 · EN 62304 · EN 62366-1 · HL7 FHIR ·
            MDCG 2019-16
          </span>
        </div>
      </footer>
    </div>
  );
}
