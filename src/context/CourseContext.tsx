import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import LZString from 'lz-string';
import type {
  BibliographyItem,
  Language,
  PsychProfileResult,
  QuizQuestion,
  SavedReview,
  StudentProgress,
} from '../types/course';
import { BIBLIOGRAPHY_DATABASE } from '../data/curriculum';
import { QUESTION_BANK } from '../data/questionBank';
import { UI_TRANSLATIONS } from '../i18n/translations';

const STORAGE_KEY = 'mt_early_childhood_progress_v1';
const LANG_KEY = 'mt_early_childhood_lang_v1';
const THEME_KEY = 'mt_early_childhood_theme_v1';

const DEFAULT_PROGRESS: StudentProgress = {
  xp: 0,
  completedSlides: {},
  quizScores: {},
  caseResponses: {},
  reviews: [],
  psychProfile: null,
  gameScores: {},
  customSources: [],
  customQuestions: [],
};

interface CourseContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (typeof UI_TRANSLATIONS)['uz'];
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  projectorMode: boolean;
  toggleProjectorMode: () => void;
  muted: boolean;
  toggleMute: () => void;
  progress: StudentProgress;
  allSources: BibliographyItem[];
  allQuestions: QuizQuestion[];
  getTopicQuestions: (topicId: string) => QuizQuestion[];
  sharedBannerCount: number;
  dismissSharedBanner: () => void;
  markSlideCompleted: (topicId: string, slideId: string) => void;
  saveQuizResult: (topicId: string, score: number, total: number) => void;
  saveCaseResponse: (caseId: string, text: string) => void;
  saveReview: (review: Omit<SavedReview, 'id' | 'updatedAt'>) => void;
  savePsychProfile: (profile: Omit<PsychProfileResult, 'completedAt'>) => void;
  saveGameScore: (gameId: string, score: number) => void;
  addCustomSource: (source: Omit<BibliographyItem, 'id' | 'isCustom'>) => void;
  addCustomQuestion: (q: Omit<QuizQuestion, 'id' | 'isCustom'>) => void;
  updateCustomQuestion: (id: string, q: Omit<QuizQuestion, 'id' | 'isCustom'>) => void;
  deleteCustomQuestion: (id: string) => void;
  importCustomQuestions: (questions: QuizQuestion[]) => number;
  resetProgress: () => void;
  triggerConfetti: () => void;
}

const CourseContext = createContext<CourseContextValue | null>(null);

