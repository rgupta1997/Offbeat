/* AboutPage.jsx */
function AboutPage({ isMobile, setRoute }) {
  return React.createElement('div', null,
    React.createElement('section', { style: { padding: isMobile ? '48px 0 32px' : '80px 0 48px' } },
      React.createElement('div', { className: 'container', style: { display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 760 } },
        React.createElement('div', { className: 'eyebrow' }, 'About us'),
        React.createElement('h1', {
          style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: isMobile ? 'clamp(34px, 9vw, 44px)' : 'clamp(44px, 6vw, 60px)', letterSpacing: '-0.025em', lineHeight: 1.05, color: 'var(--color-navy-800)', margin: 0 },
        }, "Bridge the gap. That's the whole job."),
        React.createElement('p', {
          style: { fontFamily: "'Lato', sans-serif", fontSize: 19, color: 'var(--color-ink-soft)', lineHeight: 1.55, margin: 0 },
        }, "Offbeat Service is a small consultancy based in Maharashtra. We came out of fifteen years inside the general insurance industry — long enough to be angry about how it talks to customers, and short enough to still believe it can be fixed."),
      )
    ),

    // Values block
    React.createElement('section', { style: { padding: isMobile ? '32px 0 48px' : '40px 0 80px' } },
      React.createElement('div', { className: 'container' },
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 20 } },
          [
            { eyebrow: '01', title: "We don't sell policies.", body: "We're not an agent. We never earn commission. You pay us a small fee, and that's it — so our advice is on your side." },
            { eyebrow: '02', title: 'We speak your language.', body: 'Literally. English, Hindi, Marathi — and a fourth one we keep working on: plain. Plain is the hardest.' },
            { eyebrow: '03', title: "We don't disappear after.", body: 'Renewal time, hospital admission, an angry email from the insurer — we stay reachable. WhatsApp is fine.' },
          ].map(v => React.createElement('div', {
            key: v.eyebrow,
            style: { background: '#FFFFFF', borderRadius: 16, border: '1px solid var(--color-line)', padding: 28, display: 'flex', flexDirection: 'column', gap: 12 },
          },
            React.createElement('div', { style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: 18, color: 'var(--color-orange-500)', letterSpacing: '0.04em' } }, v.eyebrow),
            React.createElement('h3', { style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: 22, letterSpacing: '-0.01em', color: 'var(--color-navy-800)', margin: 0 } }, v.title),
            React.createElement('p', { style: { fontFamily: "'Lato', sans-serif", fontSize: 15, lineHeight: 1.55, color: 'var(--color-ink-soft)', margin: 0 } }, v.body),
          ))
        )
      )
    ),

    // Mission quote
    React.createElement('section', { style: { padding: isMobile ? '24px 0 48px' : '32px 0 80px' } },
      React.createElement('div', { className: 'container' },
        React.createElement(QuoteBlock, {
          isMobile, accent: 'navy',
          quote: "We want to humanise insurance language. We want transparency to be the default — not a feature you have to ask for.",
          author: 'The founders', role: 'Offbeat Service',
        })
      )
    ),

    // Numbers strip
    React.createElement('section', { className: 'section sunken tight' },
      React.createElement('div', { className: 'container' },
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)', gap: 24 } },
          [
            { n: '1,200+', l: 'policies decoded' },
            { n: '94%', l: 'claim success rate' },
            { n: '₹0', l: 'commission from insurers — ever' },
            { n: '3', l: 'languages spoken at the office' },
          ].map(s => React.createElement('div', { key: s.l, style: { display: 'flex', flexDirection: 'column', gap: 4 } },
            React.createElement('div', { style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: 36, letterSpacing: '-0.02em', color: 'var(--color-navy-800)' } }, s.n),
            React.createElement('div', { style: { fontFamily: "'Lato', sans-serif", fontSize: 14, color: 'var(--color-ink-soft)' } }, s.l),
          ))
        )
      )
    ),

    // CTA
    React.createElement('section', { style: { padding: isMobile ? '48px 0 64px' : '64px 0 96px' } },
      React.createElement('div', { className: 'container', style: { display: 'flex', justifyContent: 'center' } },
        React.createElement(Button, { variant: 'primary', size: 'lg', icon: 'phone', onClick: () => setRoute('contact') }, 'Start a conversation')
      )
    )
  );
}

window.AboutPage = AboutPage;
