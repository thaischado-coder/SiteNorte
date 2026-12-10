// ProdutosPage.jsx — Products catalog page (real Norte Signs catalog)

// Brand-palette swatch system — one tone per category.
// Each card shows the same gradient + the product SKU prefix as a translucent glyph,
// so products in a category share visual rhythm without becoming identical.
const CAT_STYLE = {
  'Chapas':      { bg: 'linear-gradient(135deg, var(--navy-50) 0%, var(--navy-200) 100%)',     glyph: 'var(--navy-700)',   bar: 'var(--navy-700)' },
  'Adesivos':    { bg: 'linear-gradient(135deg, var(--azure-50) 0%, var(--azure-200) 100%)',   glyph: 'var(--azure-700)',  bar: 'var(--azure-700)' },
  'Perfis':      { bg: 'linear-gradient(135deg, var(--surface-2) 0%, var(--navy-100) 100%)',   glyph: 'var(--navy-700)',   bar: 'var(--navy-500)' },
  'Químicos':    { bg: 'linear-gradient(135deg, var(--navy-100) 0%, var(--navy-300) 100%)',    glyph: 'var(--navy-900)',   bar: 'var(--navy-900)' },
  'Iluminação':  { bg: 'linear-gradient(135deg, var(--orange-50) 0%, var(--orange-300) 100%)', glyph: 'var(--orange-700)', bar: 'var(--orange)' },
  'Ferramentas': { bg: 'linear-gradient(135deg, var(--surface-3) 0%, var(--navy-200) 100%)',   glyph: 'var(--navy-700)',   bar: 'var(--navy-700)' },
};
const catStyle = (cat) => CAT_STYLE[cat] || CAT_STYLE['Chapas'];
// Extract a 2–3 char glyph from the SKU prefix (e.g. ACR-CAST → ACR)
const glyphFor = (sku) => (sku.split('-')[0] || sku).slice(0, 3);


