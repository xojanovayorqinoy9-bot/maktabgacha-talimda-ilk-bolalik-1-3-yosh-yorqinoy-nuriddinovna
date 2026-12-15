export type Language = 'uz' | 'ru' | 'en';

export type LocalizedText = {
  uz: string;
  ru: string;
  en: string;
};

export type SphereType = 'cognitive' | 'personal' | 'emotional';

export type BloomLevel = 'analyze' | 'evaluate' | 'create';

export type SourceKind = 'book' | 'article' | 'thesis';

export interface LectureSlide {
  id: string;
  index: string;
  sphere?: SphereType | 'synthesis';
  title: LocalizedText;
  summary: LocalizedText;
  keyPoints: LocalizedText[];
  theoristQuote: {
    author: string;
    year: string;
    quote: LocalizedText;
  };
  projectorNote: LocalizedText;
}

export interface LessonExample {
  title: LocalizedText;
  age: string;
  detail: LocalizedText;
}

export interface CommonMistake {
  myth: LocalizedText;
  correction: LocalizedText;
}

export interface SituationalPrompt {
  id: string;
  situation: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface LessonGuide {
  realLifeHook: LocalizedText;
  simpleExplanation: LocalizedText;
  examples: LessonExample[];
  commonMistakes: CommonMistake[];
  shortSummary: LocalizedText;
  interactiveTasks: SituationalPrompt[];
}

export interface PracticeSortItem {
  id: string;
  statement: LocalizedText;
  isTrue: boolean;
  explanation: LocalizedText;
}

export interface CaseStudy {
  id: string;
  code: string;
  bloomLevel: BloomLevel;
  sphere: SphereType | 'synthesis';
  title: LocalizedText;
  scenario: LocalizedText;
  analysisQuestions: LocalizedText[];
  evaluationCriteria: LocalizedText[];
  expertGuideline: LocalizedText;
}

export interface BibliographyItem {
  id: string;
  kind: SourceKind;
  author: string;
  year: string;
  title: LocalizedText;
  publisher: string;
  annotation: LocalizedText;
  keyThesis: LocalizedText;
  topicId: string;
  isCustom?: boolean;
}

export interface QuizQuestion {
  id: string;
  topicId?: string;
  bloomLevel: BloomLevel;
  sphere: SphereType | 'synthesis';
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
  isCustom?: boolean;
}

export interface PsychTestOption {
  label: LocalizedText;
  axis: 'scaffolding' | 'attunement' | 'autonomy' | 'crisis';
  weight: number;
}

export interface PsychTestQuestion {
  id: string;
  situation: LocalizedText;
  options: PsychTestOption[];
}

export interface TopicStation {
  id: string;
  slug: string;
  number: string;
  ageRange: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  learningOutcomes: LocalizedText[];
  xpReward: number;
  estimatedMinutes: number;
  lessonGuide: LessonGuide;
  practiceStatements: PracticeSortItem[];
  slides: LectureSlide[];
  cases: CaseStudy[];
}

export interface SavedReview {
  id: string;
  sourceId: string;
  sourceTitle: string;
  relevance: string;
  methodology: string;
  critique: string;
  conclusion: string;
  updatedAt: string;
}

export interface GameScore {
  gameId: string;
  bestScore: number;
  attempts: number;
  lastPlayedAt: string;
}

export interface PsychProfileResult {
  scaffolding: number;
  attunement: number;
  autonomy: number;
  crisis: number;
  completedAt: string;
}

export interface StudentProgress {
  xp: number;
  completedSlides: Record<string, string[]>;
  quizScores: Record<string, { score: number; total: number; stars: number; completedAt: string }>;
  caseResponses: Record<string, string>;
  reviews: SavedReview[];
  psychProfile: PsychProfileResult | null;
  gameScores: Record<string, GameScore>;
  customSources: BibliographyItem[];
  customQuestions: QuizQuestion[];
}

export interface MistakeRecord {
  question: string;
  chosen: string;
  correct: string;
  explanation: string;
  actor?: string;
}
