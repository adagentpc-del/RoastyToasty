import { Link } from 'wouter';
import { quizModes } from '../data/content';

const STATS = [
  { value: '47,293', label: 'people roasted' },
  { value: '11', label: 'modes of devastation' },
  { value: '100%', label: 'swamp-powered' },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Pick Your Mode', body: 'Choose your target — a date, a crypto bro, a client, a business partner. We have a mode for all of them.' },
  { step: '02', title: 'Answer Honestly', body: '8–10 questions. Deterministic scoring. The algorithm does not care about your feelings — only the patterns.' },
  { step: '03', title: 'Get Roasted', body: 'Receive your archetype, your verdict, and a shareable card that will make your group chat very uncomfortable.' },
];

export default function Landing() {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground animate-fadeIn">

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-5 pt-20 pb-16 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-8">
          <span className="text-primary text-xs font-mono uppercase tracking-widest">Florida's Most Accurate Red Flag Detector</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-display font-black text-primary uppercase tracking-tighter leading-none mb-6">
          Red Flag<br />Roast
        </h1>
        <p className="text-xl md:text-2xl text-foreground font-bold mb-3">
          Identify. Diagnose. Roast. Share.
        </p>
        <p className="text-muted-foreground text-base md:text-lg mb-10 max-w-md">
          Powered by swamp logic. 11 modes. Zero mercy. One perfectly screenshot-worthy result.
        </p>
        <Link href="/modes">
          <button
            data-testid="hero-cta"
            className="bg-primary text-primary-foreground font-display font-black text-lg px-10 py-4 rounded-full hover:bg-primary/90 transition-all hover:shadow-[0_0_24px_rgba(200,245,87,0.3)] active:scale-95"
          >
            Start Your Roast
          </button>
        </Link>
      </section>

      {/* Stats */}
      <section className="border-y border-border py-8">
        <div className="max-w-3xl mx-auto grid grid-cols-3 divide-x divide-border">
          {STATS.map((s) => (
            <div key={s.label} className="text-center px-4">
              <div className="text-2xl md:text-3xl font-display font-black text-primary">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground/40 mt-4">Several cried.</p>
      </section>

      {/* How it works */}
      <section className="max-w-3xl mx-auto px-5 py-16">
        <h2 className="text-3xl font-display font-black text-foreground text-center mb-12 tracking-tight">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_IT_WORKS.map((step) => (
            <div key={step.step} className="bg-card border border-border rounded-2xl p-6 space-y-3 hover:border-primary/30 transition-colors">
              <div className="text-4xl font-display font-black text-primary/30">{step.step}</div>
              <h3 className="font-display font-bold text-foreground text-lg">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mode Grid */}
      <section className="max-w-3xl mx-auto px-5 pb-16">
        <h2 className="text-3xl font-display font-black text-foreground text-center mb-3 tracking-tight">Choose Your Mode</h2>
        <p className="text-center text-muted-foreground text-sm mb-10">Pick who you're putting in the swamp today.</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {quizModes.map((mode) => (
            <Link key={mode.id} href={`/quiz/${mode.id}`}>
              <div
                data-testid={`mode-card-${mode.id}`}
                className="bg-card border border-border rounded-xl p-4 hover:border-primary/50 hover:shadow-[0_0_12px_rgba(200,245,87,0.1)] transition-all cursor-pointer group"
              >
                <div className="text-2xl mb-2">{mode.emoji}</div>
                <div className="text-sm font-display font-bold text-foreground group-hover:text-primary transition-colors leading-snug">{mode.name}</div>
                <div className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">{mode.tagline}</div>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/modes">
            <button className="bg-card border border-border hover:border-primary/50 text-foreground font-bold px-6 py-3 rounded-full text-sm transition-all">
              See All 11 Modes
            </button>
          </Link>
        </div>
      </section>

      {/* Teaser Result Card */}
      <section className="max-w-md mx-auto px-5 pb-16">
        <h2 className="text-2xl font-display font-black text-foreground text-center mb-6 tracking-tight">Your Result Looks Like This</h2>
        <div className="bg-card border-2 border-primary/40 rounded-2xl p-6 space-y-4 shadow-[0_0_32px_rgba(200,245,87,0.1)]">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🕳️</span>
            <div>
              <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Swamp Mode — Score: 87/100</p>
              <h3 className="text-lg font-display font-black text-foreground">Sinkhole Socialite</h3>
            </div>
          </div>
          <div className="bg-background rounded-xl px-4 py-3 border border-border">
            <p className="text-sm italic text-foreground/80">"Beautiful surface. Structural void. A Brickell condo story waiting to happen."</p>
          </div>
          <div className="text-center pt-1">
            <p className="text-sm font-display font-bold text-primary">Sinkhole Socialite. Surface-level perfect. Zero structural integrity. Exit now.</p>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="border-t border-border py-12 px-5">
        <div className="max-w-2xl mx-auto space-y-4">
          {[
            { text: "Sent this to my entire friend group. Two people stopped talking to me. Worth it.", handle: "@miamigirlproblems" },
            { text: "My therapist and this quiz gave me the exact same advice. The quiz was faster.", handle: "@brickell_burnout" },
            { text: "The Condo Casanova mode is too specific. WHO TOLD THEM.", handle: "@wynwood.wendys" },
          ].map((t) => (
            <div key={t.handle} className="bg-card border border-border rounded-xl px-5 py-4">
              <p className="text-sm text-foreground italic mb-2">"{t.text}"</p>
              <p className="text-xs text-muted-foreground font-mono">{t.handle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="text-center py-16 px-5 bg-card border-t border-border">
        <h2 className="text-3xl md:text-4xl font-display font-black text-primary mb-4 tracking-tight">Ready to get roasted?</h2>
        <p className="text-muted-foreground mb-8 text-sm max-w-sm mx-auto">The swamp doesn't lie. It just delivers the truth with better aesthetics.</p>
        <Link href="/modes">
          <button className="bg-primary text-primary-foreground font-display font-black text-lg px-10 py-4 rounded-full hover:bg-primary/90 transition-all hover:shadow-[0_0_24px_rgba(200,245,87,0.3)]">
            Pick Your Mode
          </button>
        </Link>
      </section>

      <footer className="py-6 px-5 border-t border-border text-center">
        <p className="text-xs text-muted-foreground/50">
          Red Flag Roast is satire and entertainment only. Not clinical advice. Not your therapist. Just the swamp.
        </p>
      </footer>
    </div>
  );
}
