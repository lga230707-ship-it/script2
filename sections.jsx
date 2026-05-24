// sections.jsx — How it works, Stats, Testimonials, Pricing, FAQ, CTA, Footer

// ── HOW IT WORKS ─────────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    {
      n: '01',
      title: 'Onboard your brand',
      body: 'Drop in a few links, your last 50 posts, or paste your voice doc. Script Pilot builds a tone profile in 4 minutes.',
      meta: '4 min · one-time',
    },
    {
      n: '02',
      title: 'Connect your platforms',
      body: 'TikTok, IG, X, LinkedIn, YouTube Shorts. The Scheduler learns your audience\'s best windows in week one.',
      meta: '5 platforms · OAuth',
    },
    {
      n: '03',
      title: 'Approve once a week',
      body: 'Every Monday, 12 drafts land in your queue. Approve, edit, or skip. The Analyst watches what flies.',
      meta: '~9 min/wk · Mondays',
    },
    {
      n: '04',
      title: 'Watch it compound',
      body: 'Each week\'s results rewrite next week\'s brief. Week 4 doesn\'t look like week 1 — and you didn\'t have to do anything.',
      meta: 'closed-loop · automatic',
    },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
      {steps.map((s, i) => (
        <Reveal key={s.n} delay={i * 100}>
          <div className="card" style={{ padding: 24, height: '100%', display: 'flex', flexDirection: 'column', gap: 14, position: 'relative' }}>
            <div style={{
              fontFamily: 'Fraunces, serif', fontStyle: 'italic',
              fontSize: 42, lineHeight: 1, letterSpacing: '-0.02em',
              background: 'var(--gradient)',
              WebkitBackgroundClip: 'text', backgroundClip: 'text',
              color: 'transparent', WebkitTextFillColor: 'transparent',
            }}>{s.n}</div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 600, color: '#F5EFEA' }}>{s.title}</div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, lineHeight: 1.6, color: '#C9C0C9' }}>{s.body}</div>
            <div style={{ marginTop: 'auto', paddingTop: 12, borderTop: '1px dotted #3A3340' }}>
              <span className="eyebrow-cap">{s.meta}</span>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

// ── STATS BAND ───────────────────────────────────────────────────────────────
function StatsBand() {
  const stats = [
    { v: '4.2M', l: 'Posts generated', s: 'across 1,400 brands' },
    { v: '+38%', l: 'Avg week-over-week reach', s: 'after week 4' },
    { v: '11.5h', l: 'Saved per team / wk', s: 'measured, not estimated' },
    { v: '94%', l: 'On-brand on first pass', s: 'flagged by The Editor' },
  ];
  return (
    <div className="card" style={{
      padding: 0, overflow: 'hidden',
      display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
    }}>
      {stats.map((s, i) => (
        <div key={s.l} style={{
          padding: 36,
          borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
          display: 'flex', flexDirection: 'column', gap: 6,
        }}>
          <div style={{
            fontFamily: 'Fraunces, serif', fontWeight: 400,
            fontSize: 56, lineHeight: 1, letterSpacing: '-0.025em',
            background: 'var(--gradient)',
            WebkitBackgroundClip: 'text', backgroundClip: 'text',
            color: 'transparent', WebkitTextFillColor: 'transparent',
          }}>{s.v}</div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 600, color: '#F5EFEA', marginTop: 8 }}>{s.l}</div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#8A828F' }}>{s.s}</div>
        </div>
      ))}
    </div>
  );
}

// ── TESTIMONIALS ─────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    quote: 'I stopped writing the brief on Sunday nights. Week 4 outperformed week 1 by every metric — I didn\'t change anything except let it run.',
    name: 'Mara Aldana',
    title: 'Head of content · Lumen Health',
    initial: 'M',
    metric: { v: '+62%', l: 'reach by week 4' },
  },
  {
    quote: 'The Editor catches things I\'d miss at 11pm. It\'s the first AI tool that doesn\'t make me proofread it twice.',
    name: 'Jonas Reiter',
    title: 'Founder · Maple & Mortar',
    initial: 'J',
    metric: { v: '94%', l: 'on-brand first pass' },
  },
  {
    quote: 'We replaced two contractors and an agency retainer. The Analyst alone is worth the seat — it tells us what to make next.',
    name: 'Priya Kohli',
    title: 'CMO · Gravel & Grace',
    initial: 'P',
    metric: { v: '11h', l: 'saved per week' },
  },
  {
    quote: 'I was skeptical of voice cloning. After 2 weeks of training, my team couldn\'t tell which posts I wrote.',
    name: 'Theo Bask',
    title: 'Solo creator · 240k followers',
    initial: 'T',
    metric: { v: '4×', l: 'avg saves/post' },
  },
];

