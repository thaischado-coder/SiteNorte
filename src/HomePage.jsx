// HomePage.jsx — homepage built from the user's briefing copy

const HomePage = ({ onNav }) => {
  React.useEffect(refreshIcons, []);
  return (
    <main>
      <HeroSection onNav={onNav} />
      <PainSection />
      <SolutionSection onNav={onNav} />
      <BenefitsRow />
      <SectorsSection onNav={onNav} />
      <FinalCTA />
      <FaqSection />
    </main>);

};

/* =========================================================
   HERO
   ========================================================= */
const HeroSection = ({ onNav }) =>
<section style={heroSt.hero}>
    <div style={heroSt.grid} aria-hidden />
    <div style={heroSt.glow} aria-hidden />
    <div className="container" style={heroSt.inner}>
      <div style={heroSt.leftCol}>
        <span style={heroSt.statusChip}>
          <span style={{ width: 8, height: 8, borderRadius: 999, background: '#22c55e', boxShadow: '0 0 0 4px rgba(34,197,94,.15)' }} />
          Pronta entrega · Belém / PA
        </span>
        <h1 style={{ ...heroSt.headline, fontFamily: "\"DM Sans\"" }}>
          Materiais e corte técnico para quem precisa<br />
          <span style={{ color: 'var(--orange)', fontFamily: "\"DM Sans\"" }}>entregar projetos sem erro.</span>
        </h1>
        <p style={heroSt.sub}>
          Chapas, adesivos, LED, ACM, policarbonato e serviços de corte Router e Laser com precisão técnica,
          pronta entrega e suporte especializado para comunicação visual, arquitetura, marcenaria e fachadas.
        </p>
        <div style={heroSt.ctaRow}>
          <a href="https://wa.me/559132537988" target="_blank" rel="noopener" className="btn btn--primary btn--lg" style={{ textDecoration: 'none' }}>
            <WhatsAppGlyph size={18} /> Solicitar orçamento no WhatsApp
          </a>
          <a href="#produtos" onClick={navClick(onNav, 'produtos')} className="btn btn--ghost btn--lg" style={{ textDecoration: 'none', color: '#fff' }}>
            Ver catálogo <Icon name="arrow-right" size={16} />
          </a>
        </div>

        <div style={heroSt.trustRow}>
          {[
        ['12+', 'anos no Norte'],
        ['5.000+', 'projetos atendidos'],
        ['0,1mm', 'precisão no laser'],
        ['até 3', 'dias úteis no corte']].
        map(([n, l]) =>
        <div key={l}>
              <div style={{ ...heroSt.trustN, fontFamily: "\"DM Sans\"" }}>{n}</div>
              <div style={heroSt.trustL}>{l}</div>
            </div>
        )}
        </div>
      </div>

      <div style={heroSt.rightCol}>
        <div style={heroSt.imageFrame}>
          <img src={(window.__resources && window.__resources.heroLaser) || "assets/hero-laser.png"} alt="Corte a laser na oficina Norte Signs" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>
        <div style={heroSt.imageCaption}>
          <div style={{ font: 'var(--type-eyebrow)', color: 'var(--orange-300)', textTransform: 'uppercase', letterSpacing: '.14em', marginBottom: 6 }}>
            Oficina técnica
          </div>
          <div style={{ font: '600 14px/1.4 var(--font-body)', color: '#fff' }}>
            Corte Router + Laser próprios.<br />Você recebe a peça pronta para instalar.
          </div>
        </div>
      </div>
    </div>
  </section>;


