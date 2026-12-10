// ProjetosPage.jsx — Portfolio / projects gallery

const PROJETOS = [
{
  id: 'p-vittal',
  title: 'Kadosh Imports Outlet',
  kind: 'Fachada em ACM black + letras caixa iluminadas',
  sector: 'Varejo',
  year: '2025',
  materials: ['ACM Black Piano', 'Letras-caixa LED', 'Fachada Comercial'],
  accent: 'linear-gradient(135deg,#f5682e 0%,#cf4f1c 100%)',
  size: 'large'
},
{
  id: 'p-arrey',
  title: 'Escola de Adoradores',
  kind: 'Fachada iluminada + envelopamento',
  sector: 'Educação',
  year: '2026',
  materials: ['ACM', 'Letras-caixa LED'],
  accent: 'linear-gradient(135deg,#14253f 0%,#2a4377 100%)'
},
{
  id: 'p-selfit',
  title: 'Fast Spa',
  kind: 'ACM Verde 0,21mm',
  sector: 'Varejo de saúde',
  year: '2026',
  materials: ['ACM 3mm', 'Letras-Caixa LED', 'Selante PU 40'],
  accent: 'linear-gradient(135deg,#f8884f 0%,#e35a22 100%)'
},
{
  id: 'p-adventista',
  title: 'Polícia Rodoviária Federal (PRF)',
  kind: 'Fachada + letras-caixa',
  sector: 'Corporativo institucional',
  year: '2026',
  materials: ['ACM 3mm', 'XPS', 'Fixa Tudo PU'],
  accent: 'linear-gradient(135deg,#1a2e55 0%,#3c5895 100%)',
  size: 'large'
},
{
  id: 'p-casa-certa',
  title: 'Placa Cenográfica',
  kind: 'Identidade Visual',
  sector: 'Letreiro',
  year: '2026',
  materials: ['ACM Brilho', 'PVC Expandido', 'Corte a Laser / Router'],
  accent: 'linear-gradient(135deg,#2776c4 0%,#195a9c 100%)'
},
{
  id: 'p-correios',
  title: 'Rodrigues Colchões',
  kind: 'Fachada de ACM Azul e Cinza',
  sector: 'Varejo',
  year: '2026',
  materials: ['PVC Expandido', 'Impressão UV', 'Adesivagem'],
  accent: 'linear-gradient(135deg,#f5682e 0%,#1a2e55 100%)'
},
{
  id: 'p-mcdonalds',
  title: 'Monograma Luminoso',
  kind: 'Retroiluminação LED',
  sector: 'Cenografia',
  year: '2026',
  materials: ['Acrílico Espelhado Dourado', 'Corte à Laser'],
  accent: 'linear-gradient(135deg,#cf4f1c 0%,#f5a623 100%)'
},
{
  id: 'p-chilli',
  title: 'Porta Pivotante',
  kind: 'Arquitetura Residencial',
  sector: 'Marcenaria',
  year: '2026',
  materials: ['ACM PVDF', 'Selante PU 40', 'Fixa Tudo PU'],
  accent: 'linear-gradient(135deg,#0f1c36 0%,#cf4f1c 100%)'
},
{
  id: 'p-cenografia',
  title: 'Banco da Amazônia',
  kind: 'Fachada Institucional Revestida',
  sector: 'Corporativo institucional',
  year: '2025',
  materials: ['ACM 3MM', 'Módulos de LED', 'Selante PU 40'],
  accent: 'linear-gradient(135deg,#3c5895 0%,#f5682e 100%)',
  size: 'large'
}];


const FILTERS = ['Todos', 'Comunicação Visual', 'Corporativo institucional', 'Varejo', 'Varejo de saúde', 'Letreiro', 'Marcenaria', 'Cenografia'];