function Testimonials() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
      {TESTIMONIALS.map((t, i) => (
        <Reveal key={t.name} delay={i * 80}>
          <div className="card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18, height: '100%' }}>
            <div style={{
              fontFamily: 'Fraunces, serif', fontStyle: 'italic',
              fontSize: 42, lineHeight: 1, color: 'var(--grad-b)', opacity: 0.5,
              marginBottom: -12,
            }}>"</div>
            <p style={{
              fontFamily: 'Fraunces, serif',
              fontSize: 22,
              lineHeight: 1.35,
              letterSpacing: '-0.01em',
              color: '#F5EFEA',
              fontWeight: 400,
              margin: 0,
              textWrap: 'pretty',
            }}>{t.quote}</p>

            <div style={{
              marginTop: 'auto',
              paddingTop: 18,
              borderTop: '1px dotted #3A3340',
              display: 'flex', alignItems: 'center', gap: 14,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: 'var(--gradient)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Fraunces, serif', fontStyle: 'italic',
                fontSize: 18, color: '#fff', fontWeight: 500,
              }}>{t.initial}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 600, color: '#F5EFEA' }}>{t.name}</div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#8A828F' }}>{t.title}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{
                  fontFamily: 'Fraunces, serif', fontSize: 24, lineHeight: 1, fontWeight: 400, letterSpacing: '-0.02em',
                  background: 'var(--gradient)',
                  WebkitBackgroundClip: 'text', backgroundClip: 'text',
                  color: 'transparent', WebkitTextFillColor: 'transparent',
                }}>{t.metric.v}</div>
                <div className="eyebrow-cap" style={{ marginTop: 4 }}>{t.metric.l}</div>
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

// Logo strip — simple typographic brand row
function LogoStrip() {
  const brands = ['Maple & Mortar', 'Lumen Health', 'Gravel & Grace', 'Halftone Labs', 'Northbound', 'Quartzlight', 'Ferment & Co.'];
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      gap: 32, flexWrap: 'wrap',
      padding: '24px 0',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
    }}>
      {brands.map((b) => (
        <span key={b} style={{
          fontFamily: 'Fraunces, serif', fontStyle: 'italic',
          fontSize: 22, color: '#5A525E',
          letterSpacing: '-0.01em',
          transition: 'color 320ms ease',
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = '#C9C0C9'}
        onMouseLeave={(e) => e.currentTarget.style.color = '#5A525E'}
        >{b}</span>
      ))}
    </div>
  );
}

