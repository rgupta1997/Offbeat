/* SectionHeader.jsx — eyebrow + title + lead. */
function SectionHeader({ eyebrow, title, lead, align = 'left', maxLeadWidth = 640, dark = false }) {
  return React.createElement('div', {
    style: {
      display: 'flex', flexDirection: 'column', gap: 14,
      alignItems: align === 'center' ? 'center' : 'flex-start',
      textAlign: align,
    },
  },
    eyebrow && React.createElement('div', {
      style: {
        fontFamily: "'Lato', sans-serif", fontSize: 13, fontWeight: 700,
        letterSpacing: '0.14em', textTransform: 'uppercase',
        color: 'var(--color-orange-500)',
      },
    }, eyebrow),
    title && React.createElement('h2', {
      style: {
        fontFamily: "'Montserrat', sans-serif", fontWeight: 700,
        fontSize: 'clamp(28px, 4vw, 44px)', lineHeight: 1.1, letterSpacing: '-0.02em',
        margin: 0, color: dark ? '#FFFFFF' : 'var(--color-navy-800)',
        textWrap: 'balance',
      },
    }, title),
    lead && React.createElement('p', {
      style: {
        fontFamily: "'Lato', sans-serif", fontSize: 18, lineHeight: 1.55,
        color: dark ? 'rgba(255,255,255,0.78)' : 'var(--color-ink-soft)',
        margin: 0, maxWidth: maxLeadWidth,
      },
    }, lead)
  );
}

window.SectionHeader = SectionHeader;
