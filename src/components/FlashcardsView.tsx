import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import type { CardMastery, Flashcard, ModuleId, StudyModule, StudyProgress } from '../types/cpms';

interface FlashcardsViewProps {
  modules: StudyModule[];
  flashcards: Flashcard[];
  progress: StudyProgress;
  initialModuleFilter: ModuleId | 'all';
  onUpdateCardStatus: (cardId: string, status: CardMastery) => void;
}

type StatusFilter = 'all' | 'unseen' | 'review' | 'known';

export function FlashcardsView({
  modules,
  flashcards,
  progress,
  initialModuleFilter,
  onUpdateCardStatus,
}: FlashcardsViewProps) {
  const [moduleFilter, setModuleFilter] = useState<ModuleId | 'all'>(initialModuleFilter);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  useEffect(() => {
    setModuleFilter(initialModuleFilter);
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [initialModuleFilter]);

  const moduleMap = useMemo(() => {
    const map = new Map<string, StudyModule>();
    modules.forEach((m) => map.set(m.id, m));
    return map;
  }, [modules]);

  const filteredCards = useMemo(() => {
    const base = flashcards.filter((card) => {
      if (moduleFilter !== 'all' && card.moduleId !== moduleFilter) return false;
      const st = progress.cardStatus[card.id] || 'unseen';
      if (statusFilter !== 'all' && st !== statusFilter) return false;
      return true;
    });

    if (shuffleSeed === 0) return base;
    const copy = [...base];
    let seed = shuffleSeed;
    for (let i = copy.length - 1; i > 0; i--) {
      seed = (seed * 9301 + 49297) % 233280;
      const j = seed % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [flashcards, moduleFilter, statusFilter, progress.cardStatus, shuffleSeed]);

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredCards.length - 1));
  const currentCard = filteredCards[safeIndex];

  const handleNext = () => {
    if (filteredCards.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
  };

  const handlePrev = () => {
    if (filteredCards.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const handleRate = (status: CardMastery) => {
    if (!currentCard) return;
    onUpdateCardStatus(currentCard.id, status);
    setIsFlipped(false);
    if (filteredCards.length > 1) {
      setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.code === 'ArrowRight') {
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === '1' && isFlipped) {
        handleRate('review');
      } else if (e.key === '2' && isFlipped) {
        handleRate('known');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const knownCount = flashcards.filter((c) => progress.cardStatus[c.id] === 'known').length;
  const reviewCount = flashcards.filter((c) => progress.cardStatus[c.id] === 'review').length;
  const currentStatus: CardMastery = currentCard
    ? progress.cardStatus[currentCard.id] || 'unseen'
    : 'unseen';
  const deckProgressPct =
    filteredCards.length > 0 ? Math.round(((safeIndex + 1) / filteredCards.length) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Compact Toolbar */}
      <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 sm:px-6 sm:py-4 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.06)] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <label className="sr-only" htmlFor="fc-module-select">
            Themengebiet auswählen
          </label>
          <select
            id="fc-module-select"
            value={moduleFilter}
            onChange={(e) => {
              setModuleFilter(e.target.value);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className="rounded-xl border border-slate-200 bg-[#F6F8FA] px-3.5 py-2 text-xs font-semibold text-slate-800 focus:border-[#0B5CAD] focus:bg-white focus:outline-none"
          >
            <option value="all">Alle Themengebiete ({flashcards.length} Karten)</option>
            {modules.map((m) => (
              <option key={m.id} value={m.id}>
                {m.number}. {m.title} ({flashcards.filter((c) => c.moduleId === m.id).length})
              </option>
            ))}
          </select>

          <div className="inline-flex rounded-xl bg-[#EEF3F7] p-1">
            {(
              [
                { id: 'all', label: 'Alle' },
                { id: 'unseen', label: 'Neu' },
                { id: 'review', label: 'Wiederholen' },
                { id: 'known', label: 'Beherrscht' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setStatusFilter(tab.id);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                  statusFilter === tab.id
                    ? 'bg-white text-[#0F2942] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 tabular-nums">
          <span>
            Beherrscht: <strong className="font-semibold text-[#059669]">{knownCount}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Wiederholen: <strong className="font-semibold text-[#B45309]">{reviewCount}</strong>
          </span>
          <button
            type="button"
            onClick={() => {
              setShuffleSeed((s) => s + 1);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <Shuffle className="h-3.5 w-3.5 text-[#0B5CAD]" />
            Mischen
          </button>
        </div>
      </div>

      {/* Flashcard Stage */}
      {!currentCard ? (
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-12 text-center shadow-[0_2px_16px_-4px_rgba(15,23,42,0.06)]">
          <p className="text-base font-semibold text-slate-900">
            Keine Lernkarten für diese Filterauswahl vorhanden.
          </p>
          <p className="mt-1.5 text-sm text-slate-600">
            Wähle ein anderes Themengebiet oder setze den Statusfilter auf „Alle“.
          </p>
          <button
            type="button"
            onClick={() => {
              setModuleFilter('all');
              setStatusFilter('all');
            }}
            className="mt-6 rounded-lg bg-[#0B5CAD] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#08478A]"
          >
            Filter zurücksetzen
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-3xl space-y-6">
          {/* Deck Meta + Linear Progress */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
              <div>
                <span>
                  Karte <strong className="font-semibold text-slate-900">{safeIndex + 1}</strong>{' '}
                  von {filteredCards.length}
                </span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{moduleMap.get(currentCard.moduleId)?.title || 'CPMS-FL'}</span>
              </div>
              <div className="font-mono text-xs">
                Status:{' '}
                <span
                  className={`font-semibold ${
                    currentStatus === 'known'
                      ? 'text-[#059669]'
                      : currentStatus === 'review'
                        ? 'text-[#B45309]'
                        : 'text-slate-700'
                  }`}
                >
                  {currentStatus === 'known'
                    ? 'Beherrscht'
                    : currentStatus === 'review'
                      ? 'Wiederholen'
                      : 'Neu'}
                </span>
              </div>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
              <div
                className="h-full rounded-full bg-[#0B5CAD] transition-all duration-300"
                style={{ width: `${deckProgressPct}%` }}
              />
            </div>
          </div>

          {/* 3D Flip Card Stage */}
          <div className="perspective-1200">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setIsFlipped((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  setIsFlipped((prev) => !prev);
                }
              }}
              aria-label={isFlipped ? 'Vorderseite anzeigen' : 'Antwort aufdecken'}
              className={`preserve-3d ease-editorial relative min-h-[370px] w-full cursor-pointer transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B5CAD] ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front Face */}
              <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl bg-white p-8 sm:p-11 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.12)]">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-medium text-slate-600">Vorderseite · Frage / Begriff</span>
                  <span className="font-mono text-slate-500">{currentCard.normRef}</span>
                </div>

                <div className="my-auto py-8 text-center">
                  <h3 className="mx-auto max-w-2xl text-xl font-bold leading-snug text-[#0F2942] sm:text-[26px]">
                    {currentCard.front}
                  </h3>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span>Klicken oder Leertaste drücken zum Umdrehen</span>
                  <RotateCcw className="h-4 w-4 text-slate-400" />
                </div>
              </div>

              {/* Back Face */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl bg-[#F4F8FB] p-8 sm:p-11 shadow-[0_14px_34px_-14px_rgba(11,92,173,0.16)]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0B5CAD]">Rückseite · Prüfungsantwort</span>
                  <span className="font-mono text-slate-500">{currentCard.normRef}</span>
                </div>

                <div className="my-auto space-y-5 py-4">
                  <p className="text-base leading-relaxed text-slate-900 sm:text-[17px]">
                    {currentCard.back}
                  </p>

                  {currentCard.exampleOrMnemonic && (
                    <div className="rounded-xl bg-white/90 px-5 py-4">
                      <p className="text-xs font-semibold text-[#0F2942]">
                        Praxisbeispiel &amp; Eselsbrücke
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700">
                        {currentCard.exampleOrMnemonic}
                      </p>
                    </div>
                  )}
                </div>

                <div className="border-t border-slate-200/70 pt-3.5 text-xs text-slate-500">
                  Wissensstand unten bewerten (Taste 1 = Wiederholen · Taste 2 = Sicher gewusst)
                </div>
              </div>
            </div>
          </div>

          {/* Controls & Self-Rating */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                <ChevronLeft className="h-4 w-4" />
                Zurück
              </button>
              <button
                type="button"
                onClick={() => setIsFlipped((prev) => !prev)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#0B5CAD]" />
                {isFlipped ? 'Frage zeigen' : 'Antwort zeigen'}
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Weiter
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleRate('review')}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-amber-300/80 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100"
              >
                <XCircle className="h-4 w-4 text-amber-700" />
                Wiederholen
              </button>
              <button
                type="button"
                onClick={() => handleRate('known')}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl bg-[#059669] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#047857]"
              >
                <CheckCircle2 className="h-4 w-4" />
                Sicher gewusst
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