const heroSt = {
  hero: {
    position: 'relative',
    background: 'linear-gradient(180deg, var(--navy-900) 0%, var(--navy-800) 60%, var(--navy-700) 100%)',
    color: '#fff',
    padding: '96px 0 112px',
    overflow: 'hidden'
  },
  grid: {
    position: 'absolute', inset: 0,
    backgroundImage:
    'linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px),' +
    'linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px)',
    backgroundSize: '60px 60px',
    maskImage: 'radial-gradient(ellipse at 30% 0%, rgba(0,0,0,.9), transparent 70%)',
    pointerEvents: 'none'
  },
  glow: {
    position: 'absolute',
    top: '-200px', right: '-160px',
    width: 600, height: 600,
    background: 'radial-gradient(circle, rgba(245,104,46,.22), transparent 70%)',
    pointerEvents: 'none'
  },
  inner: {
    position: 'relative',
    display: 'grid', gridTemplateColumns: '1.15fr 1fr',
    gap: 64, alignItems: 'center'
  },
  leftCol: { maxWidth: 640 },
  statusChip: {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    padding: '6px 12px',
    background: 'rgba(255,255,255,.06)',
    border: '1px solid rgba(255,255,255,.10)',
    borderRadius: 999,
    font: '500 12px/1 var(--font-body)',
    color: 'rgba(255,255,255,.88)',
    marginBottom: 28
  },
  headline: {
    font: 'var(--type-display-lg)',
    color: '#fff',
    margin: '0 0 24px',
    letterSpacing: '-.025em',
    textWrap: 'balance'
  },
  sub: {
    font: 'var(--type-body-lg)',
    color: 'rgba(255,255,255,.72)',
    margin: 0
  },
  ctaRow: { display: 'flex', gap: 12, marginTop: 36, flexWrap: 'wrap' },
  trustRow: {
    display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
    gap: 24, marginTop: 56,
    paddingTop: 32, borderTop: '1px solid rgba(255,255,255,.10)'
  },
  trustN: { font: '900 32px/1 var(--font-display)', letterSpacing: '-.02em', color: '#fff' },
  trustL: { font: '500 12px/1.3 var(--font-body)', color: 'rgba(255,255,255,.55)', marginTop: 4, textTransform: 'uppercase', letterSpacing: '.08em' },

  rightCol: { position: 'relative' },
  imageFrame: {
    aspectRatio: '4/5',
    width: '100%',
    borderRadius: 16,
    border: '2px solid var(--orange)',
    overflow: 'hidden',
    background: 'var(--navy-800)',
    position: 'relative',
    boxShadow: 'var(--shadow-lg)',
    transform: 'rotate(0.5deg)'
  },
  imageCaption: {
    position: 'absolute',
    bottom: -28, left: -28,
    background: 'var(--navy-900)',
    border: '1px solid rgba(255,255,255,.10)',
    borderRadius: 12,
    padding: '16px 20px',
    maxWidth: 280,
    boxShadow: 'var(--shadow-lg)'
  }
};

/* =========================================================
   PAIN
   ========================================================= */
const PainSection = () =>
<section style={painSt.section}>
    <div className="container" style={painSt.grid}>
      <div>
        <Eyebrow color="var(--orange)">Quem está produzindo sabe</Eyebrow>
        <h2 style={{ ...painSt.title, fontFamily: "\"DM Sans\"" }}>
          Quando o material atrasa,<br />
          o prejuízo vai para <span style={{ color: 'var(--orange)', fontFamily: "\"DM Sans\"" }}>sua produção</span>.
        </h2>
        <p style={painSt.lede}>Quem trabalha com comunicação visual sabe como um fornecedor ruim trava toda a operação.


      </p>

        <div style={painSt.quotes}>
          {[
        { q: 'Preciso do material certo para não atrasar a obra.', who: 'Gestor de fachadas em ACM' },
        { q: 'Não posso perder chapa por corte errado.', who: 'Convertedor de comunicação visual' },
        { q: 'Fornecedor que não cumpre prazo dá prejuízo.', who: 'Marcenaria de alto padrão' }].
        map((it, i) =>
        <figure key={i} style={painSt.quoteCard}>
              <div style={painSt.quoteMark} aria-hidden>“</div>
              <blockquote style={painSt.quoteText}>{it.q}</blockquote>
              <figcaption style={painSt.quoteWho}>— {it.who}</figcaption>
            </figure>
        )}
        </div>

        <div style={painSt.afterCopy}>
          <p style={{ margin: 0, font: '500 17px/1.55 var(--font-body)', color: 'var(--ink)' }}>
            Quando falta estoque, o corte vem impreciso ou o material chega avariado,
            o retrabalho aumenta e o prazo do cliente fica comprometido.
          </p>
          <div style={painSt.divider} />
          <p style={{ margin: 0, font: '700 20px/1.4 var(--font-body)', color: 'var(--navy-900)' }}>
            Você não precisa apenas de um distribuidor.
            <br />
            <span style={{ color: 'var(--orange)' }}>Precisa de um parceiro técnico que entenda o seu projeto.</span>
          </p>
        </div>
      </div>

      <aside style={painSt.aside}>
        <div style={painSt.imageBlock}>
          <image-slot
          id="hero-fachada"
          shape="rounded"
          radius="12"
          placeholder="Foto da oficina / atendimento Norte Signs."
          style={{ width: '100%', height: '100%', display: 'block' }}>
        </image-slot>
        </div>
        <div style={painSt.asideTag}>
          <Icon name="alert-triangle" size={18} color="var(--orange)" />
          <div>
            <div style={{ font: '700 13px/1.3 var(--font-body)', color: 'var(--ink)' }}>O retrabalho é silencioso</div>
            <div style={{ font: '400 12px/1.4 var(--font-body)', color: 'var(--ink-3)' }}>1 chapa errada = 3 dias de atraso na sua entrega.</div>
          </div>
        </div>
      </aside>
    </div>
  </section>;


