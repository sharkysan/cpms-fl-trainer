import { useState } from 'react';
import { CheckCircle2, Info, ShieldAlert } from 'lucide-react';

type Rule11Purpose = 'decision' | 'monitoring' | 'other';
type DecisionImpact = 'standard' | 'serious' | 'death';
type MonitoringType = 'non-vital' | 'vital';
type HarmLevel = 'none' | 'non-serious' | 'serious-or-death';

export function InteractiveDecisionTools() {
  const [activeTool, setActiveTool] = useState<'rule11' | 'iec62304'>('rule11');

  // Rule 11 state
  const [purpose, setPurpose] = useState<Rule11Purpose>('decision');
  const [decisionImpact, setDecisionImpact] = useState<DecisionImpact>('standard');
  const [monitoringType, setMonitoringType] = useState<MonitoringType>('non-vital');

  // IEC 62304 state
  const [harmBeforeExternal, setHarmBeforeExternal] = useState<HarmLevel>('serious-or-death');
  const [hasExternalControl, setHasExternalControl] = useState<boolean>(false);
  const [residualHarmAfterExternal, setResidualHarmAfterExternal] =
    useState<HarmLevel>('non-serious');

  const getRule11Result = () => {
    if (purpose === 'other') {
      return {
        riskClass: 'Klasse I',
        notifiedBody: 'Eigenzertifizierung durch Hersteller (ohne Benannte Stelle)',
        pmsDoc: 'PMS-Bericht (bei Bedarf aktualisiert)',
        norm: 'EU-MDR Anhang VIII, Regel 11 Satz 3',
        rationale:
          'Medizinprodukte-Software, die weder diagnostische/therapeutische Entscheidungen unterstützt noch physiologische Prozesse überwacht, fällt in Klasse I.',
      };
    }
    if (purpose === 'monitoring') {
      if (monitoringType === 'vital') {
        return {
          riskClass: 'Klasse IIb',
          notifiedBody: 'Konformitätsbewertung durch Benannte Stelle zwingend',
          pmsDoc: 'PSUR (mind. jährlich aktualisiert)',
          norm: 'EU-MDR Anhang VIII, Regel 11 Satz 2 Spiegelstrich 2',
          rationale:
            'Überwachung vitaler physiologischer Parameter, deren Veränderung zu einer unmittelbaren Patientengefahr führen kann (z. B. Intensiv-EKG-Alarmierung), erfordert Klasse IIb.',
        };
      }
      return {
        riskClass: 'Klasse IIa',
        notifiedBody: 'Konformitätsbewertung durch Benannte Stelle zwingend',
        pmsDoc: 'PSUR (mind. alle 2 Jahre aktualisiert)',
        norm: 'EU-MDR Anhang VIII, Regel 11 Satz 2',
        rationale:
          'Software zur Überwachung allgemeiner physiologischer Prozesse ohne unmittelbare vitale Gefährdung fällt grundsätzlich in Klasse IIa.',
      };
    }

    if (decisionImpact === 'death') {
      return {
        riskClass: 'Klasse III',
        notifiedBody: 'Strengste Prüfung durch Benannte Stelle (inkl. klinischer Bewertung/Prüfung)',
        pmsDoc: 'PSUR (jährlich, Einreichung in Eudamed)',
        norm: 'EU-MDR Anhang VIII, Regel 11 Satz 1 Spiegelstrich 1',
        rationale:
          'Informationen für diagnostische oder therapeutische Entscheidungen, deren Fehler den Tod oder eine irreversible Verschlechterung verursachen können, fallen in Klasse III.',
      };
    }
    if (decisionImpact === 'serious') {
      return {
        riskClass: 'Klasse IIb',
        notifiedBody: 'Konformitätsbewertung durch Benannte Stelle zwingend',
        pmsDoc: 'PSUR (jährlich aktualisiert)',
        norm: 'EU-MDR Anhang VIII, Regel 11 Satz 1 Spiegelstrich 2',
        rationale:
          'Informationen für diagnostische oder therapeutische Entscheidungen, die eine schwerwiegende Verschlechterung oder einen chirurgischen Eingriff auslösen können, fallen in Klasse IIb.',
      };
    }
    return {
      riskClass: 'Klasse IIa',
      notifiedBody: 'Konformitätsbewertung durch Benannte Stelle zwingend',
      pmsDoc: 'PSUR (mind. alle 2 Jahre aktualisiert)',
      norm: 'EU-MDR Anhang VIII, Regel 11 Satz 1',
      rationale:
        'Diagnostische oder therapeutische Entscheidungssoftware ohne schwerwiegende oder irreversible Schadensfolgen startet unter der EU-MDR mindestens in Klasse IIa.',
    };
  };

  const getIec62304Result = () => {
    const effectiveHarm = hasExternalControl ? residualHarmAfterExternal : harmBeforeExternal;
    if (effectiveHarm === 'none') {
      return {
        safetyClass: 'Klasse A',
        deliverables: [
          'Software-Entwicklungsplan & Anforderungsspezifikation',
          'Konfigurations-, Wartungs- & Problemlösungsprozess',
          'Systemtest gegen Software-Anforderungen',
        ],
        omitted:
          'Software-Architektur, Detaildesign, Unit-Verifikation und Integrationsprüfung sind normativ optional.',
        norm: 'EN 62304:2006 + A1:2015 Kap. 4.3',
      };
    }
    if (effectiveHarm === 'non-serious') {
      return {
        safetyClass: 'Klasse B',
        deliverables: [
          'Vollständige Software-Architektur inkl. SOUP-Anforderungen',
          'Software-Risikomanagement (Kap. 7) & Anomalienbewertung für SOUP',
          'Software-Unit-Verifikation & Integrationstests',
          'Systemtest & vollständige Rückverfolgbarkeit',
        ],
        omitted:
          'Kein verpflichtendes formales Detaildesign pro Einheit und keine expliziten Unit-Akzeptanzkriterien wie in Klasse C.',
        norm: 'EN 62304:2006 + A1:2015 Kap. 4.3 & Kap. 5',
      };
    }
    return {
      safetyClass: 'Klasse C',
      deliverables: [
        'Software-Architektur, Segregation & verpflichtendes Detaildesign jeder Einheit',
        'Explizite Unit-Akzeptanzkriterien, formale Unit-Verifikation & Code-Reviews',
        'Integrationstests, Systemtests & lückenlose Verfolgbarkeit zu Risiken',
        'Strenge SOUP-Systemanforderungen, Hardware-Abhängigkeiten & Risikokontrolle',
      ],
      omitted:
        'Alle Aktivitäten und Aufgaben der EN 62304 sind vollständig und ohne Erleichterungen verpflichtend.',
      norm: 'EN 62304:2006 + A1:2015 Kap. 4.3 & Kap. 5–9',
    };
  };

  const r11 = getRule11Result();
  const iec = getIec62304Result();

  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-[0_2px_16px_-4px_rgba(15,23,42,0.06)]">
      <div className="flex flex-col gap-4 border-b border-slate-200/80 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-mono text-xs text-slate-500">
            Interaktive Simulation · Sofortige Norm-Ableitung
          </p>
          <h3 className="mt-1 text-lg font-semibold text-slate-900">
            Regel 11 (EU-MDR) &amp; Sicherheitsklassen A / B / C (EN 62304)
          </h3>
        </div>
        <div className="inline-flex rounded-xl bg-[#EEF3F7] p-1 self-start">
          <button
            type="button"
            onClick={() => setActiveTool('rule11')}
            className={`whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5CAD] ${
              activeTool === 'rule11'
                ? 'bg-white text-[#0F2942] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            EU-MDR Regel 11
          </button>
          <button
            type="button"
            onClick={() => setActiveTool('iec62304')}
            className={`whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5CAD] ${
              activeTool === 'iec62304'
                ? 'bg-white text-[#0F2942] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            EN 62304 A / B / C
          </button>
        </div>
      </div>

      {activeTool === 'rule11' ? (
        <div className="grid lg:grid-cols-12 items-stretch">
          <div className="space-y-6 p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                1. Zweckbestimmung der Medizinprodukte-Software (MDSW)
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {[
                  { id: 'decision', label: 'Diagnostik / Therapie' },
                  { id: 'monitoring', label: 'Physiol. Überwachung' },
                  { id: 'other', label: 'Sonstige MDSW' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPurpose(opt.id as Rule11Purpose)}
                    className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors duration-150 ${
                      purpose === opt.id
                        ? 'border-[#0B5CAD] bg-[#EEF4F9] text-[#0F2942]'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {purpose === 'decision' && (
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  2. Mögliche Auswirkung einer fehlerhaften Entscheidung
                </p>
                <div className="mt-3 grid gap-2.5">
                  {[
                    {
                      id: 'standard',
                      title: 'Geringe / moderate Auswirkung',
                      desc: 'Kein Tod, keine schwerwiegende Verschlechterung und kein chirurgischer Eingriff',
                    },
                    {
                      id: 'serious',
                      title: 'Schwerwiegende Verschlechterung oder OP',
                      desc: 'Entscheidung kann schwerwiegende Verschlechterung oder chirurgischen Eingriff auslösen',
                    },
                    {
                      id: 'death',
                      title: 'Tod oder irreversible Verschlechterung',
                      desc: 'Höchste klinische Kritikalität im Fehlerfall',
                    },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDecisionImpact(opt.id as DecisionImpact)}
                      className={`rounded-xl border p-3.5 text-left transition-colors duration-150 ${
                        decisionImpact === opt.id
                          ? 'border-[#0B5CAD] bg-[#EEF4F9]'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="text-xs font-semibold text-slate-900">{opt.title}</div>
                      <div className="mt-0.5 text-xs text-slate-600">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {purpose === 'monitoring' && (
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  2. Art der überwachten physiologischen Parameter
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {[
                    {
                      id: 'non-vital',
                      title: 'Allgemeine physiologische Prozesse',
                      desc: 'Keine unmittelbare Gefahr bei plötzlicher Parameteränderung',
                    },
                    {
                      id: 'vital',
                      title: 'Vitale physiologische Parameter',
                      desc: 'Veränderung kann zu unmittelbarer Patientengefahr führen',
                    },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMonitoringType(opt.id as MonitoringType)}
                      className={`rounded-xl border p-3.5 text-left transition-colors duration-150 ${
                        monitoringType === opt.id
                          ? 'border-[#0B5CAD] bg-[#EEF4F9]'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="text-xs font-semibold text-slate-900">{opt.title}</div>
                      <div className="mt-0.5 text-xs text-slate-600">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Result Stage */}
          <div className="flex flex-col justify-between bg-[#0F2942] p-6 sm:p-8 text-white lg:col-span-5">
            <div>
              <p className="font-mono text-xs text-sky-200/90">{r11.norm}</p>
              <div className="mt-3 flex items-baseline gap-2.5">
                <span className="font-display text-3xl font-bold tracking-tight text-white">
                  {r11.riskClass}
                </span>
                <span className="text-xs font-medium text-sky-200">nach EU-MDR</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-200">{r11.rationale}</p>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-white/15 pt-5 text-xs text-slate-200">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" />
                <span>
                  <strong className="font-semibold text-white">Konformität:</strong>{' '}
                  {r11.notifiedBody}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" />
                <span>
                  <strong className="font-semibold text-white">PMS-Dokument:</strong> {r11.pmsDoc}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 items-stretch">
          <div className="space-y-6 p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                1. Möglicher Schaden durch Softwarefehler (ohne interne SW-Maßnahmen)
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {[
                  { id: 'none', label: 'Keine Verletzung' },
                  { id: 'non-serious', label: 'Nicht-schwere Verletzung' },
                  { id: 'serious-or-death', label: 'Tod / schwere Verletzung' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setHarmBeforeExternal(opt.id as HarmLevel)}
                    className={`rounded-xl border px-3.5 py-3 text-left text-xs font-semibold transition-colors duration-150 ${
                      harmBeforeExternal === opt.id
                        ? 'border-[#0B5CAD] bg-[#EEF4F9] text-[#0F2942]'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#F6F8FA] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    2. Wirksame Risikobeherrschung außerhalb der Software (A1:2015)?
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Z. B. unabhängiger Hardware-Watchdog oder mechanische Begrenzung.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setHasExternalControl((prev) => !prev)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 ${
                    hasExternalControl
                      ? 'bg-[#0B5CAD] text-white'
                      : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {hasExternalControl ? 'Aktiviert (Ja)' : 'Nicht vorhanden (Nein)'}
                </button>
              </div>

              {hasExternalControl && (
                <div className="mt-4 border-t border-slate-200 pt-4">
                  <p className="text-xs font-medium text-slate-700">
                    Verbleibender maximaler Schaden nach externer Hardware-Schutzmaßnahme:
                  </p>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                    {[
                      { id: 'none', label: 'Keine Verletzung' },
                      { id: 'non-serious', label: 'Nicht-schwere Verletzung' },
                      { id: 'serious-or-death', label: 'Tod / schwere Verletzung' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setResidualHarmAfterExternal(opt.id as HarmLevel)}
                        className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors duration-150 ${
                          residualHarmAfterExternal === opt.id
                            ? 'border-[#0B5CAD] bg-white text-[#0F2942]'
                            : 'border-slate-200 bg-white/70 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between bg-[#0F2942] p-6 sm:p-8 text-white lg:col-span-5">
            <div>
              <p className="font-mono text-xs text-sky-200/90">{iec.norm}</p>
              <div className="mt-3 flex items-baseline gap-2.5">
                <span className="font-display text-3xl font-bold tracking-tight text-white">
                  {iec.safetyClass}
                </span>
                <span className="text-xs font-medium text-sky-200">
                  Software-Sicherheitsklasse
                </span>
              </div>
              <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-200">
                {iec.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-white/15 pt-4 text-xs text-slate-300 flex items-start gap-2">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" />
              <span>{iec.omitted}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
