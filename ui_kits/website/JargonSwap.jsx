/* JargonSwap.jsx — the signature "policy says / we mean" component. */
function JargonSwap({ rows = [], isMobile = false }) {
  return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 18 } },
    rows.map((row, i) => React.createElement('div', {
      key: i,
      style: {
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 40px 1fr',
        gap: isMobile ? 12 : 16,
        alignItems: 'center',
      },
    },
      // Left
      React.createElement('div', {
        style: {
          padding: '20px 22px', background: 'var(--bg-sunken)', borderRadius: 12,
          display: 'flex', flexDirection: 'column', gap: 8,
        },
      },
        React.createElement('div', {
          style: { fontFamily: "'Lato', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-navy-500)' },
        }, row.from || 'Policy says'),
        React.createElement('div', {
          style: { fontFamily: "'Lato', sans-serif", fontSize: 16, lineHeight: 1.5, color: 'var(--color-ink-soft)' },
        }, '"', row.before, '"')
      ),
      // Arrow
      React.createElement('div', { style: { display: 'flex', justifyContent: 'center', transform: isMobile ? 'rotate(90deg)' : 'none' } },
        React.createElement(Icon, { name: 'arrowRight', size: 24, color: 'var(--color-orange-500)', strokeWidth: 2 })
      ),
      // Right
      React.createElement('div', {
        style: {
          padding: '20px 22px', background: 'var(--color-orange-100)', borderRadius: 12,
          border: '1.5px solid var(--color-orange-500)',
          display: 'flex', flexDirection: 'column', gap: 8,
        },
      },
        React.createElement('div', {
          style: { fontFamily: "'Lato', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-orange-700)' },
        }, row.to || 'We mean'),
        React.createElement('div', {
          style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: 17, lineHeight: 1.4, color: 'var(--color-navy-800)' },
        }, row.after)
      )
    ))
  );
}

window.JargonSwap = JargonSwap;
