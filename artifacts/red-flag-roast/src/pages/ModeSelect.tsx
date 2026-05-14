import { Link } from 'wouter';
import { quizModes } from '../data/content';

const POPULAR = new Set(['swamp', 'dating']);

export default function ModeSelect() {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground animate-fadeIn">
      <div className="max-w-3xl mx-auto px-5 py-10">
        <div className="mb-10">
          <Link href="/">
            <button className="text-xs text-muted-foreground font-mono hover:text-primary transition-colors mb-6 block">
              ← Back
            </button>
          </Link>
          <h1 className="text-4xl md:text-5xl font-display font-black text-foreground tracking-tight mb-2">
            Choose Your Mode
          </h1>
          <p className="text-muted-foreground">Pick who you're putting in the swamp today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quizModes.map((mode) => {
            const isPopular = POPULAR.has(mode.id);
            return (
              <Link key={mode.id} href={`/quiz/${mode.id}`}>
                <div
                  data-testid={`mode-${mode.id}`}
                  className="relative bg-card border border-border rounded-2xl p-6 hover:border-primary/60 hover:shadow-[0_0_16px_rgba(200,245,87,0.1)] transition-all cursor-pointer group"
                >
                  {isPopular && (
                    <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-bold font-mono px-2 py-0.5 rounded-full uppercase tracking-wide">
                      Popular
                    </div>
                  )}
                  <div className="text-3xl mb-4">{mode.emoji}</div>
                  <h2 className="text-lg font-display font-black text-foreground group-hover:text-primary transition-colors mb-1 tracking-tight">
                    {mode.name}
                  </h2>
                  <p className="text-xs text-primary mb-3 font-mono">{mode.tagline}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{mode.description}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground/60">
                    <span>{mode.questions.length} questions</span>
                    <span>·</span>
                    <span>{mode.archetypes.length} archetypes</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <p className="text-center text-xs text-muted-foreground/50 mt-10 pb-6">
          All modes are satire. The swamp does not provide clinical opinions.
        </p>
      </div>
    </div>
  );
}
