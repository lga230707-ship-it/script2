// demo.jsx — Live brand-input → generated post playground & animated dashboard

const SAMPLE_BRANDS = [
  {
    name: 'Maple & Mortar',
    tagline: 'Small-batch sourdough · Brooklyn',
    voice: 'Warm, slightly nerdy about hydration',
    posts: [
      { platform: 'IG', hook: 'We baked the same loaf 142 times.', body: 'Here\'s what changed when we hit 75% hydration on bag #143 — and why your toast suddenly tastes better.', tag: '#sourdough #bakingscience' },
      { platform: 'TikTok', hook: 'POV: your starter is older than your dog.', body: 'A 6-year-old Brooklyn starter, a tour of the levain fridge, and the one rule we never break.', tag: 'with trending audio · ★4.2x reach' },
      { platform: 'X', hook: 'Hydration ≠ wetness. Fight me.', body: 'Quick thread on why bakers measure water as a % of flour and what changes at 65, 75, 85.', tag: '5-tweet thread' },
    ],
  },
  {
    name: 'Lumen Health',
    tagline: 'B2B telehealth · seed stage',
    voice: 'Direct, evidence-led, no-nonsense',
    posts: [
      { platform: 'LinkedIn', hook: 'We turned 17-minute clinic visits into 4 minutes of patient time.', body: 'How we re-routed 13 admin steps to async — without losing the human at the center.', tag: 'long-form · 380 words' },
      { platform: 'IG', hook: 'The 4-minute visit isn\'t a feature. It\'s a refusal.', body: 'A short video walkthrough of the new triage flow, with the 13 cuts called out.', tag: '90-sec reel' },
      { platform: 'X', hook: 'Telehealth isn\'t Zoom + a Rx pad.', body: 'Threading what we changed, what broke, and what we\'d build differently.', tag: '8-tweet thread' },
    ],
  },
  {
    name: 'Gravel & Grace',
    tagline: 'Cycling apparel · DTC',
    voice: 'Stoic, weather-pilled, dry humor',
    posts: [
      { platform: 'IG', hook: 'Bibs that don\'t flinch at 4°C and a tailwind that always lies.', body: 'A 6-photo carousel of the new merino-blend bib in the wild — and a note on why we shipped it in November.', tag: '6-photo carousel' },
      { platform: 'TikTok', hook: 'What 14,000 wet rides taught a thread count.', body: 'Quick cut of the lab test → field test → return rate timeline.', tag: '45-sec b-roll' },
      { platform: 'X', hook: 'Rain is honest. So are returns.', body: 'A thread on how we handle returns when the weather, not the bib, is the problem.', tag: '5-tweet thread' },
    ],
  },
];

