// agents.jsx — animated agent roster (cycling) + agent details

const AGENTS = [
  {
    num: '01',
    name: 'The Strategist',
    role: 'RESEARCH',
    status: { label: 'Finding hooks', kind: 'default' },
    summary: 'Scrapes the open web, your past posts, and trending audio to surface the angles your audience hasn\'t seen yet.',
    inputs: ['Last 90 days of analytics', 'Competitor feeds', 'Trending sounds & topics'],
    outputs: ['7 hooks · ranked by predicted reach', 'A weekly content brief'],
    cycleStatus: ['Scanning 412 sources', 'Reading top 23 posts', '7 hooks ranked'],
  },
  {
    num: '02',
    name: 'The Writer',
    role: 'CREATOR',
    status: { label: 'Drafting posts', kind: 'default' },
    summary: 'Writes in your voice — captions, scripts, hooks, CTAs — across every platform you\'ve connected.',
    inputs: ['Your tone profile', 'The Strategist\'s brief', 'Your last 50 best-performing posts'],
    outputs: ['12 posts · TikTok, IG, X, LinkedIn', '3 long-form scripts'],
    cycleStatus: ['Drafting hook 1/12', 'Adapting for LinkedIn', '12 drafts complete'],
  },
  {
    num: '03',
    name: 'The Editor',
    role: 'GUARDRAIL',
    status: { label: 'On-brand ✓', kind: 'success' },
    summary: 'Catches off-brand language, banned claims, and tone drift before anything reaches a queue.',
    inputs: ['Your brand voice doc', 'Compliance & banned-words list', 'Style memory from past edits'],
    outputs: ['Pass/fail per draft', 'Suggested rewrites · 2 of 12'],
    cycleStatus: ['Checking voice', '2 rewrites suggested', 'All on-brand ✓'],
  },
  {
    num: '04',
    name: 'The Scheduler',
    role: 'PUBLISHER',
    status: { label: 'Queued · 12 posts', kind: 'default' },
    summary: 'Slots every approved post into the time-of-day window your audience actually shows up.',
    inputs: ['Per-platform best-time models', 'Your posting cap', 'Holiday & blackout calendar'],
    outputs: ['12 posts queued · next 7 days', 'Auto-DM follow-up · 4 enabled'],
    cycleStatus: ['Picking time slots', 'Queueing post 8/12', '12 posts queued'],
  },
  {
    num: '05',
    name: 'The Analyst',
    role: 'CLOSED-LOOP',
    status: { label: 'Next week rewritten ↻', kind: 'grad' },
    summary: 'Reads the numbers, finds what worked, and feeds the lesson back into next week\'s brief — automatically.',
    inputs: ['Engagement, watch-time, conversion', 'A/B variants from last week', 'Audience demographic shifts'],
    outputs: ['Top 3 patterns · weighted', 'Updated brief · sent to The Strategist'],
    cycleStatus: ['Reading 14 posts of data', 'Top 3 patterns weighted', 'Next week rewritten ↻'],
  },
];

// ── Agent stack used in HERO (compact, cycling) ─────────────────────────────
function AgentStack({ active, onActiveChange, compact = false }) {
  const handleEnter = (i) => onActiveChange && onActiveChange(i);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, position: 'relative' }}>
      {AGENTS.map((a, i) => {
        const isActive = i === active;
        return (
          <div
            key={a.num}
            onMouseEnter={() => handleEnter(i)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              padding: compact ? '14px 16px' : '18px 20px',
              borderRadius: 16,
              background: isActive
                ? 'linear-gradient(180deg, #1A1020 0%, #15101A 100%)'
                : '#15101A',
              border: isActive ? '1px solid rgba(236,72,153,0.40)' : '1px solid rgba(255,255,255,0.06)',
              boxShadow: isActive
                ? 'inset 0 1px 0 rgba(255,255,255,0.04), 0 24px 60px -20px rgba(236,72,153,0.50)'
                : 'inset 0 1px 0 rgba(255,255,255,0.04)',
              transition: 'border-color 320ms cubic-bezier(0.22,1,0.36,1), box-shadow 320ms cubic-bezier(0.22,1,0.36,1), background 320ms ease, transform 320ms cubic-bezier(0.22,1,0.36,1)',
              transform: isActive ? 'translateX(-4px)' : 'translateX(0)',
              cursor: 'pointer',
            }}
          >
            <span style={{
              fontFamily: 'Fraunces, serif',
              fontStyle: 'italic',
              fontSize: compact ? 28 : 34,
              lineHeight: 1,
              minWidth: 42,
              opacity: isActive ? 1 : 0.6,
              background: isActive ? 'var(--gradient)' : 'none',
              WebkitBackgroundClip: isActive ? 'text' : 'unset',
              backgroundClip: isActive ? 'text' : 'unset',
              color: isActive ? 'transparent' : '#EC4899',
              WebkitTextFillColor: isActive ? 'transparent' : '#EC4899',
              transition: 'opacity 320ms ease',
            }}>{a.num}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: compact ? 16 : 17, fontWeight: 600, color: '#F5EFEA' }}>{a.name}</div>
              <div className="eyebrow-cap" style={{ marginTop: 2 }}>{a.role}</div>
            </div>
            <Chip kind={a.status.kind === 'grad' ? 'grad' : a.status.kind === 'success' ? 'success' : 'default'}>
              {a.status.label}
            </Chip>
          </div>
        );
      })}

      <div style={{
        marginTop: 14, paddingTop: 16, borderTop: '1px dotted #5A525E',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
      }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {[0,1,2,3,4].map(i => (
            <span key={i} style={{
              width: 6, height: 6, borderRadius: '50%',
              background: i <= active ? 'var(--grad-b)' : '#3A3340',
              transition: 'background 320ms ease, box-shadow 320ms ease',
              boxShadow: i === active ? '0 0 8px var(--grad-b)' : 'none',
            }}/>
          ))}
        </div>
        <span className="tagline" style={{ fontSize: 14 }}>Every week, smarter.</span>
      </div>
    </div>
  );
}