const painSt = {
  section: { padding: '112px 0', background: 'var(--surface-2)' },
  grid: { display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 64, alignItems: 'start' },
  title: {
    font: 'var(--type-display-lg)',
    margin: '14px 0 18px',
    letterSpacing: '-.025em',
    color: 'var(--navy-900)'
  },
  lede: { font: 'var(--type-body-lg)', color: 'var(--ink-2)', margin: '0 0 32px', maxWidth: 580 },
  quotes: { display: 'grid', gridTemplateColumns: '1fr', gap: 12, marginBottom: 32 },
  quoteCard: {
    position: 'relative', margin: 0, padding: '20px 24px 20px 64px',
    background: '#fff', border: '1px solid var(--line)', borderLeft: '3px solid var(--orange)',
    borderRadius: 10
  },
  quoteMark: {
    position: 'absolute', left: 20, top: 6,
    font: '900 56px/1 var(--font-display)', color: 'var(--orange-200)'
  },
  quoteText: { margin: 0, font: '500 17px/1.4 var(--font-body)', color: 'var(--navy-900)' },
  quoteWho: { marginTop: 6, font: '500 12px/1.3 var(--font-body)', color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '.08em' },
  afterCopy: {
    padding: 24, background: '#fff', border: '1px solid var(--line)', borderRadius: 12
  },
  divider: { height: 1, background: 'var(--line)', margin: '16px 0' },

  aside: { display: 'flex', flexDirection: 'column', gap: 16, position: 'sticky', top: 100 },
  imageBlock: {
    aspectRatio: '4/5', width: '100%',
    border: '2px solid var(--navy-900)', borderRadius: 12, overflow: 'hidden',
    background: 'var(--navy-100)'
  },
  asideTag: {
    display: 'flex', gap: 12, alignItems: 'flex-start',
    padding: '14px 16px', background: '#fff',
    border: '1px solid var(--line)', borderRadius: 10
  }
};

/* =========================================================
   SOLUTION
   ========================================================= */
const SOLUTION_FEATURES = [
['scissors', 'Corte Laser de alta precisão'],
['router', 'Corte Router CNC'],
['headset', 'Atendimento técnico especializado'],
['compass', 'Orientação para aplicação correta dos materiais'],
['truck', 'Logística para Região Metropolitana de Belém'],
['package-check', 'Retirada rápida no balcão']];


