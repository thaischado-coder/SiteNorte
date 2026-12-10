// ServicosPage.jsx — Services page with 2 services: Corte a Laser + Router CNC

const SERVICOS_DATA = [
  {
    icon: 'scissors',
    name: 'Corte a Laser',
    tagline: 'Precisão sub-milimétrica para letras, recortes finos e gravação.',
    description: 'Ideal para letras, recortes detalhados, encaixes técnicos e gravações em chapas de espessura média. Acabamento de borda polido, sem rebarbas, com tolerância de ±0,1mm.',
    materials: ['Acrílico Cast', 'PETG', 'PSAI', 'MDF', 'XPS', 'Papelaria técnica'],
    specs: [
      ['Espessura máxima', 'até 20 mm'],
      ['Área útil', '1200 × 900 mm'],
      ['Tolerância', '± 0,1 mm'],
      ['Acabamento de borda', 'polido (sem rebarbas)'],
    ],
    apps: ['Letras-caixa em acrílico', 'Recortes de letras e logotipos', 'Gravações decorativas', 'Encaixes técnicos para cenografia', 'Maquetes e protótipos'],
    files: 'DXF · AI · PDF · CDR',
    prazo: 'até 3 dias úteis',
    featured: true,
    slotId: 'servicos-laser',
    slotPlaceholder: 'Máquina de corte a laser CO₂ em operação na oficina.',
  },
  {
    icon: 'router',
    name: 'Corte Router CNC',
    tagline: 'Usinagem em chapas inteiras de ACM, PVC, policarbonato e madeira.',
    description: 'Para fachadas, letras-caixa de grande porte, painéis estruturais e mobiliário técnico. Mesa grande, capacidade para chapas inteiras com tolerância de ±0,2mm.',
    materials: ['ACM', 'PVC Expandido', 'Policarbonato', 'MDF', 'Compensado', 'Composites'],
    specs: [
      ['Área útil', '1250 × 2500 mm'],
      ['Brocas', '3 a 16 mm'],
      ['Tolerância', '± 0,2 mm'],
      ['Operação', '3 eixos, alta rotação'],
    ],
    apps: ['Fachadas em ACM', 'Letras-caixa de grande porte', 'Painéis estruturais', 'Mobiliário planejado', 'Recortes em chapas inteiras', 'Sinalização institucional'],
    files: 'DXF · AI · PDF · CDR',
    prazo: 'até 3 dias úteis',
    slotId: 'servicos-router',
    slotPlaceholder: 'Router CNC usinando chapa de ACM em escala industrial.',
  },
];

