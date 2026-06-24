/* QuoteBlock.jsx — pull-quote panel. */
function QuoteBlock({ quote, author, role, accent = 'navy', isMobile }) {
  const dark = accent === 'navy';
  return React.createElement('div', {
    style: {
      padding: isMobile ? 28 : 48,
      borderRadius: 24,
      background: dark ? 'var(--color-navy-800)' : 'var(--color-orange-100)',
      color: dark ? '#FFFFFF' : 'var(--color-navy-800)',
      display: 'flex', flexDirection: 'column', gap: 24,
      position: 'relative', overflow: 'hidden',
    },
  },
    React.createElement(Icon, {
      name: 'quote', size: isMobile ? 36 : 48,
      color: dark ? 'var(--color-orange-500)' : 'var(--color-orange-500)',
      strokeWidth: 1.5,
    }),
    React.createElement('blockquote', {
      style: {
        margin: 0, fontFamily: "'Montserrat', sans-serif", fontWeight: 600,
        fontSize: isMobile ? 22 : 30, lineHeight: 1.3, letterSpacing: '-0.015em',
        textWrap: 'balance', maxWidth: 900,
      },
    }, '"', quote, '"'),
    React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 } },
      React.createElement('div', {
        style: {
          width: 44, height: 44, borderRadius: 999,
          background: dark ? 'rgba(255,255,255,0.10)' : 'rgba(14,42,71,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: 16,
          color: dark ? '#fff' : 'var(--color-navy-800)',
        },
      }, author.split(' ').map(w => w[0]).join('').slice(0, 2)),
      React.createElement('div', null,
        React.createElement('div', {
          style: { fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 15 },
        }, author),
        React.createElement('div', {
          style: { fontFamily: "'Lato', sans-serif", fontSize: 13, opacity: dark ? 0.7 : 1, color: dark ? 'rgba(255,255,255,0.78)' : 'var(--color-ink-soft)' },
        }, role)
      )
    )
  );
}

window.QuoteBlock = QuoteBlock;
