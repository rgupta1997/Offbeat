/* IndividualsPage.jsx — For Individuals (B2C). */
function IndividualsPage({ isMobile, setRoute }) {
  return React.createElement('div', null,
    // Hero
    React.createElement('section', { style: { padding: isMobile ? '40px 0 32px' : '72px 0 56px' } },
      React.createElement('div', { className: 'container', style: { display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 820 } },
        React.createElement('div', { className: 'eyebrow' }, 'For individuals'),
        React.createElement('h1', {
          style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: isMobile ? 'clamp(34px, 9vw, 44px)' : 'clamp(44px, 6vw, 64px)', letterSpacing: '-0.025em', lineHeight: 1.05, color: 'var(--color-navy-800)', margin: 0 },
        }, "Pick better. Claim faster. Argue less."),
        React.createElement('p', {
          style: { fontFamily: "'Lato', sans-serif", fontSize: 18, color: 'var(--color-ink-soft)', lineHeight: 1.55, maxWidth: 640, margin: 0 },
        }, "Three services for individuals and families. Independent of any insurer. Available in English, Hindi and Marathi."),
      )
    ),

    // Three product cards (with extra detail vs home)
    React.createElement('section', { style: { padding: isMobile ? '24px 0 56px' : '32px 0 80px' } },
      React.createElement('div', { className: 'container', style: { display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 20 } },
        [
          { illustration: 'illus-selection.svg', title: 'Need-based selection', tag: 'Most ask for this',
            bullets: ['Compare 12+ insurers side-by-side', 'We take zero commission from insurers', 'Renewal reminders for the life of the policy'] },
          { illustration: 'illus-claim.svg', title: 'Claim assistance', tag: 'Highest-impact',
            bullets: ['Motor · Health · Marine · Property', 'End-to-end paperwork', 'Repudiated claim? We re-open it'] },
          { illustration: 'illus-b2b.svg', title: 'Policy translation', tag: 'New',
            bullets: ['We read your policy line by line', 'Plain-English summary, 1 page', 'You finally know what you bought'] },
        ].map((s, i) => React.createElement('div', {
          key: i,
          style: { background: '#FFFFFF', borderRadius: 16, border: '1px solid var(--color-line)', padding: 28, display: 'flex', flexDirection: 'column', gap: 14 },
        },
          React.createElement('img', { src: `../../assets/${s.illustration}`, style: { height: 80, alignSelf: 'flex-start' } }),
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8 } },
            React.createElement('h3', { style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: 22, color: 'var(--color-navy-800)', margin: 0 } }, s.title),
            React.createElement('span', { style: { padding: '3px 8px', borderRadius: 4, background: 'var(--color-orange-100)', color: 'var(--color-orange-700)', fontFamily: "'Lato', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' } }, s.tag),
          ),
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 } },
            s.bullets.map(b => React.createElement('div', { key: b, style: { display: 'flex', alignItems: 'flex-start', gap: 8, fontFamily: "'Lato', sans-serif", fontSize: 14, color: 'var(--color-ink-soft)' } },
              React.createElement(Icon, { name: 'check', size: 16, color: 'var(--color-teal-600)', strokeWidth: 2, style: { marginTop: 2 } }),
              b
            ))
          )
        ))
      )
    ),

    // Categories we cover
    React.createElement('section', { className: 'section sunken', style: isMobile ? { padding: '48px 0' } : {} },
      React.createElement('div', { className: 'container', style: { display: 'flex', flexDirection: 'column', gap: 24 } },
        React.createElement(SectionHeader, { eyebrow: 'What we cover', title: 'General Insurance — start to finish.' }),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)', gap: 16 } },
          [
            { icon: 'car', name: 'Motor', sub: 'Private + commercial' },
            { icon: 'stethoscope', name: 'Health', sub: 'Individual + family floater' },
            { icon: 'shield', name: 'Property', sub: 'Home, shop, fire' },
            { icon: 'briefcase', name: 'Travel + others', sub: 'Marine, personal accident' },
          ].map(c => React.createElement('div', {
            key: c.name,
            style: { background: '#FFFFFF', borderRadius: 14, border: '1px solid var(--color-line)', padding: 20, display: 'flex', flexDirection: 'column', gap: 10 },
          },
            React.createElement('div', { style: { width: 44, height: 44, borderRadius: 12, background: 'var(--color-orange-100)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
              React.createElement(Icon, { name: c.icon, size: 24, color: 'var(--color-orange-600)' })),
            React.createElement('div', { style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: 18, color: 'var(--color-navy-800)' } }, c.name),
            React.createElement('div', { style: { fontFamily: "'Lato', sans-serif", fontSize: 13, color: 'var(--color-ink-soft)' } }, c.sub),
          ))
        )
      )
    ),

    // Quote
    React.createElement('section', { style: { padding: isMobile ? '40px 0' : '72px 0' } },
      React.createElement('div', { className: 'container' },
        React.createElement(QuoteBlock, {
          isMobile, accent: 'orange',
          quote: "The agent sold us a 'comprehensive' plan that didn't cover my dad's diabetes. Offbeat caught it on page 11. We switched. Now it's covered.",
          author: 'Priya Deshmukh', role: 'Aurangabad · Health selection',
        })
      )
    ),

    // CTA
    React.createElement('section', { style: { padding: isMobile ? '32px 0 64px' : '32px 0 96px' } },
      React.createElement('div', { className: 'container', style: { display: 'flex', justifyContent: 'center' } },
        React.createElement(Button, { variant: 'primary', size: 'lg', icon: 'phone', onClick: () => setRoute('contact') }, 'Talk to us in your language')
      )
    )
  );
}

window.IndividualsPage = IndividualsPage;
