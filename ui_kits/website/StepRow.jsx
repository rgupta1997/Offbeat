/* StepRow.jsx — numbered horizontal process step. */
function StepRow({ number, title, body, icon, isMobile }) {
  return React.createElement('div', {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '40px 1fr' : '64px 1fr auto',
      gap: isMobile ? 16 : 24,
      alignItems: 'start',
      padding: isMobile ? '20px 0' : '28px 0',
      borderTop: '1px solid var(--color-line)',
    },
  },
    React.createElement('div', {
      style: {
        width: isMobile ? 40 : 64, height: isMobile ? 40 : 64,
        borderRadius: isMobile ? 12 : 16,
        background: 'var(--color-navy-800)', color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: "'Montserrat', sans-serif", fontWeight: 700,
        fontSize: isMobile ? 18 : 24, letterSpacing: '-0.02em',
      },
    }, String(number).padStart(2, '0')),
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 8 } },
      React.createElement('h3', {
        style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: isMobile ? 20 : 24, letterSpacing: '-0.01em', color: 'var(--color-navy-800)', margin: 0 },
      }, title),
      React.createElement('p', {
        style: { fontFamily: "'Lato', sans-serif", fontSize: 16, lineHeight: 1.55, color: 'var(--color-ink-soft)', margin: 0, maxWidth: 560 },
      }, body)
    ),
    !isMobile && icon && React.createElement('div', {
      style: { padding: 14, background: 'var(--bg-sunken)', borderRadius: 14 },
    }, React.createElement(Icon, { name: icon, size: 28, color: 'var(--color-navy-800)' }))
  );
}

window.StepRow = StepRow;
