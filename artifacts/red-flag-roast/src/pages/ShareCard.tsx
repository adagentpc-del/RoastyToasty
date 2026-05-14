import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { getRiskColor, getRiskLabel } from '../data/scoring';
import { ScoreResult } from '../types/quiz';
import { Copy, RotateCcw } from 'lucide-react';

const RESULT_KEY = 'rfr_result';

export default function ShareCard() {
  const [, setLocation] = useLocation();
  const [result, setResult] = useState<ScoreResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(RESULT_KEY);
      if (raw) setResult(JSON.parse(raw) as ScoreResult);
    } catch {
      // ignore
    }
  }, []);

  if (!result) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center gap-6 bg-background px-6 text-center">
        <div className="text-5xl">🐊</div>
        <p className="text-xl font-display font-bold text-primary">No result to share</p>
        <button
          onClick={() => setLocation('/modes')}
          className="bg-primary text-primary-foreground font-bold px-6 py-3 rounded-full text-sm"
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
      // ignore
    }
  };

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col items-center justify-center px-5 py-10 animate-fadeIn">
      <div className="w-full max-w-sm space-y-6">
        <p className="text-center text-xs text-muted-foreground font-mono uppercase tracking-widest">Red Flag Roast</p>

        {/* Share Card */}
        <div
          className="rounded-2xl border-2 p-8 space-y-5 text-center"
          style={{
            borderColor: isHighRisk ? 'hsl(354 100% 64% / 0.6)' : 'hsl(78 90% 65% / 0.5)',
            boxShadow: isHighRisk
              ? '0 0 40px hsl(354 100% 64% / 0.2)'
              : '0 0 40px hsl(78 90% 65% / 0.15)',
            background: 'hsl(0 0% 7%)',
          }}
        >
          <div>
            <p className="text-xs text-muted-foreground font-mono uppercase tracking-widest mb-1">{result.modeName}</p>
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold font-mono mb-4"
              style={{ background: `${riskColor}22`, color: riskColor, border: `1px solid ${riskColor}44` }}
            >
              {riskLabel} — {result.totalScore}/100
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-4xl">{result.archetype.emoji}</div>
            <h2 className="text-2xl font-display font-black text-foreground">{result.archetype.name}</h2>
          </div>

          <div
            className="rounded-xl px-4 py-3 border"
            style={{ borderColor: `${riskColor}33`, background: `${riskColor}0a` }}
          >
            <p className="text-sm font-display font-bold leading-snug" style={{ color: riskColor }}>
              {result.archetype.shareableVerdict}
            </p>
          </div>

          <p className="text-xs text-muted-foreground/50 font-mono">redflagroast.com</p>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 bg-card border border-border hover:border-primary/50 text-foreground font-bold py-3 rounded-xl text-sm transition-all"
          >
            <Copy className="w-4 h-4" />
            {copied ? 'Copied!' : 'Copy Text'}
          </button>
          <button
            onClick={() => setLocation('/results')}
            className="flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold py-3 rounded-xl text-sm hover:bg-primary/90 transition-colors"
          >
            Full Results
          </button>
        </div>

        <button
          onClick={() => setLocation('/modes')}
          className="w-full flex items-center justify-center gap-2 text-muted-foreground text-sm hover:text-foreground transition-colors py-2"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          New Quiz
        </button>
      </div>
    </div>
  );
}