const SolutionSection = ({ onNav }) =>
<section style={solSt.section}>
    <div className="container" style={solSt.grid}>
      <aside style={solSt.aside}>
        <div style={solSt.imageBlock}>
          <img src={(window.__resources && window.__resources.solutionOperator) || "assets/solution-operator.png"} alt="Operador Norte Signs trabalhando na máquina de corte a laser" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>
        <div style={solSt.quoteStack}>
          {[
        'Quero comprar tudo em um só lugar.',
        'Preciso de corte preciso.',
        'Quero um fornecedor que entenda do meu projeto.'].
        map((q, i) =>
        <div key={i} style={solSt.quotePill}>
              <Icon name="check" size={14} color="var(--success)" /> {q}
            </div>
        )}
        </div>
      </aside>

      <div>
        <Eyebrow color="var(--orange-300)">Como atuamos</Eyebrow>
        <h2 style={{ ...solSt.title, fontFamily: "\"DM Sans\"" }}>
          Sua produção ganha<br />
          velocidade, precisão e segurança.
        </h2>
        <p style={solSt.lede}>
          A Norte Signs / Acrílicos Distribuidora atende empresas e profissionais que transformam
          matéria-prima em projetos finais. Aqui, você encontra desde chapas acrílicas Cast 100% virgens
          até ACM, PVC Expandido, PETG, policarbonato, adesivos, LED e acessórios técnicos para
          execução completa.
        </p>

        <div style={solSt.featureGrid}>
          {SOLUTION_FEATURES.map(([icon, label]) =>
        <div key={label} style={solSt.featureItem}>
              <span style={solSt.featureIcon}>
                <Icon name={icon} size={18} color="currentColor" />
              </span>
              <span style={{ font: '600 15px/1.35 var(--font-body)', color: '#fff' }}>{label}</span>
            </div>
        )}
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 36, flexWrap: 'wrap' }}>
          <a href="#servicos" onClick={navClick(onNav, 'servicos')} className="btn btn--primary btn--lg" style={{ textDecoration: 'none' }}>
            Conhecer os serviços <Icon name="arrow-right" size={16} />
          </a>
          <a href="#produtos" onClick={navClick(onNav, 'produtos')} className="btn btn--ghost btn--lg" style={{ textDecoration: 'none', color: '#fff' }}>
            Ver catálogo
          </a>
        </div>
      </div>
    </div>
  </section>;


const solSt = {
  section: {
    padding: '112px 0',
    background: 'linear-gradient(180deg, var(--navy-900) 0%, var(--navy-800) 100%)',
    color: '#fff', position: 'relative', overflow: 'hidden'
  },
  grid: { position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 64, alignItems: 'start' },
  aside: { display: 'flex', flexDirection: 'column', gap: 18, position: 'sticky', top: 100 },
  imageBlock: {
    aspectRatio: '4/5', width: '100%',
    border: '2px solid var(--orange)', borderRadius: 12, overflow: 'hidden',
    background: 'var(--navy-700)'
  },
  quoteStack: { display: 'flex', flexDirection: 'column', gap: 10 },
  quotePill: {
    display: 'inline-flex', alignItems: 'center', gap: 10,
    padding: '10px 14px',
    background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.10)',
    borderRadius: 999,
    font: '500 13px/1.3 var(--font-body)', color: 'rgba(255,255,255,.88)'
  },
  title: { font: 'var(--type-display-lg)', color: '#fff', margin: '14px 0 20px', letterSpacing: '-.025em' },
  lede: { font: 'var(--type-body-lg)', color: 'rgba(255,255,255,.7)', margin: '0 0 36px' },
  featureGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 },
  featureItem: {
    display: 'flex', gap: 14, alignItems: 'center',
    padding: '16px 18px',
    background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.10)',
    borderRadius: 10
  },
  featureIcon: {
    width: 36, height: 36, borderRadius: 8,
    background: 'var(--orange)', color: '#fff',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
  }
};

/* =========================================================
   BENEFITS ROW (3 cards)
   ========================================================= */
