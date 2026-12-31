import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const CPMS_SYSTEM_INSTRUCTION = `Du bist ein erfahrener Fachtrainer für medizinische Software und prüfungsrelevante Regulatorik.
Deine Aufgabe ist es, Lernmaterialien auf Prüfungsniveau für die Zertifizierungsprüfung „Certified Professional for Medical Software – Foundation Level (CPMS-FL)“ nach dem aktuellen ICPMSB-Lehrplan (Version 3.0) zu erstellen.

Strikte Fach- und Stilregeln:
- Antworte ausschließlich klar, strukturiert und auf Deutsch.
- Verweise NICHT auf Buchtitel oder Autoren, sondern arbeite rein fachlich und normenbezogen (z. B. EU-MDR 2017/745, IVDR 2017/746, MepV/Swissmedic, 21 CFR, EN ISO 13485:2016, EN ISO 14971:2019, EN 62304 + A1:2015, EN 62366-1, HL7 FHIR, DICOM, ICD-10, SNOMED CT, LOINC, MDCG 2019-16, IEC 81001-5-1).
- Erstelle auf Basis des bereitgestellten Auszugs oder Themas:
  1. Eine kompakte Zusammenfassung der wichtigsten prüfungsrelevanten Konzepte und Merksätze pro Abschnitt (3 bis 5 Abschnitte).
  2. Genau 10 neue Lernkarten (Vorderseite: prägnante Frage oder Begriff, Rückseite: präzise Antwort, plus separates Praxisbeispiel oder Eselsbrücke sowie Normen-Bezug).
  3. Genau 10 anspruchsvolle Multiple-Choice-Prüfungsfragen (ausgewogene Mischung aus "Verständnis" und "Szenario"):
     - Jede Frage hat genau 4 Antwortoptionen (Index 0 bis 3 entsprechend A bis D).
     - Genau eine Option ist eindeutig richtig (correctIndex: 0, 1, 2 oder 3).
     - Vermeide offensichtliche Fangfragen ohne Fachsubstanz; Distraktoren sollen realistisch und prüfungsnah sein.
     - Liefere eine kurze, präzise Begründung mit konkretem Normen-Bezug.
- Falls ein Dokumenten-Auszug übergeben wird, stütze dich primär auf dessen Inhalte und verknüpfe sie sauber mit dem ICPMSB-Lehrplan v3.0.`;

const STUDY_PACK_SCHEMA = {
  type: 'object',
  properties: {
    packTitle: {
      type: 'string',
      description: 'Prägnanter Titel des generierten Kapitels oder Lernpakets auf Deutsch.',
    },
    summarySections: {
      type: 'array',
      description: '3 bis 5 strukturierte Abschnitte mit prüfungsrelevanten Kernaussagen und Merksätzen.',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          normRef: { type: 'string' },
          keyPoints: {
            type: 'array',
            items: { type: 'string' },
          },
          merksatz: { type: 'string' },
        },
        required: ['title', 'normRef', 'keyPoints', 'merksatz'],
      },
    },
    flashcards: {
      type: 'array',
      description: 'Genau 10 Lernkarten auf CPMS-FL-Prüfungsniveau.',
      items: {
        type: 'object',
        properties: {
          front: { type: 'string' },
          back: { type: 'string' },
          exampleOrMnemonic: { type: 'string' },
          normRef: { type: 'string' },
        },
        required: ['front', 'back', 'exampleOrMnemonic', 'normRef'],
      },
    },
    questions: {
      type: 'array',
      description: 'Genau 10 anspruchsvolle Multiple-Choice-Prüfungsfragen (Verständnis und Szenario).',
      items: {
        type: 'object',
        properties: {
          category: {
            type: 'string',
            enum: ['Verständnis', 'Szenario'],
          },
          question: { type: 'string' },
          options: {
            type: 'array',
            items: { type: 'string' },
            minItems: 4,
            maxItems: 4,
          },
          correctIndex: {
            type: 'integer',
            minimum: 0,
            maximum: 3,
          },
          explanation: { type: 'string' },
          normRef: { type: 'string' },
        },
        required: ['category', 'question', 'options', 'correctIndex', 'explanation', 'normRef'],
      },
    },
  },
  required: ['packTitle', 'summarySections', 'flashcards', 'questions'],
};

