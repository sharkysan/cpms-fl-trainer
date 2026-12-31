import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, ChevronUp, Layers, Search, X } from 'lucide-react';
import type { ExamQuestion, Flashcard, ModuleId, StudyModule, StudyProgress } from '../types/cpms';
import { InteractiveDecisionTools } from './InteractiveDecisionTools';

interface ModulesViewProps {
  modules: StudyModule[];
  flashcards: Flashcard[];
  questions: ExamQuestion[];
  progress: StudyProgress;
  selectedModuleId: ModuleId;
  onSelectModule: (id: ModuleId) => void;
  onJumpToFlashcards: (moduleId: ModuleId) => void;
  onJumpToQuiz: (moduleId: ModuleId) => void;
}

export function ModulesView({
  modules,
  flashcards,
  questions,
  progress,
  selectedModuleId,
  onSelectModule,
  onJumpToFlashcards,
  onJumpToQuiz,
}: ModulesViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showTools, setShowTools] = useState(true);

  const activeModule = modules.find((m) => m.id === selectedModuleId) || modules[0];

  const getModuleStats = (moduleId: ModuleId) => {
    const modCards = flashcards.filter((c) => c.moduleId === moduleId);
    const knownCards = modCards.filter((c) => progress.cardStatus[c.id] === 'known').length;
    const modQuestions = questions.filter((q) => q.moduleId === moduleId);
    const correctQuestions = modQuestions.filter(
      (q) => progress.answeredQuestions[q.id]?.correct
    ).length;
    return {
      totalCards: modCards.length,
      knownCards,
      totalQuestions: modQuestions.length,
      correctQuestions,
    };
  };

  const activeStats = getModuleStats(activeModule.id);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const hits: Array<{
      module: StudyModule;
      section: StudyModule['sections'][number];
      sectionIndex: number;
    }> = [];
    modules.forEach((mod) => {
      mod.sections.forEach((sec, idx) => {
        const haystack = [
          mod.title,
          mod.primaryNorms,
          sec.title,
          sec.normRef,
          sec.merksatz,
          ...sec.keyPoints,
        ]
          .join(' ')
          .toLowerCase();
        if (haystack.includes(q)) {
          hits.push({ module: mod, section: sec, sectionIndex: idx });
        }
      });
    });
    return hits;
  }, [modules, searchQuery]);

  const isSearching = searchQuery.trim().length > 0;

  return (
    <div className="space-y-12">
      {/* Two-column layout: Sticky syllabus rail + unified editorial reading sheet */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-4">
          {/* Quick Cross-Module Search */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Norm, Begriff oder Merksatz suchen…"
              aria-label="Lerninhalte durchsuchen"
              className="w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0B5CAD] focus:outline-none"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Suche zurücksetzen"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Syllabus Navigation Rail */}
          <div className="rounded-2xl bg-white p-4 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.06)]">
            <div className="flex items-baseline justify-between border-b border-slate-100 px-2 pb-3">
              <h2 className="text-sm font-semibold text-slate-900">Lehrplan-Module</h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {modules.length} Gebiete
              </span>
            </div>

            <nav className="mt-2.5 space-y-1" aria-label="Themengebiete">
              {modules.map((mod) => {
                const stats = getModuleStats(mod.id);
                const isSelected = !isSearching && mod.id === activeModule.id;
                const totalItems = stats.totalCards + stats.totalQuestions;
                const masteredItems = stats.knownCards + stats.correctQuestions;
                const pct = totalItems > 0 ? Math.round((masteredItems / totalItems) * 100) : 0;

                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      onSelectModule(mod.id);
                    }}
                    className={`group w-full rounded-xl px-3 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5CAD] ${
                      isSelected ? 'bg-[#EEF4F9]' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span
                        className={`text-sm leading-snug ${
                          isSelected
                            ? 'font-semibold text-[#0F2942]'
                            : 'font-medium text-slate-800 group-hover:text-slate-950'
                        }`}
                      >
                        <span className="mr-1.5 font-mono text-xs text-slate-400">
                          {mod.number}
                        </span>
                        {mod.title}
                      </span>
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          pct === 100
                            ? 'font-semibold text-[#059669]'
                            : isSelected
                              ? 'font-semibold text-[#0B5CAD]'
                              : 'text-slate-500'
                        }`}
                      >
                        {pct}%
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                      <span>
                        {stats.knownCards}/{stats.totalCards} Karten · {stats.correctQuestions}/
                        {stats.totalQuestions} Fragen
                      </span>
                    </div>

                    <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          pct === 100 ? 'bg-[#059669]' : 'bg-[#0B5CAD]'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Right Reading Canvas */}
        <div className="lg:col-span-8">
          {isSearching ? (
            <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.06)]">
              <div className="flex items-baseline justify-between border-b border-slate-200/80 pb-4">
                <div>
                  <p className="font-mono text-xs text-slate-500">Suchergebnisse im Lehrplan</p>
                  <h2 className="mt-1 text-xl font-bold text-slate-900">
                    {searchResults.length}{' '}
                    {searchResults.length === 1 ? 'Treffer' : 'Treffer'} für „{searchQuery}“
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-[#0B5CAD] hover:text-[#08478A] whitespace-nowrap shrink-0"
                >
                  Zurück zum Modul
                </button>
              </div>

              {searchResults.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm font-semibold text-slate-900">
                    Keine passenden Abschnitte gefunden.
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Versuche Begriffe wie „Regel 11“, „SOUP“, „Segregation“, „Impaktanalyse“ oder
                    „FHIR“.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-200/80">
                  {searchResults.map(({ module, section, sectionIndex }) => (
                    <article key={section.id} className="py-6 first:pt-5 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-medium text-[#0B5CAD]">
                            {module.number}. {module.title}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{section.normRef}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            onSelectModule(module.id);
                          }}
                          className="text-xs font-semibold text-[#0B5CAD] hover:underline whitespace-nowrap shrink-0"
                        >
                          Modul öffnen
                        </button>
                      </div>

                      <h3 className="mt-2 text-lg font-semibold text-slate-900">
                        {module.number}.{sectionIndex + 1} {section.title}
                      </h3>

                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
                        {section.keyPoints.map((pt, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B5CAD]"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      {section.merksatz && (
                        <div className="mt-4 rounded-xl bg-[#EEF4F9] px-4 py-3.5">
                          <p className="text-xs font-semibold text-[#0F2942]">Prüfungs-Merksatz</p>
                          <p className="mt-1 text-sm leading-relaxed text-slate-800">
                            {section.merksatz}
                          </p>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <article className="rounded-2xl bg-white shadow-[0_2px_16px_-4px_rgba(15,23,42,0.06)]">
              {/* Module Editorial Header */}
              <div className="border-b border-slate-200/80 p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-slate-500">
                  <span className="font-semibold text-[#0B5CAD]">Modul {activeModule.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeModule.primaryNorms}</span>
                </div>

                <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
                  {activeModule.title}
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                  {activeModule.overview}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 tabular-nums">
                    <span>
                      Lernkarten:{' '}
                      <strong className="font-semibold text-slate-900">
                        {activeStats.knownCards} / {activeStats.totalCards}
                      </strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Fragen richtig:{' '}
                      <strong className="font-semibold text-slate-900">
                        {activeStats.correctQuestions} / {activeStats.totalQuestions}
                      </strong>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onJumpToFlashcards(activeModule.id)}
                      className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5CAD]"
                    >
                      <Layers className="h-3.5 w-3.5 text-[#0B5CAD]" />
                      Lernkarten üben
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpToQuiz(activeModule.id)}
                      className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#0B5CAD] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#08478A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5CAD]"
                    >
                      Modul-Fragen starten
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Clean Hairline-Separated Study Sections (Zero Cards-in-Cards) */}
              <div className="divide-y divide-slate-200/80 px-6 sm:px-9">
                {activeModule.sections.map((section, idx) => (
                  <section key={section.id} className="py-7 sm:py-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold text-slate-900 sm:text-xl">
                        <span className="mr-2 font-mono text-sm font-medium text-[#0B5CAD]">
                          {activeModule.number}.{idx + 1}
                        </span>
                        {section.title}
                      </h3>
                      <span className="font-mono text-xs text-slate-500">{section.normRef}</span>
                    </div>

                    <ul className="mt-4 max-w-[70ch] space-y-3 text-[15px] leading-[1.65] text-slate-700">
                      {section.keyPoints.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B5CAD]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {section.merksatz && (
                      <div className="mt-6 rounded-xl bg-[#EEF4F9] px-5 py-4">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#0F2942]">
                          <BookOpen className="h-3.5 w-3.5 text-[#0B5CAD]" />
                          <span>Prüfungs-Merksatz</span>
                        </div>
                        <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-800">
                          {section.merksatz}
                        </p>
                      </div>
                    )}
                  </section>
                ))}
              </div>
            </article>
          )}
        </div>
      </div>

      {/* Interactive Regulatory Classifiers Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4 border-t border-slate-200/80 pt-8">
          <div>
            <p className="font-mono text-xs text-slate-500">Interaktive Lernwerkzeuge</p>
            <h2 className="mt-0.5 text-lg font-bold text-slate-900">
              Klassifizierungs-Entscheidungshelfer für die Prüfung
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowTools((prev) => !prev)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            {showTools ? (
              <>
                Ausblenden
                <ChevronUp className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                Einblenden
                <ChevronDown className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>
        {showTools && <InteractiveDecisionTools />}
      </section>
    </div>
  );
}
