/* WhatsAppFAB.jsx — floating bottom-right widget. */
function WhatsAppFAB({ isMobile }) {
  const [open, setOpen] = React.useState(false);
  const [lang, setLang] = React.useState('en');

  const copy = {
    en: { hi: 'Hi 👋', sub: 'Ask us anything about your policy.', cta: 'Open WhatsApp', tt: 'Chat — EN · HI · MR' },
    hi: { hi: 'नमस्ते 👋', sub: 'अपनी पॉलिसी के बारे में कुछ भी पूछिए।', cta: 'WhatsApp खोलें', tt: 'चैट — EN · HI · MR' },
    mr: { hi: 'नमस्कार 👋', sub: 'तुमच्या पॉलिसीबद्दल काहीही विचारा.', cta: 'WhatsApp उघडा', tt: 'चॅट — EN · HI · MR' },
  }[lang];

  const offset = isMobile ? 16 : 24;
  const fab = React.createElement('button', {
    onClick: () => setOpen(o => !o),
    style: {
      width: 56, height: 56, borderRadius: 999,
      background: '#25D366', border: 0, cursor: 'pointer',
      boxShadow: 'var(--shadow-fab)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      transition: 'transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1)',
      transform: open ? 'rotate(8deg) scale(1.04)' : 'rotate(0) scale(1)',
    },
    'aria-label': 'Open WhatsApp chat',
  },
    React.createElement('img', { src: '../../assets/whatsapp.svg', style: { width: 30, height: 30, filter: 'brightness(0) invert(1)' } })
  );

  return React.createElement('div', {
    style: { position: 'fixed', right: offset, bottom: offset, zIndex: 40, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12 },
  },
    !open && React.createElement('div', {
      style: {
        background: '#FFFFFF', padding: '8px 14px', borderRadius: 12, marginBottom: -4,
        boxShadow: '0 6px 18px rgba(14, 42, 71, 0.14)',
        fontFamily: lang === 'en' ? "'Lato', sans-serif" : "'Noto Sans Devanagari', 'Lato', sans-serif",
        fontSize: 13, fontWeight: 700, color: 'var(--color-navy-800)',
        animation: 'osfab-bob 3s ease-in-out infinite',
      },
    }, copy.tt),

    open && React.createElement('div', {
      style: {
        width: isMobile ? 280 : 320,
        background: '#FFFFFF', borderRadius: 16,
        boxShadow: '0 24px 60px rgba(14, 42, 71, 0.22)',
        overflow: 'hidden',
        border: '1px solid var(--color-line)',
      },
    },
      // Header strip
      React.createElement('div', {
        style: {
          background: '#075E54', color: '#fff',
          padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12,
        },
      },
        React.createElement('div', {
          style: { width: 40, height: 40, borderRadius: 999, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
        }, React.createElement('img', { src: '../../assets/logo-mark.svg', style: { width: 32, height: 32 } })),
        React.createElement('div', { style: { flex: 1 } },
          React.createElement('div', { style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: 14 } }, 'Offbeat Service'),
          React.createElement('div', { style: { fontSize: 11, opacity: 0.8, fontFamily: "'Lato', sans-serif" } }, 'Typically replies in minutes')
        )
      ),
      // Body bubble
      React.createElement('div', {
        style: {
          padding: 16,
          background: '#ECE5DD',
          backgroundImage: 'radial-gradient(rgba(0,0,0,0.04) 1px, transparent 1px)',
          backgroundSize: '12px 12px',
        },
      },
        React.createElement('div', {
          style: {
            background: '#fff', padding: 12, borderRadius: 12, borderTopLeftRadius: 4,
            boxShadow: '0 1px 1px rgba(0,0,0,0.06)',
            fontFamily: lang === 'en' ? "'Lato', sans-serif" : "'Noto Sans Devanagari', 'Lato', sans-serif",
            fontSize: 14, color: '#08172A', lineHeight: 1.45,
          },
        },
          React.createElement('div', { style: { fontWeight: 700 } }, copy.hi),
          React.createElement('div', { style: { marginTop: 4 } }, copy.sub)
        )
      ),
      // Language selector + CTA
      React.createElement('div', { style: { padding: 14, display: 'flex', flexDirection: 'column', gap: 10 } },
        React.createElement('div', { style: { display: 'flex', gap: 6 } },
          ['en','hi','mr'].map(k => React.createElement('button', {
            key: k,
            onClick: () => setLang(k),
            style: {
              flex: 1, padding: '8px 6px', borderRadius: 8, cursor: 'pointer',
              border: lang === k ? '1.5px solid var(--color-orange-500)' : '1px solid var(--color-line)',
              background: lang === k ? 'var(--color-orange-100)' : '#fff',
              fontFamily: k === 'en' ? "'Lato', sans-serif" : "'Noto Sans Devanagari', sans-serif",
              fontWeight: 700, fontSize: 12, color: 'var(--color-navy-800)',
            },
          }, { en: 'English', hi: 'हिंदी', mr: 'मराठी' }[k]))
        ),
        React.createElement(Button, {
          variant: 'whatsapp', size: 'sm', style: { justifyContent: 'center' },
        },
          React.createElement('img', { src: '../../assets/whatsapp.svg', style: { width: 16, height: 16, filter: 'brightness(0) invert(1)' } }),
          copy.cta
        )
      )
    ),

    fab,

    React.createElement('style', null, `
      @keyframes osfab-bob {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-3px); }
      }
    `)
  );
}

window.WhatsAppFAB = WhatsAppFAB;
