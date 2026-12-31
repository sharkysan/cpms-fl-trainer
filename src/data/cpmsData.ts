import type { ExamQuestion, Flashcard, StudyModule } from '../types/cpms';

export const INITIAL_MODULES: StudyModule[] = [
  {
    id: 'm1-regulatorik',
    number: '01',
    shortTitle: 'Regulatorik',
    title: 'Regulatorische Landschaft',
    primaryNorms: 'EU-MDR 2017/745 · IVDR 2017/746 · MepV · 21 CFR',
    overview:
      'Rechtsrahmen für Medizinprodukte-Software in der EU, der Schweiz und den USA — von der Zweckbestimmung über Klassifizierungsregel 11 bis zur Marktüberwachung.',
    sections: [
      {
        id: 'm1-s1',
        title: 'EU-Verordnungen, Durchgriffswirkung & harmonisierte Normen',
        normRef: 'EU-MDR Art. 1, Art. 8 · IVDR',
        keyPoints: [
          'EU-Verordnungen (MDR 2017/745, IVDR 2017/746) besitzen unmittelbare Durchgriffswirkung in allen Mitgliedstaaten ohne nationale Umsetzung — im Gegensatz zu früheren EU-Richtlinien (MDD/IVDD).',
          'Die Zweckbestimmung (Intended Purpose) durch den Hersteller entscheidet maßgeblich darüber, ob eine Software als Medizinprodukt (MDSW) oder IVD reguliert wird.',
          'Harmonisierte Normen, die im Amtsblatt der EU (OJEU) gelistet sind, lösen bei Einhaltung die Konformitätsvermutung für die abgedeckten Grundlegenden Sicherheits- und Leistungsanforderungen (GSPR, Anhang I) aus.',
          'Die Anwendung harmonisierter Normen ist rechtlich freiwillig, stellt aber den praktischen Nachweis des Standes der Technik dar.',
        ],
        merksatz:
          'Verordnung gilt direkt (Durchgriffswirkung); Richtlinie muss erst in nationales Recht umgesetzt werden. Harmonisierte Normen sind freiwillig, erzeugen aber die Konformitätsvermutung.',
      },
      {
        id: 'm1-s2',
        title: 'Klassifizierung von Software nach Regel 11 & Wirtschaftsakteure',
        normRef: 'EU-MDR Anhang VIII Regel 11 · Art. 10–15',
        keyPoints: [
          'Regel 11 adressiert Software, die Informationen liefert, die zu Entscheidungen für diagnostische oder therapeutische Zwecke herangezogen werden: Grundklasse IIa.',
          'Klasse IIb, falls die Entscheidungen eine schwerwiegende Verschlechterung des Gesundheitszustands oder einen chirurgischen Eingriff verursachen können.',
          'Klasse III, falls die Entscheidungen den Tod oder eine irreversible Verschlechterung des Gesundheitszustands verursachen können.',
          'Art. 15 MDR verpflichtet Hersteller zur Benennung einer für die Einhaltung der Regulierungsvorschriften verantwortlichen Person (PRRC); Hersteller außerhalb der EU benötigen einen Bevollmächtigten (EC-REP).',
        ],
        merksatz:
          'Regel-11-Treppe: Diagnostik/Therapie-Entscheidung = IIa → schwerwiegend / OP = IIb → Tod / irreversibel = III.',
      },
      {
        id: 'm1-s3',
        title: 'UDI, Eudamed, PMS, Vigilanz, FDA & Schweiz (MepV)',
        normRef: 'EU-MDR Art. 27, 33, 83–92 · MepV · 21 CFR',
        keyPoints: [
          'UDI-DI identifiziert das Produktmodell (Änderung bei Zweckbestimmung, Sicherheit oder neuem Algorithmus); UDI-PI kennzeichnet Build/Release (Bugfixes, Sicherheitspatches).',
          'PMS (Post-Market Surveillance) ist proaktiv (PMS-Plan, PSUR ab Klasse IIa); Vigilanz ist reaktiv (Meldung schwerwiegender Vorkommnisse und FSCAs in 2–15 Tagen).',
          'USA (FDA/CDRH): 510(k) (Substantial Equivalence, 90 Tage), De Novo (ohne Predicate, geringes/moderates Risiko) und PMA (Klasse III, klinischer Nachweis, 180 Tage).',
          'Schweiz: HMG und MepV unter Aufsicht von Swissmedic; mangels aktualisiertem MRA gilt Drittstaatstatus → CH-REP für EU-Hersteller erforderlich.',
        ],
        merksatz:
          'DI = Device (Algorithmus/Zweckbestimmung), PI = Production (Build/Patch). Schweiz: MepV & Swissmedic (CH-REP nötig).',
      },
    ],
  },
  {
    id: 'm2-qms',
    number: '02',
    shortTitle: 'QMS & Doku',
    title: 'Qualitäts- und Dokumentenmanagement',
    primaryNorms: 'EN ISO 13485:2016 · EU-MDR Art. 10(9)',
    overview:
      'Aufbau und Lenkung eines Medizinprodukte-QMS nach EN ISO 13485:2016, Dokumentationspyramide, Vorgabedokument vs. Aufzeichnung sowie Werkzeugvalidierung.',
    sections: [
      {
        id: 'm2-s1',
        title: 'EN ISO 13485:2016, QMH & Prozesslandschaft',
        normRef: 'EN ISO 13485:2016 Kap. 4–8',
        keyPoints: [
          'EN ISO 13485:2016 fokussiert auf Produktsicherheit, regulatorische Konformität und Aufrechterhaltung der Wirksamkeit (nicht primär auf ständige Steigerung der Kundenzufriedenheit wie ISO 9001).',
          'Dokumentationspyramide: QM-Handbuch (QMH, oberste Ebene) → Dokumentierte Verfahren (SOPs) → Arbeitsanweisungen, Checklisten & Formulare.',
          'Interne Audits prüfen die gelebte Umsetzung im Alltag (Auditor darf eigene Arbeit nicht auditieren); die Managementbewertung durch die oberste Leitung bewertet Wirksamkeit und Ziele.',
        ],
        merksatz:
          'Internes Audit prüft die Umsetzung im Alltag (Unabhängigkeit zwingend); Managementbewertung prüft Wirksamkeit und steuert Ziele.',
      },
      {
        id: 'm2-s2',
        title: 'Vorgabedokument vs. Aufzeichnung & Software als Messmittel',
        normRef: 'EN ISO 13485:2016 Kap. 4.1.6, 4.2.4, 4.2.5, 7.6',
        keyPoints: [
          'Vorgabedokumente (SOPs, QMH, Vorlagen) beschreiben das Soll, werden gelenkt, versioniert und freigegeben.',
          'Aufzeichnungen (Records, z. B. ausgefüllte Testprotokolle, Auditberichte) belegen das Ist, sind unveränderbar und über die Aufbewahrungsfrist lesbar zu archivieren (z. B. PDF/A).',
          'Software-Werkzeuge im QMS oder in der Qualitätssicherung (Test-Frameworks, Metrik-Tools, Bugtracker, CI/CD) müssen vor dem Einsatz risikobasiert validiert werden.',
        ],
        merksatz:
          'Vorgabedokument = Soll (versioniert/gelenkt); Aufzeichnung = Ist-Nachweis (unveränderlich archiviert). Auch Test-Tools müssen validiert werden.',
      },
    ],
  },
  {
    id: 'm3-risiko',
    number: '03',
    shortTitle: 'Risiko',
    title: 'Risikomanagement',
    primaryNorms: 'EN ISO 14971:2019 · ISO/TR 24971 · EN 62304 Kap. 4.3 & 7',
    overview:
      'Risikomanagementprozess über den Produktlebenszyklus, Kausalkette, Analysemethoden (PHA, FTA, FMEA) sowie Softwarerisikomanagement inkl. Dekomposition und Zweikanaligkeit.',
    sections: [
      {
        id: 'm3-s1',
        title: 'Begriffskette, Risikoakzeptanz & Rangfolge der Risikobeherrschung',
        normRef: 'EN ISO 14971:2019 Kap. 3–7 · EU-MDR Anhang I',
        keyPoints: [
          'Begriffskette: Ursache/Softwarefehler → Folgeereignisse → Gefährdung (potenzielle Schadensquelle) → Gefährdungssituation (Exposition) → Schaden. Risiko = Kombination aus Schadenswahrscheinlichkeit (P1 × P2) und Schweregrad.',
          'Seit EN ISO 14971:2012 dürfen ökonomische Gründe allein keinen Verzicht auf Risikominderung begründen (kein ALARP-Verzicht aus Kostengründen); Risiken müssen gegen den klinischen Nutzen abgewogen werden.',
          'Verbindliche Rangfolge: 1. Inhärent sicheres Design → 2. Schutzmaßnahmen → 3. Sicherheitsinformationen über Restrisiken (reine Hinweise in der Gebrauchsanweisung sind keine primäre Risikobeherrschung).',
        ],
        merksatz:
          'Design > Schutzmaßnahme > Hinweis. Ökonomische Gründe allein rechtfertigen keinen Verzicht auf Risikominderung.',
      },
      {
        id: 'm3-s2',
        title: 'Risikoanalyseverfahren (PHA, FTA, FMEA) & nachgelagerte Phase',
        normRef: 'ISO/TR 24971 · EN ISO 14971:2019 Kap. 10',
        keyPoints: [
          'PHA (Preliminary Hazard Analysis): Frühzeitig, induktiv, ohne Architekturkenntnis (Checklisten, Input-Output-Analyse).',
          'FTA (Fehlerbaumanalyse): Deduktiv Top-down vom unerwünschten Ereignis über UND/ODER-Gatter zu Ursachenkombinationen.',
          'FMEA (Fehlermöglichkeits- und -einflussanalyse): Induktiv Bottom-up von Komponenten/Inputs zur Auswirkung (meist monokausal; ideal in Kombination mit FTA).',
          'Nachgelagerte Phase: Kontinuierliche Auswertung von Hotline, Reklamationen, SOUP-Buglisten, Fachliteratur und Behördenmeldungen (BfArM, Swissmedic, FDA).',
        ],
        merksatz:
          'FTA = Top-Down (deduktiv, Kombi-Fehler); FMEA = Bottom-Up (induktiv, monokausal). Beide ergänzen sich optimal.',
      },
      {
        id: 'm3-s3',
        title: 'Dekomposition, Abschottung (Segregation) & Zweikanaligkeit',
        normRef: 'EN 62304 + A1:2015 Kap. 4.3, 5.3.5 · EN ISO 14971',
        keyPoints: [
          'Wird ein Softwaresystem in Subsysteme zerlegt (Dekomposition), erben alle Subsysteme zunächst die höchste Sicherheitsklasse des übergeordneten Systems.',
          'In der Praxis wird nicht bis auf einzelne Klassen dekomponiert, sondern auf sinnvolle größere Einheiten (z. B. Packages, Assemblies oder Dateien/Module).',
          'Eine niedrigere Sicherheitsklasse für ein Subsystem ist nur zulässig, wenn (1) das verbliebene Risiko niedriger ist UND (2) eine nachweisliche Unabhängigkeit/Abschottung (Segregation) besteht — z. B. Trennung von Funktions- und Sicherheitssoftware auf verschiedenen Prozessoren ohne gemeinsame Ressourcen.',
          'Zweikanaligkeit (z. B. zwei redundante Sensoren) reduziert systematische Softwarefehler nur bei diversitärer Programmierung (unterschiedliche Software/Treiber/Kommunikationspfade). Identische Firmware auf beiden Kanälen oder zwei TCP-Ports über denselben Protokollstack/dasselbe Kabel sind keine echte Unabhängigkeit.',
        ],
        merksatz:
          'Dekomposition spart Aufwand nur mit echter Abschottung (keine gemeinsamen Ressourcen). Zweikanaligkeit mit gleicher Software ist wegen systematischer Fehler nicht unabhängig → diversitäre Programmierung!',
      },
    ],
  },
  {
    id: 'm4-lebenszyklus',
    number: '04',
    shortTitle: 'IEC 62304',
    title: 'Software-Lebenszyklus-Prozesse',
    primaryNorms: 'EN 62304:2006 + A1:2015',
    overview:
      'Vollständiger Lebenszyklus medizinischer Software: Vorgehensmodelle, Entwicklungsplanung, Anforderungsanalyse, Architektur & Design, Implementierung, Build & Integration, Tests, Freigabe, Konfigurations-, Änderungs-, Problem- und Wartungsmanagement sowie Umgang mit älterer Software.',
    sections: [
      {
        id: 'm4-s1',
        title: 'Vorgehensmodelle, Prozessgebiete & Entwicklungsplanung (SEP)',
        normRef: 'EN 62304 Kap. 5.1',
        keyPoints: [
          'EN 62304 schreibt kein bestimmtes Vorgehensmodell vor (Anhang nennt exemplarisch Wasserfall, iterativ-inkrementell und evolutionär; das V-Modell verknüpft konstruktive Phasen frühzeitig mit der Testplanung). Entscheidend ist die Einhaltung der Abhängigkeiten zwischen den Aktivitäten.',
          'Die 5 Prozessgebiete der EN 62304 sind: (1) Softwareentwicklung, (2) Softwarewartung, (3) Softwarerisikomanagement, (4) Softwarekonfigurationsmanagement, (5) Softwareproblemlösung. Bei eigenständiger Medizinprodukte-Software kommen Produktrisikomanagement, Systemtest/Validierung, QMS und Dokumentenmanagement hinzu.',
          'Der Softwareentwicklungsplan (SEP) ist eher statisch (Prozesse, Artefakte, Traceability, CM, Problemlösung, Verifikation, Risikomanagement; bei Klasse C zusätzlich vorab Standards, Methoden und Werkzeuge inkl. Versionen) und sollte vom dynamischen Projektplan getrennt geführt werden.',
          'Audits durch Benannte Stellen prüfen nicht die bloße Prozessbeschreibung, sondern anhand der Projektdokumentation, ob die Prozesse in einem konkreten Entwicklungsprojekt tatsächlich gelebt wurden.',
        ],
        merksatz:
          'EN 62304 schreibt kein Vorgehensmodell vor, aber strikte Abhängigkeiten. SEP (statisch, „wie“) immer vom Projektplan (dynamisch, „wann/wer“) trennen!',
      },
      {
        id: 'm4-s2',
        title: 'Softwareanforderungsanalyse, Formulierung & Traceability',
        normRef: 'EN 62304 Kap. 5.2',
        keyPoints: [
          'EN 62304 Kap. 5.2.1 regelt nicht die ursprüngliche Kunden-Anforderungsermittlung, sondern die Ableitung und Dokumentation der Softwareanforderungen aus den Systemanforderungen (inkl. Risikokontrollmaßnahmen, Schnittstellen, Alarme, Datensicherheit, IT-Netzwerke, Installation/Wartung, Regulatorik).',
          'Sprachliche Stilregeln für eindeutige Anforderungen: kurze Sätze, keine Verschachtelungen, aktiv formulieren, nur ein Verb pro Satz; Einsatz von Satzschablonen (z. B. Bedingung + MUSS/SOLLTE/WIRD + DAS SYSTEM + Objekt + Prozesswort).',
          'Verifikationskriterien für Softwareanforderungen: Vollständigkeit (alle Systemanforderungen & Risikomaßnahmen abgedeckt), Widerspruchsfreiheit (z. B. Performance vs. Speicher), Verständlichkeit, Überprüfbarkeit (Prüfkriterien) und Traceability (Rückverfolgbarkeit auf die Quelle).',
        ],
        merksatz:
          'Anforderungen werden aus Systemanforderungen abgeleitet (Kap. 5.2.1) und auf Vollständigkeit, Widerspruchsfreiheit, Verständlichkeit, Überprüfbarkeit und Traceability verifiziert.',
      },
      {
        id: 'm4-s3',
        title: 'Softwarearchitektur, Sicherheitsklassen, SOUP, Design & Implementierung',
        normRef: 'EN 62304 Kap. 4.3, 5.3–5.5',
        keyPoints: [
          'Statische Sicht (vollständig beschreiben): Hierarchie Softwaresystem → Softwarekomponente → Softwareeinheit (nicht weiter zerlegt) inkl. interner und externer Schnittstellen (UML-Komponentendiagramm). Dynamische Sicht (Auswahl kritischer Abläufe): UML-Sequenz- und Aktivitätsdiagramme.',
          'Sicherheitsklassen A (kein Schaden), B (nicht schwerer Schaden), C (Tod/schwerer Schaden). Eine Reduktion der Sicherheitsklasse ist nur durch wirksame Maßnahmen außerhalb der Software (z. B. Hardware-Begrenzer) zulässig — und dabei jeweils nur um eine Sicherheitsklasse bzw. entsprechend verbleibendem Risiko mit Abschottung (Segregation).',
          'SOUP (Software of Unknown Provenance, z. B. Open-Source-Bibliotheken, Betriebssysteme, Dritt-Firmware): Architektur muss Voraussetzungen für ordnungsgemäßen SOUP-Betrieb erfüllen; im CM sind Hersteller, eindeutige Version, Anforderungen an SOUP, Systemanforderungen durch SOUP und aktuelle Fehlerlisten (Release-Notes) zu dokumentieren.',
          'Softwaredesign: Verfeinerung auf Softwareeinheiten (ab B/C); für Klasse C detailliertes Design jeder Einheit und Schnittstelle vorab (keine Ad-hoc-Entscheidungen beim Programmieren; Timing-Diagramme bei Zeitkritikalität).',
          'Implementierung & Unit-Verifikation: Akzeptanzkriterien (Klasse C explizit z. B. Variableninitialisierung, Grenzwertbedingungen), bewährte Codierrichtlinien (z. B. MISRA C/C++: inhaltliche Regeln verbindlich, formale als Empfehlung), Verifikation über Code-Reviews (Checkliste), Unit-Tests und statische Codeanalyse.',
        ],
        merksatz:
          'Klasse C verlangt detailliertes Design ohne Ad-hoc-Entscheidungen und explizite Code-Akzeptanzkriterien. Codierrichtlinien pragmatisch teilen: inhaltlich = Pflicht, formal = Empfehlung.',
      },
      {
        id: 'm4-s4',
        title: 'Integration, Build-Beherrschung, Tests, Impaktanalyse & Freigabe',
        normRef: 'EN 62304 Kap. 5.6–5.8 · EN ISO 13485 Kap. 7.3.6–7.3.7',
        keyPoints: [
          'Build-Beherrschung: Definierte, von Entwicklungsrechnern getrennte Build-Umgebung, eindeutige Baseline vor dem Build, vollständige Build-Automatisierung (Ein-Kommando-Build). Integrationsstrategien: Bottom-up (Testtreiber), Top-down (Mock-Objekte), kontinuierliche Integration. Integrationsverifikation oft via Installations- und Smoke-Test.',
          'Softwaretests (Integrations-, Regressions- und Softwaresystemprüfung ab Klasse B/C): Testfälle müssen Funktionalität, Wirksamkeit von Risikokontrollmaßnahmen, Performanz/Timing, externe Schnittstellen sowie anormales Verhalten/vorhersehbaren Missbrauch abdecken. Testprotokolle müssen Reproduzierbarkeit sichern (Wer, Gerät, Umgebung, Testfall, Ergebnis, Pass/Fail, Anomalie-ID).',
          'Änderungen prüfen: Kombination aus neuen Tests für geänderte Funktionen und Regressionstests für bestehende Funktionen. Durch eine dokumentierte Impaktanalyse lässt sich gezielt eine begründete Untermenge der Regressionstests auswählen.',
          'Softwarefreigabe (Kap. 5.8): Verifikation abgeschlossen, verbleibende Fehler gesammelt & risikobewertet, unverfälschte Auslieferung gesichert (z. B. Prüfsumme), Archivierung von Quellcode, Installationsquellen, Skripten, Compiler-Version und Build-Protokoll als Baseline.',
          'Verifizierung vs. Validierung: Verifizierung prüft objektiv gegen festgelegte Anforderungen („Produkt richtig gebaut?“, Teil von EN 62304); Validierung prüft Eignung für die Zweckbestimmung mit Anwendern (Usability-Test & klinischer Test — liegt außerhalb der EN 62304).',
        ],
        merksatz:
          'Impaktanalyse spart kompletten Neu-Test nach Änderungen. Verifizierung = Labor/Spezifikation (EN 62304); Validierung = reale Anwender/Zweckbestimmung (Systemebene).',
      },
      {
        id: 'm4-s5',
        title: 'Konfigurations-, Änderungs-, Problem-, Wartungsmanagement & Ältere Software',
        normRef: 'EN 62304 Kap. 4.4, 6, 8, 9 (+ A1:2015)',
        keyPoints: [
          'Konfigurationsmanagement (Kap. 8): Klassenbildung im CM-Plan (Teil des SEP), eindeutige Kennzeichnung (Pfad, Name, Version), Versionskontrollsystem (Trunk/Mainline, Branch für parallele Versionen, Tag/Baseline — freigegebene Strukturen unveränderlich), dreigliedrige Versionsnummer X.Y.Z (Hauptversion.Unterversion.Korrekturstand).',
          'Änderungskontrolle: Nach abgeschlossener Erstentwicklung nur per genehmigtem Änderungsantrag (nach Freigabe über Change Control Board / CCB). Jede Änderung erfordert eine Impaktanalyse inkl. Risikoprüfung (Änderung der Sicherheitsklasse? Neue Risiken? Bestehende Maßnahmen gefährdet?) und Rückverfolgbarkeit bis in Commit/Dokument.',
          'Problemlösung (Kap. 9) & Wartung (Kap. 6): Problembericht als Laufzettel (Status: neu → offen → in Bearbeitung → testen → erledigt / abgewiesen), regelmäßige Trendanalysen über alle Berichte, Wartungsplan spätestens zur Freigabe (Beanstandungsstelle, Kriterien, SOUP-Update-Überwachung). Priorisierung: Kat. 1 (sofortiges Update), Kat. 2 (nächste Wartungsversion), Kat. 3 (zukünftige Version). Auslieferung als Komplett-Update oder Patch inkl. Doku-Update.',
          'Ältere Software (Legacy Software, Kap. 3.36 & 4.4 nach A1:2015): Legal vermarktete Medizinprodukte-Software ohne vollständige Nachweise nach aktueller Norm. Vorgehen: (1) Feldrückmeldungen auswerten, (2) Risikomanagement & Sicherheitsklasse festlegen, (3) Lückenanalyse (Gap-Analyse), (4) Plan zum risikominimierenden Schließen der Lücken, (5) freigegebene Version dokumentieren & sichere Weiternutzung begründen. Änderungen folgen regulär der EN 62304.',
        ],
        merksatz:
          'Nach Freigabe keine Änderung ohne CCB-Änderungsantrag und Impaktanalyse! Ältere Software (A1:2015): Felddaten → Risiko → Gap-Analyse → Lücken risikobasiert schließen → Weiternutzung begründen.',
      },
    ],
  },
  {
    id: 'm5-usability',
    number: '05',
    shortTitle: 'Usability',
    title: 'Gebrauchstauglichkeit',
    primaryNorms: 'EN 62366-1:2015 + A1:2020 · ISO 9241-11/-110',
    overview:
      'Usability-Engineering-Prozess zur Minimierung nutzungsbedingter Risiken — vom Nutzungskontext über Benutzungsschnittstelle bis zur summativen Evaluation und UOUP.',
    sections: [
      {
        id: 'm5-s1',
        title: 'Nutzungskontext, Nutzungsspezifikation & Benutzungsschnittstelle',
        normRef: 'EN 62366-1 Kap. 5.1–5.6',
        keyPoints: [
          'Nutzungsspezifikation (Use Specification) beschreibt Indikation, Patientengruppe, Benutzergruppen (inkl. Installation, Wartung, Reinigung), Nutzungsumgebung und Funktionsprinzip.',
          'Die Benutzungsschnittstelle umfasst alle Interaktionspunkte inkl. GUI, Verpackung, Etikettierung, Alarme, Gebrauchsanweisung und Schulungsmaterialien.',
          'Normaler Gebrauch schließt korrekte Nutzung und vorhersehbare Benutzungsfehler (Aufmerksamkeitsfehler, Erinnerungsfehler, Irrtum) ein; anormaler Gebrauch (bewusster Verstoß/Sabotage) liegt außerhalb des primären Fokus der EN 62366-1.',
        ],
        merksatz:
          'Benutzungsschnittstelle ≠ nur GUI! Begleitdokumentation, Verpackung und Schulung gehören ebenfalls dazu.',
      },
      {
        id: 'm5-s2',
        title: 'Formative vs. summative Evaluation, Akte & UOUP',
        normRef: 'EN 62366-1 Kap. 5.7–5.10 & Anhang C',
        keyPoints: [
          'Formative Evaluation erfolgt entwicklungsbegleitend (Inspektionen, Befragungen, Prototypen-Tests) zur Optimierung.',
          'Summative Evaluation liefert den abschließenden, beweissicheren Validierungsnachweis durch teilnehmende Beobachtung mit repräsentativen Anwendern an gefahrbezogenen Nutzungsszenarien.',
          'UOUP (User Interface of Unknown Provenance) erlaubt einen verkürzten Bewertungsprozess anhand von Felddaten, sofern keine risikominimierenden UI-Änderungen erforderlich sind.',
        ],
        merksatz:
          'Inspektion = notwendig, aber nicht hinreichend; nur teilnehmende Beobachtung validiert beweissicher (summativ).',
      },
    ],
  },
  {
    id: 'm6-medinfo',
    number: '06',
    shortTitle: 'Med. Informatik',
    title: 'Medizinische Informatik',
    primaryNorms: 'HL7 v2/v3/FHIR · DICOM · ICD-10 · SNOMED CT · LOINC · ATC',
    overview:
      'Interoperabilitätsstufen, klinische Kommunikationsstandards, medizinische Terminologien und Informationssysteme im Gesundheitswesen.',
    sections: [
      {
        id: 'm6-s1',
        title: 'Interoperabilitätsebenen & Kommunikationsstandards',
        normRef: 'HL7 v2 · HL7 v3 (CDA) · HL7 FHIR · DICOM',
        keyPoints: [
          'Vier Ebenen: strukturell/technisch (TCP/IP, HTTP), syntaktisch (Format/XML/JSON/Trennzeichen), semantisch (gemeinsame Bedeutung/Terminologien) und organisatorisch (Prozesse/Rollen).',
          'HL7 v2: Textbasierte Nachrichten innerhalb von Kliniken (MSH-Header, Segmente, Trennzeichen | ^ ~ \\ &, z. B. ADT^A01); Profile schränken optionale Felder ein.',
          'HL7 FHIR: Web- und REST-basiert (HTTP, JSON/XML) mit modularen klinischen Ressourcen (Patient, Observation, Medication) und Einbindung semantischer Codes.',
          'DICOM: Binäres Bildformat (Quadrupel aus Tag, Datentyp, Länge, Wert; Hierarchie Patient → Studie → Serie → Bild/IOD) plus Netzwerkdienste.',
        ],
        merksatz:
          'HL7 v2 = Klinik-Backbone; HL7 FHIR = REST/JSON-Ressourcen; DICOM = Bildformat + Protokoll (Patient → Studie → Serie → Bild).',
      },
      {
        id: 'm6-s2',
        title: 'Semantische Standards & Informationssysteme',
        normRef: 'ICD-10 · SNOMED CT · LOINC · ATC · KIS/RIS/PACS/LIS',
        keyPoints: [
          'ICD-10: Hierarchische Diagnosenklassifikation (21 Kapitel) für Abrechnung und Statistik.',
          'SNOMED CT: Polyhierarchische klinische Referenzterminologie.',
          'LOINC: Eindeutige Kodierung für Labor- und Messwerte (Komponente, Eigenschaft, Zeit, Probe, Skalierung, Methode); ATC klassifiziert Arzneimittelwirkstoffe.',
          'Klinische Informationssysteme: KIS (Zentrale), RIS (Radiologie-Workflow), PACS (DICOM-Bildarchiv), LIS (Labor), PDMS (Intensiv/Patientendaten).',
        ],
        merksatz:
          'ICD-10 = Diagnosen, LOINC = Laborwerte, ATC = Wirkstoffe, SNOMED CT = klinische Begriffswelt.',
      },
    ],
  },
  {
    id: 'm7-security',
    number: '07',
    shortTitle: 'IT-Sicherheit',
    title: 'IT-Sicherheit bei Medizinprodukten',
    primaryNorms: 'EU-MDR Anh. I 17.2/17.4/23.4 · MDCG 2019-16 · STRIDE · SBOM',
    overview:
      'Schutzziele (CIA), Abgrenzung zu Safety & Datenschutz, STRIDE-Bedrohungsmodellierung, Attack Surface Reduction, SBOM, Testaktivitäten und Post-Market-Security.',
    sections: [
      {
        id: 'm7-s1',
        title: 'CIA-Triade, STRIDE & regulatorische Anforderungen',
        normRef: 'EU-MDR Anhang I 17.2, 17.4, 23.4 · MDCG 2019-16',
        keyPoints: [
          'CIA-Triade: Vertraulichkeit (Confidentiality), Integrität (Integrity), Verfügbarkeit (Availability) — unterstützt durch Authentifizierung, Autorisierung, Zurechenbarkeit und Nicht-Abstreitbarkeit.',
          'Security vs. Safety können im Konflikt stehen (z. B. strikte Zugriffssperre vs. Notfallverfügbarkeit); Datenschutz (DSGVO) schützt personenbezogene Daten, IT-Sicherheit schützt alle Daten inkl. Code, Konfigurationen und Logs.',
          'STRIDE-Angriffstypen: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege.',
        ],
        merksatz:
          'IT-Sicherheit schützt alle Daten (auch Code & Logs), nicht nur personenbezogene Daten. Security-Lücken werden direkt zu Safety-Risiken.',
      },
      {
        id: 'm7-s2',
        title: 'Lebenszyklus-Maßnahmen, SBOM, Audit-Logs & PMS',
        normRef: 'MDCG 2019-16 · EN 62304 Kap. 6 · NIST NVD',
        keyPoints: [
          'Attack Surface Reduction (inhärente Sicherheit): ungenutzte Ports/Schnittstellen schließen, minimale Rechte (kein Root), keine Standardpasswörter, bewährte Kryptobibliotheken statt Eigenbau.',
          'Rollen- und Berechtigungskonzept (RBAC), serverseitige Eingabevalidierung (gegen SQLi/XSS), verschlüsselte Kommunikation/Speicherung und manipulationssichere Audit-Logs (wer, was, wann).',
          'Testaktivitäten: Port-Scans, Penetrationstests, Fuzz-Tests, Blackbox-Tests von SOUPs, statische Codeanalyse. Vor Freigabe: vollständige SOUP/SBOM-Dokumentation, Incident Response Plan, PMS-Plan (Monitoring z. B. NIST NVD) und IT-Security-Angaben in der Gebrauchsanweisung.',
        ],
        merksatz:
          'SBOM + Incident Response Plan + NIST-Monitoring sichern die nachgelagerte Phase; Krypto niemals selbst programmieren.',
      },
    ],
  },
];

