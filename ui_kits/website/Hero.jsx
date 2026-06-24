/* Hero.jsx — homepage hero. */
function Hero({ isMobile, setRoute }) {
  return React.createElement('section', {
    style: { padding: isMobile ? '40px 0 56px' : '80px 0 96px', position: 'relative', overflow: 'hidden' },
  },
    React.createElement('div', { className: 'container', style: { display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.15fr 1fr', gap: isMobile ? 32 : 64, alignItems: 'center' } },
      React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: isMobile ? 20 : 28 } },
        React.createElement('div', {
          style: {
            display: 'inline-flex', alignItems: 'center', gap: 10, alignSelf: 'flex-start',
            padding: '6px 12px 6px 6px', background: 'rgba(43, 181, 166, 0.12)', borderRadius: 999,
            fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 13, color: 'var(--color-teal-700)',
          },
        },
          React.createElement('span', { style: { padding: '3px 8px', background: 'var(--color-teal-500)', color: '#fff', borderRadius: 999, fontSize: 11 } }, 'NEW'),
          'Now consulting in EN · HI · MR'
        ),
        React.createElement('h1', {
          style: {
            fontFamily: "'Montserrat', sans-serif", fontWeight: 700,
            fontSize: isMobile ? 'clamp(36px, 10vw, 48px)' : 'clamp(48px, 6vw, 72px)',
            lineHeight: 1.02, letterSpacing: '-0.025em', margin: 0,
            color: 'var(--color-navy-800)', textWrap: 'balance',
          },
        }, 'Insurance,',
          React.createElement('br'),
          'but ',
          React.createElement('span', {
            style: { color: 'var(--color-orange-500)', position: 'relative', whiteSpace: 'nowrap' },
          }, 'in plain English',
            React.createElement('svg', {
              style: { position: 'absolute', left: 0, right: 0, bottom: -6, width: '100%' },
              viewBox: '0 0 200 10', preserveAspectRatio: 'none', fill: 'none',
            }, React.createElement('path', {
              d: 'M0 5 Q 25 0, 50 5 T 100 5 T 150 5 T 200 5',
              stroke: 'var(--color-orange-500)', strokeWidth: 2, fill: 'none', strokeLinecap: 'round',
            }))
          ),
          '.'
        ),
        React.createElement('p', {
          style: { fontFamily: "'Lato', sans-serif", fontSize: isMobile ? 17 : 19, lineHeight: 1.55, color: 'var(--color-ink-soft)', margin: 0, maxWidth: 540 },
        }, "We help you pick the right policy, fight for fair claims, and finally understand the fine print. Independent. No commission games. Available in English, Hindi and Marathi."),
        React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 4 } },
          React.createElement(Button, { variant: 'primary', size: 'lg', icon: 'phone', onClick: () => setRoute('contact') }, 'Talk to a human'),
          React.createElement(Button, { variant: 'secondary', size: 'lg', iconRight: 'arrowRight', onClick: () => setRoute('individuals') }, 'See how we help')
        ),
        React.createElement('div', { style: { display: 'flex', gap: 24, marginTop: 12, flexWrap: 'wrap' } },
          ['IRDAI-licensed advisors', 'No commission · only your fees', 'Maharashtra-based'].map(t =>
            React.createElement('div', {
              key: t,
              style: { display: 'flex', alignItems: 'center', gap: 8, fontFamily: "'Lato', sans-serif", fontSize: 13, color: 'var(--color-ink-soft)' },
            },
              React.createElement(Icon, { name: 'checkCircle', size: 16, color: 'var(--color-teal-600)' }),
              t
            ))
        )
      ),

      // Right column — illustrated card stack
      !isMobile && React.createElement('div', { style: { position: 'relative', height: 480 } },
        // Big paper card behind
        React.createElement('div', {
          style: {
            position: 'absolute', right: 0, top: 24, width: 360, height: 420,
            background: '#FFFFFF', borderRadius: 20, boxShadow: 'var(--shadow-2)',
            border: '1px solid var(--color-line)',
            padding: 28, display: 'flex', flexDirection: 'column', gap: 16,
            transform: 'rotate(2deg)',
          },
        },
          React.createElement('div', { style: { fontFamily: "'Lato', sans-serif", fontSize: 11, fontWeight: 700, color: 'var(--fg-3)', letterSpacing: '0.12em', textTransform: 'uppercase' } }, 'Your policy says'),
          React.createElement('div', { style: { fontFamily: "'Lato', sans-serif", fontSize: 15, lineHeight: 1.5, color: 'var(--color-ink-soft)' } }, '"The Insured shall intimate the Insurer of any loss or damage within seven (7) days of occurrence, failing which the claim may be repudiated."'),
          React.createElement('div', { style: { flex: 1 } }),
          React.createElement('div', { style: { fontFamily: "'Lato', sans-serif", fontSize: 11, color: 'var(--fg-4)' } }, 'page 14 of 32 · Motor TP, clause 4.2')
        ),
        // Top card with translation
        React.createElement('div', {
          style: {
            position: 'absolute', left: 0, bottom: 24, width: 320, height: 220,
            background: 'var(--color-orange-100)', borderRadius: 20,
            border: '2px solid var(--color-orange-500)',
            boxShadow: 'var(--shadow-2)',
            padding: 24, display: 'flex', flexDirection: 'column', gap: 12,
            transform: 'rotate(-3deg)',
          },
        },
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8 } },
            React.createElement('div', { style: { padding: '4px 8px', background: 'var(--color-orange-500)', color: '#fff', borderRadius: 4, fontFamily: "'Lato', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' } }, 'In plain English'),
          ),
          React.createElement('div', { style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: 22, lineHeight: 1.2, color: 'var(--color-navy-800)' } }, 'Tell us within a week. Even a WhatsApp ping counts.'),
        ),
        // Small badge
        React.createElement('div', {
          style: {
            position: 'absolute', right: -8, bottom: 60,
            background: '#fff', borderRadius: 999, padding: '10px 14px',
            boxShadow: 'var(--shadow-2)', display: 'flex', alignItems: 'center', gap: 8,
            fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 13, color: 'var(--color-navy-800)',
          },
        },
          React.createElement(Icon, { name: 'sparkles', size: 18, color: 'var(--color-orange-500)' }),
          '1,200+ policies decoded'
        )
      ),
      // Mobile: simplified illustration
      isMobile && React.createElement('div', { style: { position: 'relative', minHeight: 200 } },
        React.createElement('div', {
          style: {
            position: 'relative', background: 'var(--color-orange-100)', borderRadius: 20,
            border: '2px solid var(--color-orange-500)', padding: 20,
            display: 'flex', flexDirection: 'column', gap: 10,
          },
        },
          React.createElement('div', { style: { padding: '3px 8px', background: 'var(--color-orange-500)', color: '#fff', borderRadius: 4, fontFamily: "'Lato', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', alignSelf: 'flex-start' } }, 'In plain English'),
          React.createElement('div', { style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: 20, lineHeight: 1.2, color: 'var(--color-navy-800)' } }, 'Tell us within a week. Even a WhatsApp ping counts.'),
        )
      )
    )
  );
}

window.Hero = Hero;
