// ui.jsx — design system primitives (Button, Tag, Eyebrow, Icon, refreshIcons, WhatsAppGlyph)

const Button = ({ variant = 'primary', size = 'md', icon, children, ...rest }) => {
  const cls = `btn btn--${variant}` + (size === 'lg' ? ' btn--lg' : size === 'sm' ? ' btn--sm' : '');
  return (
    <button className={cls} {...rest}>
      {icon ? <Icon name={icon} size={16} /> : null}
      {children}
    </button>
  );
};

const Tag = ({ tone = 'navy', children, style }) => {
  const cls = 'tag' + (tone === 'orange' ? ' tag--orange' : tone === 'success' ? ' tag--success' : tone === 'warning' ? ' tag--warning' : tone === 'solid-navy' ? ' tag--solid-navy' : '');
  return <span className={cls} style={style}>{children}</span>;
};

const Eyebrow = ({ children, color = 'var(--orange)', style }) => (
  <span className="eyebrow" style={{ color, ...style }}>{children}</span>
);

const Icon = ({ name, size = 20, color, stroke = 2, style = {} }) => (
  <i
    data-lucide={name}
    style={{ width: size, height: size, color, strokeWidth: stroke, display: 'inline-flex', ...style }}
  />
);

const refreshIcons = () => {
  if (window.lucide && window.lucide.createIcons) {
    window.lucide.createIcons();
  }
};

const WhatsAppGlyph = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.5 14.4c-.3-.2-1.8-.9-2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0c-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1s0-.5.1-.6c.1-.1.3-.4.4-.5l.3-.5c.1-.2 0-.4 0-.5l-.9-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4S6 7.8 6 9.3s1.1 2.9 1.3 3.1c.2.2 2.1 3.2 5.2 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.5.3-.7.3-1.4.2-1.5 0-.1-.2-.2-.5-.4ZM12 2C6.5 2 2 6.5 2 12c0 1.7.4 3.4 1.3 4.9L2 22l5.3-1.3c1.4.8 3 1.2 4.7 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2Z"/>
  </svg>
);

// Helper for nav links — preventDefault wrapper
const navClick = (onNav, page) => (e) => {
  e.preventDefault();
  onNav(page);
};

Object.assign(window, { Button, Tag, Eyebrow, Icon, refreshIcons, WhatsAppGlyph, navClick });
