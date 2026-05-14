import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { useQuizContext } from '../App';
import { getRiskLabel, getRiskColor } from '../data/scoring';
import { ScoreResult } from '../types/quiz';
import { Copy, RotateCcw, Share2, ChevronRight } from 'lucide-react';

const RISK_EMOJI: Record<string, string> = {
  low: '🟢',
  mild: '🟡',
  moderate: '🟠',
  high: '🔴',
  extreme: '🚨',
};

function ScoreMeter({ score, riskLevel }: { score: number; riskLevel: string }) {
  const color = getRiskColor(riskLevel as any);
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;
  const isExtreme = riskLevel === 'extreme';

  return (
    <div className={`relative flex items-center justify-center ${isExtreme ? 'animate-pulse-glow' : ''}`}>
      <svg width="140" height="140" viewBox="0 0 140 140" className="-rotate-90">
        <circle cx="70" cy="70" r="54" fill="none" stroke="hsl(0 0% 14%)" strokeWidth="10" />
        <circle
          cx="70"
          cy="70"
          r="54"
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease-out', filter: `drop-shadow(0 0 6px ${color}88)` }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-4xl font-display font-black" style={{ color }}>{score}</span>
        <span className="text-xs text-muted-foreground font-mono uppercase tracking-widest">/ 100</span>
      </div>
    </div>
  );
}

