/* Button.jsx — variants: primary, secondary, ghost, whatsapp */
const buttonStyles = {
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    fontFamily: "'Lato', sans-serif",
    fontWeight: 700,
    fontSize: 15,
    borderRadius: 12,
    cursor: 'pointer',
    transition: 'all 180ms cubic-bezier(0.2, 0.8, 0.2, 1)',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    border: 0,
  },
  primary: {
    background: 'var(--color-orange-500)',
    color: '#FFFFFF',
    padding: '12px 22px',
  },
  primaryHover: { background: 'var(--color-orange-600)' },
  secondary: {
    background: 'transparent',
    color: 'var(--color-navy-800)',
    padding: '10.5px 20.5px',
    border: '1.5px solid var(--color-navy-800)',
  },
  secondaryHover: { background: 'rgba(14, 42, 71, 0.08)' },
  ghost: {
    background: 'transparent',
    color: 'var(--color-navy-800)',
    padding: '10px 12px',
    textDecoration: 'underline',
    textDecorationThickness: 1,
    textUnderlineOffset: 4,
  },
  whatsapp: {
    background: '#25D366',
    color: '#FFFFFF',
    padding: '12px 20px',
  },
  whatsappHover: { background: '#1da851' },
  small: { padding: '8px 16px', fontSize: 14, borderRadius: 10 },
  large: { padding: '15px 28px', fontSize: 16, borderRadius: 14 },
};

function Button({ variant = 'primary', size = 'md', children, onClick, icon, iconRight, href, type, style }) {
  const [hover, setHover] = React.useState(false);
  const variantStyle = buttonStyles[variant] || buttonStyles.primary;
  const hoverStyle = hover ? (buttonStyles[variant + 'Hover'] || {}) : {};
  const sizeStyle = size === 'sm' ? buttonStyles.small : size === 'lg' ? buttonStyles.large : {};
  if (variant === 'secondary' && size === 'sm') sizeStyle.padding = '6.5px 14.5px';
  if (variant === 'secondary' && size === 'lg') sizeStyle.padding = '13.5px 26.5px';
  const Tag = href ? 'a' : 'button';
  return React.createElement(Tag, {
    style: { ...buttonStyles.base, ...variantStyle, ...sizeStyle, ...hoverStyle, ...(style || {}) },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick, href, type,
  },
    icon && React.createElement(Icon, { name: icon, size: size === 'lg' ? 20 : 18 }),
    children,
    iconRight && React.createElement(Icon, { name: iconRight, size: size === 'lg' ? 20 : 18 })
  );
}

window.Button = Button;
