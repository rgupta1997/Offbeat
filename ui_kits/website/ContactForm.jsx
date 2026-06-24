/* ContactForm.jsx — full lead-gen form per the PRD. */
function ContactForm({ isMobile }) {
  const [form, setForm] = React.useState({
    name: '', userType: 'individual', language: 'english',
    need: 'claim', phone: '', message: '',
  });
  const [submitted, setSubmitted] = React.useState(false);
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  if (submitted) {
    return React.createElement('div', {
      style: {
        background: '#FFFFFF', borderRadius: 20, padding: 40,
        border: '1px solid var(--color-line)', boxShadow: 'var(--shadow-1)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center',
      },
    },
      React.createElement('div', {
        style: {
          width: 64, height: 64, borderRadius: 999,
          background: 'rgba(43, 181, 166, 0.14)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        },
      }, React.createElement(Icon, { name: 'checkCircle', size: 32, color: 'var(--color-teal-600)' })),
      React.createElement('h3', { style: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: 24, margin: 0, color: 'var(--color-navy-800)' } }, "We'll be in touch — usually within a day."),
      React.createElement('p', { style: { fontFamily: "'Lato', sans-serif", margin: 0, color: 'var(--color-ink-soft)' } }, "Or WhatsApp us right now if it's urgent."),
      React.createElement(Button, { variant: 'whatsapp' },
        React.createElement('img', { src: '../../assets/whatsapp.svg', style: { width: 16, height: 16, filter: 'brightness(0) invert(1)' } }),
        'Open WhatsApp'
      ),
      React.createElement(Button, { variant: 'ghost', onClick: () => { setSubmitted(false); setForm({ name: '', userType: 'individual', language: 'english', need: 'claim', phone: '', message: '' }); } }, 'Send another message')
    );
  }

  const inputStyle = {
    width: '100%', boxSizing: 'border-box', padding: '12px 14px',
    background: '#FFFFFF', border: '1px solid var(--color-line)', borderRadius: 8,
    fontFamily: "'Lato', sans-serif", fontSize: 15, color: 'var(--color-ink)',
    outline: 'none', transition: 'border-color 120ms cubic-bezier(0.2, 0.8, 0.2, 1)',
  };
  const labelStyle = {
    display: 'block', fontFamily: "'Lato', sans-serif", fontSize: 13, fontWeight: 700,
    color: 'var(--color-ink)', marginBottom: 6,
  };
  const grid = isMobile
    ? { display: 'grid', gridTemplateColumns: '1fr', gap: 14 }
    : { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 18px' };

  return React.createElement('form', {
    onSubmit: e => { e.preventDefault(); setSubmitted(true); },
    style: {
      background: '#FFFFFF', borderRadius: 20, padding: isMobile ? 24 : 32,
      border: '1px solid var(--color-line)', boxShadow: 'var(--shadow-1)',
      display: 'flex', flexDirection: 'column', gap: 18,
    },
  },
    React.createElement('div', { style: grid },
      React.createElement('div', null,
        React.createElement('label', { style: labelStyle, htmlFor: 'name' }, 'Full name'),
        React.createElement('input', {
          id: 'name', value: form.name, onChange: e => update('name', e.target.value),
          placeholder: 'Your name', style: inputStyle, required: true,
        })
      ),
      React.createElement('div', null,
        React.createElement('label', { style: labelStyle, htmlFor: 'phone' }, 'Phone / WhatsApp'),
        React.createElement('input', {
          id: 'phone', type: 'tel', value: form.phone, onChange: e => update('phone', e.target.value),
          placeholder: '+91 98XXX XXXXX', style: inputStyle, required: true,
        })
      ),
      React.createElement('div', null,
        React.createElement('label', { style: labelStyle, htmlFor: 'userType' }, 'You are'),
        React.createElement(SelectControl, {
          value: form.userType, onChange: v => update('userType', v),
          options: [{ value: 'individual', label: 'Individual / family' }, { value: 'corporate', label: 'Insurance company / corporate' }],
        })
      ),
      React.createElement('div', null,
        React.createElement('label', { style: labelStyle, htmlFor: 'need' }, 'Primary need'),
        React.createElement(SelectControl, {
          value: form.need, onChange: v => update('need', v),
          options: [
            { value: 'claim',     label: 'Claim help — settlement support' },
            { value: 'selection', label: 'Need-based plan selection' },
            { value: 'b2b',       label: 'B2B consulting (insurers)' },
          ],
        })
      )
    ),

    // Preferred language — radio pills (full width)
    React.createElement('div', null,
      React.createElement('label', { style: labelStyle }, 'Preferred language for consultation'),
      React.createElement('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
        [{ value: 'english', label: 'English' }, { value: 'hindi', label: 'हिंदी' }, { value: 'marathi', label: 'मराठी' }].map(o =>
          React.createElement('label', {
            key: o.value,
            style: {
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '10px 14px',
              border: `1.5px solid ${form.language === o.value ? 'var(--color-orange-500)' : 'var(--color-line)'}`,
              background: form.language === o.value ? 'var(--color-orange-100)' : '#FFFFFF',
              borderRadius: 999, cursor: 'pointer',
              fontFamily: o.value === 'english' ? "'Lato', sans-serif" : "'Noto Sans Devanagari', 'Lato', sans-serif",
              fontWeight: 700, fontSize: 14, color: 'var(--color-navy-800)',
              transition: 'all 120ms cubic-bezier(0.2, 0.8, 0.2, 1)',
            },
          },
            React.createElement('input', {
              type: 'radio', name: 'lang', value: o.value,
              checked: form.language === o.value,
              onChange: () => update('language', o.value),
              style: { display: 'none' },
            }),
            React.createElement('span', {
              style: {
                width: 14, height: 14, borderRadius: 999,
                border: `2px solid ${form.language === o.value ? 'var(--color-orange-500)' : 'rgba(14,42,71,0.25)'}`,
                background: form.language === o.value ? 'radial-gradient(var(--color-orange-500) 35%, transparent 38%)' : 'transparent',
                boxSizing: 'border-box',
              },
            }),
            o.label
          ))
      )
    ),

    React.createElement('div', null,
      React.createElement('label', { style: labelStyle, htmlFor: 'msg' }, 'Tell us what you need'),
      React.createElement('textarea', {
        id: 'msg', value: form.message, onChange: e => update('message', e.target.value),
        rows: 4, placeholder: "A few lines about your situation — we'll take it from there.",
        style: { ...inputStyle, resize: 'vertical', fontFamily: "'Lato', sans-serif" },
      })
    ),

    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginTop: 4 } },
      React.createElement('div', { style: { fontFamily: "'Lato', sans-serif", fontSize: 12, color: 'var(--color-navy-500)', maxWidth: 360 } },
        'We never share your details with insurers or third parties without your consent.'),
      React.createElement(Button, { variant: 'primary', type: 'submit', icon: 'send' }, 'Send my details')
    )
  );
}

