import { useState, useEffect } from 'react';
import { useRoute, useLocation } from 'wouter';
import { useQuizContext } from '../App';
import { quizModes } from '../data/content';

export default function Quiz() {
  const [, params] = useRoute('/quiz/:modeId');
  const [, setLocation] = useLocation();
  const modeId = params?.modeId ?? 'swamp';
  const mode = quizModes.find((m) => m.id === modeId);

  const { startQuiz, answerQuestion, currentQuestionIndex, isComplete, totalQuestions } =
    useQuizContext();

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [advancing, setAdvancing] = useState(false);
  const [showLoading, setShowLoading] = useState(false);

  useEffect(() => {
    startQuiz(modeId);
  }, [modeId, startQuiz]);

  useEffect(() => {
    if (!isComplete) return;
    setShowLoading(true);
    const t = setTimeout(() => setLocation('/results'), 1200);
    return () => clearTimeout(t);
  }, [isComplete, setLocation]);

  if (!mode) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background text-foreground">
        <p>Mode not found.</p>
      </div>
    );
  }

  if (showLoading) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center bg-background text-foreground gap-6 px-6">
        <div className="text-5xl animate-pulse">🐊</div>
        <p className="text-2xl font-display font-bold text-primary tracking-tight">
          Calculating your damage...
        </p>
        <p className="text-muted-foreground text-sm">The swamp has assessed the situation.</p>
      </div>
    );
  }

  const currentQuestion = mode.questions[currentQuestionIndex];
  if (!currentQuestion) return null;

  const progress = ((currentQuestionIndex) / mode.questions.length) * 100;

  const handleSelect = (index: number) => {
    if (advancing) return;
    setSelectedOption(index);
    setAdvancing(true);
    setTimeout(() => {
      answerQuestion(currentQuestion.id, index);
      setSelectedOption(null);
      setAdvancing(false);
    }, 420);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background animate-fadeIn">
      <div className="w-full bg-muted h-1.5">
        <div
          className="h-full bg-primary transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex-1 flex flex-col max-w-xl mx-auto w-full px-5 py-6">
        <div className="flex justify-between items-center mb-8">
          <span className="text-xs text-muted-foreground font-mono tracking-widest uppercase">
            {mode.emoji} {mode.name}
          </span>
          <span className="text-xs text-muted-foreground font-mono">
            {currentQuestionIndex + 1} / {mode.questions.length}
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8 leading-tight tracking-tight">
            {currentQuestion.text}
          </h2>

          <div className="flex flex-col gap-3">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                data-testid={`answer-option-${idx}`}
                onClick={() => handleSelect(idx)}
                disabled={advancing}
                className={[
                  'p-4 text-left rounded-xl border text-sm md:text-base transition-all duration-200 cursor-pointer',
                  selectedOption === idx
                    ? 'border-primary bg-primary/10 text-foreground shadow-[0_0_12px_rgba(200,245,87,0.2)]'
                    : 'border-border bg-card text-foreground hover:border-primary/50 hover:bg-card/80',
                  advancing && selectedOption !== idx ? 'opacity-40' : '',
                ].join(' ')}
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-border">
          <p className="text-center text-xs text-muted-foreground">
            Select an answer to continue
          </p>
        </div>
      </div>
    </div>
  );
}