const ServicosPage = ({ onNav }) => {
  React.useEffect(refreshIcons, []);
  return (
    <main>
      {/* Page hero */}
      <section style={{ padding: '88px 0 64px', background: 'var(--surface-2)', borderBottom: '1px solid var(--line)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 64, alignItems: 'end' }}>
          <div>
            <Eyebrow color="var(--orange)">Serviços de processamento</Eyebrow>
            <h1 style={{ font: 'var(--type-display-xl)', margin: '16px 0 18px', letterSpacing: '-.03em', color: 'var(--navy-900)' }}>
              Corte técnico,<br/>do arquivo à peça pronta.
            </h1>
            <p style={{ font: 'var(--type-body-lg)', color: 'var(--ink-2)', margin: 0, maxWidth: 560 }}>
              Duas tecnologias de corte próprias — Laser CO₂ e Router CNC — operadas por equipe técnica
              especializada. Prazo curto, precisão controlada e acabamento limpo para entregar peças
              prontas para instalação.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 18px', background: '#fff', border: '1px solid var(--line)', borderRadius: 10 }}>
              <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--ink-3)' }}>Prazo padrão</span>
              <span style={{ font: '700 14px/1 var(--font-body)', color: 'var(--orange)' }}>até 3 dias úteis</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 18px', background: '#fff', border: '1px solid var(--line)', borderRadius: 10 }}>
              <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--ink-3)' }}>Tolerância</span>
              <span style={{ font: '700 14px/1 var(--font-body)', color: 'var(--navy-900)' }}>± 0,1 a 0,2 mm</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 18px', background: '#fff', border: '1px solid var(--line)', borderRadius: 10 }}>
              <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--ink-3)' }}>Arquivos aceitos</span>
              <span style={{ font: '500 13px/1 var(--font-mono)', color: 'var(--ink-2)' }}>DXF · AI · PDF · CDR</span>
            </div>
          </div>
        </div>
      </section>

      {/* Two big service cards */}
      <section style={{ padding: '88px 0', background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            {SERVICOS_DATA.map((s, i) => (
              <ServiceFeatureCard key={s.name} service={s} index={i}/>
            ))}
          </div>
        </div>
      </section>

      {/* Process strip */}
      <section style={{ padding: '88px 0', background: 'var(--surface-2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 56px' }}>
            <Eyebrow color="var(--azure)">Como pedir</Eyebrow>
            <h2 style={{ font: 'var(--type-display-md)', margin: '14px 0 0', letterSpacing: '-.02em', color: 'var(--navy-900)' }}>
              Do arquivo à peça pronta em 4 passos.
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
            {[
              { n: '01', t: 'Envie seu arquivo', d: 'Mande DXF, AI, PDF ou CDR pelo WhatsApp ou e-mail comercial.' },
              { n: '02', t: 'Análise técnica', d: 'Nosso time confere medidas, encaixes e indica o material ideal.' },
              { n: '03', t: 'Orçamento e prazo', d: 'Você recebe valor por peça e prazo de execução em até 24h úteis.' },
              { n: '04', t: 'Produção e retirada', d: 'Corte executado e disponibilizado no balcão ou entregue em Belém.' },
            ].map(step => (
              <div key={step.n} style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 12, padding: 24, position: 'relative' }}>
                <div style={{ font: '900 48px/1 var(--font-display)', color: 'var(--orange-200)', letterSpacing: '-.02em', marginBottom: 12 }}>
                  {step.n}
                </div>
                <h3 style={{ font: '700 18px/1.25 var(--font-body)', margin: '0 0 6px', color: 'var(--navy-900)' }}>{step.t}</h3>
                <p style={{ font: 'var(--type-body-sm)', color: 'var(--ink-2)', margin: 0 }}>{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA onNav={onNav} />
    </main>
  );
};

const ServiceFeatureCard = ({ service: s, index }) => {
  const dark = s.featured;
  return (
    <article style={{
      background: dark ? 'var(--navy-900)' : '#fff',
      color: dark ? '#fff' : 'var(--ink)',
      border: dark ? 'none' : '1px solid var(--line)',
      borderRadius: 16,
      overflow: 'hidden',
      position: 'relative',
      display: 'flex', flexDirection: 'column',
      boxShadow: dark ? 'var(--shadow-md)' : 'var(--shadow-xs)',
    }}>
      {dark && (
        <div aria-hidden style={{ position: 'absolute', top: -120, right: -120, width: 320, height: 320, background: 'radial-gradient(circle, rgba(245,104,46,.25), transparent 70%)' }}/>
      )}

      {/* Image */}
      <div style={{
        aspectRatio: '16/9', width: '100%',
        background: dark ? 'var(--navy-800)' : 'var(--surface-3)',
        borderBottom: dark ? '1px solid rgba(255,255,255,.10)' : '1px solid var(--line)',
        position: 'relative',
      }}>
        <image-slot
          id={s.slotId}
          shape="rect"
          placeholder={s.slotPlaceholder}
          style={{ width: '100%', height: '100%', display: 'block' }}
        ></image-slot>
        <div style={{
          position: 'absolute', top: 16, left: 16,
          font: '900 72px/1 var(--font-display)',
          color: dark ? 'rgba(255,255,255,.15)' : 'rgba(26,46,85,.10)',
          letterSpacing: '-.04em',
          pointerEvents: 'none',
        }}>{String(index + 1).padStart(2, '0')}</div>
      </div>

      <div style={{ padding: 32, position: 'relative', display: 'flex', flexDirection: 'column', gap: 22 }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
          <span style={{
            width: 56, height: 56, borderRadius: 12,
            background: dark ? 'var(--orange)' : 'var(--orange-50)',
            color: dark ? '#fff' : 'var(--orange)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name={s.icon} size={28} color="currentColor" />
          </span>
          <span style={{
            font: '600 11px/1 var(--font-body)',
            textTransform: 'uppercase', letterSpacing: '.12em',
            color: dark ? 'var(--orange-300)' : 'var(--ink-3)',
            padding: '8px 12px',
            background: dark ? 'rgba(255,255,255,.06)' : 'var(--surface-2)',
            border: dark ? '1px solid rgba(255,255,255,.10)' : '1px solid var(--line)',
            borderRadius: 999,
          }}>{s.prazo}</span>
        </div>

        {/* Title + tagline + description */}
        <div>
          <h2 style={{ font: '900 36px/1.05 var(--font-display)', letterSpacing: '-.02em', margin: '0 0 10px', color: dark ? '#fff' : 'var(--navy-900)' }}>
            {s.name}
          </h2>
          <p style={{ font: '600 17px/1.4 var(--font-body)', margin: '0 0 12px', color: dark ? 'var(--orange-300)' : 'var(--orange)' }}>
            {s.tagline}
          </p>
          <p style={{ font: 'var(--type-body)', margin: 0, color: dark ? 'rgba(255,255,255,.72)' : 'var(--ink-2)' }}>
            {s.description}
          </p>
        </div>

        {/* Materials chips */}
        <div>
          <div style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: '.14em', color: dark ? 'rgba(255,255,255,.5)' : 'var(--ink-3)', marginBottom: 10 }}>
            Materiais suportados
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {s.materials.map(m => (
              <span key={m} style={{
                padding: '6px 12px',
                background: dark ? 'rgba(255,255,255,.06)' : 'var(--surface-2)',
                border: dark ? '1px solid rgba(255,255,255,.10)' : '1px solid var(--line)',
                borderRadius: 999,
                font: '500 12px/1 var(--font-mono)',
                color: dark ? 'rgba(255,255,255,.85)' : 'var(--ink-2)',
              }}>{m}</span>
            ))}
          </div>
        </div>

        {/* Specs table */}
        <div style={{
          padding: '4px 0',
          borderTop: dark ? '1px solid rgba(255,255,255,.10)' : '1px solid var(--line)',
          borderBottom: dark ? '1px solid rgba(255,255,255,.10)' : '1px solid var(--line)',
        }}>
          {s.specs.map(([k, v], i) => (
            <div key={k} style={{
              display: 'flex', justifyContent: 'space-between', padding: '12px 0',
              borderTop: i === 0 ? 'none' : (dark ? '1px solid rgba(255,255,255,.06)' : '1px solid var(--line)'),
            }}>
              <span style={{ font: '500 13px/1 var(--font-body)', color: dark ? 'rgba(255,255,255,.55)' : 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '.08em' }}>{k}</span>
              <span style={{ font: '600 14px/1 var(--font-mono)', color: dark ? '#fff' : 'var(--navy-900)' }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Applications */}
        <div>
          <div style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: '.14em', color: dark ? 'rgba(255,255,255,.5)' : 'var(--ink-3)', marginBottom: 10 }}>
            Aplicações
          </div>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            {s.apps.map(a => (
              <li key={a} style={{ display: 'flex', alignItems: 'center', gap: 8, font: '500 13px/1.3 var(--font-body)', color: dark ? 'rgba(255,255,255,.8)' : 'var(--ink)' }}>
                <Icon name="check" size={14} color={dark ? 'var(--orange-300)' : 'var(--orange)'}/>
                {a}
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <a
          href="https://wa.me/559132537988"
          target="_blank" rel="noopener"
          className="btn btn--primary btn--lg"
          style={{ textDecoration: 'none', alignSelf: 'flex-start' }}
        >
          <WhatsAppGlyph size={18}/> Enviar arquivo para orçamento
        </a>
      </div>
    </article>
  );
};

const ClosingCTA = ({ onNav, title, eyebrow }) => (
  <section style={{ padding: '96px 0', background: 'var(--navy-900)', color: '#fff', position: 'relative', overflow: 'hidden' }}>
    <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage:
      'linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),' +
      'linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)',
      backgroundSize: '60px 60px',
      maskImage: 'radial-gradient(ellipse at right, rgba(0,0,0,.55), transparent 70%)' }}/>
    <div aria-hidden style={{ position: 'absolute', top: '-220px', right: '-160px', width: 560, height: 560, background: 'radial-gradient(circle, rgba(245,104,46,.18), transparent 70%)' }}/>
    <div className="container" style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 56, alignItems: 'center' }}>
      <div>
        <Eyebrow color="var(--orange-300)">{eyebrow || 'Pronto para começar'}</Eyebrow>
        <h2 style={{ font: 'var(--type-display-lg)', color: '#fff', margin: '14px 0 14px', letterSpacing: '-.025em' }}>
          {title || <>Materiais e cortes prontos<br/>para o seu próximo projeto.</>}
        </h2>
        <p style={{ font: 'var(--type-body-lg)', color: 'rgba(255,255,255,.65)', margin: '0 0 28px', maxWidth: 520 }}>
          Resposta no WhatsApp em até 24h úteis. Atendimento técnico consultivo para atacado e varejo.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a href="https://wa.me/559132537988" target="_blank" rel="noopener" className="btn btn--primary btn--lg" style={{ textDecoration: 'none' }}>
            <WhatsAppGlyph size={18}/> Solicitar orçamento
          </a>
          <a href="tel:+559132537988" className="btn btn--ghost btn--lg" style={{ textDecoration: 'none', color: '#fff' }}>
            <Icon name="phone" size={16}/> (91) 3253-7988
          </a>
        </div>
      </div>
      <div style={{ padding: 28, background: 'rgba(255,255,255,.04)', borderRadius: 14, border: '1px solid rgba(255,255,255,.10)' }}>
        <div style={{ font: 'var(--type-eyebrow)', color: 'var(--orange-300)', textTransform: 'uppercase', letterSpacing: '.14em', marginBottom: 12 }}>Localização em Belém</div>
        <div style={{ font: '600 16px/1.4 var(--font-body)', color: '#fff', marginBottom: 6 }}>Travessa Teófilo Condurú, 399</div>
        <div style={{ font: '400 14px/1.5 var(--font-body)', color: 'rgba(255,255,255,.65)', marginBottom: 18 }}>Canudos · Belém / PA · CEP 66.070-530</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', font: 'var(--type-body-sm)' }}>
            <span style={{ color: 'rgba(255,255,255,.55)' }}>Seg–Sex</span>
            <span style={{ color: '#fff' }}>08:00 — 17:30</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', font: 'var(--type-body-sm)' }}>
            <span style={{ color: 'rgba(255,255,255,.55)' }}>Sábado</span>
            <span style={{ color: '#fff' }}>08:00 — 12:00</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

Object.assign(window, { ServicosPage, ClosingCTA });