/* Internal: a styled <select>-replacement that looks like the design tokens. */
function SelectControl({ value, onChange, options }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    function onClick(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);
  const selected = options.find(o => o.value === value);
  return React.createElement('div', { ref, style: { position: 'relative' } },
    React.createElement('button', {
      type: 'button',
      onClick: () => setOpen(o => !o),
      style: {
        width: '100%', boxSizing: 'border-box', padding: '12px 14px',
        background: '#FFFFFF', border: '1px solid var(--color-line)', borderRadius: 8,
        fontFamily: "'Lato', sans-serif", fontSize: 15, color: 'var(--color-ink)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        cursor: 'pointer', textAlign: 'left',
      },
    },
      selected ? selected.label : '—',
      React.createElement(Icon, { name: 'chevronDown', size: 18, color: 'var(--color-navy-500)' })
    ),
    open && React.createElement('div', {
      style: {
        position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0, zIndex: 10,
        background: '#FFFFFF', borderRadius: 12, boxShadow: 'var(--shadow-2)',
        border: '1px solid var(--color-line)', padding: 4, display: 'flex', flexDirection: 'column',
      },
    }, options.map(o => React.createElement('button', {
      key: o.value, type: 'button',
      onClick: () => { onChange(o.value); setOpen(false); },
      style: {
        padding: '10px 12px', borderRadius: 8, border: 0, cursor: 'pointer',
        background: o.value === value ? 'var(--color-orange-100)' : 'transparent',
        fontFamily: "'Lato', sans-serif", fontSize: 14, color: 'var(--color-navy-800)',
        textAlign: 'left',
      },
    }, o.label)))
  );
}

window.ContactForm = ContactForm;
