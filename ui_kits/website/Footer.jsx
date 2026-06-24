/* Footer.jsx — navy footer. */
function Footer({ isMobile, setRoute }) {
  return React.createElement('footer', {
    style: { background: 'var(--color-navy-900)', color: '#FFFFFF', padding: isMobile ? '48px 0 32px' : '64px 0 40px' },
  },
    React.createElement('div', { className: 'container' },
      React.createElement('div', {
        style: {
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1.4fr 1fr 1fr 1fr',
          gap: isMobile ? 32 : 48,
        },
      },
        // Brand block
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 18 } },
          React.createElement('img', { src: '../../assets/logo-white.svg', style: { height: 32, alignSelf: 'flex-start' } }),
          React.createElement('p', {
            style: { fontFamily: "'Lato', sans-serif", color: 'rgba(255,255,255,0.7)', fontSize: 14, lineHeight: 1.55, maxWidth: 320, margin: 0 },
          }, "We humanise insurance. Independent advisory for individuals, plain-language consulting for insurers."),
          React.createElement(LanguageBadge, { active: 'en', inverse: true, size: 'sm' })
        ),
        // Services
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
          React.createElement('div', { style: { fontFamily: "'Lato', sans-serif", fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.5)' } }, 'Services'),
          ['Claim assistance', 'Plan selection', 'Policy translation', 'B2B consulting'].map(s =>
            React.createElement('a', { key: s, href: '#', style: { fontFamily: "'Lato', sans-serif", fontSize: 15, color: '#fff', textDecoration: 'none' } }, s))
        ),
        // Company
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
          React.createElement('div', { style: { fontFamily: "'Lato', sans-serif", fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.5)' } }, 'Company'),
          [['About','about'], ['How it works','individuals'], ['For insurers','insurers'], ['Contact','contact']].map(([s, k]) =>
            React.createElement('a', { key: s, href: '#', onClick: e => { e.preventDefault(); setRoute(k); }, style: { fontFamily: "'Lato', sans-serif", fontSize: 15, color: '#fff', textDecoration: 'none' } }, s))
        ),
        // Contact
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
          React.createElement('div', { style: { fontFamily: "'Lato', sans-serif", fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.5)' } }, 'Reach us'),
          React.createElement('a', { href: '#', style: { fontFamily: "'Lato', sans-serif", fontSize: 15, color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 } },
            React.createElement(Icon, { name: 'phone', size: 16 }), '+91 98337 20840'),
          React.createElement('a', { href: '#', style: { fontFamily: "'Lato', sans-serif", fontSize: 15, color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 } },
            React.createElement(Icon, { name: 'mail', size: 16 }), 'hello@offbeatservice.com'),
          React.createElement('a', { href: '#', style: { fontFamily: "'Lato', sans-serif", fontSize: 15, color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 } },
            React.createElement(Icon, { name: 'mapPin', size: 16 }), 'Pune, Maharashtra'),
          React.createElement('div', { style: { display: 'flex', gap: 10, marginTop: 8 } },
            ['instagram','linkedin'].map(i => React.createElement('a', {
              key: i, href: '#',
              style: { width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' },
            }, React.createElement(Icon, { name: i, size: 18 })))
          )
        )
      ),
      React.createElement('div', {
        style: {
          marginTop: 40, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap',
          fontFamily: "'Lato', sans-serif", fontSize: 13, color: 'rgba(255,255,255,0.55)',
        },
      },
        React.createElement('div', null, '© 2026 Offbeat Service. IRDAI-licensed advisory.'),
        React.createElement('div', { style: { display: 'flex', gap: 18 } },
          ['Privacy', 'Terms', 'IRDAI Disclosure'].map(t => React.createElement('a', { key: t, href: '#', style: { color: 'rgba(255,255,255,0.55)', textDecoration: 'none' } }, t)))
      )
    )
  );
}

window.Footer = Footer;