export const INITIAL_FLASHCARDS: Flashcard[] = [
  // === 10 ERWEITERTE LERNKARTEN: Dekomposition, Zweikanaligkeit & EN 62304 Lebenszyklus ===
  {
    id: 'fc-s115-1',
    moduleId: 'm3-risiko',
    front: 'Welche zwei Voraussetzungen müssen erfüllt sein, damit ein Subsystem nach Dekomposition eine niedrigere Software-Sicherheitsklasse erhalten darf?',
    back: 'Erstens muss das verbliebene Risiko des Subsystems plausibel eine geringere Sicherheitsklasse rechtfertigen, und zweitens muss das Subsystem hinreichend unabhängig von höher klassifizierten Subsystemen abgeschottet sein (Segregation, keine gemeinsamen Ressourcen).',
    exampleOrMnemonic: 'Praxisbeispiel: Komfort-Anzeigeeinheit (Klasse A) und Therapieeinheit (Klasse C) laufen auf getrennten Prozessoren ohne gemeinsamen Speicher.',
    normRef: 'EN 62304 Kap. 4.3 & 5.3.5',
    isCustom: true,
  },
  {
    id: 'fc-s115-2',
    moduleId: 'm3-risiko',
    front: 'Warum reicht eine hardwareseitige Zweikanaligkeit (z. B. zwei Sensoren) mit identischer Software nicht aus, um die Ausfallwahrscheinlichkeit systematisch zu senken?',
    back: 'Verwenden beide Kanäle dieselbe Software (Firmware/Treiber) oder denselben Protokollstack (z. B. zwei TCP-Ports über ein Kabel), kann ein einziger systematischer Softwarefehler beide Kanäle gleichzeitig ausfallen lassen. Abhilfe schafft diversitäre Programmierung.',
    exampleOrMnemonic: 'Eselsbrücke: Zwei Sensoren + identischer Code = ein gemeinsamer systematischer Fehler. Echte Zweikanaligkeit braucht diversitäre Software und getrennte Pfade.',
    normRef: 'EN 62304 · EN ISO 14971',
    isCustom: true,
  },
  {
    id: 'fc-s115-3',
    moduleId: 'm4-lebenszyklus',
    front: 'Warum sollten Softwareentwicklungsplan (SEP) und Projektplan in der Praxis getrennt geführt werden?',
    back: 'Der Softwareentwicklungsplan (EN 62304 Kap. 5.1) beschreibt eher statische Vorgaben (Prozesse, Artefakte, Traceability, CM, Werkzeuge) und wird zu Projektbeginn freigegeben. Der Projektplan ändert sich dagegen laufend (Termine, Ressourcen, Meilensteine) und würde sonst ständige formale SEP-Revisionen erzwingen.',
    exampleOrMnemonic: 'Eselsbrücke: SEP = statisches Regelbuch („Wie entwickeln wir?“); Projektplan = dynamischer Terminplan („Wer macht was bis wann?“).',
    normRef: 'EN 62304 Kap. 5.1',
    isCustom: true,
  },
  {
    id: 'fc-s115-4',
    moduleId: 'm4-lebenszyklus',
    front: 'Welche fünf Qualitätskriterien sind bei der Verifikation von Softwareanforderungen nach EN 62304 zu prüfen?',
    back: 'Vollständigkeit (alle Systemanforderungen und Risikokontrollmaßnahmen abgedeckt), Widerspruchsfreiheit, Verständlichkeit (Stilregeln/Satzschablonen), Überprüfbarkeit (Prüfkriterien definierbar) und Traceability (Rückverfolgbarkeit zur Quelle).',
    exampleOrMnemonic: 'Eselsbrücke: V-W-V-Ü-T → Vollständig, Widerspruchsfrei, Verständlich, Überprüfbar, Traceable.',
    normRef: 'EN 62304 Kap. 5.2.6',
    isCustom: true,
  },
  {
    id: 'fc-s115-5',
    moduleId: 'm4-lebenszyklus',
    front: 'Welche Anforderungen stellt EN 62304 an das detaillierte Softwaredesign in Sicherheitsklasse C?',
    back: 'In Sicherheitsklasse C muss ein detailliertes Design jeder einzelnen Softwareeinheit sowie aller Schnittstellen zwischen den Einheiten (und zur Hardware) erstellt werden — so präzise, dass Entwickler bei der Implementierung keine spontanen Ad-hoc-Entscheidungen mehr treffen müssen.',
    exampleOrMnemonic: 'Praxisbeispiel: Neben UML-Klassendiagrammen dokumentieren Timing-Diagramme das exakte Zeitverhalten kritischer Steuerungsalgorithmen.',
    normRef: 'EN 62304 Kap. 5.4',
    isCustom: true,
  },
  {
    id: 'fc-s115-6',
    moduleId: 'm4-lebenszyklus',
    front: 'Wie lassen sich Codierrichtlinien (z. B. MISRA C/C++) pragmatisch und audit-sicher als Akzeptanzkriterien einsetzen?',
    back: 'Bewährt ist eine Zweiteilung: Inhaltliche, sicherheitsrelevante Regeln (z. B. Initialisierung aller Variablen, Grenzwertprüfungen) werden als verbindliche Akzeptanzkriterien festgelegt; rein formale Stilregeln (z. B. Groß-/Kleinschreibung von Bezeichnern) als Empfehlungen, um unnötige Audit-Abweichungen zu vermeiden.',
    exampleOrMnemonic: 'Eselsbrücke: Inhalt = Pflicht (Audit-relevant), Format = Empfehlung (automatisiert prüfen, aber kein formaler Prozessbruch).',
    normRef: 'EN 62304 Kap. 5.5.3',
    isCustom: true,
  },
  {
    id: 'fc-s115-7',
    moduleId: 'm4-lebenszyklus',
    front: 'Wie unterscheiden sich Bottom-up-, Top-down- und kontinuierliche Integration?',
    back: 'Bottom-up startet auf der untersten hardwarenahen Ebene und simuliert Aufrufer über Testtreiber. Top-down startet oben (z. B. UI) und ersetzt tiefere Einheiten zunächst durch Mock-Objekte. Kontinuierliche Integration fügt jede neue Einheit sofort in einen bestehenden Systemrahmen ein.',
    exampleOrMnemonic: 'Eselsbrücke: Bottom-up braucht Treiber (von unten nach oben); Top-down braucht Mocks (von oben nach unten); CI integriert fortlaufend.',
    normRef: 'EN 62304 Kap. 5.6',
    isCustom: true,
  },
  {
    id: 'fc-s115-8',
    moduleId: 'm4-lebenszyklus',
    front: 'Wozu dient eine Impaktanalyse nach einer Softwareänderung und welche drei Risikofragen muss sie beantworten?',
    back: 'Die Impaktanalyse ermittelt, welche Komponenten, Dokumente und Regressionstests von einer Änderung betroffen sind, um gezielt statt blind alles neu zu testen. Risikoseitig prüft sie: (1) Ändert sich die Sicherheitsklasse? (2) Entstehen neue Risiken? (3) Werden bestehende Risikokontrollmaßnahmen gefährdet?',
    exampleOrMnemonic: 'Praxisbeispiel: Schon vor Genehmigung im CCB zeigt eine erste Impaktanalyse den wahren Test- und Dokumentationsaufwand einer vermeintlich kleinen Code-Änderung.',
    normRef: 'EN 62304 Kap. 5.7, 6.2 & 8.2',
    isCustom: true,
  },
  {
    id: 'fc-s115-9',
    moduleId: 'm4-lebenszyklus',
    front: 'Welche Aufgaben sind vor der formalen Softwarefreigabe nach EN 62304 Kap. 5.8 zwingend abzuschließen?',
    back: 'Abschluss aller Verifikationsaktivitäten, vollständige Dokumentation und Risikobewertung aller verbleibenden bekannten Fehler (keine unakzeptablen Risiken), Sicherstellung der unverfälschten Auslieferung (z. B. Prüfsumme) sowie Archivierung von Software, Quellcode, Build-Skripten, Compiler-Version und Build-Protokoll als Baseline.',
    exampleOrMnemonic: 'Eselsbrücke: Verifiziert → Restfehler bewertet → Prüfsumme gesichert → Reproduzierbare Baseline archiviert.',
    normRef: 'EN 62304 Kap. 5.8',
    isCustom: true,
  },
  {
    id: 'fc-s115-10',
    moduleId: 'm4-lebenszyklus',
    front: 'Was ist „ältere Software“ (Legacy Software) nach EN 62304 A1:2015 und wie darf sie normkonform weiterverwendet werden?',
    back: 'Medizinprodukte-Software, die legal in Verkehr gebracht wurde und weiter vermarktet wird, aber ohne ausreichende Nachweise gemäß aktueller Normversion entwickelt wurde. Vorgehen: Feldrückmeldungen auswerten, Risikomanagement & Sicherheitsklasse bestimmen, Lückenanalyse (Gap-Analyse) durchführen, risikomindernde Lücken geplant schließen, freigegebene Version dokumentieren und sichere Weiternutzung begründen.',
    exampleOrMnemonic: 'Wichtig: Sobald Teile der älteren Software geändert werden, gelten für diese Änderungen regulär die Entwicklungs- bzw. Wartungsanforderungen der EN 62304.',
    normRef: 'EN 62304 + A1:2015 Kap. 3.36 & 4.4',
    isCustom: true,
  },

  // === BESTEHENDE 46 LERNKARTEN AUS DER INDEX.HTML ===
  { id: 'fc-orig-1', moduleId: 'm1-regulatorik', front: 'EU-MDR (2017/745)', back: 'EU-Medizinprodukteverordnung – löst MDD und AIMDD ab.', exampleOrMnemonic: 'Gilt unmittelbar (Durchgriffswirkung).', normRef: 'EU-MDR 2017/745' },
  { id: 'fc-orig-2', moduleId: 'm1-regulatorik', front: 'Konformitätsvermutung', back: 'Bei Einhaltung harmonisierter Normen wird angenommen, dass die grundlegenden Anforderungen erfüllt sind.', exampleOrMnemonic: 'Anwendung ist freiwillig, aber der Standardweg.', normRef: 'EU-MDR Art. 8' },
  { id: 'fc-orig-3', moduleId: 'm1-regulatorik', front: 'MDR Regel 11', back: 'Klassifizierungsregel für alleinstehende Software zur Diagnose/Therapie/Überwachung.', exampleOrMnemonic: 'Meist mindestens Klasse IIa.', normRef: 'EU-MDR Anhang VIII, Regel 11' },
  { id: 'fc-orig-4', moduleId: 'm1-regulatorik', front: 'UDI-DI vs. UDI-PI', back: 'DI = Produktmodell (Zweckbestimmung/Algorithmus); PI = Produktionseinheit/Build (Bugfixes/Patches).', exampleOrMnemonic: 'DI = Device, PI = Production.', normRef: 'EU-MDR Art. 27' },
  { id: 'fc-orig-5', moduleId: 'm1-regulatorik', front: 'PRRC (Art. 15 MDR)', back: 'Für die Einhaltung der Regulierungsvorschriften verantwortliche Person.', exampleOrMnemonic: 'Überwacht u. a. TD, Freigabe, PMS & Meldungen.', normRef: 'EU-MDR Art. 15' },
  { id: 'fc-orig-6', moduleId: 'm1-regulatorik', front: 'Eudamed', back: 'Europäische Datenbank für Medizinprodukte (Produkte, UDI, Akteure, Vigilanz, klinische Prüfungen).', exampleOrMnemonic: 'Zentrale Transparenz-Plattform der EU.', normRef: 'EU-MDR Art. 33' },
  { id: 'fc-orig-7', moduleId: 'm1-regulatorik', front: 'MepV & Swissmedic', back: 'Schweizer Medizinprodukteverordnung (eng an EU-MDR angelehnt) und zuständige Aufsichtsbehörde.', exampleOrMnemonic: 'Wichtig für den Schweizer Markt (inkl. CH-REP).', normRef: 'MepV · Swissmedic' },
  { id: 'fc-orig-8', moduleId: 'm1-regulatorik', front: 'FDA 510(k) vs. PMA', back: '510(k) = Substantial Equivalence (meist Klasse II); PMA = klinischer Sicherheitsnachweis (Klasse III).', exampleOrMnemonic: 'US-Marktzulassung durch FDA/CDRH.', normRef: '21 CFR · FD&C Act' },

  { id: 'fc-orig-9', moduleId: 'm2-qms', front: 'ISO 13485:2016', back: 'Qualitätsmanagementsysteme für Medizinprodukte – Anforderungen für regulatorische Zwecke.', exampleOrMnemonic: 'Zentrale QM-Norm der Medizintechnik.', normRef: 'EN ISO 13485:2016' },
  { id: 'fc-orig-10', moduleId: 'm2-qms', front: 'QMH (QM-Handbuch)', back: 'Oberste Ebene der Dokumentationspyramide: Anwendungsbereich, Verfahren/Verweise, Prozesswechselwirkungen.', exampleOrMnemonic: 'Freigabe durch die oberste Leitung.', normRef: 'EN ISO 13485 Kap. 4.2.2' },
  { id: 'fc-orig-11', moduleId: 'm2-qms', front: 'Vorgabedokument', back: 'Beschreibt, wie gearbeitet werden soll (z. B. SOP, Arbeitsanweisung). Wird versioniert und gelenkt.', exampleOrMnemonic: 'Merksatz: Soll-Zustand.', normRef: 'EN ISO 13485 Kap. 4.2.4' },
  { id: 'fc-orig-12', moduleId: 'm2-qms', front: 'Aufzeichnung (Record)', back: 'Belegt durchgeführte Tätigkeiten/Ergebnisse (z. B. Testprotokoll). Unveränderlich, auffindbar, lesbar.', exampleOrMnemonic: 'Merksatz: Ist-Nachweis.', normRef: 'EN ISO 13485 Kap. 4.2.5' },
  { id: 'fc-orig-13', moduleId: 'm2-qms', front: 'Internes Audit', back: 'Prüft regelmäßig, ob das definierte QM-System im Arbeitsalltag tatsächlich gelebt wird.', exampleOrMnemonic: 'Auditor darf eigene Arbeit nicht prüfen.', normRef: 'EN ISO 13485 Kap. 8.2.4' },
  { id: 'fc-orig-14', moduleId: 'm2-qms', front: 'Managementbewertung', back: 'Regelmäßige Bewertung der Eignung, Wirksamkeit und Ziele des QM-Systems durch die oberste Leitung.', exampleOrMnemonic: 'Input: Auditberichte, Kennzahlen, Feedback.', normRef: 'EN ISO 13485 Kap. 5.6' },
  { id: 'fc-orig-15', moduleId: 'm2-qms', front: 'Software als Messmittel', back: 'Tools für Unit-Tests, Metriken oder Build-Prozesse müssen vor dem Einsatz für ihren Zweck validiert werden.', exampleOrMnemonic: 'Versionsnummer & Nachweis dokumentieren.', normRef: 'EN ISO 13485 Kap. 4.1.6 & 7.6' },
  { id: 'fc-orig-16', moduleId: 'm2-qms', front: 'CAPA', back: 'Corrective and Preventive Actions – Korrektur- und Vorbeugemaßnahmen für tatsächliche bzw. potenzielle Fehler.', exampleOrMnemonic: 'Kernstück der ISO 13485.', normRef: 'EN ISO 13485 Kap. 8.5.2–8.5.3' },

  { id: 'fc-orig-17', moduleId: 'm3-risiko', front: 'ISO 14971:2019', back: 'Anwendung des Risikomanagements auf Medizinprodukte über den gesamten Lebenszyklus.', exampleOrMnemonic: 'Von allen anderen Normen referenziert.', normRef: 'EN ISO 14971:2019' },
  { id: 'fc-orig-18', moduleId: 'm3-risiko', front: 'Gefährdung vs. Gefährdungssituation', back: 'Gefährdung = potenzielle Schadensquelle; Situation = Umstand, unter dem jemand ihr ausgesetzt ist.', exampleOrMnemonic: 'Kronleuchter-Beispiel: Hängt im leeren Zimmer (Gefährdung) vs. Person steht darunter (Gefährdungssituation).', normRef: 'EN ISO 14971 Kap. 3' },
  { id: 'fc-orig-19', moduleId: 'm3-risiko', front: 'Risiko-Definition', back: 'Kombination aus Wahrscheinlichkeit des Auftretens eines Schadens (P1 × P2) und Schweregrad.', exampleOrMnemonic: 'Keine pauschale reine Multiplikation vorgeschrieben.', normRef: 'EN ISO 14971 Kap. 3' },
  { id: 'fc-orig-20', moduleId: 'm3-risiko', front: 'Rangfolge Risikobeherrschung', back: '1. Inhärent sicheres Design → 2. Schutzmaßnahmen → 3. Information über Restrisiken.', exampleOrMnemonic: 'Reine Hinweise in der Anleitung reichen nicht.', normRef: 'EN ISO 14971 Kap. 7.1' },
  { id: 'fc-orig-21', moduleId: 'm3-risiko', front: 'PHA', back: 'Preliminary Hazard Analysis – frühes, induktives Verfahren (Checklisten, Input-Output).', exampleOrMnemonic: 'Ohne Architekturkenntnis einsetzbar.', normRef: 'ISO/TR 24971' },
  { id: 'fc-orig-22', moduleId: 'm3-risiko', front: 'FTA (Fehlerbaumanalyse)', back: 'Deduktives Top-down-Verfahren mit UND/ODER-Verknüpfungen von der Gefährdung zur Ursache.', exampleOrMnemonic: 'Gut für Kombinationen von Fehlern.', normRef: 'ISO/TR 24971' },
  { id: 'fc-orig-23', moduleId: 'm3-risiko', front: 'FMEA', back: 'Induktives Bottom-up-Verfahren, das von einem Fehler einer Komponente zur Auswirkung geht.', exampleOrMnemonic: 'Oft tabellarisch und monokausal.', normRef: 'ISO/TR 24971' },
  { id: 'fc-orig-24', moduleId: 'm3-risiko', front: 'Nachgelagerte Phase (PMS)', back: 'Systematische Überwachung nach Inverkehrbringen (Hotline, Reklamationen, Behördenmeldungen).', exampleOrMnemonic: 'Erkennt neue Risiken & Stand der Technik.', normRef: 'EN ISO 14971 Kap. 10' },

  { id: 'fc-orig-25', moduleId: 'm4-lebenszyklus', front: 'IEC 62304 (+A1:2015)', back: 'Medizingeräte-Software – Software-Lebenszyklus-Prozesse.', exampleOrMnemonic: 'Deckt Entwicklung & Wartung ab.', normRef: 'EN 62304' },
  { id: 'fc-orig-26', moduleId: 'm4-lebenszyklus', front: 'Sicherheitsklassen A, B, C', back: 'A = kein Schaden; B = nicht schwerer Schaden; C = Tod oder schwerer Schaden möglich.', exampleOrMnemonic: 'Bestimmt Dokumentations- & Testtiefe.', normRef: 'EN 62304 Kap. 4.3' },
  { id: 'fc-orig-27', moduleId: 'm4-lebenszyklus', front: 'Klassenreduktion nach IEC 62304', back: 'Nur zulässig durch wirksame Risikokontrollmaßnahmen außerhalb der Software.', exampleOrMnemonic: 'Z. B. Hardware-Watchdog.', normRef: 'EN 62304 + A1:2015 Kap. 4.3' },
  { id: 'fc-orig-28', moduleId: 'm4-lebenszyklus', front: 'SOUP', back: 'Software of Unknown Provenance – Fremdkomponenten ohne eigene Entwicklungskontrolle.', exampleOrMnemonic: 'Anforderungen, Version & Risiken pflegen.', normRef: 'EN 62304 Kap. 3.29, 5.3, 8.1.2' },
  { id: 'fc-orig-29', moduleId: 'm4-lebenszyklus', front: 'Verifikation vs. Validierung', back: 'Verifikation = richtig gebaut (gegen Spezifikation). Validierung = das Richtige gebaut (für Zweckbestimmung).', exampleOrMnemonic: 'Test vs. Eignung im Einsatz.', normRef: 'EN 62304 · EN ISO 13485' },
  { id: 'fc-orig-30', moduleId: 'm4-lebenszyklus', front: 'Traceability', back: 'Durchgängige Rückverfolgbarkeit: Anforderung ↔ Risiko ↔ Architektur ↔ Code ↔ Test.', exampleOrMnemonic: 'Wichtig für Änderungsanalysen & Audits.', normRef: 'EN 62304 Kap. 5.1, 5.2, 5.7' },
  { id: 'fc-orig-31', moduleId: 'm4-lebenszyklus', front: 'Konfigurationsmanagement (CM)', back: 'Eindeutige Identifikation, Versionierung und Änderungskontrolle aller Konfigurationselemente.', exampleOrMnemonic: 'Basis für reproduzierbare Builds.', normRef: 'EN 62304 Kap. 8' },
  { id: 'fc-orig-32', moduleId: 'm4-lebenszyklus', front: 'Software-Problemlösung', back: 'Systematische Erfassung, Analyse, Lösung, Verifikation und Trendanalyse von Fehlern.', exampleOrMnemonic: 'Ticket → Ursachenanalyse → Fix → Test.', normRef: 'EN 62304 Kap. 9' },

  { id: 'fc-orig-33', moduleId: 'm5-usability', front: 'IEC 62366-1:2015', back: 'Anwendung der Gebrauchstauglichkeit (Usability Engineering) auf Medizinprodukte.', exampleOrMnemonic: 'Fokus auf Sicherheit & Benutzungsfehler.', normRef: 'EN 62366-1' },
  { id: 'fc-orig-34', moduleId: 'm5-usability', front: 'Use Specification', back: 'Nutzungsspezifikation: Indikation, Patienten, Benutzergruppen, Umgebung und Kernaufgaben.', exampleOrMnemonic: 'Eingangsgröße für ISO 14971.', normRef: 'EN 62366-1 Kap. 5.1' },
  { id: 'fc-orig-35', moduleId: 'm5-usability', front: 'Formative Evaluation', back: 'Entwicklungsbegleitende Tests (z. B. mit Prototypen), um Usability-Probleme früh zu finden.', exampleOrMnemonic: 'Lernen & iterieren.', normRef: 'EN 62366-1 Kap. 5.8' },
  { id: 'fc-orig-36', moduleId: 'm5-usability', front: 'Summative Evaluation', back: 'Abschließende Validierung mit repräsentativen Nutzern unter realistischen Bedingungen.', exampleOrMnemonic: 'Nachweis für die Zulassung.', normRef: 'EN 62366-1 Kap. 5.9' },
  { id: 'fc-orig-37', moduleId: 'm5-usability', front: 'Benutzungsfehler vs. Missbrauch', back: 'Benutzungsfehler = unbeabsichtigtes Fehlverhalten bei normaler Nutzung; Missbrauch = bewusste Fehlverwendung.', exampleOrMnemonic: 'IEC 62366-1 adressiert Benutzungsfehler.', normRef: 'EN 62366-1 Kap. 3' },
  { id: 'fc-orig-38', moduleId: 'm5-usability', front: 'Gebrauchstauglichkeitsakte', back: 'Sammlung aller Usability-Dokumente (Spezifikation, Gefahren, Interface, Evaluation).', exampleOrMnemonic: 'Darf Verweise enthalten.', normRef: 'EN 62366-1 Kap. 4.2' },

  { id: 'fc-orig-39', moduleId: 'm6-medinfo', front: 'Interoperabilitätsebenen', back: 'Strukturell/technisch (Transport), syntaktisch (Format), semantisch (Bedeutung), organisatorisch (Prozesse).', exampleOrMnemonic: 'Von Bits bis zum Klinik-Workflow.', normRef: 'Medizinische Informatik' },
  { id: 'fc-orig-40', moduleId: 'm6-medinfo', front: 'HL7 FHIR', back: 'Fast Healthcare Interoperability Resources – moderner REST/JSON-Standard für Gesundheitsdaten.', exampleOrMnemonic: 'Standard für moderne APIs & Apps.', normRef: 'HL7 FHIR' },
  { id: 'fc-orig-41', moduleId: 'm6-medinfo', front: 'DICOM', back: 'Standard für medizinische Bilddaten (CT/MRT) inklusive Patienten-/Aufnahme-Metadaten.', exampleOrMnemonic: 'Dateiformat + Netzwerkprotokoll.', normRef: 'DICOM' },
  { id: 'fc-orig-42', moduleId: 'm6-medinfo', front: 'ICD-10 / SNOMED CT / LOINC', back: 'ICD-10 = Diagnosen; SNOMED CT = klinische Begriffe; LOINC = Labor- & Beobachtungscodes.', exampleOrMnemonic: 'Semantische Ordnungssysteme.', normRef: 'ICD-10 · SNOMED CT · LOINC' },

  { id: 'fc-orig-43', moduleId: 'm7-security', front: 'CIA-Triade', back: 'Confidentiality (Vertraulichkeit), Integrity (Integrität), Availability (Verfügbarkeit).', exampleOrMnemonic: 'Grundpfeiler der IT-Sicherheit.', normRef: 'MDCG 2019-16' },
  { id: 'fc-orig-44', moduleId: 'm7-security', front: 'STRIDE-Modell', back: 'Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege.', exampleOrMnemonic: 'Systematische Bedrohungsmodellierung.', normRef: 'STRIDE · MDCG 2019-16' },
  { id: 'fc-orig-45', moduleId: 'm7-security', front: 'SBOM', back: 'Software Bill of Materials – vollständige Liste aller Komponenten inkl. SOUP und Versionen.', exampleOrMnemonic: 'Unverzichtbar fürs Schwachstellen-Tracking.', normRef: 'MDCG 2019-16' },
  { id: 'fc-orig-46', moduleId: 'm7-security', front: 'Audit-Log', back: 'Manipulationssichere Protokollierung sicherheitsrelevanter Aktionen (wer, was, wann).', exampleOrMnemonic: 'Gegen Repudiation (Abstreitbarkeit).', normRef: 'MDCG 2019-16' },
];