function CategoryBar({ label, score, color }: { label: string; score: number; color: string }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-xs font-mono font-bold" style={{ color }}>{score}</span>
      </div>
      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${Math.min(score, 100)}%`, background: color }}
        />
      </div>
    </div>
  );
}

export default function Results() {
  const [, setLocation] = useLocation();
  const { result: contextResult, loadStoredResult, setEmail, resetQuiz } = useQuizContext();
  const [result, setResult] = useState<ScoreResult | null>(contextResult);
  const [email, setEmailInput] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!result) {
      const stored = loadStoredResult();
      if (stored) setResult(stored);
    }
  }, [result, loadStoredResult]);

  if (!result) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center gap-6 bg-background px-6 text-center">
        <div className="text-5xl">🐊</div>
        <h1 className="text-2xl font-display font-bold text-primary">No result found</h1>
        <p className="text-muted-foreground text-sm">The swamp has no record of your roast. Try taking a quiz first.</p>
        <button
          onClick={() => setLocation('/modes')}
          className="bg-primary text-primary-foreground font-bold px-6 py-3 rounded-full text-sm hover:bg-primary/90 transition-colors"
        >
          Take a Quiz
        </button>
      </div>
    );
  }

  const riskColor = getRiskColor(result.riskLevel);
  const riskLabel = getRiskLabel(result.riskLevel);
  const isHighRisk = result.riskLevel === 'high' || result.riskLevel === 'extreme';

  const shareText = [
    '🚩 RED FLAG ROAST RESULTS 🚩',
    '',
    `Mode: ${result.modeName}`,
    `Score: ${result.totalScore}/100 — ${riskLabel}`,
    `Archetype: ${result.archetype.emoji} ${result.archetype.name}`,
    '',
    `"${result.archetype.shareableVerdict}"`,
    '',
    'Take the quiz: redflagroast.com',
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmail(email.trim());
    setEmailSent(true);
  };

  const handleRetake = () => {
    resetQuiz();
    setLocation('/modes');
  };

  return (
    <div className="min-h-[100dvh] bg-background text-foreground animate-fadeIn">
      <div className="max-w-2xl mx-auto px-5 py-8 space-y-8">

        {/* Header */}
        <div className="text-center">
          <p className="text-xs text-muted-foreground font-mono uppercase tracking-widest mb-1">Red Flag Roast</p>
          <h1 className="text-2xl font-display font-black text-foreground tracking-tight">{result.modeName}</h1>
        </div>

        {/* Score Meter */}
        <div className="flex flex-col items-center gap-3">
          <ScoreMeter score={result.totalScore} riskLevel={result.riskLevel} />
          <div
            className="px-4 py-1.5 rounded-full text-sm font-bold font-display flex items-center gap-2"
            style={{ background: `${riskColor}22`, color: riskColor, border: `1px solid ${riskColor}44` }}
          >
            {RISK_EMOJI[result.riskLevel]} {riskLabel}
          </div>
          {result.hardFlagsTriggered > 0 && (
            <p className="text-xs text-accent font-mono">
              {result.hardFlagsTriggered} hard flag{result.hardFlagsTriggered > 1 ? 's' : ''} triggered
            </p>
          )}
        </div>

        {/* Archetype Card */}
        <div
          className="rounded-2xl border p-6 space-y-2"
          style={{ borderColor: `${riskColor}44`, background: `${riskColor}0a` }}
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl">{result.archetype.emoji}</span>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono">Your Archetype</p>
              <h2 className="text-xl font-display font-black text-foreground">{result.archetype.name}</h2>
            </div>
          </div>
          <p className="text-muted-foreground text-sm">{result.archetype.diagnosis}</p>
        </div>

        {/* Roast Lines */}
        <div className="space-y-3">
          {result.archetype.roastLines.map((line, i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-card px-5 py-4 relative"
            >
              <span className="absolute top-3 left-4 text-primary/40 text-3xl font-serif leading-none">"</span>
              <p className="text-foreground text-sm italic pl-5 pt-1">{line}</p>
            </div>
          ))}
        </div>

        {/* What This Means */}
        <div className="space-y-2">
          <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">What This Means</h3>
          <p className="text-foreground text-sm leading-relaxed">{result.archetype.whatThisMeans}</p>
        </div>

        {/* Top Risk Categories */}
        {result.topCategories.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Top Risk Patterns</h3>
            <div className="bg-card border border-border rounded-xl p-4 space-y-4">
              {result.topCategories.map((cat) => (
                <CategoryBar key={cat.key} label={cat.label} score={cat.score} color={riskColor} />
              ))}
            </div>
          </div>
        )}

        {/* Your Move */}
        <div
          className="rounded-xl p-5 border"
          style={{ borderColor: `${riskColor}44`, background: `${riskColor}0f` }}
        >
          <h3 className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: riskColor }}>Your Move</h3>
          <p className="text-foreground font-bold text-sm leading-relaxed">{result.archetype.yourMove}</p>
        </div>

        {/* Shareable Verdict */}
        <div
          className="rounded-2xl border-2 p-6 text-center space-y-2"
          style={{
            borderColor: isHighRisk ? 'hsl(354 100% 64% / 0.6)' : 'hsl(78 90% 65% / 0.5)',
            boxShadow: isHighRisk
              ? '0 0 24px hsl(354 100% 64% / 0.2)'
              : '0 0 24px hsl(78 90% 65% / 0.15)',
          }}
          data-testid="shareable-verdict"
        >
          <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Shareable Verdict</p>
          <p className="text-lg font-display font-black text-foreground leading-snug">
            {result.archetype.shareableVerdict}
          </p>
          <div className="flex items-center justify-center gap-2 pt-1">
            <span className="text-xs text-muted-foreground">Score: {result.totalScore}/100</span>
            <span className="text-muted-foreground/30">·</span>
            <span className="text-xs text-muted-foreground">{result.archetype.name}</span>
          </div>
        </div>

        {/* Email Capture */}
        <div className="bg-card border border-border rounded-2xl p-6 space-y-3">
          <h3 className="font-display font-bold text-foreground text-base">Get your full report</h3>
          <p className="text-sm text-muted-foreground">Full breakdown, pattern history, and the parts we were too polite to say out loud.</p>
          {emailSent ? (
            <div className="text-primary text-sm font-bold py-2">Swamp mail incoming.</div>
          ) : (
            <form onSubmit={handleEmailSubmit} className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmailInput(e.target.value)}
                className="flex-1 bg-input border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                data-testid="email-input"
              />
              <button
                type="submit"
                className="bg-primary text-primary-foreground font-bold px-4 py-2 rounded-lg text-sm hover:bg-primary/90 transition-colors"
              >
                Send
              </button>
            </form>
          )}
        </div>

        {/* Premium CTA */}
        <div className="bg-card border border-border rounded-2xl p-6 opacity-60">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1">Premium</p>
              <p className="font-display font-bold text-foreground text-sm">
                {result.archetype.name} Extended Report
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                AI-generated deep dive, attachment pattern analysis, and a PDF you'll either frame or delete.
              </p>
            </div>
            <ChevronRight className="text-muted-foreground w-5 h-5 flex-shrink-0" />
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 bg-muted px-3 py-1 rounded-full">
            <span className="text-xs text-muted-foreground font-mono">Coming Soon</span>
          </div>
        </div>

        {/* Share Buttons */}
        <div className="grid grid-cols-2 gap-3 pb-8">
          <button
            onClick={handleCopy}
            data-testid="copy-result-btn"
            className="flex items-center justify-center gap-2 bg-card border border-border hover:border-primary/50 text-foreground font-bold py-3 rounded-xl text-sm transition-all hover:bg-card/80"
          >
            <Copy className="w-4 h-4" />
            {copied ? 'Copied!' : 'Copy Result'}
          </button>
          <button
            onClick={handleRetake}
            data-testid="retake-btn"
            className="flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold py-3 rounded-xl text-sm hover:bg-primary/90 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Retake Quiz
          </button>
        </div>

        <p className="text-center text-xs text-muted-foreground/50 pb-6">
          Red Flag Roast is satire and entertainment, not clinical advice. If you need real support, please talk to a professional.
        </p>
      </div>
    </div>
  );
}
