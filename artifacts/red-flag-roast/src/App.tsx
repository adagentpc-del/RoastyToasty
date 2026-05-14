import { createContext, useContext } from 'react';
import { Switch, Route, Router as WouterRouter } from 'wouter';
import { Toaster } from '@/components/ui/toaster';
import { useQuiz } from './hooks/useQuiz';
import Landing from './pages/Landing';
import ModeSelect from './pages/ModeSelect';
import Quiz from './pages/Quiz';
import Results from './pages/Results';
import ShareCard from './pages/ShareCard';
import NotFound from './pages/not-found';

type QuizContextType = ReturnType<typeof useQuiz>;

const QuizContext = createContext<QuizContextType | null>(null);

export function useQuizContext(): QuizContextType {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error('useQuizContext must be used inside QuizProvider');
  return ctx;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/modes" component={ModeSelect} />
      <Route path="/quiz/:modeId" component={Quiz} />
      <Route path="/results" component={Results} />
      <Route path="/share" component={ShareCard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const quiz = useQuiz();

  return (
    <QuizContext.Provider value={quiz}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Router />
      </WouterRouter>
      <Toaster />
    </QuizContext.Provider>
  );
}

export default App;