// ── AgentDeepDive — the bigger "Meet the agents" section ────────────────────
function AgentDeepDive() {
  const [active, setActive] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setActive(i => (i + 1) % AGENTS.length), 4200);
    return () => clearInterval(t);
  }, []);
  const a = AGENTS[active];
  // step index for the small cycling status messages
  const [step, setStep] = React.useState(0);
  React.useEffect(() => {
    setStep(0);
    const t = setInterval(() => setStep(s => Math.min(s + 1, a.cycleStatus.length - 1)), 1100);
    return () => clearInterval(t);
  }, [active]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 32, alignItems: 'stretch' }}>
      {/* left: agent picker */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {AGENTS.map((ag, i) => {
          const sel = i === active;
          return (
            <button
              key={ag.num}
              onClick={() => setActive(i)}
              style={{
                textAlign: 'left',
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '14px 16px',
                borderRadius: 14,
                background: sel ? 'linear-gradient(180deg, #1A1020 0%, #15101A 100%)' : 'transparent',
                border: sel ? '1px solid rgba(236,72,153,0.35)' : '1px solid rgba(255,255,255,0.04)',
                cursor: 'pointer',
                transition: 'all 320ms cubic-bezier(0.22,1,0.36,1)',
              }}
            >
              <span style={{
                fontFamily: 'Fraunces, serif',
                fontStyle: 'italic',
                fontSize: 26,
                lineHeight: 1,
                minWidth: 36,
                background: 'var(--gradient)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                WebkitTextFillColor: 'transparent',
                opacity: sel ? 1 : 0.45,
              }}>{ag.num}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 15, color: sel ? '#F5EFEA' : '#C9C0C9' }}>{ag.name}</div>
                <div className="eyebrow-cap" style={{ marginTop: 2 }}>{ag.role}</div>
              </div>
              {sel && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--grad-b)', boxShadow: '0 0 10px var(--grad-b)' }} />}
            </button>
          );
        })}
      </div>

      {/* right: agent detail card */}
      <div className="card card-glow" style={{ padding: 36, display: 'flex', flexDirection: 'column', gap: 24, minHeight: 420 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 24 }}>
          <div>
            <div className="eyebrow-cap" style={{ marginBottom: 10 }}>{a.role}</div>
            <h3 style={{
              fontFamily: 'Fraunces, serif',
              fontSize: 44, lineHeight: 1.05, letterSpacing: '-0.02em',
              fontWeight: 400, color: '#F5EFEA', margin: 0,
            }}>
              <span className="gradient-text">{a.num}</span> &nbsp; {a.name}
            </h3>
          </div>
          <Chip kind="grad">
            <span className="spin" style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: '#fff', opacity: 0.8 }} />
            Working
          </Chip>
        </div>

        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, lineHeight: 1.6, color: '#C9C0C9', margin: 0, maxWidth: 640 }}>
          {a.summary}
        </p>

        <hr className="hr-grad" />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <div>
            <div className="eyebrow-cap" style={{ marginBottom: 12 }}>Inputs</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {a.inputs.map((it) => (
                <li key={it} style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#C9C0C9', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--grad-b)', flexShrink: 0 }}>↳</span>
                  {it}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="eyebrow-cap" style={{ marginBottom: 12 }}>Outputs</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {a.outputs.map((it) => (
                <li key={it} style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#F5EFEA', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <span style={{
                    background: 'var(--gradient)', WebkitBackgroundClip: 'text', backgroundClip: 'text',
                    color: 'transparent', WebkitTextFillColor: 'transparent', flexShrink: 0,
                  }}>→</span>
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* live-cycle status strip */}
        <div style={{ marginTop: 'auto', paddingTop: 12, display: 'flex', alignItems: 'center', gap: 12, fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#8A828F' }}>
          <span style={{
            width: 8, height: 8, borderRadius: '50%',
            background: 'var(--grad-b)',
            boxShadow: '0 0 10px var(--grad-b)',
            animation: 'softPulse 1.6s ease-in-out infinite',
          }} />
          <span>{a.cycleStatus[step]}</span>
          <span style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, rgba(236,72,153,0.30), transparent)' }} />
          <span>auto</span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { AGENTS, AgentStack, AgentDeepDive });