function Playground() {
  const [brandIdx, setBrandIdx] = React.useState(0);
  const brand = SAMPLE_BRANDS[brandIdx];
  const [phase, setPhase] = React.useState('idle'); // idle | research | writing | done
  const [revealed, setRevealed] = React.useState(0);
  const [typedName, setTypedName] = React.useState(brand.name);
  const [editing, setEditing] = React.useState(false);

  const run = () => {
    setPhase('research');
    setRevealed(0);
    setTimeout(() => setPhase('writing'), 1200);
    setTimeout(() => { setPhase('done'); setRevealed(1); }, 2200);
    setTimeout(() => setRevealed(2), 2800);
    setTimeout(() => setRevealed(3), 3400);
  };

  React.useEffect(() => {
    setTypedName(brand.name);
    setPhase('idle');
    setRevealed(0);
  }, [brandIdx]);

  // auto-run once on mount
  React.useEffect(() => {
    const t = setTimeout(run, 600);
    return () => clearTimeout(t);
    // eslint-disable-next-line
  }, []);

  const phases = [
    { key: 'research', label: 'Strategist · researching', sub: 'Reading 412 sources' },
    { key: 'writing', label: 'Writer · drafting', sub: 'In your voice' },
    { key: 'done', label: 'Editor · approved', sub: 'On-brand ✓' },
  ];

  return (
    <div className="card" style={{
      padding: 0, overflow: 'hidden', display: 'grid', gridTemplateColumns: '380px 1fr', minHeight: 520,
    }}>
      {/* LEFT — input panel */}
      <div style={{
        padding: 32,
        borderRight: '1px solid rgba(255,255,255,0.06)',
        background: 'linear-gradient(180deg, #100A14 0%, #0C0710 100%)',
        display: 'flex', flexDirection: 'column', gap: 20,
      }}>
        <div className="eyebrow-cap">Try it · live</div>
        <div>
          <label style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#8A828F', display: 'block', marginBottom: 6 }}>Brand name</label>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '12px 14px', borderRadius: 12,
            background: '#08050C',
            border: editing ? '1px solid rgba(236,72,153,0.40)' : '1px solid rgba(255,255,255,0.08)',
            transition: 'border-color 200ms ease',
          }}>
            <input
              value={typedName}
              onChange={(e) => setTypedName(e.target.value)}
              onFocus={() => setEditing(true)}
              onBlur={() => setEditing(false)}
              style={{
                flex: 1,
                background: 'transparent', border: 0, outline: 'none',
                fontFamily: 'Inter, sans-serif', fontSize: 16, fontWeight: 600, color: '#F5EFEA',
              }}
            />
            {editing && <span className="caret" />}
          </div>
        </div>

        <div>
          <label style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#8A828F', display: 'block', marginBottom: 8 }}>Or pick a sample</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {SAMPLE_BRANDS.map((b, i) => {
              const sel = i === brandIdx;
              return (
                <button key={b.name} onClick={() => setBrandIdx(i)} style={{
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: sel ? 'rgba(236,72,153,0.10)' : 'rgba(255,255,255,0.02)',
                  border: sel ? '1px solid rgba(236,72,153,0.35)' : '1px solid rgba(255,255,255,0.06)',
                  color: sel ? '#F5EFEA' : '#C9C0C9',
                  cursor: 'pointer',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 13,
                  transition: 'all 200ms ease',
                }}>
                  <div style={{ fontWeight: 600, marginBottom: 2 }}>{b.name}</div>
                  <div style={{ color: '#8A828F', fontSize: 12 }}>{b.tagline}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#8A828F' }}>Voice</div>
          <div className="tagline" style={{ fontSize: 16, fontStyle: 'italic' }}>"{brand.voice}"</div>
          <Btn variant="primary" onClick={run} style={{ marginTop: 8, justifyContent: 'center' }}>
            {phase === 'idle' ? 'Generate this week →' : phase === 'done' ? 'Generate again →' : 'Working…'}
          </Btn>
        </div>
      </div>

      {/* RIGHT — output stream */}
      <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 16, position: 'relative', overflow: 'hidden' }}>
        {/* phase strip */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          {phases.map((p, i) => {
            const active = phase === p.key;
            const done = (phase === 'done' && i < 2) || (phase === 'writing' && i < 1) || (phase === 'done' && i === 2);
            return (
              <div key={p.key} style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '6px 12px', borderRadius: 999,
                background: active ? 'rgba(236,72,153,0.14)' : done ? 'rgba(16,185,129,0.10)' : 'rgba(255,255,255,0.03)',
                border: active ? '1px solid rgba(236,72,153,0.40)' : done ? '1px solid rgba(16,185,129,0.30)' : '1px solid rgba(255,255,255,0.06)',
                color: active ? '#F5EFEA' : done ? '#6FE3BB' : '#8A828F',
                fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 500,
                transition: 'all 320ms ease',
              }}>
                {active && <span className="spin" style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', border: '1.5px solid currentColor', borderTopColor: 'transparent' }} />}
                {done && <span>✓</span>}
                {p.label}
                <span style={{ opacity: 0.6 }}>· {p.sub}</span>
              </div>
            );
          })}
        </div>

        <hr className="hr-grad" />

        {/* Generated cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
          {brand.posts.slice(0, 3).map((p, i) => {
            const visible = i < revealed;
            return (
              <div key={i} style={{
                padding: 18,
                borderRadius: 14,
                background: '#15101A',
                border: '1px solid rgba(255,255,255,0.06)',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(12px)',
                transition: 'opacity 500ms cubic-bezier(0.22,1,0.36,1), transform 500ms cubic-bezier(0.22,1,0.36,1)',
                display: 'flex', flexDirection: 'column', gap: 8,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{
                    fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 600,
                    letterSpacing: '0.14em', textTransform: 'uppercase',
                    color: 'var(--grad-b)',
                    padding: '4px 8px', borderRadius: 6,
                    background: 'rgba(236,72,153,0.10)',
                    border: '1px solid rgba(236,72,153,0.25)',
                  }}>{p.platform}</span>
                  <span className="eyebrow-cap" style={{ color: '#5A525E' }}>{p.tag}</span>
                </div>
                <div style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: 22, lineHeight: 1.2, letterSpacing: '-0.01em',
                  color: '#F5EFEA',
                  fontWeight: 400,
                }}>{p.hook}</div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, lineHeight: 1.55, color: '#C9C0C9' }}>
                  {p.body}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          paddingTop: 12, borderTop: '1px dotted #3A3340',
          fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#8A828F',
        }}>
          <span>3 of 12 drafts shown · this is a demo, your voice trains it further</span>
          <a href="#pricing" style={{ color: 'var(--grad-b)', textDecoration: 'none', fontWeight: 600 }}>Run on your brand →</a>
        </div>
      </div>
    </div>
  );
}

// ── Animated dashboard preview ──────────────────────────────────────────────

function DashboardPreview() {
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setTick(x => x + 1), 1400);
    return () => clearInterval(t);
  }, []);

  // bar chart data — shifts every tick
  const baseBars = [42, 58, 51, 72, 64, 88, 95];
  const bars = baseBars.map((v, i) => v + ((tick + i) % 5) * 2 - 4);
  const days = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

  // queued posts that scroll
  const queue = [
    { time: 'Tue · 9:14a', platform: 'IG', text: 'POV: your starter is older than your dog.', state: 'live' },
    { time: 'Tue · 6:30p', platform: 'TikTok', text: 'We baked the same loaf 142 times.', state: 'queued' },
    { time: 'Wed · 8:00a', platform: 'X', text: 'Hydration ≠ wetness. Fight me.', state: 'queued' },
    { time: 'Wed · 7:00p', platform: 'LinkedIn', text: 'What 6 years of starter taught us about retention.', state: 'queued' },
    { time: 'Thu · 11:30a', platform: 'IG', text: 'A tour of the levain fridge.', state: 'editing' },
  ];

  return (
    <div className="card card-glow" style={{
      padding: 0, overflow: 'hidden',
      display: 'grid', gridTemplateColumns: '1fr 360px',
      minHeight: 520,
    }}>
      {/* main stage */}
      <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div className="eyebrow-cap">This week · auto</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 30, color: '#F5EFEA', marginTop: 6, fontWeight: 400, letterSpacing: '-0.02em' }}>
              <span className="gradient-text">+38%</span>&nbsp; reach vs last week
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Chip kind="success">12 live</Chip>
            <Chip kind="default">↻ Re-learning</Chip>
          </div>
        </div>

        {/* bar chart */}
        <div style={{
          padding: 20, borderRadius: 12,
          background: '#0C0710',
          border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', flexDirection: 'column', gap: 14,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#8A828F' }}>
            <span>Reach · last 7 days</span>
            <span>peak Sun · 95k</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 140 }}>
            {bars.map((v, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{
                  width: '100%',
                  height: `${v}%`,
                  borderRadius: 4,
                  background: i === bars.length - 1
                    ? 'var(--gradient)'
                    : 'linear-gradient(180deg, rgba(236,72,153,0.30) 0%, rgba(192,38,211,0.10) 100%)',
                  border: i === bars.length - 1 ? 'none' : '1px solid rgba(236,72,153,0.20)',
                  transition: 'height 800ms cubic-bezier(0.22,1,0.36,1)',
                  boxShadow: i === bars.length - 1 ? '0 0 24px rgba(236,72,153,0.40)' : 'none',
                }}/>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: '#5A525E' }}>{days[i]}</div>
              </div>
            ))}
          </div>
        </div>

        {/* metrics row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          {[
            { label: 'Posts queued', value: '12', sub: 'next 7 days' },
            { label: 'Avg watch-time', value: '14.2s', sub: '↑ 2.4s' },
            { label: 'Saved hrs/wk', value: '11.5', sub: 'across team' },
          ].map((m) => (
            <div key={m.label} style={{
              padding: 16, borderRadius: 12,
              background: '#0C0710',
              border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div className="eyebrow-cap">{m.label}</div>
              <div style={{ fontFamily: 'Fraunces, serif', fontSize: 32, color: '#F5EFEA', marginTop: 8, lineHeight: 1, letterSpacing: '-0.02em' }}>
                {m.value}
              </div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#8A828F', marginTop: 4 }}>{m.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* right rail — queue */}
      <div style={{
        background: '#08050C',
        borderLeft: '1px solid rgba(255,255,255,0.06)',
        padding: 24,
        display: 'flex', flexDirection: 'column', gap: 12,
      }}>
        <div className="eyebrow-cap">Queue · this week</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
          {queue.map((q, i) => (
            <div key={i} style={{
              padding: '12px 14px',
              borderRadius: 10,
              background: q.state === 'live' ? 'rgba(236,72,153,0.10)' : '#15101A',
              border: q.state === 'live' ? '1px solid rgba(236,72,153,0.35)' : '1px solid rgba(255,255,255,0.06)',
              display: 'flex', flexDirection: 'column', gap: 4,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: '#8A828F' }}>{q.time}</span>
                <span style={{
                  fontFamily: 'Inter, sans-serif', fontSize: 10, fontWeight: 600,
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                  color: q.state === 'live' ? 'var(--grad-b)' : q.state === 'editing' ? '#F59E0B' : '#5A525E',
                }}>
                  {q.platform} · {q.state}
                </span>
              </div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#F5EFEA', lineHeight: 1.4 }}>
                {q.text}
              </div>
            </div>
          ))}
        </div>
        <div style={{ paddingTop: 10, borderTop: '1px dotted #3A3340', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#8A828F' }}>
          <span>Auto-refilled by The Analyst</span>
          <span style={{ color: 'var(--grad-b)' }}>↻</span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Playground, DashboardPreview, SAMPLE_BRANDS });
