// SobrePage.jsx — About us

const SobrePage = ({ onNav }) => {
  React.useEffect(refreshIcons, []);
  return (
    <main>
      {/* Hero */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '96px 0 80px', background: 'linear-gradient(180deg, var(--navy-900) 0%, var(--navy-800) 100%)', color: '#fff' }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage:
          'linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),' +
          'linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse at 30% 0%, rgba(0,0,0,.9), transparent 70%)' }}/>
        <div aria-hidden style={{ position: 'absolute', top: '-200px', right: '-160px', width: 540, height: 540, background: 'radial-gradient(circle, rgba(245,104,46,.18), transparent 70%)' }}/>
        <div className="container" style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 64, alignItems: 'end' }}>
          <div>
            <Eyebrow color="var(--orange-300)">Sobre nós</Eyebrow>
            <h1 style={{ font: 'var(--type-display-xl)', color: '#fff', margin: '16px 0 18px', letterSpacing: '-.03em' }}>
              Pioneiros em<br/>
              <span style={{ color: 'var(--orange)' }}>comunicação visual</span><br/>
              no Norte do Brasil.
            </h1>
            <p style={{ font: 'var(--type-body-lg)', color: 'rgba(255,255,255,.7)', margin: 0, maxWidth: 580 }}>
              Desde 2013, a Norte Signs nasceu com a força de uma marca regional vibrante que acredita
              no poder do empreendedorismo, da inovação e da qualidade técnica.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              ['12+', 'Anos no mercado', 'Belém / PA — 2013'],
              ['5.000+', 'Empresas atendidas', 'Atacado e varejo'],
              ['18', 'Marcas distribuídas', 'Primeiras linhas nacionais'],
            ].map(([n, l, s]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.10)', borderRadius: 10 }}>
                <div>
                  <div style={{ font: '700 14px/1.2 var(--font-body)', color: '#fff' }}>{l}</div>
                  <div style={{ font: 'var(--type-body-sm)', color: 'rgba(255,255,255,.5)' }}>{s}</div>
                </div>
                <div style={{ font: '900 28px/1 var(--font-display)', letterSpacing: '-.02em', color: 'var(--orange)' }}>{n}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section style={{ padding: '112px 0', background: 'var(--surface-2)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 64, alignItems: 'center' }}>
          <div style={{ aspectRatio: '4/5', borderRadius: 14, overflow: 'hidden', border: '2px solid var(--orange)', background: 'var(--surface-3)' }}>
            <image-slot
              id="about-story"
              shape="rounded"
              radius="12"
              placeholder="Fachada / loja física da Norte Signs em Belém — equipe na frente do balcão."
              style={{ width: '100%', height: '100%', display: 'block' }}
            ></image-slot>
          </div>
          <div>
            <Eyebrow color="var(--orange)">Nossa história</Eyebrow>
            <h2 style={{ font: 'var(--type-display-md)', margin: '14px 0 20px', letterSpacing: '-.02em', color: 'var(--navy-900)' }}>
              De distribuidora regional<br/>a parceiro técnico de referência.
            </h2>
            <p style={{ font: 'var(--type-body-lg)', color: 'var(--ink-2)', margin: '0 0 16px' }}>
              A Norte Signs / Acrílicos Distribuidora começou em 2013, em Belém, com uma missão clara:
              levar substratos de primeira linha e suporte técnico de verdade para quem produz comunicação
              visual, fachadas e mobiliário no Norte do Brasil.
            </p>
            <p style={{ font: 'var(--type-body-lg)', color: 'var(--ink-2)', margin: '0 0 16px' }}>
              Ao longo de mais de uma década, investimos em equipamentos próprios de corte de alta
              precisão — Laser CO₂ e Router CNC — e construímos um time consultivo que entende cada
              projeto antes de vender qualquer chapa.
            </p>
            <p style={{ font: 'var(--type-body-lg)', color: 'var(--ink-2)', margin: 0 }}>
              Hoje, atendemos atacado e varejo com a mesma exigência técnica, e somos referência regional
              para convertedores, marcenarias, arquitetos e indústrias.
            </p>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section style={{ padding: '112px 0', background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 56px' }}>
            <Eyebrow color="var(--azure)">Missão, visão e valores</Eyebrow>
            <h2 style={{ font: 'var(--type-display-md)', margin: '14px 0 0', letterSpacing: '-.02em', color: 'var(--navy-900)' }}>
              Por que fazemos o que fazemos.
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
            {[
              {
                icon: 'target',
                eyebrow: 'Missão',
                title: 'Impulsionar a comunicação visual da região Norte.',
                body: 'Através de materiais inovadores e serviços de corte de alta precisão, transformando ideias criativas em resultados de alto padrão.',
                accent: 'var(--orange)',
              },
              {
                icon: 'eye',
                eyebrow: 'Visão',
                title: 'Ser a parceira técnica de referência no Norte.',
                body: 'Para empresas, profissionais e indústrias que precisam unir matéria-prima de qualidade, corte preciso e suporte especializado em um único fornecedor.',
                accent: 'var(--azure)',
              },
              {
                icon: 'heart-handshake',
                eyebrow: 'Valores',
                title: 'Técnica, proximidade e palavra cumprida.',
                body: 'Atendimento consultivo, transparência no prazo, materiais de primeira linha e a obsessão pelo acabamento que faz seu projeto se destacar.',
                accent: 'var(--navy-700)',
              },
            ].map(it => (
              <article key={it.eyebrow} style={{
                background: '#fff', border: '1px solid var(--line)', borderRadius: 14,
                padding: 28, display: 'flex', flexDirection: 'column', gap: 16,
                borderTop: `3px solid ${it.accent}`,
              }}>
                <span style={{
                  width: 48, height: 48, borderRadius: 10,
                  background: `color-mix(in oklab, ${it.accent} 12%, white)`,
                  color: it.accent,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon name={it.icon} size={22} color="currentColor"/>
                </span>
                <div>
                  <div style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: '.14em', color: it.accent, marginBottom: 6 }}>
                    {it.eyebrow}
                  </div>
                  <h3 style={{ font: '700 22px/1.25 var(--font-body)', margin: '0 0 10px', color: 'var(--navy-900)' }}>
                    {it.title}
                  </h3>
                  <p style={{ font: 'var(--type-body)', color: 'var(--ink-2)', margin: 0 }}>
                    {it.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why us / numbers strip */}
      <section style={{ padding: '112px 0', background: 'var(--navy-900)', color: '#fff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 64, alignItems: 'center' }}>
            <div>
              <Eyebrow color="var(--orange-300)">Por que a Norte Signs</Eyebrow>
              <h2 style={{ font: 'var(--type-display-md)', color: '#fff', margin: '14px 0 16px', letterSpacing: '-.02em' }}>
                Estrutura técnica<br/>de fornecedor B2B sério.
              </h2>
              <p style={{ font: 'var(--type-body-lg)', color: 'rgba(255,255,255,.65)', margin: 0 }}>
                Distribuição de substratos de primeira linha e processamento de alta precisão,
                atendendo convertedores, projetistas, arquitetos e indústrias com o mesmo padrão técnico.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                { icon: 'shield-check', t: 'Materiais certificados', d: 'Origem rastreável, lotes documentados, NF em todos os pedidos.' },
                { icon: 'users', t: 'Atendimento consultivo', d: 'Especialistas técnicos antes, durante e depois da venda.' },
                { icon: 'award', t: 'Referência no Norte', d: 'A maior distribuidora de comunicação visual da região.' },
                { icon: 'cpu', t: 'Tecnologia de ponta', d: 'Equipamentos modernos para cortes, gravações e acabamentos.' },
              ].map(b => (
                <div key={b.t} style={{ padding: 22, background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.10)', borderRadius: 12 }}>
                  <span style={{ width: 38, height: 38, borderRadius: 8, background: 'var(--orange)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <Icon name={b.icon} size={18} color="currentColor"/>
                  </span>
                  <div style={{ font: '700 16px/1.3 var(--font-body)', color: '#fff', marginBottom: 4 }}>{b.t}</div>
                  <div style={{ font: 'var(--type-body-sm)', color: 'rgba(255,255,255,.6)' }}>{b.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClosingCTA onNav={onNav} eyebrow="Visite-nos em Belém" title={<>Conheça nossa estrutura<br/>técnica em Belém.</>} />
    </main>
  );
};

Object.assign(window, { SobrePage });
