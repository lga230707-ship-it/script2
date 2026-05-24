// primitives.jsx — shared UI primitives (Btn, Chip, Eyebrow, Reveal, Logo, Nav)

function Btn({ variant = 'primary', size = 'md', children, onClick, style, as = 'button', href, ...rest }) {
  const cls = `btn ${variant === 'primary' ? 'btn-primary' : variant === 'ghost' ? 'btn-ghost' : 'btn-link'} ${size === 'lg' ? 'btn-lg' : size === 'sm' ? 'btn-sm' : ''}`;
  if (as === 'a') return <a href={href || '#'} className={cls} style={style} onClick={onClick} {...rest}>{children}</a>;
  return <button className={cls} style={style} onClick={onClick} {...rest}>{children}</button>;
}

function Chip({ kind = 'default', children, style }) {
  const cls = kind === 'success' ? 'chip chip-success' : kind === 'grad' ? 'chip chip-grad' : 'chip';
  return <span className={cls} style={style}>{children}</span>;
}

function EyebrowPill({ children }) {
  return (
    <div className="eyebrow-pill">
      <span className="dot" />
      <span>{children}</span>
    </div>
  );
}

function Eyebrow({ children, style }) {
  return <div className="eyebrow-cap" style={style}>{children}</div>;
}

// Reveal — disabled entry animation; kept as a passthrough so existing
// call sites still compile. Avoids fragile transition/animation pipelines
// that can stall mid-flight inside iframes.
function Reveal({ children, delay = 0, as: Tag = 'div', style, className = '' }) {
  return (
    <Tag className={className} style={style}>
      {children}
    </Tag>
  );
}

function LogoMark({ size = 22 }) {
  // Inline SVG version of the brand mark — closer to "play/pilot indicator"
  // outlined circle with inward chevron.
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lm-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="50%" stopColor="var(--grad-b)" />
          <stop offset="100%" stopColor="var(--grad-c)" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="10" stroke="url(#lm-grad)" strokeWidth="1.6" />
      <path d="M9.5 8.5 L14 12 L9.5 15.5" stroke="url(#lm-grad)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Wordmark({ markSize = 22 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap', flexShrink: 0 }}>
      <LogoMark size={markSize} />
      <span style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: 15,
        fontWeight: 600,
        color: '#F5EFEA',
        letterSpacing: '-0.01em',
      }}>Script Pilot AI</span>
    </span>
  );
}

// Sticky pill nav
function Nav({ active = 'Home', onCta }) {
  const links = ['How it works', 'Agents', 'Pricing', 'Testimonials', 'FAQ'];
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div style={{
      position: 'sticky',
      top: 16,
      zIndex: 50,
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      pointerEvents: 'none',
      padding: '0 16px',
    }}>
      <nav style={{
        pointerEvents: 'auto',
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        padding: '8px 8px 8px 22px',
        width: '100%',
        maxWidth: 1040,
        background: scrolled ? 'rgba(15, 8, 20, 0.78)' : 'rgba(15, 8, 20, 0.55)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 999,
        boxShadow: scrolled ? '0 16px 40px -12px rgba(0,0,0,0.70)' : '0 12px 32px -8px rgba(0,0,0,0.50)',
        transition: 'background 320ms ease, box-shadow 320ms ease',
      }}>
        <a href="#top" style={{ textDecoration: 'none', display: 'inline-flex' }}><Wordmark /></a>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: 2 }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s+/g,'-')}`} style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 14,
              fontWeight: 500,
              textDecoration: 'none',
              padding: '8px 14px',
              borderRadius: 999,
              color: l === active ? '#F5EFEA' : '#8A828F',
              transition: 'color 180ms ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#F5EFEA'}
            onMouseLeave={(e) => e.currentTarget.style.color = l === active ? '#F5EFEA' : '#8A828F'}
            >{l}</a>
          ))}
        </div>
        <Btn variant="link" size="sm">Sign in</Btn>
        <Btn variant="primary" size="sm" onClick={onCta}>Start free →</Btn>
      </nav>
    </div>
  );
}

Object.assign(window, { Btn, Chip, EyebrowPill, Eyebrow, Reveal, LogoMark, Wordmark, Nav });