export const INITIAL_QUESTIONS: ExamQuestion[] = [
  // === 10 ERWEITERTE PRÜFUNGSFRAGEN: Dekomposition, Zweikanaligkeit & EN 62304 Lebenszyklus ===
  {
    id: 'q-s115-1',
    moduleId: 'm3-risiko',
    category: 'Szenario',
    question:
      '[Szenario] Ein Hersteller verdoppelt in einem Beatmungsgerät den Drucksensor (Zweikanaligkeit), um das Risiko eines Sensorausfalls zu senken. Beide Sensoren nutzen jedoch denselben Software-Treiber auf demselben Mikrocontroller. Wie ist diese Maßnahme im Rahmen der Softwarearchitektur und Risikoanalyse zu bewerten?',
    options: [
      'Sie halbiert die Wahrscheinlichkeit systematischer Softwarefehler automatisch.',
      'Die Kanäle sind softwareseitig nicht wirklich unabhängig, da ein systematischer Fehler im gemeinsamen Treiber beide Kanäle gleichzeitig ausfallen lassen kann; erforderlich wäre diversitäre Programmierung bzw. echte Trennung.',
      'Sie senkt die Sicherheitsklasse der gesamten Software automatisch von Klasse C auf Klasse A.',
      'Sie ist nur dann wirksam, wenn beide Sensoren über zwei unterschiedliche TCP-Ports auf demselben Kabel kommunizieren.',
    ],
    correctIndex: 1,
    explanation:
      'Gemeinsame Software (Firmware, Treiber, Protokollstack) hebt die Unabhängigkeit einer Zweikanaligkeit wegen systematischer Fehler auf. Echte Redundanz erfordert diversitäre Programmierung und getrennte Ressourcen/Pfade (EN 62304 / EN ISO 14971).',
    normRef: 'EN 62304 Kap. 5.3 · EN ISO 14971',
    isCustom: true,
  },
  {
    id: 'q-s115-2',
    moduleId: 'm3-risiko',
    category: 'Szenario',
    question:
      '[Szenario] Ein Klasse-C-Softwaresystem wird in eine Therapie-Steuerung und eine Komfort-Anzeigeeinheit zerlegt. Beide Subsysteme laufen auf demselben Prozessor ohne Speicher- oder Zeitabschottung. Darf die Anzeigeeinheit nach Sicherheitsklasse A entwickelt werden?',
    options: [
      'Ja, weil eine Anzeige grundsätzlich keinen direkten physischen Schaden verursachen kann.',
      'Ja, sofern die Anzeigeeinheit in einer separaten Quelldatei programmiert wird.',
      'Nein — ohne nachweisliche Unabhängigkeit und Abschottung (Segregation) müssen beide Subsysteme nach der höheren Sicherheitsklasse C entwickelt werden.',
      'Ja, wenn im Softwareentwicklungsplan auf das V-Modell verwiesen wird.',
    ],
    correctIndex: 2,
    explanation:
      'Nach EN 62304 Kap. 4.3 und 5.3.5 erben Subsysteme die höchste Sicherheitsklasse, solange keine nachweisliche Abschottung (Segregation ohne unkontrolliert geteilte Ressourcen) in der Architektur sichergestellt und begründet ist.',
    normRef: 'EN 62304 Kap. 4.3 & 5.3.5',
    isCustom: true,
  },
  {
    id: 'q-s115-3',
    moduleId: 'm4-lebenszyklus',
    category: 'Verständnis',
    question:
      'Welche Vorgabe macht die EN 62304 hinsichtlich des einzusetzenden Software-Vorgehensmodells?',
    options: [
      'Sie schreibt zwingend das klassische Wasserfallmodell vor.',
      'Sie schreibt kein bestimmtes Vorgehensmodell vor, fordert jedoch die Einhaltung der Abhängigkeiten zwischen den Aktivitäten sowie die vorab dokumentierte Festlegung im Softwareentwicklungsplan.',
      'Sie verbietet iterativ-inkrementelle Entwicklungsmodelle für Klasse B und C.',
      'Sie verlangt ausschließlich Scrum mit zweiwöchigen Sprints.',
    ],
    correctIndex: 1,
    explanation:
      'EN 62304 Kap. 5.1 gibt kein starres Vorgehensmodell vor (Anhang nennt exemplarisch Wasserfall, iterativ-inkrementell und evolutionär), verlangt aber eine Vorabfestlegung im Softwareentwicklungsplan und die Beachtung der Aktivitätsabhängigkeiten.',
    normRef: 'EN 62304 Kap. 5.1',
    isCustom: true,
  },
  {
    id: 'q-s115-4',
    moduleId: 'm4-lebenszyklus',
    category: 'Verständnis',
    question:
      'Wie grenzt EN 62304 die Softwareanforderungsanalyse (Kap. 5.2) von der allgemeinen Erhebung von Kundenbedürfnissen ab?',
    options: [
      'EN 62304 beschreibt detailliert Kundeninterviews und Marktforschung als Kernprozess.',
      'EN 62304 setzt voraus, dass Systemanforderungen bereits vorliegen, und fordert, die Softwareanforderungen (inkl. Risikokontrollmaßnahmen) daraus abzuleiten, zu dokumentieren und zu verifizieren.',
      'EN 62304 fordert Softwareanforderungen ausschließlich für Sicherheitsklasse C.',
      'EN 62304 verzichtet bei eigenständiger Software auf eine Verifikation der Anforderungen.',
    ],
    correctIndex: 1,
    explanation:
      'Gemäß EN 62304 Kap. 5.2.1 leitet der Hersteller die Anforderungen an das Softwaresystem aus den Systemanforderungen ab, ergänzt Risikokontrollmaßnahmen und verifiziert sie auf Vollständigkeit, Widerspruchsfreiheit, Verständlichkeit, Überprüfbarkeit und Traceability.',
    normRef: 'EN 62304 Kap. 5.2.1 & 5.2.6',
    isCustom: true,
  },
  {
    id: 'q-s115-5',
    moduleId: 'm4-lebenszyklus',
    category: 'Verständnis',
    question:
      'Welches konkrete Kriterium gilt gemäß EN 62304 für den Detaillierungsgrad des Softwaredesigns in Sicherheitsklasse C?',
    options: [
      'Ein grobes Architektur-Blockdiagramm ohne Schnittstellenbeschreibung genügt.',
      'Es muss ein detailliertes Design jeder Softwareeinheit und ihrer Schnittstellen erstellt werden, sodass bei der Implementierung keine spontanen Ad-hoc-Entscheidungen mehr nötig sind.',
      'Das Design darf erst nach Abschluss des Softwaresystemtests rückwirkend aus dem Code generiert werden.',
      'Schnittstellen müssen nur zu externer Hardware, niemals zwischen Softwareeinheiten beschrieben werden.',
    ],
    correctIndex: 1,
    explanation:
      'EN 62304 Kap. 5.4 verlangt für Sicherheitsklasse C ein detailliertes Design jeder Softwareeinheit und ihrer Schnittstellen vor der Implementierung (inkl. Verifikation gegen die Architektur).',
    normRef: 'EN 62304 Kap. 5.4',
    isCustom: true,
  },
  {
    id: 'q-s115-6',
    moduleId: 'm4-lebenszyklus',
    category: 'Szenario',
    question:
      '[Szenario] Ein Team hat im Softwareentwicklungsplan strenge Namens- und Einrückungsregeln einer Codierrichtlinie pauschal als verbindliche Akzeptanzkriterien für die Unit-Verifikation festgeschrieben. Im Audit stellt sich heraus, dass mehrere Dateien geringfügige Formatabweichungen aufweisen. Was ist die sinnvollste normkonforme Konsequenz für die Prozessgestaltung?',
    options: [
      'Auf Codierrichtlinien und statische Analyse künftig komplett verzichten.',
      'Die Codierrichtlinien zweigeteilt regeln: inhaltlich-sicherheitsrelevante Regeln (z. B. Variableninitialisierung) als verbindliche Akzeptanzkriterien, rein formale Stilregeln als Empfehlungen.',
      'Alle Abweichungen aus den Review-Protokollen nachträglich löschen.',
      'Die Sicherheitsklasse der betroffenen Einheiten ohne Risikoanalyse auf Klasse A herabsetzen.',
    ],
    correctIndex: 1,
    explanation:
      'Verstöße gegen verbindliche Akzeptanzkriterien gelten im Audit als Prozessabweichung. Nach Best Practice im Rahmen von EN 62304 Kap. 5.5 sind inhaltliche Regeln (z. B. Klasse-C-Kriterien) verbindlich und formale Formatregeln als Empfehlungen einzustufen.',
    normRef: 'EN 62304 Kap. 5.5.3',
    isCustom: true,
  },
  {
    id: 'q-s115-7',
    moduleId: 'm4-lebenszyklus',
    category: 'Szenario',
    question:
      '[Szenario] Nach einer dringenden Fehlerkorrektur an einem Klasse-B-Modul soll die Software erneut freigegeben werden. Ein vollständiger manueller Softwaresystemtest würde drei Wochen dauern. Wie kann das Team den Testaufwand normkonform eingrenzen?',
    options: [
      'Gar nicht testen, wenn der Entwickler den Fix per Code-Review selbst geprüft hat.',
      'Durch eine dokumentierte Impaktanalyse ermitteln, welche Systemteile von der Änderung betroffen sind, gezielt Regressionstests auswählen und zusätzlich neue Tests für die geänderte Funktion ausführen.',
      'Nur einen einmaligen Smoke-Test durchführen und auf Regressionstests verzichten.',
      'Den Fix als Patch ausliefern, da Patches von Verifikationspflichten befreit sind.',
    ],
    correctIndex: 1,
    explanation:
      'EN 62304 (Änderungs- und Testprozess, Kap. 5.7, 6.2 & 8.2) verlangt bei Änderungen neben neuen Tests für die geänderte Funktion eine dokumentierte Impaktanalyse, um die erforderlichen Regressionstests und Risikoprüfungen fundiert festzulegen.',
    normRef: 'EN 62304 Kap. 5.7, 6.2 & 8.2',
    isCustom: true,
  },
  {
    id: 'q-s115-8',
    moduleId: 'm4-lebenszyklus',
    category: 'Verständnis',
    question:
      'Was muss im Rahmen der Softwarefreigabe (EN 62304 Kap. 5.8) mit bekannten, noch nicht behobenen Softwarefehlern geschehen?',
    options: [
      'Sie müssen aus dem Bugtracking-System entfernt werden, damit die Freigabe sauber bleibt.',
      'Sie müssen vollständig dokumentiert und im Risikomanagement bewertet werden; Fehler mit inakzeptablem Risiko müssen vor der Freigabe behoben werden.',
      'Jede noch so kleine kosmetische Anomalie verbietet rechtlich jede Softwarefreigabe.',
      'Sie werden erst im Rahmen der klinischen Studie nach Markteinführung erfasst.',
    ],
    correctIndex: 1,
    explanation:
      'Gemäß EN 62304 Kap. 5.8.2–5.8.4 sind alle bekannten verbleibenden Anomalien zu dokumentieren und risikotechnisch zu bewerten, um auszuschließen, dass sie zu inakzeptablen Risiken führen.',
    normRef: 'EN 62304 Kap. 5.8',
    isCustom: true,
  },
  {
    id: 'q-s115-9',
    moduleId: 'm4-lebenszyklus',
    category: 'Verständnis',
    question:
      'Welche Aufgabe hat das Change Control Board (CCB) bzw. ein Änderungsgremium im Software-Wartungs- und Änderungsprozess nach Freigabe?',
    options: [
      'Es ersetzt das Versionskontrollsystem für den Quellcode.',
      'Es begutachtet Problemberichte und Änderungsanträge für freigegebene Software, bewertet Dringlichkeit/Auswirkungen (inkl. anderer Feldversionen) und genehmigt kontrollierte Änderungen vor deren Umsetzung.',
      'Es führt die klinische Prüfung beim Patienten durch.',
      'Es zertifiziert das Qualitätsmanagementsystem des Herstellers alle drei Jahre.',
    ],
    correctIndex: 1,
    explanation:
      'Nach Freigabe sind Änderungen an unter Konfigurationsmanagement stehender Software nur auf Basis genehmigter Änderungsanträge zulässig (EN 62304 Kap. 6.2 & 8.2); ein CCB steuert Priorisierung, Freigabe und Versionszuordnung.',
    normRef: 'EN 62304 Kap. 6.2 & 8.2',
    isCustom: true,
  },
  {
    id: 'q-s115-10',
    moduleId: 'm4-lebenszyklus',
    category: 'Szenario',
    question:
      '[Szenario] Ein Hersteller betreibt und vermarktet legal eine bewährte Medizinprodukte-Software, die bereits vor Inkrafttreten der aktuellen EN 62304 entwickelt wurde („ältere Software“ / Legacy Software) und für die nicht alle Entwicklungsnachweise vorliegen. Welche Vorgehensweise entspricht EN 62304 + A1:2015?',
    options: [
      'Die Software muss sofort vom Markt genommen und vollständig neu programmiert werden.',
      'Feldrückmeldungen auswerten, Risikomanagement & Sicherheitsklasse durchführen, Dokumentationslücken (Gap-Analyse) identifizieren, risikomindernde Lücken geplant schließen, freigegebene Version dokumentieren und sichere Weiternutzung begründen.',
      'Da die Software bereits im Markt ist, gelten keinerlei Anforderungen an Risikomanagement oder Wartung mehr.',
      'Ältere Software darf pauschal ohne Risikoanalyse als SOUP der Sicherheitsklasse A deklariert werden.',
    ],
    correctIndex: 1,
    explanation:
      'EN 62304 A1:2015 Kap. 4.4 regelt den Umgang mit älterer Software: Auswertung von Felddaten, Risikomanagement & Klassifizierung, Gap-Analyse, risikobasiertes Schließen von Lücken sowie Dokumentation der freigegebenen Version und Begründung der sicheren Weiternutzung.',
    normRef: 'EN 62304 + A1:2015 Kap. 3.36 & 4.4',
    isCustom: true,
  },

  // === BESTEHENDE 50 PRÜFUNGSFRAGEN AUS DER INDEX.HTML (32 Grundlagen + 18 Szenario) ===
  { id: 'q-orig-1', moduleId: 'm1-regulatorik', category: 'Verständnis', question: 'Was bedeutet die sogenannte „Durchgriffswirkung“ der EU-Medizinprodukteverordnung (MDR)?', options: ['Sie gilt erst nach Umsetzung in nationales Recht.', 'Sie gilt unmittelbar in allen EU-Mitgliedstaaten.', 'Sie gilt nur für Produkte der Klasse III.', 'Sie ersetzt alle harmonisierten Normen.'], correctIndex: 1, explanation: 'EU-Verordnungen gelten im Gegensatz zu Richtlinien unmittelbar und gehen im Konfliktfall nationalem Recht vor (MDR 2017/745).', normRef: 'EU-MDR 2017/745' },
  { id: 'q-orig-2', moduleId: 'm1-regulatorik', category: 'Verständnis', question: 'Welcher Rechtsstatus gilt für harmonisierte Normen unter der EU-MDR?', options: ['Sie sind stets gesetzlich verpflichtend.', 'Sie sind freiwillig, erzeugen aber bei Einhaltung eine Konformitätsvermutung.', 'Sie dürfen nur von Behörden genutzt werden.', 'Sie ersetzen die Klinische Bewertung vollständig.'], correctIndex: 1, explanation: 'Nach dem New Approach ist die Anwendung harmonisierter Normen freiwillig, vereinfacht aber den Konformitätsnachweis erheblich.', normRef: 'EU-MDR Art. 8' },
  { id: 'q-orig-3', moduleId: 'm1-regulatorik', category: 'Verständnis', question: 'Welche Regel der EU-MDR (Anhang VIII) befasst sich speziell mit der Klassifizierung alleinstehender Software?', options: ['Regel 1', 'Regel 5', 'Regel 11', 'Regel 21'], correctIndex: 2, explanation: 'Regel 11 im Anhang VIII der MDR regelt die Klassifizierung von Software zur Diagnose, Therapie oder Überwachung.', normRef: 'EU-MDR Anhang VIII, Regel 11' },
  { id: 'q-orig-4', moduleId: 'm1-regulatorik', category: 'Verständnis', question: 'Woraus setzt sich die UDI (Unique Device Identification) zusammen?', options: ['CE-Zeichen und Seriennummer', 'UDI-DI und UDI-PI', 'ISO-Nummer und Chargennummer', 'PRRC-ID und Build-Datum'], correctIndex: 1, explanation: 'Die UDI besteht aus dem Device Identifier (UDI-DI, Modell) und dem Production Identifier (UDI-PI, z. B. Build/Release).', normRef: 'EU-MDR Art. 27' },
  { id: 'q-orig-5', moduleId: 'm1-regulatorik', category: 'Verständnis', question: 'Welche Aufgabe hat die Person gemäß Artikel 15 MDR (PRRC)?', options: ['Ausschließlich die Software zu programmieren.', 'Die Einhaltung der Regulierungsvorschriften im Unternehmen sicherzustellen.', 'Benannte Stellen zu akkreditieren.', 'Patienten direkt zu therapieren.'], correctIndex: 1, explanation: 'Die PRRC überwacht u. a. Produktprüfung vor Freigabe, Technische Dokumentation, PMS und Berichtspflichten.', normRef: 'EU-MDR Art. 15' },
  { id: 'q-orig-6', moduleId: 'm1-regulatorik', category: 'Verständnis', question: 'Welche Behörde ist in der Schweiz für die Marktüberwachung von Medizinprodukten zuständig?', options: ['BfArM', 'FDA', 'Swissmedic', 'EMA'], correctIndex: 2, explanation: 'In der Schweiz überwacht Swissmedic die Einhaltung der Medizinprodukteverordnung (MepV).', normRef: 'MepV · Swissmedic' },

  { id: 'q-orig-7', moduleId: 'm2-qms', category: 'Verständnis', question: 'Welche drei Ebenen bilden typischerweise die Dokumentationspyramide nach ISO 13485?', options: ['Code, Tests, Logs', 'QM-Handbuch, Verfahrensanweisungen (SOPs), Arbeitsanweisungen/Formulare', 'MDR, MPDG, MepV', 'Lastenheft, Pflichtenheft, Git-Log'], correctIndex: 1, explanation: 'Oben steht das QMH, darunter die dokumentierten Verfahren (SOPs) und an der Basis spezifische Anweisungen und Nachweise.', normRef: 'EN ISO 13485 Kap. 4.2' },
  { id: 'q-orig-8', moduleId: 'm2-qms', category: 'Verständnis', question: 'Was unterscheidet eine Aufzeichnung (Record) von einem Vorgabedokument?', options: ['Aufzeichnungen werden täglich neu versioniert.', 'Aufzeichnungen dienen als Nachweis erbrachter Ergebnisse und werden nicht nachträglich verändert.', 'Vorgabedokumente müssen nicht freigegeben werden.', 'Aufzeichnungen enthalten nur Programmcode.'], correctIndex: 1, explanation: 'Testprotokolle oder Auditberichte sind Aufzeichnungen; SOPs und Arbeitsanweisungen sind Vorgabedokumente (ISO 13485).', normRef: 'EN ISO 13485 Kap. 4.2.4–4.2.5' },
  { id: 'q-orig-9', moduleId: 'm2-qms', category: 'Verständnis', question: 'Wozu dient ein internes Audit nach ISO 13485?', options: ['Zur Bewertung der Gehaltsstruktur.', 'Zur Überprüfung, ob das QM-System normen- und vorgabenkonform umgesetzt wird.', 'Zur direkten Vergabe des CE-Zeichens.', 'Zur Ersetzung von Unit-Tests.'], correctIndex: 1, explanation: 'Interne Audits prüfen die gelebte Praxis gegen das QM-Handbuch und die ISO 13485; Ergebnisse fließen in die Managementbewertung ein.', normRef: 'EN ISO 13485 Kap. 8.2.4' },
  { id: 'q-orig-10', moduleId: 'm2-qms', category: 'Verständnis', question: 'Wie unterscheidet sich die ISO 13485 von der ISO 9001 im Bereich Verbesserung?', options: ['ISO 13485 fordert keine Korrekturmaßnahmen.', 'ISO 13485 fokussiert auf die Aufrechterhaltung der Eignung und Wirksamkeit (Sicherheit), nicht primär auf ständige Steigerung der Kundenzufriedenheit.', 'ISO 9001 kennt keine Audits.', 'ISO 13485 ist nur für Hardware gültig.'], correctIndex: 1, explanation: 'Regulatorische Anforderungen im Medizinbereich zielen vor allem auf Patientensicherheit und Risikominimierung ab.', normRef: 'EN ISO 13485 Kap. 8.5' },
  { id: 'q-orig-11', moduleId: 'm2-qms', category: 'Verständnis', question: 'Was gilt für Software-Werkzeuge, die in einem ISO-13485-Prozess zur Qualitätssicherung genutzt werden?', options: ['Sie müssen nur bei Open Source geprüft werden.', 'Sie gelten als Prozessmittel und müssen vor dem Einsatz für ihren Zweck validiert werden.', 'Sie dürfen keine Versionsnummer haben.', 'Sie sind von jeder Dokumentation befreit.'], correctIndex: 1, explanation: 'Automatisierte Test- oder Metrik-Tools müssen vor dem ersten Einsatz geeignet und nachweislich validiert sein.', normRef: 'EN ISO 13485 Kap. 4.1.6 & 7.6' },

  { id: 'q-orig-12', moduleId: 'm3-risiko', category: 'Verständnis', question: 'Wie definiert die ISO 14971 den Begriff „Risiko“?', options: ['Alle Kosten eines Projekts.', 'Kombination aus Wahrscheinlichkeit des Auftretens eines Schadens und Schweregrad dieses Schadens.', 'Anzahl der offenen Jira-Tickets.', 'Nur die Wahrscheinlichkeit eines Softwarefehlers.'], correctIndex: 1, explanation: 'Risiko = Kombination aus Eintrittswahrscheinlichkeit (P1 × P2) und Schweregrad des möglichen Schadens.', normRef: 'EN ISO 14971 Kap. 3' },
  { id: 'q-orig-13', moduleId: 'm3-risiko', category: 'Verständnis', question: 'Was ist eine „Gefährdung“ (Hazard) im Sinne der ISO 14971?', options: ['Eine potenzielle Schadensquelle.', 'Der bereits eingetretene Schaden.', 'Ein fehlender Kommentar im Code.', 'Eine verspätete Lieferung.'], correctIndex: 0, explanation: 'Erst wenn Personen einer Gefährdung ausgesetzt sind, entsteht eine Gefährdungssituation.', normRef: 'EN ISO 14971 Kap. 3' },
  { id: 'q-orig-14', moduleId: 'm3-risiko', category: 'Verständnis', question: 'Welche Reihenfolge gilt bei der Risikobeherrschung?', options: ['1. Hinweis, 2. Schutzmaßnahme, 3. Design', '1. Inhärent sicheres Design, 2. Schutzmaßnahmen, 3. Information über Restrisiken', '1. Schutzmaßnahme, 2. Hinweis, 3. Design', 'Alle drei sind beliebig austauschbar.'], correctIndex: 1, explanation: 'Reihenfolge nach Anhang I MDR und ISO 14971: erst Design, dann Schutzmaßnahmen, zuletzt Benutzerinformation.', normRef: 'EN ISO 14971 Kap. 7.1' },
  { id: 'q-orig-15', moduleId: 'm3-risiko', category: 'Verständnis', question: 'Welches Risikoanalyseverfahren arbeitet deduktiv „top-down“ mit logischen UND/ODER-Verknüpfungen?', options: ['FMEA', 'PHA', 'FTA (Fehlerbaumanalyse)', 'Scrum-Retrospektive'], correctIndex: 2, explanation: 'Die Fault Tree Analysis (FTA) startet bei einem Top-Ereignis (Gefährdung) und sucht deduktiv die Ursachen.', normRef: 'ISO/TR 24971' },
  { id: 'q-orig-16', moduleId: 'm3-risiko', category: 'Verständnis', question: 'Welches Verfahren arbeitet induktiv „bottom-up“, ausgehend von einzelnen Komponenten oder Fehlern?', options: ['FTA', 'FMEA', 'PHA', 'Usability-Test'], correctIndex: 1, explanation: 'Die FMEA (Fehlermöglichkeits- und -einflussanalyse) verfolgt Fehlerwirkungen ausgehend von der Komponente bis zum System.', normRef: 'ISO/TR 24971' },
  { id: 'q-orig-17', moduleId: 'm3-risiko', category: 'Verständnis', question: 'Dürfen wirtschaftliche Gründe allein dazu führen, auf eine notwendige Risikominimierung zu verzichten?', options: ['Ja, ab 10.000 € Kosten.', 'Ja, in der Klasse I.', 'Nein, ökonomische Erwägungen allein reichen nicht aus.', 'Nur mit Zustimmung des Vertriebs.'], correctIndex: 2, explanation: 'Seit ISO 14971:2012 (Anhang ZA) müssen Risiken so weit wie möglich reduziert werden, unabhängig von reinen Kostenargumenten.', normRef: 'EN ISO 14971' },

  { id: 'q-orig-18', moduleId: 'm4-lebenszyklus', category: 'Verständnis', question: 'Welche drei Sicherheitsklassen definiert die IEC 62304?', options: ['I, II, III', 'A, B, C', 'Low, Medium, High', '1, 2, 3'], correctIndex: 1, explanation: 'Klasse A (kein Schaden), Klasse B (nicht schwerer Schaden), Klasse C (Tod oder schwerer Schaden).', normRef: 'EN 62304 Kap. 4.3' },
  { id: 'q-orig-19', moduleId: 'm4-lebenszyklus', category: 'Verständnis', question: 'Wofür steht die Abkürzung SOUP in der IEC 62304?', options: ['System of Unified Protocols', 'Software of Unknown Provenance', 'Standard Operating Usability Process', 'Secure Open Update Pipeline'], correctIndex: 1, explanation: 'SOUP bezeichnet Software unbekannter Herkunft (z. B. Drittbibliotheken, OS), deren Entwicklungsprozess der Hersteller nicht kontrolliert.', normRef: 'EN 62304 Kap. 3.29' },
  { id: 'q-orig-20', moduleId: 'm4-lebenszyklus', category: 'Verständnis', question: 'Wodurch darf die Sicherheitsklasse eines Softwaresystems nach IEC 62304 reduziert werden?', options: ['Durch einen Hinweis in der Bedienungsanleitung.', 'Durch Risikokontrollmaßnahmen außerhalb der Software (z. B. Hardware-Watchdog).', 'Durch höhere Testabdeckung allein.', 'Durch Umbenennung des Moduls.'], correctIndex: 1, explanation: 'Eine Herabstufung erfordert wirksame, unabhängige Maßnahmen außerhalb der Software.', normRef: 'EN 62304 + A1:2015 Kap. 4.3' },
  { id: 'q-orig-21', moduleId: 'm4-lebenszyklus', category: 'Verständnis', question: 'Was beschreibt die Verifikation im Softwareentwicklungsprozess?', options: ['Ob das Produkt die Kundenbedürfnisse in der Praxis erfüllt.', 'Ob das Ergebnis die definierten Anforderungen/Spezifikationen erfüllt.', 'Ob der Preis marktgerecht ist.', 'Ob die Marketing-Website online ist.'], correctIndex: 1, explanation: 'Verifikation = „Haben wir das Produkt richtig gebaut?“ (Soll-Ist-Abgleich gegen Anforderungen).', normRef: 'EN 62304' },
  { id: 'q-orig-22', moduleId: 'm4-lebenszyklus', category: 'Verständnis', question: 'Was ist explizit NICHT im Anwendungsbereich der IEC 62304 enthalten?', options: ['Software-Konfigurationsmanagement', 'Software-Wartung', 'Validierung und abschließende Freigabe des gesamten Medizinproduktes', 'Software-Problemlösung'], correctIndex: 2, explanation: 'Die Gesamtprodukt-Validierung liegt außerhalb der IEC 62304 (z. B. in ISO 13485 / MDR).', normRef: 'EN 62304 Kap. 1.1' },
  { id: 'q-orig-23', moduleId: 'm4-lebenszyklus', category: 'Verständnis', question: 'Was versteht man unter Traceability (Rückverfolgbarkeit)?', options: ['Tracking von Website-Besuchern.', 'Durchgängige Verknüpfung von Anforderungen, Risikoanalyse, Architektur, Code und Tests.', 'Verschlüsselung von Datenbanken.', 'Automatisches Ausloggen von Nutzern.'], correctIndex: 1, explanation: 'Traceability weist nach, dass jede Anforderung und Risikomaßnahme umgesetzt und getestet wurde.', normRef: 'EN 62304 Kap. 5.1, 5.2, 5.7' },

  { id: 'q-orig-24', moduleId: 'm5-usability', category: 'Verständnis', question: 'Worauf konzentriert sich die IEC 62366-1 bei der Gebrauchstauglichkeit?', options: ['Auf modernes Farbdesign und Animationen.', 'Auf sicherheitsrelevante Aspekte der Benutzungsschnittstelle und Vermeidung von Benutzungsfehlern.', 'Auf möglichst viele Funktionen pro Bildschirm.', 'Auf die Datenbank-Performance.'], correctIndex: 1, explanation: 'IEC 62366-1 ist eng mit der ISO 14971 verknüpft und adressiert primär Sicherheit bei bestimmungsgemäßem Gebrauch.', normRef: 'EN 62366-1' },
  { id: 'q-orig-25', moduleId: 'm5-usability', category: 'Verständnis', question: 'Was ist der Zweck einer formativen Evaluation?', options: ['Abschließender Validierungsnachweis für die Zulassung.', 'Entwicklungsbegleitende Prüfung (z. B. mit Prototypen), um Schwächen früh zu erkennen und zu verbessern.', 'Verwaltung von Software-Lizenzen.', 'Dokumentation von Server-Ausfällen.'], correctIndex: 1, explanation: 'Formative Evaluation = lernen und verbessern während der Entwicklung.', normRef: 'EN 62366-1 Kap. 5.8' },
  { id: 'q-orig-26', moduleId: 'm5-usability', category: 'Verständnis', question: 'Was beschreibt eine summative Evaluation nach IEC 62366-1?', options: ['Ein lockeres Brainstorming.', 'Die abschließende Validierung der Gebrauchstauglichkeit mit repräsentativen Anwendern unter realistischen Bedingungen.', 'Die Code-Review durch Entwickler.', 'Die Kostenkalkulation.'], correctIndex: 1, explanation: 'Die summative Evaluation belegt, dass das fertige Produkt sicher bedient werden kann.', normRef: 'EN 62366-1 Kap. 5.9' },
  { id: 'q-orig-27', moduleId: 'm5-usability', category: 'Verständnis', question: 'Was gehört in die Gebrauchstauglichkeitsakte (Usability Engineering File)?', options: ['Nur der Quellcode des Frontends.', 'Nutzungsspezifikation, identifizierte Gefährdungen, Spezifikation der Schnittstelle sowie Evaluationsberichte.', 'Gehaltslisten der Tester.', 'Server-Rechnungen.'], correctIndex: 1, explanation: 'Sie dokumentiert den gesamten gebrauchstauglichkeitsorientierten Entwicklungsprozess.', normRef: 'EN 62366-1 Kap. 4.2' },

  { id: 'q-orig-28', moduleId: 'm6-medinfo', category: 'Verständnis', question: 'Wofür wird der Standard HL7 FHIR primär eingesetzt?', options: ['Zum Austausch medizinischer Bilddaten.', 'Zum modernen Austausch strukturierter Gesundheitsdaten über RESTful-APIs und JSON/XML.', 'Zur Verschlüsselung von Festplatten.', 'Zur Kodierung von Todesursachen.'], correctIndex: 1, explanation: 'FHIR (Fast Healthcare Interoperability Resources) ist der moderne Interoperabilitätsstandard für klinische Ressourcen.', normRef: 'HL7 FHIR' },
  { id: 'q-orig-29', moduleId: 'm6-medinfo', category: 'Verständnis', question: 'Welcher Standard ist weltweit etabliert für die Speicherung und Übertragung medizinischer Bilddaten (CT, MRT)?', options: ['LOINC', 'DICOM', 'ICD-10', 'STRIDE'], correctIndex: 1, explanation: 'DICOM umfasst Dateiformat (inkl. Metadaten) und Netzwerkprotokoll für medizinische Bildgebung.', normRef: 'DICOM' },

  { id: 'q-orig-30', moduleId: 'm7-security', category: 'Verständnis', question: 'Wofür steht die CIA-Triade in der IT-Sicherheit?', options: ['Code, Integration, Audit', 'Confidentiality (Vertraulichkeit), Integrity (Integrität), Availability (Verfügbarkeit)', 'Client, Interface, API', 'Cloud, Identity, Access'], correctIndex: 1, explanation: 'Die drei klassischen Schutzziele der Informationssicherheit.', normRef: 'MDCG 2019-16' },
  { id: 'q-orig-31', moduleId: 'm7-security', category: 'Verständnis', question: 'Welches Schutzziel ist verletzt, wenn ein Angreifer Messwerte auf dem Übertragungsweg unbemerkt verändert?', options: ['Verfügbarkeit', 'Integrität', 'Benutzerfreundlichkeit', 'Interoperabilität'], correctIndex: 1, explanation: 'Integrität bedeutet Schutz vor unbefugter oder unbemerkter Manipulation von Daten.', normRef: 'MDCG 2019-16' },
  { id: 'q-orig-32', moduleId: 'm7-security', category: 'Verständnis', question: 'Was ist eine SBOM (Software Bill of Materials)?', options: ['Eine Rechnung für Software-Lizenzen.', 'Ein vollständiges Bestandsverzeichnis aller Softwarekomponenten inkl. Open-Source-/SOUP-Bibliotheken und Versionen.', 'Ein Benutzerhandbuch.', 'Ein Prüfprotokoll für Hardware.'], correctIndex: 1, explanation: 'Eine SBOM ermöglicht schnelles Reagieren auf neu entdeckte Sicherheitslücken (CVEs) in Drittkomponenten.', normRef: 'MDCG 2019-16' },

  // Bestehende 18 Szenario-Fragen
  { id: 'q-orig-33', moduleId: 'm1-regulatorik', category: 'Szenario', question: '[Szenario] Ein Startup entwickelt eine App, die Hautfotos analysiert und dem Arzt einen Malignitäts-Score als Diagnosehilfe liefert. Wie ist die Software nach MDR Regel 11 wahrscheinlich mindestens einzustufen?', options: ['Kein Medizinprodukt', 'Klasse I', 'Klasse IIa (oder höher, z. B. IIb/III je nach Schwere der Auswirkung)', 'Klasse Ir'], correctIndex: 2, explanation: 'Software für diagnostische/therapeutische Entscheidungen fällt nach Regel 11 mindestens in Klasse IIa; bei Risiko schwerwiegender Folgen in IIb oder III.', normRef: 'EU-MDR Anhang VIII, Regel 11' },
  { id: 'q-orig-34', moduleId: 'm1-regulatorik', category: 'Szenario', question: '[Szenario] Ein Hersteller bringt ein reines Sicherheits-Patch (Build 2.4.1 → 2.4.2) ohne Funktions- oder Zweckbestimmungsänderung heraus. Was ändert sich bei der UDI?', options: ['Weder UDI-DI noch UDI-PI.', 'Nur die UDI-PI (Product Identifier).', 'Eine komplett neue UDI-DI muss beantragt werden.', 'Das Produkt benötigt eine neue CE-Kennnummer.'], correctIndex: 1, explanation: 'Bugfixes und Sicherheitspatches betreffen in der Regel den Build/Release und ändern nur die UDI-PI.', normRef: 'EU-MDR Anhang VI Teil C' },
  { id: 'q-orig-35', moduleId: 'm1-regulatorik', category: 'Szenario', question: '[Szenario] Ein US-amerikanischer Hersteller möchte seine Software in der EU vermarkten. Welche Rolle ist nach MDR zwingend erforderlich?', options: ['Kein zusätzlicher Akteur.', 'Ein in der EU niedergelassener Bevollmächtigter (Authorised Representative).', 'Ein Schweizer Notar.', 'Ein eigenes Krankenhaus in der EU.'], correctIndex: 1, explanation: 'Hersteller außerhalb der EU benötigen für die Vermarktung im Unionsmarkt einen EU-Bevollmächtigten.', normRef: 'EU-MDR Art. 11' },
  { id: 'q-orig-36', moduleId: 'm2-qms', category: 'Szenario', question: '[Szenario] Im Audit fragt der Auditor nach dem Nachweis, dass ein bestimmter Release-Test vor 6 Monaten tatsächlich durchgeführt wurde. Was erwartet er?', options: ['Die aktuelle Test-SOP (Vorgabedokument).', 'Das ausgefüllte, signierte Testprotokoll (Aufzeichnung).', 'Eine mündliche Zusicherung des Projektleiters.', 'Das leere Testformular.'], correctIndex: 1, explanation: 'Aufzeichnungen sind unveränderliche Nachweise durchgeführter Aktivitäten.', normRef: 'EN ISO 13485 Kap. 4.2.5' },
  { id: 'q-orig-37', moduleId: 'm2-qms', category: 'Szenario', question: '[Szenario] Ein Entwicklungsteam führt eine neue Version seines Unit-Test-Frameworks ein. Was verlangt die ISO 13485?', options: ['Nichts, da es kein Produktbestandteil ist.', 'Eine Bewertung/Validierung des Werkzeugs vor dem produktiven Einsatz.', 'Die Entfernung aller alten Tests.', 'Eine Neuzertifizierung der gesamten Firma durch Swissmedic.'], correctIndex: 1, explanation: 'Als qualitätsrelevantes Prozesswerkzeug muss eine neue Tool-Version geeignet und geprüft sein.', normRef: 'EN ISO 13485 Kap. 4.1.6 & 7.6' },
  { id: 'q-orig-38', moduleId: 'm2-qms', category: 'Szenario', question: '[Szenario] Der QMB möchte ein internes Audit seiner eigenen Arbeit in der Dokumentenlenkung durchführen. Ist das zulässig?', options: ['Ja, weil er sich am besten auskennt.', 'Nein, ein Auditor darf seine eigene Arbeit nicht auditieren (Unabhängigkeit).', 'Ja, wenn die Geschäftsleitung Urlaub hat.', 'Nur in Klasse I.'], correctIndex: 1, explanation: 'ISO 13485 fordert Objektivität und Unabhängigkeit bei internen Audits.', normRef: 'EN ISO 13485 Kap. 8.2.4' },
  { id: 'q-orig-39', moduleId: 'm3-risiko', category: 'Szenario', question: '[Szenario] Eine Infusionspumpe könnte durch einen Softwarefehler eine Überdosis abgeben. Der Entwickler schlägt vor, in die Gebrauchsanweisung „Bitte Dosis prüfen“ zu schreiben. Reicht das?', options: ['Ja, das erfüllt die Norm vollständig.', 'Nein, da zuerst inhärentes Design und technische Schutzmaßnahmen geprüft werden müssen.', 'Ja, wenn der Text fett gedruckt ist.', 'Nur in den USA nicht.'], correctIndex: 1, explanation: 'Reine Hinweise stehen am Ende der Risikobeherrschungshierarchie und ersetzen keine technischen Schutzmaßnahmen.', normRef: 'EN ISO 14971 Kap. 7.1' },
  { id: 'q-orig-40', moduleId: 'm3-risiko', category: 'Szenario', question: '[Szenario] Eine Software berechnet ein Medikament korrekt, zeigt den Wert aber auf einem 24-Stunden-Monitor kaum lesbar an, sodass ein Arzt sich verliest. Was liegt im Sinne der ISO 14971 vor?', options: ['Kein Risiko, da die Berechnung stimmt.', 'Eine durch mangelnde Gebrauchstauglichkeit ausgelöste Gefährdungssituation.', 'Ein reines Marketingproblem.', 'Ein unvorhersehbarer Missbrauch.'], correctIndex: 1, explanation: 'Fehler in der Mensch-Maschine-Schnittstelle führen häufig zu Gefährdungssituationen – deshalb sind ISO 14971 und IEC 62366-1 eng verzahnt.', normRef: 'EN ISO 14971 · EN 62366-1' },
  { id: 'q-orig-41', moduleId: 'm3-risiko', category: 'Szenario', question: '[Szenario] Nach der Markteinführung häufen sich Anrufe an der Hotline über identische Anzeige-Verwirrungen. Wie muss der Hersteller reagieren?', options: ['Ignorieren, solange niemand geklagt hat.', 'Im Rahmen der nachgelagerten Phase (PMS) bewerten, ob die Risikoanalyse angepasst werden muss.', 'Einfach die Hotline-Nummer abschalten.', 'Bis zum nächsten Re-Zertifizierungsaudit in 3 Jahren warten.'], correctIndex: 1, explanation: 'Hotline- und Felddaten sind wichtige Informationsquellen der nachgelagerten Phase nach ISO 14971.', normRef: 'EN ISO 14971 Kap. 10' },
  { id: 'q-orig-42', moduleId: 'm4-lebenszyklus', category: 'Szenario', question: '[Szenario] Eine Softwarekomponente der Klasse C soll auf Klasse B herabgestuft werden. Ein Kollege baut dazu eine Plausibilitätsprüfung direkt in dieselbe Software ein. Ist die Reduktion zulässig?', options: ['Ja, doppelte Softwareprüfung reicht immer.', 'Nein, zur Klassenreduktion nach IEC 62304 muss die Maßnahme außerhalb der Software liegen.', 'Ja, wenn sie in einer anderen Datei steht.', 'Nur bei agiler Entwicklung.'], correctIndex: 1, explanation: 'Eine Software-Klasse wird nur durch unabhängige Maßnahmen außerhalb der Software (z. B. Hardware-Abschaltung) reduziert.', normRef: 'EN 62304 + A1:2015 Kap. 4.3' },
  { id: 'q-orig-43', moduleId: 'm4-lebenszyklus', category: 'Szenario', question: '[Szenario] Ein Team bindet eine Open-Source-Bibliothek zum PDF-Export ein, die im sicherheitskritischen Pfad liegt. Wie geht es IEC-62304-konform vor?', options: ['Ohne Dokumentation nutzen, da Open Source kostenlos ist.', 'Als SOUP erfassen, Anforderungen/Version dokumentieren, bekannte Fehler prüfen und Risiken bewerten.', 'Den Code umbenennen, damit er nicht auffällt.', 'Nur im Marketing-Material erwähnen.'], correctIndex: 1, explanation: 'Drittbibliotheken sind SOUP und unterliegen Konfigurations-, Risiko- und Anforderungsmanagement.', normRef: 'EN 62304 Kap. 5.3, 7.1.2, 8.1.2' },
  { id: 'q-orig-44', moduleId: 'm4-lebenszyklus', category: 'Szenario', question: '[Szenario] Kurz vor Release wird ein „kleiner Bugfix“ in einer Klasse-B-Funktion gemacht. Was ist zwingend notwendig?', options: ['Nichts, wenn es nur eine Zeile war.', 'Auswirkungsanalyse, ggf. Anpassung von Risiko-/Testdokumenten, erneute Verifikation/Regressionstest.', 'Nur das Build-Datum ändern.', 'Den Fix unkommentiert in main pushen.'], correctIndex: 1, explanation: 'Änderungsmanagement und Regressionstests verhindern unbemerkte Seiteneffekte (IEC 62304).', normRef: 'EN 62304 Kap. 5.7 & 8.2' },
  { id: 'q-orig-45', moduleId: 'm5-usability', category: 'Szenario', question: '[Szenario] Ein Prototyp einer OP-Planungssoftware wird von zwei internen Entwicklern angeklickt und für „gut befunden“. Reicht das als summative Evaluation?', options: ['Ja, Entwickler kennen das Produkt am besten.', 'Nein, summative Evaluation erfordert repräsentative Endanwender (z. B. Ärzte/Pflege) unter realistischen Bedingungen.', 'Ja, wenn ein Protokoll geschrieben wird.', 'Nur bei Web-Apps.'], correctIndex: 1, explanation: 'Repräsentative Nutzer und realistischer Nutzungskontext sind Pflicht für eine aussagekräftige summative Evaluation.', normRef: 'EN 62366-1 Kap. 5.9' },
  { id: 'q-orig-46', moduleId: 'm5-usability', category: 'Szenario', question: '[Szenario] Während eines Usability-Tests brechen 4 von 10 Pflegekräften eine sicherheitskritische Dosis-Eingabe wegen eines unklaren Symbols ab. Was ist die richtige Konsequenz?', options: ['Das Symbol lassen und eine Schulung anbieten.', 'Die Ursache analysieren, das UI anpassen und erneut evaluieren.', 'Die 4 Testpersonen aus dem Bericht streichen.', 'Das Produkt trotzdem sofort freigeben.'], correctIndex: 1, explanation: 'Design-Anpassung (inhärente Verbesserung) hat Vorrang vor Workarounds/Schulungen.', normRef: 'EN 62366-1 · EN ISO 14971' },
  { id: 'q-orig-47', moduleId: 'm6-medinfo', category: 'Szenario', question: '[Szenario] Eine Klinik-Software überträgt einen Laborwert technisch fehlerfrei und verschlüsselt, ordnet ihn aber dem falschen Patienten zu. Auf welcher Ebene liegt das Problem?', options: ['Physische Ebene', 'Transport-Ebene', 'Semantische bzw. Kontext-Ebene (Software-/Zuordnungsfehler)', 'Stromversorgung'], correctIndex: 2, explanation: 'Daten können technisch korrekt übertragen werden, aber im falschen klinischen Kontext schwere Risiken auslösen.', normRef: 'Interoperabilität · EN ISO 14971' },
  { id: 'q-orig-48', moduleId: 'm7-security', category: 'Szenario', question: '[Szenario] In einer genutzten Open-Source-Bibliothek wird eine kritische Sicherheitslücke (CVE) gemeldet. Welches Artefakt hilft dem Hersteller am schnellsten herauszufinden, welche Produktversionen betroffen sind?', options: ['Das QM-Handbuch', 'Die SBOM (Software Bill of Materials)', 'Das Usability-Protokoll', 'Die CE-Konformitätserklärung'], correctIndex: 1, explanation: 'Die SBOM liefert sofortigen Überblick über alle enthaltenen Drittkomponenten und deren exakte Versionen.', normRef: 'MDCG 2019-16' },
  { id: 'q-orig-49', moduleId: 'm7-security', category: 'Szenario', question: '[Szenario] Ein Arzt teilt sich in der Notaufnahme einen Login mit zwei Kollegen, um Zeit zu sparen. Welches IT-Sicherheitsprinzip wird primär verletzt?', options: ['Zurechenbarkeit / Authentifizierung & Autorisierung (Audit-Log verliert Aussagekraft)', 'DICOM-Kompatibilität', 'Interoperabilität', 'Verfügbarkeit'], correctIndex: 0, explanation: 'Gemeinsame Accounts verhindern eindeutige Nachvollziehbarkeit (Non-Repudiation/Audit-Log) im Schadensfall.', normRef: 'MDCG 2019-16' },
  { id: 'q-orig-50', moduleId: 'm7-security', category: 'Szenario', question: '[Szenario] Ein Hersteller nutzt zur Bedrohungsanalyse das STRIDE-Modell. Welcher Begriff steht darin für das Leugnen durchgeführter Aktionen?', options: ['Spoofing', 'Tampering', 'Repudiation', 'Elevation of Privilege'], correctIndex: 2, explanation: 'Repudiation = Abstreitbarkeit/Leugnen; Gegenmaßnahme sind u. a. manipulationssichere Audit-Logs.', normRef: 'STRIDE · MDCG 2019-16' },
];