interface GeneratePackBody {
  documentText?: string;
  fileData?: string;
  fileMimeType?: string;
  fileName?: string;
  targetModuleId?: string;
  targetModuleTitle?: string;
  focusHint?: string;
}

function formatGeminiError(error: unknown): { status: number; message: string } {
  const errObj = error as { status?: number; message?: string; code?: string };
  const rawMessage = errObj?.message || 'Unbekannter Fehler bei der Generierung.';
  const status = typeof errObj?.status === 'number' ? errObj.status : 500;

  if (status === 403 || rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('PERMISSION_DENIED')) {
    return {
      status: 403,
      message:
        'Der Gemini API-Schlüssel ist ungültig oder nicht konfiguriert. Bitte prüfen Sie die Konfiguration in den Einstellungen (Secrets).',
    };
  }
  if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message:
        'Das Anfragekontingent der Gemini API ist vorübergehend erschöpft. Bitte versuchen Sie es in Kürze erneut.',
    };
  }
  return {
    status: status >= 400 && status < 600 ? status : 500,
    message: `Fehler bei der KI-Generierung: ${rawMessage}`,
  };
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '25mb' }));

  app.post('/api/generate-study-pack', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error:
            'GEMINI_API_KEY ist auf dem Server nicht gesetzt. Bitte konfigurieren Sie den Schlüssel im Secrets-Panel.',
        });
      }

      const body = (req.body || {}) as GeneratePackBody;
      const documentText = (body.documentText || '').trim();
      const fileData = (body.fileData || '').trim();
      const fileMimeType = (body.fileMimeType || '').trim();
      const fileName = (body.fileName || '').trim();
      const targetModuleId = (body.targetModuleId || 'm4-lebenszyklus').trim();
      const targetModuleTitle = (body.targetModuleTitle || 'Allgemein / CPMS-FL v3.0').trim();
      const focusHint = (body.focusHint || '').trim();

      if (!documentText && !fileData) {
        return res.status(400).json({
          error:
            'Bitte laden Sie ein Dokument (PDF/TXT/MD) hoch oder fügen Sie einen Kapitel-Auszug als Text ein.',
        });
      }

      const promptLines = [
        `Zielmodul im CPMS-FL-Lehrplan v3.0: ${targetModuleTitle} (${targetModuleId}).`,
        focusHint ? `Besonderer Schwerpunkt / Abschnittshinweis: ${focusHint}` : '',
        'Erstelle auf Basis des bereitgestellten Inhalts exakt:',
        '1. Eine kompakte Zusammenfassung der wichtigsten prüfungsrelevanten Konzepte und Merksätze pro Abschnitt (3–5 Abschnitte).',
        '2. Genau 10 neue Lernkarten (Vorderseite: Frage/Begriff, Rückseite: präzise Antwort + Praxisbeispiel/Eselsbrücke + Normen-Bezug).',
        '3. Genau 10 anspruchsvolle Multiple-Choice-Prüfungsfragen (Mischung aus Verständnis und Anwendungs-Szenario, genau 4 Antwortoptionen A–D ohne vorangestellte Buchstaben wie "A) ", genau eine richtige Antwort, kurze präzise Begründung mit Normen-Bezug).',
        documentText ? `\n--- EINGEFÜGTER KAPITEL-AUSZUG ---\n${documentText.slice(0, 80000)}` : '',
      ].filter(Boolean);

      const promptText = promptLines.join('\n');

      type ContentBlock =
        | { type: 'text'; text: string }
        | { type: 'document'; mime_type: string; data: string }
        | { type: 'image'; mime_type: string; data: string };

      const inputBlocks: ContentBlock[] = [];

      if (fileData && fileMimeType) {
        const cleanBase64 = fileData.includes(',') ? fileData.split(',')[1] : fileData;
        if (fileMimeType === 'application/pdf') {
          inputBlocks.push({
            type: 'document',
            mime_type: 'application/pdf',
            data: cleanBase64,
          });
        } else if (fileMimeType.startsWith('image/')) {
          inputBlocks.push({
            type: 'image',
            mime_type: fileMimeType,
            data: cleanBase64,
          });
        } else {
          const decodedText = Buffer.from(cleanBase64, 'base64').toString('utf-8').slice(0, 80000);
          inputBlocks.push({
            type: 'text',
            text: `Inhalt der hochgeladenen Datei (${fileName || 'Dokument'}):\n${decodedText}`,
          });
        }
      }

      inputBlocks.push({
        type: 'text',
        text: promptText,
      });

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: CPMS_SYSTEM_INSTRUCTION,
        input: inputBlocks.length === 1 && inputBlocks[0].type === 'text' ? inputBlocks[0].text : inputBlocks,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: STUDY_PACK_SCHEMA,
        },
      });

      const rawJson = interaction.output_text?.trim();
      if (!rawJson) {
        return res.status(502).json({
          error: 'Die KI hat keine verwertbare JSON-Antwort zurückgegeben. Bitte versuchen Sie es erneut.',
        });
      }

      const parsed = JSON.parse(rawJson) as {
        packTitle: string;
        summarySections: Array<{
          title: string;
          normRef: string;
          keyPoints: string[];
          merksatz: string;
        }>;
        flashcards: Array<{
          front: string;
          back: string;
          exampleOrMnemonic: string;
          normRef: string;
        }>;
        questions: Array<{
          category: 'Verständnis' | 'Szenario';
          question: string;
          options: string[];
          correctIndex: number;
          explanation: string;
          normRef: string;
        }>;
      };

      const stamp = Date.now().toString(36);

      const normalizedPack = {
        packTitle: parsed.packTitle || `Lernpaket ${fileName || targetModuleTitle}`,
        targetModuleId,
        summarySections: (parsed.summarySections || []).map((sec, idx) => ({
          id: `custom-sec-${stamp}-${idx + 1}`,
          title: sec.title,
          normRef: sec.normRef || 'ICPMSB v3.0',
          keyPoints: Array.isArray(sec.keyPoints) ? sec.keyPoints : [],
          merksatz: sec.merksatz || '',
        })),
        flashcards: (parsed.flashcards || []).map((card, idx) => ({
          id: `custom-fc-${stamp}-${idx + 1}`,
          moduleId: targetModuleId,
          front: card.front,
          back: card.back,
          exampleOrMnemonic: card.exampleOrMnemonic || '',
          normRef: card.normRef || 'ICPMSB v3.0',
          isCustom: true,
        })),
        questions: (parsed.questions || []).map((q, idx) => {
          const opts = Array.isArray(q.options) ? q.options.slice(0, 4) : [];
          while (opts.length < 4) opts.push('Keine Angabe');
          const safeIndex = Math.min(3, Math.max(0, Number(q.correctIndex) || 0)) as 0 | 1 | 2 | 3;
          return {
            id: `custom-q-${stamp}-${idx + 1}`,
            moduleId: targetModuleId,
            category: q.category === 'Szenario' ? 'Szenario' : 'Verständnis',
            question: q.question,
            options: opts as [string, string, string, string],
            correctIndex: safeIndex,
            explanation: q.explanation || '',
            normRef: q.normRef || 'ICPMSB v3.0',
            isCustom: true,
          };
        }),
      };

      return res.json(normalizedPack);
    } catch (error) {
      const formatted = formatGeminiError(error);
      return res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CPMS-FL Prüfungstrainer server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