const PRODUTOS = [
  // ---------- CHAPAS E SUBSTRATOS ----------
  { sku: 'ACR-CAST', img: 'assets/products/acrilico-cast.webp', name: 'Acrílico Cast', cat: 'Chapas',
    spec: 'Várias espessuras · Transparente, colorido, espelhado',
    detail: '100% virgem · não amarela, não ressecca · alta luminosidade',
    tag: 'Mais vendido', tagTone: 'orange' },
  { sku: 'ACM-3', img: 'assets/products/acm.jpg', name: 'ACM 3mm', cat: 'Chapas',
    spec: 'Lâminas de alumínio 0,21mm · Pintura poliéster',
    detail: 'Resistente a UV, impactos e corrosão · Para fachadas e revestimentos',
    tag: 'Em estoque', tagTone: 'success' },
  { sku: 'PC-ALV', img: 'assets/products/policarbonato.jpg', name: 'Policarbonato Alveolar', cat: 'Chapas',
    spec: 'Compatível com perfis de emenda de 6m',
    detail: 'Leve, fácil instalação · Ideal para claraboias, coberturas e estufas' },
  { sku: 'ABS-LAM', img: 'assets/products/abs-laminete.png', name: 'Chapa Plástica ABS (Laminete)', cat: 'Chapas',
    spec: 'Duas camadas de cores contrastantes',
    detail: 'Resistência térmica · Para sinalizações internas e placas de homenagem' },
  { sku: 'XPS', name: 'Chapas de XPS', cat: 'Chapas',
    spec: '20mm · 25mm · 40mm · 50mm — 1,20m × 0,60m',
    detail: 'Extremamente leves · Letra-caixa, painéis, maquetes',
    tag: 'Letra-caixa', tagTone: 'orange' },
  { sku: 'PSAI', name: 'Chapas de PSAI', cat: 'Chapas',
    spec: '2m × 1m · Flexíveis e duráveis',
    detail: 'Excelente aderência para tintas e adesivos · Displays e embalagens' },
  { sku: 'PVC-EXP', name: 'PVC Expandido', cat: 'Chapas',
    spec: '2mm · 3mm · 5mm · 10mm · 20mm',
    detail: 'Termoplástico com excelente acabamento superficial · Fachadas, letreiros, displays' },
  { sku: 'PETG', name: 'Chapas de PETG', cat: 'Chapas',
    spec: '2m × 1m · 0,5mm · 1mm',
    detail: 'Flexível, resistente, clareza visual · Displays e expositores' },

  // ---------- ADESIVOS E REVESTIMENTOS ----------
  { sku: 'VINIL-BR', name: 'Adesivo Vinil — Branco', cat: 'Adesivos',
    spec: 'Brilho ou fosco · Larguras 1,06m / 1,27m',
    detail: 'Personalização de produtos, impressões publicitárias e decoração' },
  { sku: 'VINIL-BO', name: 'Adesivo Vinil — Blackout', cat: 'Adesivos',
    spec: 'Brilho ou fosco · Larguras 1,06m / 1,27m',
    detail: 'Bloqueio total de luz · Aplicações publicitárias internas e externas' },
  { sku: 'VINIL-PF', name: 'Adesivo Vinil — Perfurado', cat: 'Adesivos',
    spec: 'Largura 1,37m',
    detail: 'Permite visibilidade de dentro para fora · Envelopamentos e vitrines' },
  { sku: 'VINIL-TR', name: 'Adesivo Vinil — Transparente', cat: 'Adesivos',
    spec: 'Brilho ou fosco · Largura 1,06m',
    detail: 'Impressões transparentes · Vidros e superfícies translúcidas' },
  { sku: 'PLACA-VIN', name: 'Placas Vinílicas Flexíveis', cat: 'Adesivos',
    spec: 'Fácil instalação · Cola PU, contato ou fita dupla face',
    detail: 'Áreas internas, cozinhas, banheiros · Suporta até 18kg' },
  { sku: 'MASC-T', name: 'Máscara de Transferência', cat: 'Adesivos',
    spec: 'Papel · Para segmento de plotagem',
    detail: 'Aplicação e transferência de adesivos vinílicos cortados' },

  // ---------- PERFIS E FIXAÇÃO ----------
  { sku: 'PERF-H', name: 'Perfil H', cat: 'Perfis',
    spec: '6m · Para Policarbonato Alveolar',
    detail: 'Emenda de chapas entre módulos' },
  { sku: 'PERF-U', name: 'Perfil U', cat: 'Perfis',
    spec: '6m · Para Policarbonato Alveolar',
    detail: 'Acabamento das bordas laterais da chapa' },
  { sku: 'FEC-AC', name: 'Fecho e Dobradiça de Acrílico', cat: 'Perfis',
    spec: 'Acrílico transparente · Para montagem',
    detail: 'Componentes para vitrines, expositores e displays' },
  { sku: 'REB', name: 'Rebite', cat: 'Perfis',
    spec: 'Diâmetros variados',
    detail: 'Fixação mecânica em chapas e perfis' },
  { sku: 'BUC-P', name: 'Bucha Plástica', cat: 'Perfis',
    spec: 'Diversos diâmetros',
    detail: 'Fixação em superfícies de alvenaria e drywall' },

  // ---------- QUÍMICOS E COLAS ----------
  { sku: 'PR-AD', name: 'Primer Adermax PA-02 ACM', cat: 'Químicos',
    spec: '940ml · 150ml',
    detail: 'Promotor de adesão · Maximiza aderência em metais pintados' },
  { sku: 'ALC-ISO', name: 'Álcool Isopropílico Tugmax', cat: 'Químicos',
    spec: 'Limpador de uso geral',
    detail: 'Preparação de superfícies para fitas adesivas e vinil' },
  { sku: 'FT-DF', name: 'Fita Dupla Face — Silicone/Esponjosa', cat: 'Químicos',
    spec: 'Alta performance · Interno e externo',
    detail: 'União de metais, madeiras envernizadas, superfícies tratadas' },
  { sku: 'SINTG-320', name: 'Cola para Acrílico Sinteglas S-320/6', cat: 'Químicos',
    spec: 'Para Acrílico Cast',
    detail: 'Elimina microbolhas · Contra esbranquiçamento por umidade' },
  { sku: 'TB-200', name: 'Tek Bond 200 / 793', cat: 'Químicos',
    spec: 'Adesivos instantâneos multiuso',
    detail: 'Alta fixação para colagens rápidas' },
  { sku: 'ALMA-KIT', name: 'Cola Almasuper Kit MDF', cat: 'Químicos',
    spec: 'Componente líquido + spray ativador',
    detail: 'Colagem rápida na indústria moveleira e MDF',
    tag: 'Marcenaria', tagTone: 'navy' },
  { sku: 'POX-FLEX', name: 'Poxpur Flex Fixa Tudo', cat: 'Químicos',
    spec: 'Adesivo de alta performance',
    detail: 'Fixação universal · Interno e externo' },
  { sku: 'POX-PU40', name: 'Poxpur PU 40 — Uso Geral e Coloridos', cat: 'Químicos',
    spec: 'Preto · Branco · Cinza · Cores ACM',
    detail: 'Selante universal · Versões coloridas específicas para ACM' },
  { sku: 'SIL-AC', name: 'Silicone Acético Incolor', cat: 'Químicos',
    spec: 'Selante flexível',
    detail: 'Uso geral e vedação · Interno e externo' },
  { sku: 'FT-POR', name: 'Fita Porosa', cat: 'Químicos',
    spec: '25mm × 50m',
    detail: 'Fita técnica para aplicação em Policarbonato' },

  // ---------- ILUMINAÇÃO LED ----------
  { sku: 'LED-FT', name: 'Fita de LED', cat: 'Iluminação',
    spec: 'Rolos para iluminação linear',
    detail: 'Decorativa ou comercial · Diversas temperaturas',
    tag: 'Promoção', tagTone: 'orange' },
  { sku: 'LED-NEON', name: 'Mangueira de LED Neon Flex', cat: 'Iluminação',
    spec: 'Para letreiros e designs curvos',
    detail: 'Simula neon tradicional · Flexível e durável' },
  { sku: 'LED-MOD', name: 'Módulo de LED', cat: 'Iluminação',
    spec: 'Pastilhas de retroiluminação',
    detail: 'Para letras caixa e luminosos · Distribuição uniforme' },
  { sku: 'CON-PR', name: 'Conector Premium / Simples', cat: 'Iluminação',
    spec: 'Para fiação e fitas LED',
    detail: 'Acessórios de conexão rápida sem solda' },
  { sku: 'CB-NEON', name: 'Cabo de Força para Mangueira Neon', cat: 'Iluminação',
    spec: 'Cabo específico',
    detail: 'Alimentação dedicada para mangueira neon' },
  { sku: 'TR-5W', name: 'Transformadores 5W / 30W', cat: 'Iluminação',
    spec: 'Pequenas potências',
    detail: 'Para pontos de iluminação compactos' },
  { sku: 'F-SLIM', name: 'Fonte Ultra Slim', cat: 'Iluminação',
    spec: '60W · 72W',
    detail: 'Compacta e fina · Para embutir em locais discretos' },
  { sku: 'F-CHV', name: 'Fonte Chaveada', cat: 'Iluminação',
    spec: '60W · 120W · 180W · 240W · 360W',
    detail: 'Fonte colmeia tradicional · Sistemas de comunicação visual' },
  { sku: 'F-BL', name: 'Fonte Blindada', cat: 'Iluminação',
    spec: 'Proteção contra umidade e poeira',
    detail: 'Ideal para fachadas externas e instalações expostas',
    tag: 'Outdoor', tagTone: 'navy' },

  // ---------- FERRAMENTAS ----------
  { sku: 'DOBRA-AC', name: 'Kit Dobradeira de Acrílico', cat: 'Ferramentas',
    spec: '1 dobrador 90° + 1 moldador manual',
    detail: 'Para fabricação de letras em acrílico · Dobras retas e curvas' },
  { sku: 'TI-220', name: 'Máquina de Solda Titanium TI 220', cat: 'Ferramentas',
    spec: 'Inversora profissional',
    detail: 'Alto desempenho · Leve e fácil de transportar',
    tag: 'Profissional', tagTone: 'navy' },
  { sku: 'MASC-S', name: 'Máscara de Solda Automática Titanium', cat: 'Ferramentas',
    spec: 'Proteção rosto, pescoço e orelhas',
    detail: 'Contra raios UV, infravermelhos e perigos similares' },
  { sku: 'BR-AC', name: 'Broca de Aço', cat: 'Ferramentas',
    spec: 'Diâmetros variados',
    detail: 'Furações em metal e chapas' },
  { sku: 'ESQ-MG', name: 'Esquadro Magnético', cat: 'Ferramentas',
    spec: 'Fixação magnética',
    detail: 'Auxiliar em soldagem e serralheria para fixação de ângulos' },
  { sku: 'ESTIL', name: 'Estilete e Riscador de Acrílico', cat: 'Ferramentas',
    spec: 'Comum + lâminas de reposição',
    detail: 'Indispensável para corte manual e vinco de acrílicos' },
  { sku: 'NV-3', name: 'Nível com 3 Bolhas', cat: 'Ferramentas',
    spec: 'Comprimentos variados',
    detail: 'Alinhamento perfeito de painéis e placas' },
  { sku: 'AL-REB', name: 'Alicate Rebitador', cat: 'Ferramentas',
    spec: 'Profissional',
    detail: 'Aplicação de rebites de repuxo' },
  { sku: 'SOQ-MG', name: 'Soquete Magnético 5/16', cat: 'Ferramentas',
    spec: 'Para parafusadeiras',
    detail: 'Parafusamento ágil com retenção magnética' },
  { sku: 'TAP-19', name: 'Tapeceiro 19mm', cat: 'Ferramentas',
    spec: 'Suporte / fixação',
    detail: 'Item técnico de apoio à instalação' },
];