const BenefitsRow = () => {
  const items = [
  {
    icon: 'recycle',
    eyebrow: 'Menos desperdício',
    title: 'Cortado na medida certa.',
    body: 'Receba materiais cortados na medida certa para reduzir perda de chapa, retrabalho e tempo de execução. O corte Router e Laser próprio permite mais precisão e agilidade no seu processo produtivo.',
    slotId: 'benefit-cut',
    slotPlaceholder: 'Peças em acrílico recém cortadas com acabamento limpo e preciso.',
    accent: 'var(--orange)'
  },
  {
    icon: 'boxes',
    eyebrow: 'Estoque completo',
    title: 'Sua operação não para.',
    body: 'Acrílico Cast, ACM, PVC Expandido, Policarbonato, PETG, PSAI, XPS, adesivos, LED, selantes e acessórios técnicos disponíveis para pronta entrega.',
    slotId: 'benefit-stock',
    slotPlaceholder: 'Estoque organizado com grande variedade de chapas e materiais técnicos.',
    accent: 'var(--azure)',
    quote: 'Quero saber se tem pronta entrega.'
  },
  {
    icon: 'headset',
    eyebrow: 'Atendimento técnico',
    title: 'Especificar certo desde o início.',
    body: 'Seu projeto recebe suporte técnico desde a escolha do material até o tipo de corte ideal para aplicação. Isso evita erros na produção e aumenta a qualidade da entrega final.',
    slotId: 'benefit-support',
    slotPlaceholder: 'Atendimento técnico mostrando amostras de materiais para um cliente profissional.',
    accent: 'var(--navy-700)',
    quote: 'Preciso de acabamento bonito e resistente.'
  }];

  return (
    <section style={{ padding: '112px 0', background: 'var(--bg)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 56px' }}>
          <Eyebrow color="var(--azure)">Três motivos para mudar de fornecedor</Eyebrow>
          <h2 style={{ font: 'var(--type-display-md)', margin: '14px 0 0', letterSpacing: '-.02em', color: 'var(--navy-900)', fontFamily: "\"DM Sans\"" }}>
            Tudo o que falta no seu fornecedor atual, em um lugar só.
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {items.map((it, i) =>
          <article key={i} style={benSt.card}>
              <div style={{ ...benSt.imageBlock, borderTop: `3px solid ${it.accent}` }}>
                <image-slot
                id={it.slotId}
                shape="rect"
                placeholder={it.slotPlaceholder}
                style={{ width: '100%', height: '100%', display: 'block' }}>
              </image-slot>
              </div>
              <div style={benSt.body}>
                <span style={{ ...benSt.iconBadge, background: `color-mix(in oklab, ${it.accent} 12%, white)`, color: it.accent }}>
                  <Icon name={it.icon} size={20} color="currentColor" />
                </span>
                <div style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: '.14em', color: it.accent, marginTop: 12 }}>
                  {it.eyebrow}
                </div>
                <h3 style={{ font: '700 24px/1.2 var(--font-body)', margin: '6px 0 12px', color: 'var(--navy-900)' }}>
                  {it.title}
                </h3>
                <p style={{ font: 'var(--type-body)', color: 'var(--ink-2)', margin: 0 }}>
                  {it.body}
                </p>
                {it.quote &&
              <div style={benSt.quoteRow}>
                    <span style={{ font: '900 32px/1 var(--font-display)', color: it.accent, lineHeight: 0.5 }}>“</span>
                    <span style={{ font: '500 14px/1.45 var(--font-body)', color: 'var(--ink)' }}>{it.quote}</span>
                  </div>
              }
              </div>
            </article>
          )}
        </div>
      </div>
    </section>);

};

const benSt = {
  card: {
    background: '#fff', border: '1px solid var(--line)', borderRadius: 14,
    overflow: 'hidden', boxShadow: 'var(--shadow-xs)',
    display: 'flex', flexDirection: 'column',
    transition: 'transform var(--t-base) var(--ease), box-shadow var(--t-base) var(--ease)'
  },
  imageBlock: {
    aspectRatio: '4/3', width: '100%',
    background: 'var(--surface-3)'
  },
  body: { padding: 24, position: 'relative' },
  iconBadge: {
    position: 'absolute', top: -22, left: 24,
    width: 44, height: 44, borderRadius: 10,
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    border: '4px solid #fff', boxShadow: 'var(--shadow-sm)'
  },
  quoteRow: {
    marginTop: 18, paddingTop: 16, borderTop: '1px dashed var(--line)',
    display: 'flex', alignItems: 'center', gap: 10
  }
};