export function CourseProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'uz' || saved === 'ru' || saved === 'en') return saved;
    } catch {
      // ignore storage errors
    }
    return 'uz';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore
    }
    return 'light';
  });

  const [projectorMode, setProjectorMode] = useState(false);
  const [muted, setMuted] = useState(false);
  const [sharedBannerCount, setSharedBannerCount] = useState(0);

  const [progress, setProgress] = useState<StudentProgress>(() => {
    let base = DEFAULT_PROGRESS;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StudentProgress>;
        base = {
          ...DEFAULT_PROGRESS,
          ...parsed,
          customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
          customSources: Array.isArray(parsed.customSources) ? parsed.customSources : [],
        };
      }
    } catch {
      // ignore
    }
    return base;
  });

  // Decode compressed lz-string shared teacher questions from URL hash or search
  useEffect(() => {
    try {
      const hash = window.location.hash;
      const queryPart = hash.includes('?') ? hash.split('?')[1] : window.location.search.slice(1);
      if (!queryPart) return;
      const params = new URLSearchParams(queryPart);
      const sharedRaw = params.get('shared');
      if (!sharedRaw) return;
      const json = LZString.decompressFromEncodedURIComponent(sharedRaw);
      if (!json) return;
      const parsed = JSON.parse(json) as { questions?: QuizQuestion[] };
      if (Array.isArray(parsed.questions) && parsed.questions.length > 0) {
        const incoming = parsed.questions.map((q) => ({ ...q, isCustom: true }));
        setProgress((prev) => {
          const existingIds = new Set(prev.customQuestions.map((cq) => cq.id));
          const merged = [...prev.customQuestions];
          let addedCount = 0;
          incoming.forEach((iq) => {
            if (!existingIds.has(iq.id)) {
              merged.unshift(iq);
              addedCount += 1;
            }
          });
          if (addedCount > 0) {
            setSharedBannerCount(addedCount);
          }
          return { ...prev, customQuestions: merged };
        });
      }
    } catch {
      // ignore malformed shared payload
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const toggleProjectorMode = useCallback(() => {
    setProjectorMode((prev) => !prev);
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((prev) => !prev);
  }, []);

  const dismissSharedBanner = useCallback(() => {
    setSharedBannerCount(0);
  }, []);

  const triggerConfetti = useCallback(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    confetti({
      particleCount: 55,
      spread: 65,
      origin: { y: 0.7 },
      colors: ['#0F5C6E', '#1E6B52', '#D97706', '#2DD4BF'],
    });
  }, []);

  const markSlideCompleted = useCallback((topicId: string, slideId: string) => {
    setProgress((prev) => {
      const existing = prev.completedSlides[topicId] ?? [];
      if (existing.includes(slideId)) return prev;
      return {
        ...prev,
        xp: prev.xp + 15,
        completedSlides: {
          ...prev.completedSlides,
          [topicId]: [...existing, slideId],
        },
      };
    });
  }, []);

  const saveQuizResult = useCallback(
    (topicId: string, score: number, total: number) => {
      const ratio = total > 0 ? score / total : 0;
      const stars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : ratio > 0 ? 1 : 0;
      setProgress((prev) => {
        const previousBest = prev.quizScores[topicId];
        const earnedBonus =
          !previousBest ? stars * 30 + score * 10 : Math.max(0, (score - previousBest.score) * 10);
        return {
          ...prev,
          xp: prev.xp + earnedBonus,
          quizScores: {
            ...prev.quizScores,
            [topicId]: {
              score: previousBest ? Math.max(previousBest.score, score) : score,
              total,
              stars: previousBest ? Math.max(previousBest.stars, stars) : stars,
              completedAt: new Date().toISOString(),
            },
          },
        };
      });
      if (ratio >= 0.6) {
        triggerConfetti();
      }
    },
    [triggerConfetti]
  );

  const saveCaseResponse = useCallback((caseId: string, text: string) => {
    setProgress((prev) => {
      const hadResponse = Boolean(prev.caseResponses[caseId]?.trim());
      const xpGain = !hadResponse && text.trim().length >= 15 ? 25 : 0;
      return {
        ...prev,
        xp: prev.xp + xpGain,
        caseResponses: {
          ...prev.caseResponses,
          [caseId]: text,
        },
      };
    });
  }, []);

  const saveReview = useCallback(
    (review: Omit<SavedReview, 'id' | 'updatedAt'>) => {
      setProgress((prev) => {
        const newReview: SavedReview = {
          ...review,
          id: `rev-${Date.now()}`,
          updatedAt: new Date().toISOString(),
        };
        return {
          ...prev,
          xp: prev.xp + 40,
          reviews: [newReview, ...prev.reviews],
        };
      });
      triggerConfetti();
    },
    [triggerConfetti]
  );

  const savePsychProfile = useCallback(
    (profile: Omit<PsychProfileResult, 'completedAt'>) => {
      setProgress((prev) => {
        const bonus = prev.psychProfile ? 10 : 50;
        return {
          ...prev,
          xp: prev.xp + bonus,
          psychProfile: {
            ...profile,
            completedAt: new Date().toISOString(),
          },
        };
      });
      triggerConfetti();
    },
    [triggerConfetti]
  );

  const saveGameScore = useCallback((gameId: string, score: number) => {
    setProgress((prev) => {
      const existing = prev.gameScores[gameId];
      const delta = existing ? Math.max(0, score - existing.bestScore) : score;
      return {
        ...prev,
        xp: prev.xp + Math.min(60, Math.max(10, Math.round(delta / 2))),
        gameScores: {
          ...prev.gameScores,
          [gameId]: {
            gameId,
            bestScore: existing ? Math.max(existing.bestScore, score) : score,
            attempts: (existing?.attempts ?? 0) + 1,
            lastPlayedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const addCustomSource = useCallback(
    (source: Omit<BibliographyItem, 'id' | 'isCustom'>) => {
      setProgress((prev) => ({
        ...prev,
        customSources: [
          {
            ...source,
            id: `custom-${Date.now()}`,
            isCustom: true,
          },
          ...prev.customSources,
        ],
      }));
    },
    []
  );

  const addCustomQuestion = useCallback(
    (q: Omit<QuizQuestion, 'id' | 'isCustom'>) => {
      setProgress((prev) => ({
        ...prev,
        customQuestions: [
          {
            ...q,
            id: `cq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            isCustom: true,
          },
          ...prev.customQuestions,
        ],
      }));
    },
    []
  );

  const updateCustomQuestion = useCallback(
    (id: string, q: Omit<QuizQuestion, 'id' | 'isCustom'>) => {
      setProgress((prev) => ({
        ...prev,
        customQuestions: prev.customQuestions.map((item) =>
          item.id === id ? { ...q, id, isCustom: true } : item
        ),
      }));
    },
    []
  );

  const deleteCustomQuestion = useCallback((id: string) => {
    setProgress((prev) => ({
      ...prev,
      customQuestions: prev.customQuestions.filter((item) => item.id !== id),
    }));
  }, []);

  const importCustomQuestions = useCallback((questions: QuizQuestion[]) => {
    let imported = 0;
    setProgress((prev) => {
      const existingIds = new Set(prev.customQuestions.map((c) => c.id));
      const nextList = [...prev.customQuestions];
      questions.forEach((item) => {
        if (item.question && Array.isArray(item.options) && item.options.length >= 2) {
          const cleanId = item.id && !existingIds.has(item.id)
            ? item.id
            : `imp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
          nextList.unshift({ ...item, id: cleanId, isCustom: true });
          existingIds.add(cleanId);
          imported += 1;
        }
      });
      return { ...prev, customQuestions: nextList };
    });
    return imported;
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const allSources = [...progress.customSources, ...BIBLIOGRAPHY_DATABASE];
  const allQuestions = [...progress.customQuestions, ...QUESTION_BANK];

  const getTopicQuestions = useCallback(
    (topicId: string) => allQuestions.filter((q) => q.topicId === topicId),
    [allQuestions]
  );

  return (
    <CourseContext.Provider
      value={{
        lang,
        setLang,
        t: UI_TRANSLATIONS[lang],
        theme,
        toggleTheme,
        projectorMode,
        toggleProjectorMode,
        muted,
        toggleMute,
        progress,
        allSources,
        allQuestions,
        getTopicQuestions,
        sharedBannerCount,
        dismissSharedBanner,
        markSlideCompleted,
        saveQuizResult,
        saveCaseResponse,
        saveReview,
        savePsychProfile,
        saveGameScore,
        addCustomSource,
        addCustomQuestion,
        updateCustomQuestion,
        deleteCustomQuestion,
        importCustomQuestions,
        resetProgress,
        triggerConfetti,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export function useCourse() {
  const ctx = useContext(CourseContext);
  if (!ctx) {
    throw new Error('useCourse must be used inside CourseProvider');
  }
  return ctx;
}
