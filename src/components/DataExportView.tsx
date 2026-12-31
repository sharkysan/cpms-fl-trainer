import { useMemo, useState, type ChangeEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Download,
  FileCode2,
  Trash2,
  Upload,
} from 'lucide-react';
import type { CpmsDataBundle, ExamQuestion, Flashcard, StudyModule } from '../types/cpms';

interface DataExportViewProps {
  modules: StudyModule[];
  flashcards: Flashcard[];
  questions: ExamQuestion[];
  onImportJsonBundle: (bundle: Partial<CpmsDataBundle>) => {
    addedCards: number;
    addedQuestions: number;
    addedSections: number;
  };
  onResetProgress: () => void;
  onResetAllData: () => void;
}

const MODULE_TO_HTML_INDEX: Record<string, number> = {
  'm1-regulatorik': 0,
  'm2-qms': 1,
  'm3-risiko': 2,
  'm4-lebenszyklus': 3,
  'm5-usability': 4,
  'm6-medinfo': 5,
  'm7-security': 5,
};

export function DataExportView({
  modules,
  flashcards,
  questions,
  onImportJsonBundle,
  onResetProgress,
  onResetAllData,
}: DataExportViewProps) {
  const [importText, setImportText] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [copiedJson, setCopiedJson] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const exportBundle: CpmsDataBundle = {
    version: 'CPMS-FL-v3.0',
    exportedAt: new Date().toISOString(),
    modules,
    flashcards,
    questions,
  };

  const formattedJson = JSON.stringify(exportBundle, null, 2);

  const htmlSnippet = useMemo(() => {
    const newQuestions = questions
      .filter((q) => q.isCustom)
      .map((q) => ({
        m: MODULE_TO_HTML_INDEX[q.moduleId] ?? 3,
        level: q.category === 'Szenario' ? 'Szenario' : 'Grundlagen',
        q: q.question,
        opts: q.options,
        a: q.correctIndex,
        exp: q.explanation,
      }));

    const newCards = flashcards
      .filter((fc) => fc.isCustom)
      .map((fc) => ({
        m: MODULE_TO_HTML_INDEX[fc.moduleId] ?? 3,
        front: fc.front,
        back: fc.back,
        hint: fc.exampleOrMnemonic,
      }));

    return `// 1) In QUESTIONS ([ ... ]) am Ende ergänzen:\n${newQuestions
      .map((item) => `  ${JSON.stringify(item)},`)
      .join('\n')}\n\n// 2) In FLASHCARDS ([ ... ]) am Ende ergänzen:\n${newCards
      .map((item) => `  ${JSON.stringify(item)},`)
      .join('\n')}`;
  }, [questions, flashcards]);

  const handleDownloadJson = () => {
    const blob = new Blob([formattedJson], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cpms-fl-lernpaket-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyText = async (text: string, which: 'json' | 'snippet') => {
    try {
      await navigator.clipboard.writeText(text);
      if (which === 'json') {
        setCopiedJson(true);
        window.setTimeout(() => setCopiedJson(false), 2000);
      } else {
        setCopiedSnippet(true);
        window.setTimeout(() => setCopiedSnippet(false), 2000);
      }
    } catch {
      setFeedback({ type: 'error', text: 'Kopieren in die Zwischenablage fehlgeschlagen.' });
    }
  };

  const parseAndImport = (raw: string) => {
    setFeedback(null);
    let cleaned = raw.trim();
    const scriptMatch = cleaned.match(
      /<script[^>]*type=["']application\/json["'][^>]*>([\s\S]*?)<\/script>/i
    );
    if (scriptMatch && scriptMatch[1]) {
      cleaned = scriptMatch[1].trim();
    }

    try {
      const parsed = JSON.parse(cleaned);
      const result = onImportJsonBundle(parsed);
      setFeedback({
        type: 'success',
        text: `Import erfolgreich: ${result.addedCards} Lernkarten, ${result.addedQuestions} Prüfungsfragen und ${result.addedSections} Abschnitte ergänzt.`,
      });
      setImportText('');
    } catch {
      setFeedback({
        type: 'error',
        text: 'Ungültiges JSON-Format. Bitte prüfe die Struktur des eingefügten Lernpakets.',
      });
    }
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      setImportText(text);
      parseAndImport(text);
    };
    reader.readAsText(file, 'utf-8');
  };

  return (
    <div className="space-y-8">
      {/* Standalone Offline HTML Export */}
      <section className="rounded-2xl bg-white p-6 sm:p-8 shadow-[0_2px_16px_-4px_rgba(15,23,42,0.06)]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#0B5CAD] font-semibold">
              Standalone Offline-Web-App · Kompatibel mit lokalem Lernstand
            </p>
            <h2 className="mt-1.5 text-xl font-bold text-[#0F2942]">
              Aktualisierte Offline-Datei (index.html) &amp; Übernahme-Snippet
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Alle Zusammenfassungen, 56 Lernkarten und 60 Prüfungsfragen sind vollständig in die
              Offline-Version integriert. Bestehende Fortschritts-Indizes bleiben erhalten.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="/cpms-fl-aktualisiert.html"
              download="index.html"
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#0B5CAD] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#08478A]"
            >
              <FileCode2 className="h-4 w-4" />
              Aktualisierte index.html laden
            </a>
            <button
              type="button"
              onClick={() => handleCopyText(htmlSnippet, 'snippet')}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              {copiedSnippet ? (
                <Check className="h-4 w-4 text-[#059669]" />
              ) : (
                <Code2 className="h-4 w-4 text-[#0B5CAD]" />
              )}
              {copiedSnippet ? 'Snippet kopiert' : 'JS-Snippet kopieren'}
            </button>
          </div>
        </div>

        <pre className="mt-6 max-h-60 overflow-auto rounded-xl bg-[#0F2942] p-5 font-mono text-xs leading-relaxed text-slate-100">
          <code>{htmlSnippet}</code>
        </pre>
      </section>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: JSON Import */}
        <section className="rounded-2xl bg-white p-6 sm:p-8 shadow-[0_2px_16px_-4px_rgba(15,23,42,0.06)] lg:col-span-6">
          <p className="font-mono text-xs text-slate-500">JSON-Daten-Import</p>
          <h2 className="mt-1 text-lg font-bold text-[#0F2942]">
            Weitere Fragen &amp; Lernkarten ergänzen
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Füge ein JSON-Lernpaket ein, um den Bestand zu erweitern. Neue Einträge werden sauber
            ergänzt, ohne bestehende Daten zu überschreiben.
          </p>

          <div className="mt-5">
            <label
              htmlFor="json-file-input"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-[#F6F8FA] px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100"
            >
              <Upload className="h-3.5 w-3.5 text-[#0B5CAD]" />
              JSON-Datei laden
              <input
                id="json-file-input"
                type="file"
                accept=".json,.txt"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>
          </div>

          <textarea
            rows={8}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder='{"flashcards": [...], "questions": [...]}'
            className="mt-4 w-full rounded-xl border border-slate-200 bg-[#F6F8FA] p-4 font-mono text-xs leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#0B5CAD] focus:bg-white focus:outline-none"
          />

          {feedback && (
            <div
              role="status"
              className={`mt-4 flex items-start gap-2 rounded-xl p-3.5 text-xs ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 text-emerald-900'
                  : 'bg-red-50 text-red-900'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              disabled={!importText.trim()}
              onClick={() => parseAndImport(importText)}
              className="rounded-xl bg-[#0B5CAD] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#08478A] disabled:opacity-50"
            >
              Daten sauber importieren
            </button>
          </div>
        </section>

        {/* Right: JSON Backup & Reset */}
        <div className="space-y-6 lg:col-span-6">
          <section className="rounded-2xl bg-white p-6 sm:p-8 shadow-[0_2px_16px_-4px_rgba(15,23,42,0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-slate-500">Aktueller Datenbestand</p>
                <h2 className="mt-1 text-lg font-bold text-[#0F2942]">JSON-Backup &amp; Export</h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyText(formattedJson, 'json')}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {copiedJson ? (
                    <Check className="h-3.5 w-3.5 text-[#059669]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#0B5CAD]" />
                  )}
                  {copiedJson ? 'Kopiert' : 'Kopieren'}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl bg-[#0B5CAD] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#08478A]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Als JSON laden
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 tabular-nums">
              <span>{modules.length} Themengebiete</span>
              <span aria-hidden="true">·</span>
              <span>{flashcards.length} Lernkarten</span>
              <span aria-hidden="true">·</span>
              <span>{questions.length} Prüfungsfragen</span>
            </div>

            <pre className="mt-4 max-h-52 overflow-auto rounded-xl bg-[#0F2942] p-4 font-mono text-xs leading-relaxed text-slate-100">
              <code>
                {formattedJson.slice(0, 2800)}
                {formattedJson.length > 2800
                  ? '\n  // ... vollständiger Bestand per Kopieren oder Download'
                  : ''}
              </code>
            </pre>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-[0_2px_16px_-4px_rgba(15,23,42,0.06)]">
            <h3 className="text-sm font-semibold text-slate-900">Lokale Daten verwalten</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Dein Lernfortschritt wird automatisch lokal in deinem Browser gespeichert.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onResetProgress}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Lernfortschritt zurücksetzen
              </button>
              <button
                type="button"
                onClick={onResetAllData}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl bg-red-50 px-4 py-2 text-xs font-semibold text-red-800 hover:bg-red-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Auf Standard-Lehrplan zurücksetzen
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
