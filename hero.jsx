// hero.jsx — Three hero variants (A/B/C) + variant switcher

const HEADLINE_PARTS = ['Stop guessing what to post. Let your ', 'results', ' write next week.'];

// Subtle scrolling marquee of "live" agent activity for hero variant C
function HeroTicker() {
  const items = [
    'The Strategist · scanning 412 sources',
    'The Writer · drafting hook 7/12',
    'The Editor · 2 rewrites suggested',
    'The Scheduler · queueing for Tue 9:14a',
    'The Analyst · top 3 patterns weighted',
    'Next week\'s brief · rewritten ↻',
  ];
  return (
    <div style={{
      overflow: 'hidden',
      width: '100%',
      position: 'relative',
      maskImage: 'linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)',
      WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)',
    }}>
      <div style={{
        display: 'flex', gap: 40, whiteSpace: 'nowrap',
        animation: 'tickerScroll 36s linear infinite',
        width: 'max-content',
      }}>
        {[...items, ...items, ...items].map((it, i) => (
          <span key={i} style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#8A828F', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--grad-b)', boxShadow: '0 0 6px var(--grad-b)' }} />
            {it}
          </span>
        ))}
      </div>
      <style>{`@keyframes tickerScroll { from { transform: translateX(0); } to { transform: translateX(-33.333%); } }`}</style>
    </div>
  );
}

