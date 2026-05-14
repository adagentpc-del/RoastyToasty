import { useState, useCallback } from 'react';
import { calculateScore } from '../data/scoring';
import { quizModes } from '../data/content';
import { ScoreResult, QuizMode, Question } from '../types/quiz';

interface QuizState {
  modeId: string | null;
  answers: Record<string, number>;
  currentQuestionIndex: number;
  isComplete: boolean;
  result: ScoreResult | null;
}

const RESULT_KEY = 'rfr_result';
const EMAIL_KEY = 'rfr_emails';

function loadResult(): ScoreResult | null {
  try {
    const raw = sessionStorage.getItem(RESULT_KEY);
    return raw ? (JSON.parse(raw) as ScoreResult) : null;
  } catch {
    return null;
  }
}

function saveResult(result: ScoreResult) {
  try {
    sessionStorage.setItem(RESULT_KEY, JSON.stringify(result));
  } catch {
    // ignore
  }
}

export function useQuiz() {
  const [state, setState] = useState<QuizState>({
    modeId: null,
    answers: {},
    currentQuestionIndex: 0,
    isComplete: false,
    result: loadResult(),
  });

  const currentMode: QuizMode | null = state.modeId
    ? (quizModes.find((m) => m.id === state.modeId) ?? null)
    : null;

  const currentQuestion: Question | null =
    currentMode ? (currentMode.questions[state.currentQuestionIndex] ?? null) : null;

  const totalQuestions = currentMode?.questions.length ?? 0;

  const startQuiz = useCallback((modeId: string) => {
    setState({
      modeId,
      answers: {},
      currentQuestionIndex: 0,
      isComplete: false,
      result: null,
    });
  }, []);

  const answerQuestion = useCallback(
    (questionId: string, answerIndex: number) => {
      setState((prev) => {
        const newAnswers = { ...prev.answers, [questionId]: answerIndex };
        const mode = prev.modeId ? quizModes.find((m) => m.id === prev.modeId) : null;
        if (!mode) return prev;

        const isLast = prev.currentQuestionIndex === mode.questions.length - 1;

        if (isLast) {
          const result = calculateScore(prev.modeId!, newAnswers);
          saveResult(result);
          return {
            ...prev,
            answers: newAnswers,
            isComplete: true,
            result,
          };
        }

        return {
          ...prev,
          answers: newAnswers,
          currentQuestionIndex: prev.currentQuestionIndex + 1,
        };
      });
    },
    []
  );

  const setEmail = useCallback(
    (email: string) => {
      try {
        const existing = JSON.parse(localStorage.getItem(EMAIL_KEY) || '[]') as unknown[];
        existing.push({ email, timestamp: new Date().toISOString(), modeId: state.modeId });
        localStorage.setItem(EMAIL_KEY, JSON.stringify(existing));
      } catch {
        // ignore
      }
    },
    [state.modeId]
  );

  const resetQuiz = useCallback(() => {
    sessionStorage.removeItem(RESULT_KEY);
    setState({
      modeId: null,
      answers: {},
      currentQuestionIndex: 0,
      isComplete: false,
      result: null,
    });
  }, []);

  const loadStoredResult = useCallback(() => {
    const result = loadResult();
    if (result) {
      setState((prev) => ({ ...prev, result }));
    }
    return result;
  }, []);

  return {
    modeId: state.modeId,
    answers: state.answers,
    currentQuestionIndex: state.currentQuestionIndex,
    isComplete: state.isComplete,
    result: state.result,
    currentMode,
    currentQuestion,
    totalQuestions,
    startQuiz,
    answerQuestion,
    setEmail,
    resetQuiz,
    loadStoredResult,
  };
}