// ── PRICING ──────────────────────────────────────────────────────────────────
function Pricing() {
  const [yearly, setYearly] = React.useState(true);
  const tiers = [
    {
      name: 'Solo',
      tagline: 'For one creator finding their rhythm',
      monthly: 39,
      yearly: 29,
      cta: 'Start free trial',
      ctaVariant: 'ghost',
      features: [
        '12 drafts per week',
        '2 platforms',
        'Voice training · 50 posts',
        'Weekly closed-loop learning',
        'Email support',
      ],
    },
    {
      name: 'Studio',
      tagline: 'For teams and brands compounding output',
      monthly: 149,
      yearly: 119,
      cta: 'Start free trial',
      ctaVariant: 'primary',
      featured: true,
      features: [
        '60 drafts per week',
        'All 5 platforms · YouTube Shorts',
        'Voice training · unlimited',
        '3 brand voices',
        'Approval workflow · 5 seats',
        'Priority closed-loop · daily',
      ],
    },
    {
      name: 'Agency',
      tagline: 'For agencies running many brands',
      monthly: null,
      yearly: null,
      cta: 'Talk to us',
      ctaVariant: 'ghost',
      features: [
        'Unlimited brands',
        'White-label client portals',
        'API & webhooks',
        'SSO · SOC 2 · DPA',
        'Dedicated agent tuning',
        'Solutions partner',
      ],
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* monthly/yearly toggle */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{
          display: 'inline-flex', padding: 4, borderRadius: 999,
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
        }}>
          {[{k: false, l: 'Monthly'}, {k: true, l: 'Yearly · save 25%'}].map((opt) => (
            <button key={opt.l} onClick={() => setYearly(opt.k)} style={{
              padding: '8px 18px', borderRadius: 999, border: 0, cursor: 'pointer',
              background: yearly === opt.k ? 'var(--gradient)' : 'transparent',
              color: yearly === opt.k ? '#fff' : '#C9C0C9',
              fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600,
              boxShadow: yearly === opt.k ? '0 8px 24px -8px rgba(236,72,153,0.50)' : 'none',
              transition: 'all 320ms ease',
            }}>{opt.l}</button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, alignItems: 'stretch' }}>
        {tiers.map((t) => {
          const price = yearly ? t.yearly : t.monthly;
          return (
            <div key={t.name} className={`card ${t.featured ? 'card-glow' : ''}`} style={{
              padding: 32, display: 'flex', flexDirection: 'column', gap: 18,
              position: 'relative', height: '100%',
              background: t.featured ? 'linear-gradient(180deg, #1A1020 0%, #110B16 100%)' : undefined,
            }}>
              {t.featured && (
                <div style={{ position: 'absolute', top: -12, left: 32 }}>
                  <Chip kind="grad">Most chosen</Chip>
                </div>
              )}
              <div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 600, color: '#F5EFEA' }}>{t.name}</div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#8A828F', marginTop: 4 }}>{t.tagline}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                {price !== null ? (
                  <>
                    <span style={{
                      fontFamily: 'Fraunces, serif', fontWeight: 400,
                      fontSize: 56, lineHeight: 1, letterSpacing: '-0.025em',
                      color: '#F5EFEA',
                    }}>${price}</span>
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#8A828F' }}>/mo · {yearly ? 'billed yearly' : 'billed monthly'}</span>
                  </>
                ) : (
                  <span style={{
                    fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 400,
                    fontSize: 40, lineHeight: 1, letterSpacing: '-0.02em',
                    color: '#F5EFEA',
                  }}>Custom</span>
                )}
              </div>

              <Btn variant={t.ctaVariant} style={{ justifyContent: 'center' }}>
                {t.cta} →
              </Btn>

              <hr style={{ border: 0, borderTop: '1px dotted #3A3340', margin: '4px 0' }} />

              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {t.features.map((f) => (
                  <li key={f} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#C9C0C9' }}>
                    <span style={{
                      flexShrink: 0,
                      background: 'var(--gradient)',
                      WebkitBackgroundClip: 'text', backgroundClip: 'text',
                      color: 'transparent', WebkitTextFillColor: 'transparent',
                      fontWeight: 600,
                    }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── FAQ ──────────────────────────────────────────────────────────────────────
const FAQS = [
  {
    q: 'Does it actually sound like me, or like an AI pretending to be me?',
    a: 'The Writer trains on your last 50 posts, your voice doc, and any edits you make in the first two weeks. Most users say it crosses the "indistinguishable" line at week 3. You can override any time — every edit is a signal.',
  },
  {
    q: 'What happens when a post flops?',
    a: 'The Analyst doesn\'t care about a single post. It looks at patterns across the week — hooks, length, cadence, time-of-day — and feeds the lessons back into next week\'s brief. The brief literally rewrites itself.',
  },
  {
    q: 'Which platforms do you publish to?',
    a: 'TikTok, Instagram, X, LinkedIn, and YouTube Shorts. Threads and Bluesky are in beta on Studio plans.',
  },
  {
    q: 'Is my voice data safe? Do you train on it?',
    a: 'Your voice profile is yours and only used for your account. We don\'t use customer content to train shared models. SOC 2 Type II, DPA available, and a kill-switch that wipes everything in 24 hours if you ask.',
  },
  {
    q: 'Can I keep a human in the loop?',
    a: 'Yes — every plan supports an approval queue. The Editor can pre-flag drafts, you approve in batches. Most teams move to "approve weekly" by week 3. Some never do, and that\'s fine too.',
  },
  {
    q: 'How is this different from a regular AI writing tool?',
    a: 'The closed loop. Most tools generate. Script Pilot generates, publishes, watches the result, and rewrites the brief — with five specialised agents instead of one prompt. The compounding is the product.',
  },
];

function FAQItem({ q, a, open, onToggle }) {
  return (
    <div style={{
      borderRadius: 14,
      background: open ? 'linear-gradient(180deg, #1A1020 0%, #15101A 100%)' : '#15101A',
      border: open ? '1px solid rgba(236,72,153,0.30)' : '1px solid rgba(255,255,255,0.06)',
      transition: 'all 320ms cubic-bezier(0.22,1,0.36,1)',
      overflow: 'hidden',
    }}>
      <button onClick={onToggle} style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 16,
        padding: '20px 24px',
        background: 'transparent', border: 0, cursor: 'pointer',
        textAlign: 'left',
        fontFamily: 'Inter, sans-serif', fontSize: 17, fontWeight: 500, color: '#F5EFEA',
      }}>
        <span style={{ flex: 1 }}>{q}</span>
        <span style={{
          width: 28, height: 28, borderRadius: '50%',
          background: open ? 'var(--gradient)' : 'rgba(255,255,255,0.04)',
          border: open ? 'none' : '1px solid rgba(255,255,255,0.08)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16, color: '#fff',
          transition: 'all 320ms ease',
          transform: open ? 'rotate(45deg)' : 'rotate(0)',
          flexShrink: 0,
        }}>+</span>
      </button>
      <div style={{
        maxHeight: open ? 240 : 0,
        opacity: open ? 1 : 0,
        transition: 'max-height 400ms cubic-bezier(0.22,1,0.36,1), opacity 320ms ease',
        overflow: 'hidden',
      }}>
        <div style={{
          padding: '0 24px 22px',
          fontFamily: 'Inter, sans-serif', fontSize: 15, lineHeight: 1.65, color: '#C9C0C9',
          maxWidth: 760,
        }}>{a}</div>
      </div>
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = React.useState(0);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 880, margin: '0 auto' }}>
      {FAQS.map((f, i) => (
        <FAQItem key={f.q} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
      ))}
    </div>
  );
}

// ── FINAL CTA ────────────────────────────────────────────────────────────────
function FinalCTA() {
  return (
    <div className="card card-glow" style={{
      padding: '64px 48px',
      textAlign: 'center',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20,
      position: 'relative', overflow: 'hidden',
      background: 'radial-gradient(800px 500px at 50% 0%, rgba(192,38,211,0.20) 0%, rgba(192,38,211,0) 60%), linear-gradient(180deg, #1A1020 0%, #110B16 100%)',
      animation: 'softPulse 4s ease-in-out infinite',
    }}>
      <EyebrowPill>Stop guessing. Start compounding.</EyebrowPill>
      <h2 style={{
        fontFamily: 'Fraunces, serif', fontWeight: 400,
        fontSize: 64, lineHeight: 1.05, letterSpacing: '-0.025em',
        color: '#F5EFEA', margin: 0, maxWidth: 760, textWrap: 'balance',
      }}>
        Let your <span className="gradient-text">results</span> write next week.
      </h2>
      <p style={{
        fontFamily: 'Inter, sans-serif', fontSize: 18, lineHeight: 1.6, color: '#C9C0C9',
        margin: 0, maxWidth: 540,
      }}>
        14-day free trial. Your brand voice is trained in the first 4 minutes. The compounding starts in week 2.
      </p>
      <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
        <Btn variant="primary" size="lg">Start free trial →</Btn>
        <Btn variant="ghost" size="lg">Book a 15-min walk-through</Btn>
      </div>
      <div style={{ display: 'flex', gap: 24, marginTop: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
        {['No credit card required', 'Cancel anytime', 'Trained on your voice'].map(t => (
          <span key={t} style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#8A828F', display: 'inline-flex', gap: 6 }}>
            <span style={{ color: 'var(--grad-b)' }}>✓</span>{t}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── FOOTER ───────────────────────────────────────────────────────────────────
function SiteFooter() {
  const cols = [
    { title: 'Product', items: ['How it works', 'The agents', 'Pricing', 'Changelog', 'Integrations'] },
    { title: 'Company', items: ['About', 'Careers', 'Press', 'Contact'] },
    { title: 'Resources', items: ['Docs', 'Brand voice guide', 'Status', 'Security'] },
  ];
  return (
    <footer style={{
      maxWidth: 1200, margin: '0 auto', padding: '80px 32px 48px',
      borderTop: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr', gap: 48 }}>
        <div>
          <Wordmark markSize={26} />
          <p className="tagline" style={{ fontSize: 22, marginTop: 18, lineHeight: 1.3 }}>
            Every week, smarter.
          </p>
          <div style={{ marginTop: 22, display: 'flex', gap: 8 }}>
            <Btn variant="primary" size="sm">Start free →</Btn>
          </div>
        </div>
        {cols.map(c => (
          <div key={c.title}>
            <div className="eyebrow-cap" style={{ marginBottom: 16 }}>{c.title}</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {c.items.map(i => (
                <li key={i}>
                  <a href="#" style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#C9C0C9', textDecoration: 'none', transition: 'color 200ms ease' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#F5EFEA'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#C9C0C9'}
                  >{i}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 56, paddingTop: 24, borderTop: '1px dotted #3A3340',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#5A525E',
      }}>
        <span>© 2026 Script Pilot AI · All rights reserved.</span>
        <span>Trained on your voice · Built for compounding output</span>
      </div>
    </footer>
  );
}

Object.assign(window, { HowItWorks, StatsBand, Testimonials, LogoStrip, Pricing, FAQ, FinalCTA, SiteFooter });
