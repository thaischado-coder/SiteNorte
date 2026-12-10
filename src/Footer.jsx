// Footer.jsx — dark footer with navigation, contact and final CTA

const Footer = ({ onNav }) => (
  <footer style={{ background: 'var(--navy-900)', color: 'var(--navy-200)', padding: '72px 0 32px' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 48, marginBottom: 56 }}>
        <div>
          <img src={(window.__resources && window.__resources.logoFooter) || "assets/logo-horizontal-white.png"} alt="Norte Signs" style={{ height: 56, marginBottom: 18, marginLeft: -6 }}/>
          <p style={{ color: 'var(--navy-200)', font: 'var(--type-body)', margin: '0 0 22px', maxWidth: 360 }}>
            Distribuidora técnica de substratos e processamento para comunicação visual, fachadas, marcenaria e arquitetura — na região Norte desde 2013.
          </p>
          <a href="https://wa.me/559132537988" target="_blank" rel="noopener" className="btn btn--whatsapp" style={{ textDecoration: 'none' }}>
            <WhatsAppGlyph size={16} /> Falar no WhatsApp
          </a>
        </div>

        <FooterCol title="Navegação" links={[
          ['Início', 'home'],
          ['Serviços', 'servicos'],
          ['Produtos', 'produtos'],
          ['Sobre nós', 'sobre'],
          ['Projetos', 'projetos'],
        ]} onNav={onNav} />
        <FooterCol title="Produtos" links={[
          ['Chapas e substratos', 'produtos'],
          ['Adesivos e vinis', 'produtos'],
          ['Iluminação LED', 'produtos'],
          ['Químicos e colas', 'produtos'],
          ['Perfis e fixação', 'produtos'],
          ['Ferramentas', 'produtos'],
        ]} onNav={onNav} />
        <FooterCol title="Serviços" links={[
          ['Corte a Laser', 'servicos'],
          ['Corte Router CNC', 'servicos'],
        ]} onNav={onNav} />
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16,
        padding: '22px 24px', background: 'rgba(255,255,255,.04)',
        border: '1px solid rgba(255,255,255,.08)', borderRadius: 14,
        marginBottom: 32,
      }}>
        <FooterInfo icon="map-pin" title="Localização" body={<>Trav. Teófilo Condurú, 399<br/>Canudos · Belém / PA · 66.070-530</>} />
        <FooterInfo icon="phone" title="Atendimento" body={<>(91) 3253-7988<br/>Seg–Sex 08:00–17:30 · Sáb 08:00–12:00</>} />
        <FooterInfo icon="mail" title="E-mail comercial" body={<>comercial@norteacrilicos.com.br<br/></>} />
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,.08)', paddingTop: 20, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <div style={{ font: 'var(--type-body-sm)', color: 'var(--navy-300)' }}>
          © 2026 Norte Signs / Acrílicos Distribuidora · CNPJ 39.511.182/0001-09
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {[
            ['instagram','M12 2c2.7 0 3 0 4.1.1 1 0 1.7.3 2.3.5.6.2 1.1.5 1.6 1 .5.5.8 1 1 1.6.2.6.4 1.3.5 2.3.1 1 .1 1.4.1 4.1s0 3-.1 4.1c0 1-.3 1.7-.5 2.3-.2.6-.5 1.1-1 1.6-.5.5-1 .8-1.6 1-.6.2-1.3.4-2.3.5-1 .1-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.7-.3-2.3-.5-.6-.2-1.1-.5-1.6-1-.5-.5-.8-1-1-1.6-.2-.6-.4-1.3-.5-2.3C2 15 2 14.7 2 12s0-3 .1-4.1c0-1 .3-1.7.5-2.3.2-.6.5-1.1 1-1.6.5-.5 1-.8 1.6-1 .6-.2 1.3-.4 2.3-.5C8.4 2 8.7 2 12 2zm0 3.4c-1.8 0-2 0-2.9.1-.7 0-1 .2-1.3.3-.3.1-.5.3-.8.5-.2.2-.4.5-.5.8-.1.3-.2.6-.3 1.3-.1 1-.1 1.1-.1 2.9s0 2 .1 2.9c0 .7.2 1 .3 1.3.1.3.3.5.5.8.2.2.5.4.8.5.3.1.6.2 1.3.3 1 .1 1.1.1 2.9.1s2 0 2.9-.1c.7 0 1-.2 1.3-.3.3-.1.5-.3.8-.5.2-.2.4-.5.5-.8.1-.3.2-.6.3-1.3.1-1 .1-1.1.1-2.9s0-2-.1-2.9c0-.7-.2-1-.3-1.3-.1-.3-.3-.5-.5-.8-.2-.2-.5-.4-.8-.5-.3-.1-.6-.2-1.3-.3-1-.1-1.1-.1-2.9-.1zm0 2.1a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 1.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm4.7-1.7a1 1 0 1 1 0 2 1 1 0 0 1 0-2z'],
            ['facebook','M13.5 22v-9h3l.5-3.5h-3.5V7.2c0-1 .3-1.7 1.8-1.7H17V2.2c-.3 0-1.4-.2-2.7-.2-2.7 0-4.5 1.6-4.5 4.6V9.5H7V13h2.8v9h3.7z'],
            ['whatsapp','M17.5 14.4c-.3-.2-1.8-.9-2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0c-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1s0-.5.1-.6c.1-.1.3-.4.4-.5l.3-.5c.1-.2 0-.4 0-.5l-.9-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4S6 7.8 6 9.3s1.1 2.9 1.3 3.1c.2.2 2.1 3.2 5.2 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.5.3-.7.3-1.4.2-1.5 0-.1-.2-.2-.5-.4ZM12 2C6.5 2 2 6.5 2 12c0 1.7.4 3.4 1.3 4.9L2 22l5.3-1.3c1.4.8 3 1.2 4.7 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2Z'],
          ].map(([s, d]) => (
            <a key={s} href="#" aria-label={s} style={{ width: 36, height: 36, borderRadius: 999, background: 'rgba(255,255,255,.08)', color: 'var(--navy-100)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d}/></svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

const FooterCol = ({ title, links, onNav }) => (
  <div>
    <div style={{ font: 'var(--type-eyebrow)', color: 'var(--orange-300)', textTransform: 'uppercase', letterSpacing: '.14em', marginBottom: 14 }}>{title}</div>
    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
      {links.map(([label, page]) => (
        <li key={label}>
          <a href={`#${page}`} onClick={navClick(onNav, page)} style={{ color: 'var(--navy-200)', textDecoration: 'none', font: '500 14px/1.4 var(--font-body)' }}>{label}</a>
        </li>
      ))}
    </ul>
  </div>
);

const FooterInfo = ({ icon, title, body }) => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
    <span style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--orange)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <Icon name={icon} size={16} color="currentColor" />
    </span>
    <div>
      <div style={{ font: 'var(--type-eyebrow)', color: 'var(--orange-300)', textTransform: 'uppercase', letterSpacing: '.14em', marginBottom: 4 }}>{title}</div>
      <div style={{ font: 'var(--type-body-sm)', color: 'var(--navy-100)' }}>{body}</div>
    </div>
  </div>
);

Object.assign(window, { Footer });
