/* ContactPage.jsx */
function ContactPage({ isMobile }) {
  return React.createElement('div', null,
    React.createElement('section', { style: { padding: isMobile ? '40px 0 32px' : '72px 0 32px' } },
      React.createElement('div', { className: 'container', style: { maxWidth: 760, display: 'flex', flexDirection: 'column', gap: 16 } },
        React.createElement('div', { className: 'eyebrow' }, 'Contact'),
        React.createElement('h1', {
          style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: isMobile ? 'clamp(34px, 9vw, 44px)' : 'clamp(44px, 6vw, 56px)', letterSpacing: '-0.025em', lineHeight: 1.05, color: 'var(--color-navy-800)', margin: 0 },
        }, "Tell us a little. We'll take it from there."),
        React.createElement('p', { style: { fontFamily: "'Lato', sans-serif", fontSize: 18, color: 'var(--color-ink-soft)', lineHeight: 1.55, margin: 0 } },
          "Or skip the form — WhatsApp is faster, and we reply in your language."),
      )
    ),

    React.createElement('section', { style: { padding: isMobile ? '24px 0 64px' : '24px 0 96px' } },
      React.createElement('div', { className: 'container', style: { display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.5fr 1fr', gap: 32 } },
        React.createElement(ContactForm, { isMobile }),

        // Sidebar with alt contact
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } },
          React.createElement('div', {
            style: { background: 'var(--color-navy-800)', color: '#fff', borderRadius: 20, padding: 24, display: 'flex', flexDirection: 'column', gap: 16 },
          },
            React.createElement('div', { style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: 20, letterSpacing: '-0.01em' } }, 'Reach us directly'),
            React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
              React.createElement('a', { href: '#', style: { color: '#fff', textDecoration: 'none', fontFamily: "'Lato', sans-serif", fontSize: 15, display: 'flex', alignItems: 'center', gap: 12 } },
                React.createElement('div', { style: { width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
                  React.createElement(Icon, { name: 'phone', size: 18, color: '#fff' })),
                '+91 98XXX XXXXX'),
              React.createElement('a', { href: '#', style: { color: '#fff', textDecoration: 'none', fontFamily: "'Lato', sans-serif", fontSize: 15, display: 'flex', alignItems: 'center', gap: 12 } },
                React.createElement('div', { style: { width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
                  React.createElement(Icon, { name: 'mail', size: 18, color: '#fff' })),
                'hello@offbeatservice.com'),
              React.createElement('a', { href: '#', style: { color: '#fff', textDecoration: 'none', fontFamily: "'Lato', sans-serif", fontSize: 15, display: 'flex', alignItems: 'center', gap: 12 } },
                React.createElement('div', { style: { width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
                  React.createElement(Icon, { name: 'mapPin', size: 18, color: '#fff' })),
                'Pune, Maharashtra'),
            ),
            React.createElement(Button, { variant: 'whatsapp', style: { justifyContent: 'center' } },
              React.createElement('img', { src: '../../assets/whatsapp.svg', style: { width: 16, height: 16, filter: 'brightness(0) invert(1)' } }),
              'Open WhatsApp')
          ),
          React.createElement('div', {
            style: { background: 'var(--color-orange-100)', borderRadius: 16, padding: 20, display: 'flex', flexDirection: 'column', gap: 8 },
          },
            React.createElement('div', { style: { fontFamily: "'Lato', sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-orange-700)' } }, 'Office hours'),
            React.createElement('div', { style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: 17, color: 'var(--color-navy-800)' } }, 'Mon — Sat · 10am to 7pm IST'),
            React.createElement('div', { style: { fontFamily: "'Lato', sans-serif", fontSize: 14, color: 'var(--color-ink-soft)' } }, "We'll WhatsApp back on Sundays too, just slower.")
          )
        )
      )
    )
  );
}

window.ContactPage = ContactPage;
