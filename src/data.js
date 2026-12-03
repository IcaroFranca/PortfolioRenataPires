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

export const FORMACAO = [
  { title: 'Arquitetura e Urbanismo', note: 'cursando' },
  { title: 'Curso de Promob', note: 'curso' },
  { title: 'Curso de Revit', note: 'curso' },
  { title: 'Curso de SketchUp', note: 'intermediário' },
  { title: 'Informática', note: 'intermediário' },
];

export const TRAITS = ['Boa comunicação', 'Trabalho em equipe', 'Proativa', 'Resiliência'];

// Cada habilidade é um material. Também viram tinta no balde do modelo 3D.
// Softwares na ordem em que a Renata disse que mais usa.
export const SWATCHES = [
  { id: 'brass', name: 'AutoCAD', material: 'Latão escovado', kind: '2D', color: '#b8904f', pattern: 'brushed', metal: 0.85, rough: 0.35, back: 'Plantas, projeto luminotécnico, cotas e detalhamento executivo.' },
  { id: 'linen', name: 'SketchUp', material: 'Linho cru', kind: '3D', color: '#ddd2bf', pattern: 'linen', rough: 0.95, back: 'Modelagem dos ambientes e estudos de volume.' },
  { id: 'wood', name: 'Promob', material: 'Carvalho natural', kind: '3D', color: '#b5875a', pattern: 'wood', rough: 0.6, back: 'Ambientes e móveis planejados em 3D.' },
  { id: 'marble', name: 'V-Ray', material: 'Mármore branco', kind: 'Render', color: '#f1ede8', pattern: 'marble', rough: 0.2, back: 'Imagens realistas do projeto, com luz e materiais.' },
  { id: 'reeded', name: 'Enscape', material: 'Vidro canelado', kind: 'Render', color: '#c9d6cf', pattern: 'reeded', rough: 0.15, back: 'Render e passeio pelo ambiente em tempo real.' },
  { id: 'terracotta', name: 'Comunicação', material: 'Terracota', kind: 'Pessoas', color: '#b2603e', pattern: 'grain', rough: 0.9, back: 'Boa comunicação e trabalho em equipe.' },
  { id: 'sage', name: 'Proatividade', material: 'Verde sálvia', kind: 'Pessoas', color: '#95a086', pattern: 'grain', rough: 0.85, back: 'Proativa e resiliente na rotina de projeto.' },
];

export const CONTACT = [
  { k: 'E-mail', v: 'interioresrenatapires@gmail.com', href: 'mailto:interioresrenatapires@gmail.com' },
  { k: 'Telefone', v: '(62) 98463-6694', href: 'tel:+5562984636694' },
  { k: 'Local', v: 'Av. Craveiro · Aparecida de Goiânia — GO' },
];