const CATEGORIAS = ['Todos', 'Chapas', 'Adesivos', 'Perfis', 'Químicos', 'Iluminação', 'Ferramentas'];

const ProdutosPage = ({ onNav }) => {
  const [cat, setCat] = React.useState('Todos');
  const [view, setView] = React.useState('grid'); // grid | list
  React.useEffect(refreshIcons, [cat, view]);
  const list = cat === 'Todos' ? PRODUTOS : PRODUTOS.filter(p => p.cat === cat);

  return (
    <main>
      {/* Page hero */}
      <section style={{ padding: '88px 0 56px', background: 'var(--surface-2)', borderBottom: '1px solid var(--line)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 64, alignItems: 'end' }}>
          <div>
            <Eyebrow color="var(--orange)">Catálogo completo</Eyebrow>
            <h1 style={{ font: 'var(--type-display-xl)', margin: '16px 0 18px', letterSpacing: '-.03em', color: 'var(--navy-900)' }}>
              Estoque pronto<br/>para a sua produção.
            </h1>
            <p style={{ font: 'var(--type-body-lg)', color: 'var(--ink-2)', margin: 0, maxWidth: 560 }}>
              Chapas e substratos, adesivos, perfis, químicos, iluminação LED e ferramentas técnicas.
              Atendimento atacado e varejo, com retirada rápida no balcão em Belém.
            </p>
          </div>
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <KPI label="Itens em catálogo" value={`${PRODUTOS.length}+`} sub="referências ativas" />
              <KPI label="Categorias" value={String(CATEGORIAS.length - 1).padStart(2, '0')} sub="linhas técnicas" />
              <KPI label="Retirada no balcão" value="< 1h" sub="Trav. Teófilo Condurú, 399" />
            </div>
          </div>
        </div>
      </section>

      {/* Filters + toolbar */}
      <section style={{
        padding: '32px 0 16px',
        borderBottom: '1px solid var(--line)',
        position: 'sticky', top: 'var(--header-h)', zIndex: 10,
        backdropFilter: 'blur(8px)',
        background: 'rgba(255,255,255,.92)',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, flex: 1 }}>
            {CATEGORIAS.map(c => (
              <button
                key={c}
                onClick={() => setCat(c)}
                style={{
                  padding: '8px 16px',
                  font: '600 13px/1 var(--font-body)',
                  border: c === cat ? '1.5px solid var(--navy-700)' : '1.5px solid var(--line)',
                  background: c === cat ? 'var(--navy-700)' : '#fff',
                  color: c === cat ? '#fff' : 'var(--ink-2)',
                  borderRadius: 999,
                  cursor: 'pointer',
                  transition: 'all var(--t-fast) var(--ease)',
                }}
              >{c}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6, padding: 4, background: 'var(--surface-3)', borderRadius: 8 }}>
            <button onClick={() => setView('grid')} style={viewBtn(view === 'grid')} aria-label="Visualização em grade">
              <Icon name="layout-grid" size={16} color="currentColor"/>
            </button>
            <button onClick={() => setView('list')} style={viewBtn(view === 'list')} aria-label="Visualização em lista">
              <Icon name="list" size={16} color="currentColor"/>
            </button>
          </div>
        </div>
      </section>

      {/* Results */}
      <section style={{ padding: '40px 0 96px', background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24 }}>
            <div style={{ font: 'var(--type-body-sm)', color: 'var(--ink-3)' }}>
              Mostrando <strong style={{ color: 'var(--ink)' }}>{list.length}</strong> de {PRODUTOS.length} produtos
              {cat !== 'Todos' && <> · categoria <strong style={{ color: 'var(--ink)' }}>{cat}</strong></>}
            </div>
            <div style={{ font: 'var(--type-body-sm)', color: 'var(--ink-3)' }}>
              Preços e disponibilidade · consulte via WhatsApp
            </div>
          </div>

          {view === 'grid' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
              {list.map(p => <ProductCard key={p.sku} {...p} />)}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0, background: '#fff', border: '1px solid var(--line)', borderRadius: 12, overflow: 'hidden' }}>
              {list.map((p, i) => <ProductRow key={p.sku} {...p} isLast={i === list.length - 1}/>)}
            </div>
          )}
        </div>
      </section>

      <ClosingCTA onNav={onNav} eyebrow="Pedido especial?" title={<>Não encontrou um item?<br/>Pergunte ao comercial.</>} />
    </main>
  );
};

