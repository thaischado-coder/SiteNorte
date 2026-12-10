// Header.jsx — top bar + sticky nav with mega-menu

const PRODUCT_MENU = [
  { name: 'Chapas e substratos', items: ['Acrílico Cast', 'ACM', 'Policarbonato Alveolar', 'PVC Expandido', 'PETG', 'PSAI', 'XPS', 'ABS Laminete'] },
  { name: 'Adesivos e revestimentos', items: ['Bobinas de adesivo vinil', 'Placas vinílicas flexíveis', 'Máscara de transferência'] },
  { name: 'Iluminação LED', items: ['Fita de LED', 'Mangueira Neon Flex', 'Módulo de LED', 'Fontes e transformadores', 'Conectores e cabos'] },
  { name: 'Químicos e colas', items: ['Primer Adermax', 'Cola para acrílico', 'Tek Bond', 'Cola Almasuper', 'Poxpur PU 40', 'Silicone acético'] },
  { name: 'Perfis e fixação', items: ['Perfil H', 'Perfil U', 'Fecho e dobradiça', 'Rebite', 'Bucha plástica'] },
  { name: 'Ferramentas', items: ['Kit dobradeira', 'Máquina de solda', 'Máscara de solda', 'Riscador de acrílico', 'Alicate rebitador', 'Nível'] },
];

const SERVICES_MENU = [
  { name: 'Corte a Laser', icon: 'scissors' },
  { name: 'Corte Router CNC', icon: 'router' },
];

// Compute whether the store is open now, based on Belem (UTC-3) business hours.
// Seg–Sex 08:00–17:30 · Sáb 08:00–12:00 · Domingo fechado.
const computeOpenStatus = () => {
  // Get Belém local time regardless of viewer's timezone.
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Belem',
    weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
  });
  const parts = fmt.formatToParts(new Date()).reduce((acc, p) => (acc[p.type] = p.value, acc), {});
  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const day = dayMap[parts.weekday];
  const hour = parseInt(parts.hour, 10);
  const min = parseInt(parts.minute, 10);
  const mins = hour * 60 + min;

  // Mon-Fri: 08:00-17:30; Sat: 08:00-12:00; Sun: closed
  if (day >= 1 && day <= 5 && mins >= 8 * 60 && mins < 17 * 60 + 30) {
    return { open: true, label: 'Atendendo agora · 08:00–17:30' };
  }
  if (day === 6 && mins >= 8 * 60 && mins < 12 * 60) {
    return { open: true, label: 'Atendendo agora · Sáb até 12:00' };
  }
  // Closed messages — show next opening cue
  if (day === 0) return { open: false, label: 'Fechado · abrimos seg 08:00' };
  if (day === 6) return { open: false, label: 'Fechado · abrimos seg 08:00' };
  // Weekday outside hours
  if (mins < 8 * 60) return { open: false, label: 'Fechado · abrimos hoje 08:00' };
  // After 17:30 weekday
  if (day === 5) return { open: false, label: 'Fechado · abrimos sáb 08:00' };
  return { open: false, label: 'Fechado · abrimos amanhã 08:00' };
};

