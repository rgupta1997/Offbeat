/* LanguageBadge.jsx — the EN | HI | MR pill. */
function LanguageBadge({ active = 'en', size = 'md', inverse = false }) {
  const langs = [
    { key: 'en', label: 'EN', font: "'Lato', sans-serif" },
    { key: 'hi', label: 'HI', font: "'Lato', sans-serif" },
    { key: 'mr', label: 'MR', font: "'Lato', sans-serif" },
  ];
  const padding = size === 'sm' ? '5px 10px' : '7px 12px';
  const fontSize = size === 'sm' ? 11 : 12;
  const gap = size === 'sm' ? 8 : 10;
  return React.createElement('div', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      padding,
      background: inverse ? 'rgba(255,255,255,0.10)' : 'rgba(14, 42, 71, 0.04)',
      border: inverse ? '1px solid rgba(255,255,255,0.18)' : '1px solid var(--color-line)',
      borderRadius: 6,
      gap,
      fontFamily: "'Lato', sans-serif",
      fontWeight: 700,
      fontSize,
      letterSpacing: '0.04em',
    },
  }, langs.map((l, i) => [
    React.createElement('span', {
      key: l.key,
      style: {
        color: active === l.key ? 'var(--color-orange-500)' : (inverse ? '#FFFFFF' : 'var(--color-navy-800)'),
      },
    }, l.label),
    i < langs.length - 1 ? React.createElement('span', {
      key: `sep-${i}`,
      style: { opacity: inverse ? 0.4 : 0.22, color: inverse ? '#fff' : 'var(--color-navy-800)' },
    }, '|') : null,
  ]).flat().filter(Boolean));
}

window.LanguageBadge = LanguageBadge;
