// Conteúdo do site, tirado do currículo da Renata.
// Para trocar textos, datas ou contatos, mexa só aqui.

export const PROFILE = {
  name: 'Renata Pires',
  role: 'Analista de projetos',
  org: 'Flexibase',
  study: 'Arquitetura e Urbanismo (cursando)',
  city: 'Aparecida de Goiânia — GO',
  since: '2022',
};

export const AREAS = [
  {
    id: 'promob',
    title: 'Projetos 3D',
    tool: 'SketchUp · Promob · V-Ray · Enscape',
    text: 'Modelo o ambiente inteiro em 3D, com móveis, acabamentos e cores, e faço o render para o cliente ver o espaço pronto antes da obra começar.',
    icon: 'cube',
  },
  {
    id: 'luz',
    title: 'Projeto luminotécnico',
    tool: 'AutoCAD',
    text: 'Distribuo pontos de luz, escolho o tipo de luminária e penso a temperatura de cor de cada ambiente para a luz ajudar no uso do espaço.',
    icon: 'bulb',
  },
  {
    id: 'exec',
    title: 'Projetos executivos',
    tool: 'AutoCAD',
    text: 'Detalho o projeto com vistas, cotas e especificações para a marcenaria e a obra executarem do jeito que foi desenhado.',
    icon: 'ruler',
  },
];

// Mais recente primeiro.
export const TIMELINE = [
  {
    period: 'jun 2024 — atual',
    current: true,
    role: 'Analista de projetos',
    org: 'Flexibase',
    items: ['Projetos arquitetônicos', 'Projetos executivos', 'Projetos 3D'],
  },
  {
    period: 'jun — dez 2024',
    role: 'Estágio de arquitetura',
    org: 'Flexibase',
    items: ['Projetos arquitetônicos', 'Projetos executivos', 'Projetos 3D'],
  },
  {
    period: 'fev 2022 — mai 2024',
    role: 'Projetista 3D',
    org: 'Carol Santana Interiores',
    items: ['Projetos 3D no Promob', 'Projeto luminotécnico no AutoCAD', 'Detalhamento de projetos', 'Pouco mais de 2 anos'],
  },
  {
    period: 'fev — jul 2016',
    role: 'Auxiliar financeiro',
    org: 'Associação Brasil Saúde e Ação (Brasa)',
    items: ['Apoio na área financeira da associação'],
  },
];

// Degrau tracejado no topo da escada: o que vem depois.
export const NEXT_STEP = {
  period: 'em andamento',
  role: 'Arquiteta e urbanista',
  org: 'Graduação em Arquitetura e Urbanismo',
  items: ['O próximo degrau'],
};

export const FORMACAO = [
  { title: 'Arquitetura e Urbanismo', note: 'cursando' },
  { title: 'Curso de Promob', note: 'curso' },
  { title: 'Curso de Revit', note: 'curso' },
  { title: 'Curso de SketchUp', note: 'intermediário' },
  { title: 'Informática', note: 'intermediário' },
];

export const TRAITS = ['Boa comunicação', 'Trabalho em equipe', 'Proativa', 'Resiliência'];