const OpenStatusChip = () => {
  const [status, setStatus] = React.useState(() => computeOpenStatus());
  React.useEffect(() => {
    // Recheck every minute so the chip flips at opening/closing time without a reload.
    const id = setInterval(() => setStatus(computeOpenStatus()), 60 * 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span style={status.open ? topbarStyles.topbarChip : topbarStyles.topbarChipClosed}>
      <span style={{
        width: 6, height: 6, borderRadius: 999,
        background: status.open ? '#22c55e' : '#f5682e',
      }} />
      {status.label}
    </span>
  );
};

const Header = ({ onNav, current }) => {
  const [openMenu, setOpenMenu] = React.useState(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  React.useEffect(refreshIcons, [openMenu]);

  const nav = (page) => (e) => {
    e.preventDefault();
    setOpenMenu(null);
    setMobileOpen(false);
    onNav(page);
  };

  return (
    <>
      <div style={topbarStyles.topbar}>
        <div className="container" style={topbarStyles.topbarInner}>
          <div className="topbar-info" style={topbarStyles.topbarLeft}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Icon name="map-pin" size={12} color="currentColor" />
              Travessa Teófilo Condurú, 399 — Belém / PA
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Icon name="phone" size={12} color="currentColor" />
              (91) 3253-7988
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Icon name="clock" size={12} color="currentColor" />
              Seg–Sex 08:00–17:30
            </span>
          </div>
          <div style={topbarStyles.topbarRight}>
            <OpenStatusChip />
          </div>
        </div>
      </div>
      <header style={headerStyles.header}>
        <div className="container header-row" style={headerStyles.row}>
          <a href="#home" onClick={nav('home')} style={headerStyles.brand}>
            <img src={(window.__resources && window.__resources.logoHeader) || "assets/logo-horizontal.png"} alt="Norte Signs" className="brand-logo" style={{ height: 56 }} />
          </a>

          <nav className="nav-desktop" style={headerStyles.nav}>
            <a href="#home" onClick={nav('home')} style={current==='home' ? headerStyles.navActive : headerStyles.navLink}>Início</a>

            <div
              style={headerStyles.navItem}
              onMouseEnter={() => setOpenMenu('servicos')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <a href="#servicos" onClick={nav('servicos')} style={current==='servicos' ? headerStyles.navActive : headerStyles.navLink}>
                Serviços <Icon name="chevron-down" size={14} />
              </a>
              {openMenu === 'servicos' && (
                <div style={{ ...headerStyles.megaMenu, width: 280 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 4 }}>
                    {SERVICES_MENU.map(s => (
                      <a key={s.name} href="#servicos" onClick={nav('servicos')} style={headerStyles.serviceMenuItem}>
                        <span style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--orange-50)', color: 'var(--orange)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Icon name={s.icon} size={18} color="currentColor" />
                        </span>
                        <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--ink)' }}>{s.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div
              style={headerStyles.navItem}
              onMouseEnter={() => setOpenMenu('produtos')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <a href="#produtos" onClick={nav('produtos')} style={current==='produtos' ? headerStyles.navActive : headerStyles.navLink}>
                Produtos <Icon name="chevron-down" size={14} />
              </a>
              {openMenu === 'produtos' && (
                <div style={{ ...headerStyles.megaMenu, width: 760 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
                    {PRODUCT_MENU.map(group => (
                      <div key={group.name}>
                        <div style={headerStyles.megaCat}>{group.name}</div>
                        <ul style={headerStyles.megaList}>
                          {group.items.map(it => (
                            <li key={it}>
                              <a href="#produtos" onClick={nav('produtos')} style={headerStyles.megaLink}>{it}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a href="#sobre" onClick={nav('sobre')} style={current==='sobre' ? headerStyles.navActive : headerStyles.navLink}>Sobre nós</a>
            <a href="#projetos" onClick={nav('projetos')} style={current==='projetos' ? headerStyles.navActive : headerStyles.navLink}>Projetos</a>
          </nav>

          <a href="https://wa.me/559132537988" target="_blank" rel="noopener" className="btn btn--primary header-cta" style={{ textDecoration: 'none' }}>
            <WhatsAppGlyph size={16}/> Orçamento
          </a>

          <button type="button" className="menu-btn" aria-label="Menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d={mobileOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>
        {mobileOpen && (
          <nav className="menu-mobile">
            {[['home', 'Início'], ['servicos', 'Serviços'], ['produtos', 'Produtos'], ['sobre', 'Sobre nós'], ['projetos', 'Projetos']].map(([page, label]) => (
              <a key={page} href={'#' + page} onClick={nav(page)} aria-current={current === page ? 'page' : undefined}>{label}</a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
};

const topbarStyles = {
  topbar: {
    background: 'var(--navy-900)',
    color: 'rgba(255,255,255,.7)',
    font: '500 12px/1 var(--font-body)',
    borderBottom: '1px solid rgba(255,255,255,.06)',
  },
  topbarInner: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    height: 36, gap: 16, flexWrap: 'wrap',
  },
  topbarLeft: { display: 'flex', gap: 22, alignItems: 'center', flexWrap: 'wrap' },
  topbarRight: { display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' },
  topbarChip: {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    padding: '4px 10px',
    background: 'rgba(34,197,94,.10)',
    border: '1px solid rgba(34,197,94,.22)',
    borderRadius: 999,
    color: '#86efac',
    font: '600 11px/1 var(--font-body)',
    letterSpacing: '.02em',
  },
  topbarChipClosed: {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    padding: '4px 10px',
    background: 'rgba(245,104,46,.10)',
    border: '1px solid rgba(245,104,46,.22)',
    borderRadius: 999,
    color: 'var(--orange-300)',
    font: '600 11px/1 var(--font-body)',
    letterSpacing: '.02em',
  },
};

const headerStyles = {
  header: {
    position: 'sticky', top: 0, zIndex: 50,
    background: 'rgba(255,255,255,.94)',
    backdropFilter: 'blur(12px) saturate(180%)',
    borderBottom: '1px solid var(--line)',
  },
  row: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 'var(--header-h)', gap: 32 },
  brand: { display: 'inline-flex', textDecoration: 'none' },
  nav: { display: 'flex', alignItems: 'center', gap: 28, flex: 1, justifyContent: 'center' },
  navItem: { position: 'relative' },
  navLink: { color: 'var(--ink)', textDecoration: 'none', font: '600 14px/1 var(--font-body)', display: 'inline-flex', alignItems: 'center', gap: 4, padding: '8px 0' },
  navActive: { color: 'var(--orange)', textDecoration: 'none', font: '700 14px/1 var(--font-body)', display: 'inline-flex', alignItems: 'center', gap: 4, padding: '8px 0' },
  megaMenu: {
    position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)',
    background: '#fff', border: '1px solid var(--line)',
    borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)',
    padding: 24, marginTop: 12,
  },
  megaCat: { font: '700 11px/1 var(--font-body)', textTransform: 'uppercase', letterSpacing: '.14em', color: 'var(--orange)', marginBottom: 10 },
  megaList: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 },
  megaLink: { color: 'var(--ink-2)', textDecoration: 'none', font: '500 14px/1.3 var(--font-body)' },
  serviceMenuItem: {
    display: 'flex', alignItems: 'center', gap: 12,
    padding: 12, borderRadius: 10, textDecoration: 'none',
    transition: 'background var(--t-fast) var(--ease)',
  },
};

Object.assign(window, { Header });
