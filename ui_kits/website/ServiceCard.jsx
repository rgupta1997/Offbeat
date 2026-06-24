/* ServiceCard.jsx — illustration + title + copy + link. */
function ServiceCard({ illustration, title, body, linkLabel, accent = 'orange', onClick, raised = false }) {
  const [hover, setHover] = React.useState(false);
  return React.createElement('div', {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick,
    style: {
      padding: 28,
      background: '#FFFFFF',
      borderRadius: 16,
      border: '1px solid var(--color-line)',
      boxShadow: (hover || raised) ? 'var(--shadow-2)' : 'var(--shadow-1)',
      transform: (hover || raised) ? 'translateY(-2px)' : 'translateY(0)',
      transition: 'all 180ms cubic-bezier(0.2, 0.8, 0.2, 1)',
      cursor: onClick ? 'pointer' : 'default',
      display: 'flex', flexDirection: 'column', gap: 16,
      height: '100%', boxSizing: 'border-box',
    },
  },
    React.createElement('div', { style: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' } },
      React.createElement('img', { src: `../../assets/${illustration}`, alt: '', style: { height: 96 } }),
      accent && React.createElement('span', {
        style: {
          padding: '4px 10px', borderRadius: 999,
          background: accent === 'teal' ? 'rgba(43, 181, 166, 0.14)' : 'rgba(242, 107, 58, 0.14)',
          color: accent === 'teal' ? 'var(--color-teal-700)' : 'var(--color-orange-700)',
          fontFamily: "'Lato', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
        },
      }, accent === 'teal' ? 'B2B' : 'B2C'),
    ),
    React.createElement('h3', {
      style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: 22, letterSpacing: '-0.01em', lineHeight: 1.15, color: 'var(--color-navy-800)', margin: 0 },
    }, title),
    React.createElement('p', {
      style: { fontFamily: "'Lato', sans-serif", fontSize: 15, lineHeight: 1.55, color: 'var(--color-ink-soft)', margin: 0, flex: 1 },
    }, body),
    linkLabel && React.createElement('a', {
      href: '#',
      onClick: e => { e.preventDefault(); onClick && onClick(); },
      style: {
        fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 14,
        color: 'var(--color-navy-800)', display: 'inline-flex', alignItems: 'center', gap: 6,
        textDecoration: 'underline', textDecorationThickness: 1, textUnderlineOffset: 3,
        alignSelf: 'flex-start',
      },
    }, linkLabel, React.createElement(Icon, { name: 'arrowRight', size: 14 }))
  );
}

window.ServiceCard = ServiceCard;
