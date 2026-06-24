/* HomePage.jsx */
function HomePage({ isMobile, setRoute }) {
  return React.createElement('div', null,
    React.createElement(Hero, { isMobile, setRoute }),

    // Service pillars
    React.createElement('section', { style: { padding: isMobile ? '32px 0 56px' : '40px 0 96px' } },
      React.createElement('div', { className: 'container', style: { display: 'flex', flexDirection: 'column', gap: isMobile ? 32 : 48 } },
        React.createElement(SectionHeader, {
          eyebrow: 'What we do',
          title: 'Two sides of the same problem.',
          lead: 'For policyholders, we make insurance honest. For insurers, we make it understood. Same craft, two audiences.',
        }),
        React.createElement('div', {
          style: { display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 20 },
        },
          React.createElement(ServiceCard, {
            illustration: 'illus-selection.svg',
            accent: 'orange',
            title: 'Need-based selection',
            body: "A plan that fits you — not the other way around. Independent advice. No commission games.",
            linkLabel: 'See how we choose',
            onClick: () => setRoute('individuals'),
          }),
          React.createElement(ServiceCard, {
            illustration: 'illus-claim.svg',
            accent: 'orange',
            title: 'Claim assistance',
            body: 'We sit with you from the FIR to the final settlement — Motor, Health, Marine. End-to-end.',
            linkLabel: 'See the process',
            raised: !isMobile,
            onClick: () => setRoute('individuals'),
          }),
          React.createElement(ServiceCard, {
            illustration: 'illus-b2b.svg',
            accent: 'teal',
            title: 'Language transformation',
            body: 'We rewrite policy documents and CX journeys for insurers — so customers actually understand.',
            linkLabel: 'For insurers',
            onClick: () => setRoute('insurers'),
          }),
        )
      )
    ),

    React.createElement('div', { className: 'container' }, React.createElement(WaveDivider)),

    // Jargon swap section
    React.createElement('section', { style: { padding: isMobile ? '40px 0' : '80px 0' } },
      React.createElement('div', { className: 'container', style: { display: 'flex', flexDirection: 'column', gap: 40 } },
        React.createElement(SectionHeader, {
          eyebrow: 'In customer language',
          title: 'This is what we mean by "jargon-free".',
          lead: "Three lines pulled from real policies. Same meaning. Different respect for your time.",
        }),
        React.createElement(JargonSwap, {
          isMobile,
          rows: [
            { before: 'The Insured shall intimate the Insurer of any loss or damage within seven (7) days of occurrence, failing which the claim may be repudiated.',
              after:  'Tell us within a week. Even a WhatsApp ping counts.' },
            { before: 'Sub-limits and co-payment shall apply on the sum insured for room rent, ICU charges, and ailment-specific procedures as specified in the policy schedule.',
              after:  'Your hospital cover has caps on room and some treatments. We list them on page 1.' },
            { before: 'The grievance redressal mechanism may be invoked in accordance with the IRDAI regulations notified from time to time.',
              after:  "If something goes wrong with your claim, we'll fight it for you. For free." },
          ],
        })
      )
    ),

    // How-it-works
    React.createElement('section', { className: 'section sunken', style: isMobile ? { padding: '56px 0' } : {} },
      React.createElement('div', { className: 'container', style: { display: 'flex', flexDirection: 'column', gap: 32 } },
        React.createElement(SectionHeader, {
          eyebrow: 'How it works',
          title: 'No paperwork tricks. Just four steps.',
        }),
        React.createElement('div', null,
          React.createElement(StepRow, { isMobile, number: 1, icon: 'phone', title: 'You ping us.', body: 'WhatsApp, call, or the form below. Mention your language. That\'s it for now.' }),
          React.createElement(StepRow, { isMobile, number: 2, icon: 'fileText', title: 'We read what you have.', body: 'Existing policy, claim documents, hospital bill — whatever you send. We translate.' }),
          React.createElement(StepRow, { isMobile, number: 3, icon: 'heartHandshake', title: "We sit with you.", body: 'On the call, the visit, the hospital, the insurer\'s office. Real humans, not a portal.' }),
          React.createElement(StepRow, { isMobile, number: 4, icon: 'checkCircle', title: 'You only pay if we deliver.', body: 'Claim approved, plan switched, or money saved — then we invoice. No retainers.' }),
        )
      )
    ),

    React.createElement('div', { className: 'container' }, React.createElement(WaveDivider)),

    // Quote
    React.createElement('section', { style: { padding: isMobile ? '40px 0' : '64px 0' } },
      React.createElement('div', { className: 'container' },
        React.createElement(QuoteBlock, {
          isMobile,
          accent: 'navy',
          quote: "I was about to give up on my mother's hospital claim — three months of forms. Offbeat got it cleared in eleven days, and explained every line to me in Marathi.",
          author: 'Anand Kulkarni',
          role: 'Pune · Health claim, ₹4.2 lakh',
        })
      )
    ),

    // CTA band
    React.createElement('section', { style: { padding: isMobile ? '32px 0 64px' : '64px 0 96px' } },
      React.createElement('div', { className: 'container' },
        React.createElement('div', {
          style: {
            background: 'var(--color-orange-100)', border: '2px solid var(--color-orange-500)',
            borderRadius: 24, padding: isMobile ? 28 : 48,
            display: 'flex', flexDirection: isMobile ? 'column' : 'row',
            gap: 24, alignItems: isMobile ? 'flex-start' : 'center', justifyContent: 'space-between',
          },
        },
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 560 } },
            React.createElement('h3', { style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: isMobile ? 24 : 32, letterSpacing: '-0.02em', lineHeight: 1.15, color: 'var(--color-navy-800)', margin: 0 } }, 'Ready to make insurance make sense?'),
            React.createElement('p', { style: { fontFamily: "'Lato', sans-serif", fontSize: 16, color: 'var(--color-ink-soft)', margin: 0 } }, 'A 20-minute call. In English, Hindi or Marathi. Free.')
          ),
          React.createElement(Button, { variant: 'primary', size: 'lg', icon: 'phone', onClick: () => setRoute('contact') }, 'Book a call')
        )
      )
    )
  );
}

window.HomePage = HomePage;