// ── HERO A — Two-column, classic (refined original) ─────────────────────────
function HeroA({ active, setActive }) {
  return (
    <section style={{
      maxWidth: 1200, margin: '0 auto',
      padding: '72px 32px 48px',
      display: 'grid', gridTemplateColumns: '1.05fr 1fr',
      gap: 64, alignItems: 'center',
    }}>
      <div>
        <Reveal><EyebrowPill><b style={{ color: '#F5EFEA', fontWeight: 600 }}>five-agent</b> AI content team</EyebrowPill></Reveal>
        <Reveal delay={120}>
          <h1 className="h-display" style={{ fontSize: 76, marginTop: 28 }}>
            {HEADLINE_PARTS[0]}<span className="gradient-text">{HEADLINE_PARTS[1]}</span>{HEADLINE_PARTS[2]}
          </h1>
        </Reveal>
        <Reveal delay={220}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, lineHeight: 1.65, color: '#C9C0C9', maxWidth: 540, marginTop: 28 }}>
            Script Pilot is a five-agent AI team — <b style={{ color: '#F5EFEA', fontWeight: 600 }}>researching, writing, checking, publishing, and learning</b> — so every week of content outperforms the last.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div style={{ display: 'flex', gap: 12, marginTop: 36 }}>
            <Btn variant="primary" size="lg">Start free trial →</Btn>
            <Btn variant="ghost" size="lg">Meet the agents</Btn>
          </div>
        </Reveal>
        <Reveal delay={380}>
          <div style={{ display: 'flex', gap: 24, marginTop: 28, flexWrap: 'wrap' }}>
            {['No credit card required', 'Cancel anytime', 'Trained on your voice'].map(t => (
              <span key={t} style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#8A828F', display: 'inline-flex', gap: 6 }}>
                <span style={{ color: 'var(--grad-b)' }}>✓</span>{t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
      <Reveal delay={400}>
        <AgentStack active={active} onActiveChange={setActive} />
      </Reveal>
    </section>
  );
}

// ── HERO B — Centered editorial w/ huge serif + agents below ────────────────
function HeroB({ active, setActive }) {
  return (
    <section style={{
      maxWidth: 1200, margin: '0 auto',
      padding: '64px 32px 32px',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
    }}>
      <Reveal>
        <EyebrowPill><b style={{ color: '#F5EFEA', fontWeight: 600 }}>five-agent</b> AI content team</EyebrowPill>
      </Reveal>
      <Reveal delay={120}>
        <h1 className="h-display" style={{
          fontSize: 'clamp(56px, 8.4vw, 112px)',
          textAlign: 'center', marginTop: 28,
          maxWidth: 1100,
        }}>
          Stop guessing what to post.
          <br/>
          Let your <span className="gradient-text">results</span> write next week.
        </h1>
      </Reveal>
      <Reveal delay={220}>
        <p style={{
          fontFamily: 'Inter, sans-serif', fontSize: 19, lineHeight: 1.65, color: '#C9C0C9',
          maxWidth: 640, textAlign: 'center', marginTop: 28,
        }}>
          A five-agent AI team — researching, writing, checking, publishing, and learning — so every week of content outperforms the last.
        </p>
      </Reveal>
      <Reveal delay={300}>
        <div style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Btn variant="primary" size="lg">Start free trial →</Btn>
          <Btn variant="ghost" size="lg">Meet the agents</Btn>
        </div>
      </Reveal>
      <Reveal delay={380}>
        <div style={{ display: 'flex', gap: 24, marginTop: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
          {['No credit card required', 'Cancel anytime', 'Trained on your voice'].map(t => (
            <span key={t} style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#8A828F', display: 'inline-flex', gap: 6 }}>
              <span style={{ color: 'var(--grad-b)' }}>✓</span>{t}
            </span>
          ))}
        </div>
      </Reveal>

      {/* horizontal agent rail */}
      <Reveal delay={500}>
        <div style={{
          marginTop: 56,
          width: '100%',
          display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12,
        }}>
          {AGENTS.map((a, i) => {
            const isActive = i === active;
            return (
              <button key={a.num} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} style={{
                cursor: 'pointer', border: 0, padding: 0, background: 'transparent',
                textAlign: 'left',
              }}>
                <div style={{
                  padding: 18,
                  borderRadius: 16,
                  background: isActive
                    ? 'linear-gradient(180deg, #1A1020 0%, #15101A 100%)'
                    : '#15101A',
                  border: isActive ? '1px solid rgba(236,72,153,0.40)' : '1px solid rgba(255,255,255,0.06)',
                  boxShadow: isActive
                    ? 'inset 0 1px 0 rgba(255,255,255,0.04), 0 24px 60px -20px rgba(236,72,153,0.50)'
                    : 'inset 0 1px 0 rgba(255,255,255,0.04)',
                  transition: 'all 320ms cubic-bezier(0.22,1,0.36,1)',
                  transform: isActive ? 'translateY(-4px)' : 'translateY(0)',
                  height: '100%',
                  display: 'flex', flexDirection: 'column', gap: 10,
                }}>
                  <span style={{
                    fontFamily: 'Fraunces, serif', fontStyle: 'italic',
                    fontSize: 30, lineHeight: 1, letterSpacing: '-0.02em',
                    background: 'var(--gradient)',
                    WebkitBackgroundClip: 'text', backgroundClip: 'text',
                    color: 'transparent', WebkitTextFillColor: 'transparent',
                    opacity: isActive ? 1 : 0.5,
                  }}>{a.num}</span>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 600, color: '#F5EFEA' }}>{a.name}</div>
                  <div className="eyebrow-cap">{a.role}</div>
                  <div style={{ marginTop: 'auto' }}>
                    <Chip kind={a.status.kind === 'grad' ? 'grad' : a.status.kind === 'success' ? 'success' : 'default'}>
                      {a.status.label}
                    </Chip>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </Reveal>
      <Reveal delay={620}>
        <div style={{ marginTop: 28, display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'center' }}>
          <span className="tagline" style={{ fontSize: 16 }}>Every week, smarter.</span>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--grad-b)', boxShadow: '0 0 8px var(--grad-b)' }} />
        </div>
      </Reveal>
    </section>
  );
}

// ── HERO C — "Live console" — feed + headline overlay, more dramatic ────────
function HeroC({ active, setActive }) {
  return (
    <section style={{ maxWidth: 1280, margin: '0 auto', padding: '56px 32px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 32 }}>
        <Reveal>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 14,
            padding: '8px 18px', borderRadius: 999,
            background: 'rgba(236,72,153,0.08)',
            border: '1px solid rgba(236,72,153,0.30)',
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: '50%',
              background: 'var(--grad-b)', boxShadow: '0 0 12px var(--grad-b)',
              animation: 'softPulse 2s ease-in-out infinite',
            }} />
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 500, color: '#F5EFEA' }}>
              Live · 5 agents working on 1,402 brands right now
            </span>
          </div>
        </Reveal>
      </div>

      <Reveal delay={120}>
        <h1 className="h-display" style={{
          fontSize: 'clamp(60px, 9vw, 124px)',
          textAlign: 'center',
          marginBottom: 28,
        }}>
          Stop guessing what to post.<br/>
          Let your <span className="gradient-text">results</span> write next week.
        </h1>
      </Reveal>

      <Reveal delay={240}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <HeroTicker />
        </div>
      </Reveal>

      <Reveal delay={320}>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 28, flexWrap: 'wrap' }}>
          <Btn variant="primary" size="lg">Start free trial →</Btn>
          <Btn variant="ghost" size="lg">Meet the agents</Btn>
        </div>
      </Reveal>

      {/* Console — agents stack + live demo side by side */}
      <Reveal delay={440}>
        <div style={{
          marginTop: 56,
          padding: 24,
          borderRadius: 24,
          background: 'linear-gradient(180deg, rgba(26,16,32,0.7) 0%, rgba(15,10,20,0.7) 100%)',
          border: '1px solid rgba(255,255,255,0.06)',
          boxShadow: '0 30px 80px -30px rgba(236,72,153,0.40), inset 0 1px 0 rgba(255,255,255,0.04)',
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20,
        }}>
          <AgentStack active={active} onActiveChange={setActive} compact />
          <MiniDashCard />
        </div>
      </Reveal>
    </section>
  );
}