const ProjetosPage = ({ onNav }) => {
  const [filter, setFilter] = React.useState('Todos');
  React.useEffect(refreshIcons, [filter]);
  // Filter logic: 'Comunicação Visual' is a meta-filter that matches all sign-related sectors
  const list = filter === 'Todos' ? PROJETOS : PROJETOS.filter((p) =>
  filter === 'Comunicação Visual' ?
  !['Marcenaria', 'Hotelaria', 'Cenografia'].includes(p.sector) :
  p.sector === filter
  );

  return (
    <main>
      {/* Hero */}
      <section style={{ padding: '88px 0 64px', background: 'var(--surface-2)', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 64, alignItems: 'end' }}>
            <div>
              <Eyebrow color="var(--orange)">Projetos entregues</Eyebrow>
              <h1 style={{ font: 'var(--type-display-xl)', margin: '16px 0 18px', letterSpacing: '-.03em', color: 'var(--navy-900)' }}>
                Materiais que<br />viraram fachada.
              </h1>
              <p style={{ font: 'var(--type-body-lg)', color: 'var(--ink-2)', margin: 0, maxWidth: 560 }}>
                Mais de 5.000 marcas impactadas pela nossa distribuição e processamento técnico —
                do varejo nacional ao projeto de cenografia sob medida.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <KPI label="Projetos entregues" value="5.000+" sub="desde 2013" />
              <KPI label="Categorias atendidas" value="08" sub="setores principais" />
            </div>
          </div>
        </div>
      </section>

      {/* Filter chips */}
      <section style={{ padding: '32px 0 0', background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {FILTERS.map((c) =>
            <button
              key={c}
              onClick={() => setFilter(c)}
              style={{
                padding: '8px 16px',
                font: '600 13px/1 var(--font-body)',
                border: c === filter ? '1.5px solid var(--navy-700)' : '1.5px solid var(--line)',
                background: c === filter ? 'var(--navy-700)' : '#fff',
                color: c === filter ? '#fff' : 'var(--ink-2)',
                borderRadius: 999,
                cursor: 'pointer',
                transition: 'all var(--t-fast) var(--ease)'
              }}>
              {c}</button>
            )}
          </div>
        </div>
      </section>

      {/* Bento masonry */}
      <section style={{ padding: '40px 0 112px', background: 'var(--bg)' }}>
        <div className="container">
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)',
            gridAutoRows: '220px', gap: 16
          }}>
            {list.map((p, i) => {
              const isLarge = p.size === 'large';
              return (
                <article key={p.id} style={{
                  gridColumn: isLarge ? 'span 3' : 'span 2',
                  gridRow: isLarge ? 'span 2' : 'span 2',
                  background: '#fff',
                  border: '1px solid var(--line)',
                  borderRadius: 14,
                  overflow: 'hidden',
                  display: 'flex', flexDirection: 'column',
                  cursor: 'pointer',
                  transition: 'transform var(--t-base) var(--ease), box-shadow var(--t-base) var(--ease)',
                  boxShadow: 'var(--shadow-xs)',
                  position: 'relative'
                }}>
                  <div style={{ flex: 1, background: p.accent, position: 'relative', overflow: 'hidden' }}>
                    <image-slot
                      id={p.id}
                      shape="rect"
                      placeholder={`Foto: ${p.title} — ${p.kind}`}
                      style={{ width: '100%', height: '100%', display: 'block' }}>
                    </image-slot>
                    {/* Overlay number badge */}
                    <div style={{
                      position: 'absolute', top: 16, left: 16,
                      font: '900 64px/1 var(--font-display)',
                      color: 'rgba(255,255,255,.18)',
                      letterSpacing: '-.04em',
                      pointerEvents: 'none'
                    }}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div style={{
                      position: 'absolute', top: 16, right: 16,
                      padding: '4px 10px',
                      background: 'rgba(0,0,0,.36)',
                      backdropFilter: 'blur(8px)',
                      color: '#fff',
                      borderRadius: 999,
                      font: '600 11px/1 var(--font-body)',
                      letterSpacing: '.06em',
                      textTransform: 'uppercase'
                    }}>{p.year}</div>
                  </div>
                  <div style={{ padding: '18px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 6 }}>
                      <div style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: '.14em', color: 'var(--orange)' }}>
                        {p.sector}
                      </div>
                    </div>
                    <h3 style={{ font: '700 20px/1.2 var(--font-body)', margin: '0 0 4px', color: 'var(--navy-900)' }}>{p.title}</h3>
                    <div style={{ font: 'var(--type-body-sm)', color: 'var(--ink-2)', marginBottom: 10 }}>{p.kind}</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {p.materials.map((m) =>
                      <span key={m} style={{
                        padding: '4px 10px',
                        background: 'var(--surface-3)',
                        border: '1px solid var(--line)',
                        borderRadius: 999,
                        font: '500 11px/1 var(--font-mono)',
                        color: 'var(--ink-2)'
                      }}>{m}</span>
                      )}
                    </div>
                  </div>
                </article>);

            })}
          </div>

          {list.length === 0 &&
          <div style={{ textAlign: 'center', padding: 96, color: 'var(--ink-3)' }}>
              Nenhum projeto encontrado nessa categoria.
            </div>
          }
        </div>
      </section>

      {/* Client logos strip */}
      <section style={{ padding: '64px 0', background: 'var(--surface-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: '.16em', color: 'var(--ink-3)', textAlign: 'center', marginBottom: 32 }}>MARCAS QUE JÁ PASSARAM PELA NOSSA EMPRESA

          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48, justifyContent: 'space-around', alignItems: 'center' }}>
            {['Banco da Amazônia','Rodrigues Colchões','Fastspa','Rosa Menina','VYVA','Amazônia Space','Americanas','Tivoli'].map((c) =>
            <div key={c} style={{ font: '900 22px/1 var(--font-display)', letterSpacing: '0.04em', color: 'var(--ink-3)', opacity: .65 }}>
                {c}
              </div>
            )}
          </div>
        </div>
      </section>

      <ClosingCTA onNav={onNav} eyebrow="Quer ser o próximo?" title={<>Vamos transformar seu projeto<br />em uma entrega de referência.</>} />
    </main>);

};

Object.assign(window, { ProjetosPage });