/* Header.jsx — sticky top nav. */
function Header({ route, setRoute, isMobile }) {
  const [open, setOpen] = React.useState(false);
  const links = [
    { key: 'individuals', label: 'For individuals' },
    { key: 'insurers',    label: 'For insurers' },
    { key: 'about',       label: 'About' },
  ];
  return React.createElement(React.Fragment, null,
    React.createElement('header', {
      style: {
        position: 'sticky', top: 0, zIndex: 50,
        height: isMobile ? 64 : 72,
        background: 'rgba(250, 246, 239, 0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-line)',
      },
    },
      React.createElement('div', {
        className: 'container',
        style: { height: '100%', display: 'flex', alignItems: 'center', gap: isMobile ? 12 : 24 },
      },
        // Logo
        React.createElement('a', {
          href: '#', onClick: (e) => { e.preventDefault(); setRoute('home'); },
          style: { display: 'flex', alignItems: 'center' },
        },
          React.createElement('img', { src: '../../assets/logo.svg', alt: 'offbeat service', style: { height: isMobile ? 26 : 30 } })
        ),

        // Desktop nav
        !isMobile && React.createElement('nav', {
          style: { display: 'flex', gap: 24, fontFamily: "'Lato', sans-serif", fontSize: 15, fontWeight: 700, marginLeft: 8 },
        }, links.map(l => React.createElement('a', {
          key: l.key, href: '#',
          onClick: (e) => { e.preventDefault(); setRoute(l.key); },
          style: {
            color: route === l.key ? 'var(--color-navy-800)' : 'var(--color-ink-soft)',
            textDecoration: 'none', position: 'relative', padding: '4px 0',
          },
        }, l.label,
          route === l.key && React.createElement('svg', {
            style: { position: 'absolute', left: 0, right: 0, bottom: -10, width: '100%' },
            viewBox: '0 0 120 8', preserveAspectRatio: 'none', fill: 'none',
          }, React.createElement('path', {
            d: 'M0 4 Q 15 0, 30 4 T 60 4 T 90 4 T 120 4',
            stroke: 'var(--color-orange-500)', strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round',
          }))
        ))),

        React.createElement('div', { style: { flex: 1 } }),

        // Language badge
        !isMobile && React.createElement(LanguageBadge, { active: 'en', size: 'sm' }),

        // CTA (desktop) or burger (mobile)
        !isMobile
          ? React.createElement(Button, {
              variant: 'primary', size: 'sm',
              onClick: () => setRoute('contact'),
              icon: 'phone',
            }, 'Talk to a human')
          : React.createElement('button', {
              onClick: () => setOpen(true),
              style: { border: 0, background: 'transparent', padding: 8, cursor: 'pointer' },
              'aria-label': 'open menu',
            }, React.createElement(Icon, { name: 'menu', size: 24, color: 'var(--color-navy-800)' }))
      )
    ),

    // Mobile menu sheet
    isMobile && open && React.createElement('div', {
      style: {
        position: 'fixed', inset: 0, zIndex: 100,
        background: 'var(--bg-page)',
        display: 'flex', flexDirection: 'column',
      },
    },
      React.createElement('div', {
        style: { height: 64, padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-line)' },
      },
        React.createElement('img', { src: '../../assets/logo.svg', alt: '', style: { height: 26 } }),
        React.createElement('button', {
          onClick: () => setOpen(false),
          style: { border: 0, background: 'transparent', padding: 8, cursor: 'pointer' },
          'aria-label': 'close',
        }, React.createElement(Icon, { name: 'close', size: 24, color: 'var(--color-navy-800)' }))
      ),
      React.createElement('div', { style: { padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: 4 } },
        links.map(l => React.createElement('a', {
          key: l.key, href: '#',
          onClick: (e) => { e.preventDefault(); setRoute(l.key); setOpen(false); },
          style: {
            padding: '16px 8px',
            fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: 22,
            color: 'var(--color-navy-800)', textDecoration: 'none',
            borderBottom: '1px solid var(--color-line)',
          },
        }, l.label)),
        React.createElement('div', { style: { marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 } },
          React.createElement(LanguageBadge, { active: 'en' }),
          React.createElement(Button, {
            variant: 'primary', size: 'lg', icon: 'phone',
            onClick: () => { setRoute('contact'); setOpen(false); },
            style: { justifyContent: 'center' },
          }, 'Talk to a human')
        )
      )
    )
  );
}

window.Header = Header;