// Mini dashboard card used inside Hero C
function MiniDashCard() {
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setTick(x => x + 1), 1500);
    return () => clearInterval(t);
  }, []);
  const baseBars = [38, 50, 46, 64, 58, 80, 92];
  const bars = baseBars.map((v, i) => v + ((tick + i) % 5) * 2 - 4);
  return (
    <div style={{
      borderRadius: 16,
      background: '#0C0710',
      border: '1px solid rgba(255,255,255,0.06)',
      padding: 22,
      display: 'flex', flexDirection: 'column', gap: 14,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div className="eyebrow-cap">This week · auto</div>
          <div style={{
            fontFamily: 'Fraunces, serif', fontSize: 28, marginTop: 6, fontWeight: 400, letterSpacing: '-0.02em',
          }}>
            <span className="gradient-text">+38%</span> reach
          </div>
        </div>
        <Chip kind="success">12 live</Chip>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 100 }}>
        {bars.map((v, i) => (
          <div key={i} style={{
            flex: 1,
            height: `${v}%`,
            borderRadius: 4,
            background: i === bars.length - 1
              ? 'var(--gradient)'
              : 'linear-gradient(180deg, rgba(236,72,153,0.30) 0%, rgba(192,38,211,0.10) 100%)',
            border: i === bars.length - 1 ? 'none' : '1px solid rgba(236,72,153,0.20)',
            transition: 'height 800ms cubic-bezier(0.22,1,0.36,1)',
            boxShadow: i === bars.length - 1 ? '0 0 24px rgba(236,72,153,0.40)' : 'none',
          }}/>
        ))}
      </div>
      <hr className="hr-grad" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#C9C0C9' }}>
          <span style={{ color: 'var(--grad-b)' }}>↳</span>&nbsp; Hooks at 3-second mark over-perform by <b style={{ color: '#F5EFEA' }}>2.4×</b>
        </div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#C9C0C9' }}>
          <span style={{ color: 'var(--grad-b)' }}>↳</span>&nbsp; Next week's brief reweighted ↻
        </div>
      </div>
    </div>
  );
}

function Hero({ variant, active, setActive }) {
  if (variant === 'B') return <HeroB active={active} setActive={setActive} />;
  if (variant === 'C') return <HeroC active={active} setActive={setActive} />;
  return <HeroA active={active} setActive={setActive} />;
}

Object.assign(window, { Hero, HeroA, HeroB, HeroC });