const viewBtn = (active) => ({
  width: 32, height: 32, borderRadius: 6,
  background: active ? '#fff' : 'transparent',
  border: 'none', cursor: 'pointer',
  color: active ? 'var(--navy-700)' : 'var(--ink-3)',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  boxShadow: active ? 'var(--shadow-xs)' : 'none',
  transition: 'all var(--t-fast) var(--ease)',
});

const KPI = ({ label, value, sub }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '14px 18px', background: '#fff', border: '1px solid var(--line)', borderRadius: 10 }}>
    <div>
      <div style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--ink-3)' }}>{label}</div>
      <div style={{ font: 'var(--type-body-sm)', color: 'var(--ink-3)' }}>{sub}</div>
    </div>
    <div style={{ font: '900 28px/1 var(--font-display)', letterSpacing: '-.02em', color: 'var(--orange)' }}>{value}</div>
  </div>
);

const ProductCard = ({ sku, name, cat, spec, detail, tag, tagTone, img }) => {
  const st = catStyle(cat);
  return (
  <article className="card" style={{ padding: 0, overflow: 'hidden', cursor: 'pointer', border: '1px solid var(--line)', boxShadow: 'var(--shadow-xs)' }}>
    <div style={{
      aspectRatio: '4/3', background: st.bg, position: 'relative',
      display: 'flex', alignItems: 'flex-end', padding: 12,
      borderBottom: `3px solid ${st.bar}`,
    }}>
      {img ? (
        <img src={img} alt={name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      ) : (
        <image-slot id={'prod-' + sku} shape="rect" placeholder={'Foto: ' + name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}></image-slot>
      )}
      {tag && <Tag tone={tagTone} style={{ position: 'relative', zIndex: 1, pointerEvents: 'none' }}>{tag}</Tag>}
    </div>
    <div style={{ padding: '16px 18px 18px' }}>
      <div style={{ font: 'var(--type-mono)', color: 'var(--ink-3)', fontSize: 11, marginBottom: 4 }}>{sku} · {cat}</div>
      <h3 style={{ margin: '0 0 6px', font: 'var(--type-h4)' }}>{name}</h3>
      <div style={{ font: 'var(--type-body-sm)', color: 'var(--ink-2)', marginBottom: 6 }}>{spec}</div>
      <div style={{ font: 'var(--type-body-sm)', color: 'var(--ink-3)', marginBottom: 14 }}>{detail}</div>
      <a
        href="https://wa.me/559132537988"
        target="_blank" rel="noopener"
        className="btn btn--secondary btn--sm"
        style={{ textDecoration: 'none', width: '100%' }}
      >
        <WhatsAppGlyph size={14} /> Orçar via WhatsApp
      </a>
    </div>
  </article>
  );
};

const ProductRow = ({ sku, name, cat, spec, detail, tag, tagTone, img, isLast }) => {
  const st = catStyle(cat);
  return (
  <div style={{
    display: 'grid', gridTemplateColumns: '64px 1.4fr 1.6fr 150px',
    gap: 20, alignItems: 'center',
    padding: '16px 20px',
    borderBottom: isLast ? 'none' : '1px solid var(--line)',
  }}>
    <div style={{ width: 64, height: 48, background: st.bg, borderRadius: 6, border: '1px solid var(--line)', overflow: 'hidden' }}>
      {img ? <img src={img} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /> : <image-slot id={'prod-' + sku} shape="rect" placeholder="" style={{ width: '100%', height: '100%', display: 'block' }}></image-slot>}
    </div>
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 2, flexWrap: 'wrap' }}>
        <h3 style={{ font: '700 15px/1.2 var(--font-body)', margin: 0, color: 'var(--ink)' }}>{name}</h3>
        {tag && <Tag tone={tagTone}>{tag}</Tag>}
      </div>
      <div style={{ font: 'var(--type-mono)', color: 'var(--ink-3)', fontSize: 11 }}>{sku} · {cat}</div>
    </div>
    <div>
      <div style={{ font: 'var(--type-body-sm)', color: 'var(--ink-2)', marginBottom: 2 }}>{spec}</div>
      <div style={{ font: 'var(--type-body-sm)', color: 'var(--ink-3)' }}>{detail}</div>
    </div>
    <a
      href="https://wa.me/559132537988"
      target="_blank" rel="noopener"
      className="btn btn--secondary btn--sm"
      style={{ textDecoration: 'none' }}
    >
      <WhatsAppGlyph size={14} /> Orçar
    </a>
  </div>
  );
};

Object.assign(window, { ProdutosPage });