/* =========================================================
   SECTORS
   ========================================================= */
const SECTORS = [
{ name: 'Comunicação Visual', icon: 'megaphone' },
{ name: 'Cenografia', icon: 'theater' },
{ name: 'Fachadas em ACM', icon: 'building-2' },
{ name: 'Marcenaria de alto padrão', icon: 'hammer' },
{ name: 'Arquitetura e interiores', icon: 'compass' },
{ name: 'Coberturas e estruturas', icon: 'square-stack' }];


const SectorsSection = ({ onNav }) =>
<section style={sectorSt.section}>
    <div className="container">
      <div style={sectorSt.head}>
        <div style={{ maxWidth: 720 }}>
          <Eyebrow color="var(--orange-300)">Quem já é cliente</Eyebrow>
          <h2 style={sectorSt.title}>
            Empresas e profissionais do setor<br />
            <span style={{ color: 'var(--orange)' }}>já utilizam a Norte Signs</span>.
          </h2>
          <p style={sectorSt.lede}>
            Grandes convertedores e indústrias da região utilizam a Norte Signs como fornecedora
            homologada para abastecimento e corte técnico.
          </p>
        </div>
        <a href="#projetos" onClick={navClick(onNav, 'projetos')} className="btn btn--secondary btn--lg" style={{ textDecoration: 'none', background: 'rgba(255,255,255,.06)', color: '#fff', borderColor: 'rgba(255,255,255,.20)' }}>
          Ver projetos entregues <Icon name="arrow-right" size={16} />
        </a>
      </div>

      <div style={sectorSt.grid}>
        {SECTORS.map((s, i) =>
      <div key={s.name} style={{
        ...sectorSt.sectorCard,
        ...(i === 0 ? { background: 'var(--orange)', borderColor: 'var(--orange)' } : {})
      }}>
            <span style={{
          ...sectorSt.sectorIcon,
          background: i === 0 ? 'rgba(255,255,255,.18)' : 'rgba(255,255,255,.06)',
          color: '#fff'
        }}>
              <Icon name={s.icon} size={22} color="currentColor" />
            </span>
            <div style={{ font: '700 18px/1.25 var(--font-body)', color: '#fff' }}>{s.name}</div>
            <div style={{ font: '500 12px/1 var(--font-body)', color: i === 0 ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.45)', textTransform: 'uppercase', letterSpacing: '.1em', marginTop: 'auto' }}>
              {i === 0 ? 'Setor mais atendido' : `0${i + 1}`}
            </div>
          </div>
      )}
      </div>

      <div style={sectorSt.collage}>
        {[
      { id: 'sector-fachada', placeholder: 'Fachada em ACM instalada' },
      { id: 'sector-letras', placeholder: 'Letras-caixa iluminadas em LED' },
      { id: 'sector-movel', placeholder: 'Móvel planejado de alto padrão' },
      { id: 'sector-cenario', placeholder: 'Cenografia em acrílico cortado a laser' }].
      map((it) =>
      <div key={it.id} style={sectorSt.collageItem}>
            <image-slot
          id={it.id}
          shape="rect"
          placeholder={it.placeholder}
          style={{ width: '100%', height: '100%', display: 'block' }}>
        </image-slot>
          </div>
      )}
      </div>
    </div>
  </section>;


const sectorSt = {
  section: {
    padding: '112px 0',
    background: 'var(--navy-900)',
    color: '#fff',
    position: 'relative'
  },
  head: {
    display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
    gap: 32, marginBottom: 48, flexWrap: 'wrap'
  },
  title: { font: 'var(--type-display-lg)', color: '#fff', margin: '14px 0 16px', letterSpacing: '-.025em' },
  lede: { font: 'var(--type-body-lg)', color: 'rgba(255,255,255,.65)', margin: 0, maxWidth: 580 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 12, marginBottom: 24 },
  sectorCard: {
    padding: 20,
    background: 'rgba(255,255,255,.04)',
    border: '1px solid rgba(255,255,255,.10)',
    borderRadius: 12,
    minHeight: 180,
    display: 'flex', flexDirection: 'column', gap: 16,
    alignItems: 'flex-start'
  },
  sectorIcon: {
    width: 44, height: 44, borderRadius: 8,
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center'
  },
  collage: {
    display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12
  },
  collageItem: {
    aspectRatio: '1/1',
    borderRadius: 10, overflow: 'hidden',
    border: '1px solid rgba(255,255,255,.08)',
    background: 'rgba(255,255,255,.02)'
  }
};

/* =========================================================
   FINAL CTA
   ========================================================= */
const FinalCTA = () =>
<section style={ctaSt.section}>
    <div aria-hidden style={ctaSt.glow} />
    <div className="container" style={ctaSt.inner}>
      <div>
        <Eyebrow color="var(--orange)">Solicite seu orçamento técnico</Eyebrow>
        <h2 style={ctaSt.title}>
          Receba atendimento especializado<br />
          para acelerar sua produção.
        </h2>
        <p style={ctaSt.lede}>
          Escolha do material ideal, corte preciso e entrega ágil — em até 3 dias úteis para
          serviços de Router e Laser, dependendo do volume e complexidade.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
          <a href="https://wa.me/559132537988" target="_blank" rel="noopener" className="btn btn--primary btn--lg" style={{ textDecoration: 'none' }}>
            <WhatsAppGlyph size={18} /> Pedir orçamento agora
          </a>
          <a href="tel:+559132537988" className="btn btn--secondary btn--lg" style={{ textDecoration: 'none' }}>
            <Icon name="phone" size={16} /> (91) 3253-7988
          </a>
        </div>
      </div>

      <aside style={ctaSt.support}>
        <div style={ctaSt.supportRow}>
          <span style={ctaSt.supportIcon}><Icon name="truck" size={20} color="currentColor" /></span>
          <div>
            <div style={ctaSt.supportTitle}>Entrega regional</div>
            <div style={ctaSt.supportBody}>Toda a Região Metropolitana de Belém.</div>
          </div>
        </div>
        <div style={ctaSt.divider} />
        <div style={ctaSt.supportRow}>
          <span style={ctaSt.supportIcon}><Icon name="store" size={20} color="currentColor" /></span>
          <div>
            <div style={ctaSt.supportTitle}>Retirada rápida</div>
            <div style={ctaSt.supportBody}>No balcão, Trav. Teófilo Condurú, 399.</div>
          </div>
        </div>
        <div style={ctaSt.divider} />
        <div style={ctaSt.supportRow}>
          <span style={ctaSt.supportIcon}><Icon name="clock" size={20} color="currentColor" /></span>
          <div>
            <div style={ctaSt.supportTitle}>Prazo padrão</div>
            <div style={ctaSt.supportBody}>Até 3 dias úteis para corte Router e Laser.</div>
          </div>
        </div>
      </aside>
    </div>
  </section>;


const ctaSt = {
  section: {
    position: 'relative', overflow: 'hidden',
    background: 'var(--surface-2)',
    padding: '112px 0',
    borderTop: '1px solid var(--line)',
    borderBottom: '1px solid var(--line)'
  },
  glow: {
    position: 'absolute', top: '-200px', right: '-160px',
    width: 540, height: 540,
    background: 'radial-gradient(circle, rgba(245,104,46,.10), transparent 70%)',
    pointerEvents: 'none'
  },
  inner: { position: 'relative', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 56, alignItems: 'center' },
  title: { font: 'var(--type-display-lg)', color: 'var(--navy-900)', margin: '14px 0 16px', letterSpacing: '-.025em' },
  lede: { font: 'var(--type-body-lg)', color: 'var(--ink-2)', margin: 0, maxWidth: 520 },
  support: {
    background: '#fff', border: '1px solid var(--line)', borderRadius: 14,
    padding: '8px 24px', boxShadow: 'var(--shadow-sm)'
  },
  supportRow: { display: 'flex', gap: 14, alignItems: 'center', padding: '20px 0' },
  supportIcon: {
    width: 44, height: 44, borderRadius: 10,
    background: 'var(--orange)', color: '#fff',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
  },
  supportTitle: { font: '700 15px/1.2 var(--font-body)', color: 'var(--navy-900)' },
  supportBody: { font: 'var(--type-body-sm)', color: 'var(--ink-3)', marginTop: 2 },
  divider: { height: 1, background: 'var(--line)' }
};

/* =========================================================
   FAQ
   ========================================================= */
const FAQ_ITEMS = [
{
  q: 'Vocês atendem apenas empresas?',
  a: 'O foco principal da Norte Signs é atender empresas e profissionais do setor — comunicação visual, marcenarias, arquitetos e instaladores. Atendemos também atacado e varejo.'
},
{
  q: 'Qual o prazo para corte Laser e Router?',
  a: 'O prazo padrão para produção é de até 3 dias úteis, dependendo do volume e complexidade do projeto.'
},
{
  q: 'Vocês entregam em Belém?',
  a: 'Sim. A Norte Signs possui logística para toda a Região Metropolitana de Belém, além da opção de retirada rápida na loja física, na Travessa Teófilo Condurú, 399 — Canudos.'
},
{
  q: 'Quais materiais estão em pronta entrega?',
  a: 'Acrílico Cast, ACM, PVC Expandido, Policarbonato, PETG, PSAI, XPS, adesivos, fitas LED, fontes, selantes e acessórios técnicos. Para volumes especiais ou cores específicas, consulte nosso comercial.'
}];


const FaqSection = () => {
  const [open, setOpen] = React.useState(0);
  React.useEffect(refreshIcons, [open]);
  return (
    <section style={{ padding: '112px 0', background: 'var(--bg)' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 64, alignItems: 'start' }}>
        <div>
          <Eyebrow color="var(--azure)">Perguntas frequentes</Eyebrow>
          <h2 style={{ font: 'var(--type-display-md)', margin: '14px 0 20px', letterSpacing: '-.02em', color: 'var(--navy-900)' }}>
            Suporte técnico antes do pedido.
          </h2>
          <p style={{ font: 'var(--type-body-lg)', color: 'var(--ink-2)', margin: '0 0 24px' }}>
            Tire as principais dúvidas sobre prazo, atendimento e logística. Algo mais específico?
            Chame nosso time no WhatsApp.
          </p>
          <a href="https://wa.me/559132537988" target="_blank" rel="noopener" className="btn btn--whatsapp btn--lg" style={{ textDecoration: 'none' }}>
            <WhatsAppGlyph size={18} /> Falar com um especialista
          </a>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {FAQ_ITEMS.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{
                background: '#fff', border: '1px solid var(--line)',
                borderRadius: 12, overflow: 'hidden',
                borderLeft: isOpen ? '3px solid var(--orange)' : '3px solid var(--line)'
              }}>
                <button onClick={() => setOpen(isOpen ? -1 : i)} style={{
                  width: '100%', textAlign: 'left',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  gap: 16, padding: '20px 22px',
                  background: 'transparent', border: 'none', cursor: 'pointer',
                  font: '700 17px/1.3 var(--font-body)', color: 'var(--navy-900)'
                }}>
                  <span>{it.q}</span>
                  <span style={{
                    width: 32, height: 32, borderRadius: 999,
                    background: isOpen ? 'var(--orange)' : 'var(--navy-50)',
                    color: isOpen ? '#fff' : 'var(--navy-700)',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, transition: 'all var(--t-fast) var(--ease)'
                  }}>
                    <Icon name={isOpen ? 'minus' : 'plus'} size={16} color="currentColor" />
                  </span>
                </button>
                {isOpen &&
                <div style={{ padding: '0 22px 22px', font: 'var(--type-body)', color: 'var(--ink-2)' }}>
                    {it.a}
                  </div>
                }
              </div>);

          })}
        </div>
      </div>
    </section>);

};

Object.assign(window, { HomePage });