export type ModuleId =
  | 'm1-regulatorik'
  | 'm2-qms'
  | 'm3-risiko'
  | 'm4-lebenszyklus'
  | 'm5-usability'
  | 'm6-medinfo'
  | 'm7-security'
  | string;

export interface SummarySection {
  id: string;
  title: string;
  normRef: string;
  keyPoints: string[];
  merksatz: string;
}

export interface StudyModule {
  id: ModuleId;
  number: string;
  shortTitle: string;
  title: string;
  primaryNorms: string;
  overview: string;
  sections: SummarySection[];
  isCustom?: boolean;
}

export interface Flashcard {
  id: string;
  moduleId: ModuleId;
  front: string;
  back: string;
  exampleOrMnemonic: string;
  normRef: string;
  isCustom?: boolean;
}

export type QuestionCategory = 'Verständnis' | 'Szenario';

export interface ExamQuestion {
  id: string;
  moduleId: ModuleId;
  category: QuestionCategory;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  normRef: string;
  isCustom?: boolean;
}

export type CardMastery = 'unseen' | 'review' | 'known';

export interface StudyProgress {
  cardStatus: Record<string, CardMastery>;
  answeredQuestions: Record<
    string,
    {
      selectedIndex: number;
      correct: boolean;
      timestamp: number;
    }
  >;
  completedExams: Array<{
    id: string;
    date: string;
    score: number;
    total: number;
    passed: boolean;
    durationSeconds: number;
  }>;
}

export interface GeneratedStudyPack {
  packTitle: string;
  targetModuleId: ModuleId;
  summarySections: SummarySection[];
  flashcards: Flashcard[];
  questions: ExamQuestion[];
}

export interface CpmsDataBundle {
  version: string;
  exportedAt: string;
  modules: StudyModule[];
  flashcards: Flashcard[];
  questions: ExamQuestion[];
}
