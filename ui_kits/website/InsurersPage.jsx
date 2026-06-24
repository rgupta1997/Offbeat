/* InsurersPage.jsx — B2B. */
function InsurersPage({ isMobile, setRoute }) {
  return React.createElement('div', null,
    // Hero — darker, more B2B
    React.createElement('section', {
      style: { background: 'var(--color-navy-800)', color: '#FFFFFF', padding: isMobile ? '56px 0' : '96px 0 80px' },
    },
      React.createElement('div', { className: 'container', style: { display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr', gap: 48, alignItems: 'center' } },
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 20 } },
          React.createElement('div', {
            style: { fontFamily: "'Lato', sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-teal-500)' },
          }, 'For Insurers'),
          React.createElement('h1', {
            style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: isMobile ? 'clamp(32px, 9vw, 44px)' : 'clamp(44px, 6vw, 64px)', letterSpacing: '-0.025em', lineHeight: 1.05, margin: 0 },
          }, "Help customers actually ",
            React.createElement('span', { style: { color: 'var(--color-teal-500)' } }, 'understand'),
            ' your product.'),
          React.createElement('p', {
            style: { fontFamily: "'Lato', sans-serif", fontSize: 18, color: 'rgba(255,255,255,0.78)', lineHeight: 1.55, maxWidth: 600, margin: 0 },
          }, "We rewrite your policies, emails, and CX journeys in customer language — so renewal rates go up, grievances go down, and the regulator stays calm."),
          React.createElement('div', { style: { display: 'flex', gap: 12, marginTop: 8, flexWrap: 'wrap' } },
            React.createElement(Button, { variant: 'primary', size: 'lg', icon: 'send', onClick: () => setRoute('contact') }, 'Request a sample audit'),
            React.createElement('a', {
              href: '#',
              style: { fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 15, color: '#fff', textDecoration: 'underline', textUnderlineOffset: 4, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 0' },
            }, 'Or download our 1-page brief', React.createElement(Icon, { name: 'arrowRight', size: 16 }))
          )
        ),
        !isMobile && React.createElement('div', null,
          React.createElement('div', {
            style: { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.10)', borderRadius: 20, padding: 28, display: 'flex', flexDirection: 'column', gap: 16 },
          },
            React.createElement('div', { style: { fontFamily: "'Lato', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-teal-500)' } }, 'Sample audit · before'),
            React.createElement('div', { style: { fontFamily: "'Lato', sans-serif", fontSize: 14, lineHeight: 1.5, color: 'rgba(255,255,255,0.7)', textDecoration: 'line-through' } },
              '"In the event of an exigency necessitating hospitalization, the Insured Person shall procure pre-authorization from the TPA at least 72 hours prior to admission."'),
            React.createElement('div', { style: { height: 1, background: 'rgba(255,255,255,0.10)' } }),
            React.createElement('div', { style: { fontFamily: "'Lato', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-orange-500)' } }, 'After'),
            React.createElement('div', { style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: 18, lineHeight: 1.35, color: '#fff' } },
              'Planning a hospital stay? Get our okay 3 days before you go in. Call 1800-XX-XX or use the app.'),
          )
        )
      )
    ),

    // Services
    React.createElement('section', { style: { padding: isMobile ? '56px 0' : '96px 0' } },
      React.createElement('div', { className: 'container', style: { display: 'flex', flexDirection: 'column', gap: 40 } },
        React.createElement(SectionHeader, {
          eyebrow: 'Two practices', title: 'CX-journey + language transformation.',
          lead: 'We run both as a single engagement or separately, depending on what your team needs first.',
        }),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: 20 } },
          [
            { icon: 'heartHandshake', title: 'CX-journey simplification',
              body: "Map your policyholder's full lifecycle — issuance, renewal, claim, grievance. We audit every touchpoint and rewrite the messy ones.",
              bullets: ['Journey maps + heatmaps', 'IVR + chatbot script review', 'Email + SMS rewrites'],
              tag: 'CX' },
            { icon: 'languages', title: 'Language transformation',
              body: 'A documented voice for your brand. Plain-English templates for policies, claim letters, and grievance responses. Hindi + Marathi versions, expertly translated.',
              bullets: ['Voice + style guide', 'Plain-English policy template', 'EN / HI / MR triplets'],
              tag: 'Language' },
          ].map(s => React.createElement('div', {
            key: s.title,
            style: { background: '#FFFFFF', borderRadius: 20, border: '1px solid var(--color-line)', padding: 32, display: 'flex', flexDirection: 'column', gap: 16, boxShadow: 'var(--shadow-1)' },
          },
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
              React.createElement('div', { style: { width: 52, height: 52, borderRadius: 14, background: 'var(--color-teal-100)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
                React.createElement(Icon, { name: s.icon, size: 28, color: 'var(--color-teal-700)' })),
              React.createElement('span', { style: { padding: '4px 10px', borderRadius: 999, background: 'rgba(43,181,166,0.14)', color: 'var(--color-teal-700)', fontFamily: "'Lato', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' } }, s.tag),
            ),
            React.createElement('h3', { style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: 24, letterSpacing: '-0.015em', color: 'var(--color-navy-800)', margin: 0 } }, s.title),
            React.createElement('p', { style: { fontFamily: "'Lato', sans-serif", fontSize: 15, lineHeight: 1.55, color: 'var(--color-ink-soft)', margin: 0 } }, s.body),
            React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 } },
              s.bullets.map(b => React.createElement('div', { key: b, style: { display: 'flex', alignItems: 'flex-start', gap: 8, fontFamily: "'Lato', sans-serif", fontSize: 14, color: 'var(--color-ink-soft)' } },
                React.createElement(Icon, { name: 'check', size: 16, color: 'var(--color-teal-600)', strokeWidth: 2, style: { marginTop: 2 } }), b
              ))
            )
          ))
        )
      )
    ),

    // CTA
    React.createElement('section', { style: { padding: isMobile ? '24px 0 64px' : '32px 0 96px' } },
      React.createElement('div', { className: 'container' },
        React.createElement('div', {
          style: {
            background: 'var(--color-teal-100)', borderRadius: 24, padding: isMobile ? 28 : 48,
            display: 'flex', flexDirection: isMobile ? 'column' : 'row',
            gap: 24, alignItems: isMobile ? 'flex-start' : 'center', justifyContent: 'space-between',
          },
        },
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 600 } },
            React.createElement('h3', { style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: isMobile ? 24 : 30, letterSpacing: '-0.02em', lineHeight: 1.15, color: 'var(--color-navy-800)', margin: 0 } }, "Get a free 5-page audit of one policy document."),
            React.createElement('p', { style: { fontFamily: "'Lato', sans-serif", fontSize: 16, color: 'var(--color-ink-soft)', margin: 0 } }, "Send us one policy. We send back a marked-up rewrite. No catch.")
          ),
          React.createElement(Button, { variant: 'primary', size: 'lg', icon: 'send', onClick: () => setRoute('contact') }, 'Request audit')
        )
      )
    )
  );
}

window.InsurersPage = InsurersPage;