// Habilidades: os softwares (com group) formam a stack; os outros são o jeito de trabalhar.
// Softwares na ordem em que a Renata disse que mais usa.
// icon.brand: logotipo (caminho SVG de simple-icons.org, viewBox 0 0 24 24) na cor da marca.
// icon.img: arquivo do logotipo oficial em public/img/logos (baixado do site do fabricante).
// icon.mono: ícone provisório com a inicial, se faltar o logotipo.
// icon.line: ícone de traço desenhado para o site (ver LINE_ICONS em main.js).
export const SKILLS = [
  {
    id: 'autocad', name: 'AutoCAD', group: 'Desenho 2D', tags: ['Plantas', 'Luminotécnico', 'Executivo'], kind: 'Software · 2D',
    back: 'Plantas, projeto luminotécnico, cotas e detalhamento executivo.',
    icon: { brand: 'M3.8672 1.0527v.0157L0 3.3848v17.914l3.8965-2.332h18.3398V2.3301c0-.702-.5773-1.2774-1.2793-1.2774H3.8672zm7.5058 4.0098h3.3008l2.9844 9.9512h-2.5879l-.5683-2.1895h-2.9844l-.5703 2.1621h-2.416l2.8417-9.9238zm11.8633.0273v14.877H4.172l-2.0684 1.2383v.4648c0 .702.5793 1.2774 1.2813 1.2774H24V5.0898h-.7637zM12.9668 6.6816l-.9941 4.3243h2.0468l-1.0527-4.3243z', color: '#E51050' },
  },
  {
    id: 'sketchup', name: 'SketchUp', group: 'Modelagem 3D', tags: ['Ambientes', 'Volumetria'], kind: 'Software · 3D',
    back: 'Modelagem dos ambientes e estudos de volume.',
    icon: { brand: 'M.968 9.027l7.717 4.428-.006 1.32-4.39-2.518-2.763 1.57 7.148 4.12.005 1.27-7.658-4.405c.02.516.488 2.106 1.383 3.337.91 1.247 1.946 1.776 1.946 1.776L11.428 24V11.849L.975 5.846zm22.064-3.8L15.22.723S13.982 0 12.008 0C9.952 0 8.76.746 8.76.746l-7.236 4.14 11.009 6.328V24l7.245-4.136s1.295-.715 2.279-2.414c.867-1.496.975-2.943.975-2.943zM11.251 7.308s1.615-.298 2.98.49l2.171 1.25s.003 1.097.003 2.736c0 1.313-1.112 2.674-1.112 2.674l.002-4.816zm6.402 10.562l-2.358 1.353v-1.269l1.835-1.05c1.748-1.26 2.037-3.117 2.037-3.761l-.007-5.705-5.006-2.881s-.76-.499-2.129-.499c-1.367 0-2.113.461-2.113.461L8.154 5.53l-1.11-.641L9.473 3.5s.95-.527 2.544-.527c1.462 0 2.6.571 2.6.571L20.27 6.81l-.007 6.226c.04.957-.406 3.296-2.61 4.835z', color: '#005F9E' },
  },
  {
    id: 'promob', name: 'Promob', group: 'Modelagem 3D', tags: ['Móveis planejados', 'Interiores'], kind: 'Software · 3D',
    back: 'Ambientes e móveis planejados em 3D.',
    icon: { img: '/img/logos/promob.webp', wide: true, color: '#1a1a1a' },
  },
  {
    id: 'vray', name: 'V-Ray', group: 'Render', tags: ['Imagens realistas', 'Iluminação'], kind: 'Software · Render',
    back: 'Imagens realistas do projeto, com luz e materiais.',
    icon: { img: '/img/logos/vray.svg', color: '#2857af' },
  },
  {
    id: 'enscape', name: 'Enscape', group: 'Render', tags: ['Tempo real', 'Passeio virtual'], kind: 'Software · Render',
    back: 'Render e passeio pelo ambiente em tempo real.',
    icon: { img: '/img/logos/enscape.svg', color: '#f7941d' },
  },
  {
    id: 'comunicacao', name: 'Comunicação', kind: 'Pessoas',
    back: 'Explico o projeto com clareza para o cliente, a equipe e a obra.',
    icon: { line: 'chat' },
  },
  {
    id: 'equipe', name: 'Trabalho em equipe', kind: 'Pessoas',
    back: 'Gosto de construir o projeto junto, trocando com quem está do lado.',
    icon: { line: 'team' },
  },
  {
    id: 'proatividade', name: 'Proatividade', kind: 'Pessoas',
    back: 'Antecipo o que o projeto vai precisar e vou atrás antes de pedirem.',
    icon: { line: 'bolt' },
  },
  {
    id: 'resiliencia', name: 'Resiliência', kind: 'Pessoas',
    back: 'Mantenho o ritmo quando o prazo aperta e o projeto muda no meio do caminho.',
    icon: { line: 'sprout' },
  },
];

// Materiais do balde de tinta do modelo 3D. Não têm relação com a stack nem com as habilidades.
// O id casa com a classe .f-<id> do CSS (amostra) e o pattern com a textura desenhada em scene.js.
export const MATERIALS = [
  { id: 'wood', name: 'Carvalho natural', color: '#b5875a', pattern: 'wood', rough: 0.6 },
  { id: 'linen', name: 'Linho cru', color: '#ddd2bf', pattern: 'linen', rough: 0.95 },
  { id: 'marble', name: 'Mármore branco', color: '#f1ede8', pattern: 'marble', rough: 0.2 },
  { id: 'brass', name: 'Latão escovado', color: '#b8904f', pattern: 'brushed', metal: 0.85, rough: 0.35 },
  { id: 'reeded', name: 'Vidro canelado', color: '#c9d6cf', pattern: 'reeded', rough: 0.15 },
  { id: 'terracotta', name: 'Terracota', color: '#b2603e', pattern: 'grain', rough: 0.9 },
  { id: 'leather', name: 'Couro caramelo', color: '#9a5b34', pattern: 'grain', rough: 0.7 },
  { id: 'sage', name: 'Verde sálvia', color: '#95a086', pattern: 'grain', rough: 0.85 },
  { id: 'petrol', name: 'Azul petróleo', color: '#33555c', pattern: 'grain', rough: 0.8 },
];

export const CONTACT = [
  { k: 'E-mail', v: 'interioresrenatapires@gmail.com', href: 'mailto:interioresrenatapires@gmail.com' },
  { k: 'Telefone', v: '(62) 98463-6694', href: 'tel:+5562984636694' },
  { k: 'Local', v: 'Av. Craveiro · Aparecida de Goiânia — GO' },
];
