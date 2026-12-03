// Conteúdo do site, tirado do currículo da Renata.
// Para trocar textos, datas ou contatos, mexa só aqui.

export const AREAS = [
  {
    id: 'promob',
    n: '01',
    title: 'Projetos 3D',
    tool: 'SketchUp · Promob · V-Ray · Enscape',
    text: 'Modelo o ambiente inteiro em 3D, com móveis, acabamentos e cores, e faço o render para o cliente ver o espaço pronto antes da obra começar.',
    icon: 'cube',
  },
  {
    id: 'luz',
    n: '02',
    title: 'Projeto luminotécnico',
    tool: 'AutoCAD',
    text: 'Distribuo pontos de luz, escolho o tipo de luminária e penso a temperatura de cor de cada ambiente para a luz ajudar no uso do espaço.',
    icon: 'bulb',
  },
  {
    id: 'exec',
    n: '03',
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
    text: 'Projetos arquitetônicos, executivos e projetos 3D.',
  },
  {
    period: 'jun — dez 2024',
    role: 'Estágio de arquitetura',
    org: 'Flexibase',
    text: 'Projetos arquitetônicos, executivos e projetos 3D.',
  },
  {
    period: 'fev 2022 — mai 2024',
    role: 'Projetista 3D',
    org: 'Carol Santana Interiores',
    text: 'Projetos 3D no Promob, projeto luminotécnico no AutoCAD e detalhamento de projetos. Pouco mais de 2 anos.',
  },
  {
    period: 'fev — jul 2016',
    role: 'Auxiliar financeiro',
    org: 'Associação Brasil Saúde e Ação (Brasa)',
    text: 'Apoio na área financeira da associação.',
  },
];

export const FORMACAO = [
  { title: 'Arquitetura e Urbanismo', note: 'cursando' },
  { title: 'Curso de Promob', note: 'curso' },
  { title: 'Curso de Revit', note: 'curso' },
  { title: 'Curso de SketchUp', note: 'intermediário' },
  { title: 'Informática', note: 'intermediário' },
];

// Cada habilidade é uma amostra de material.
// Softwares na ordem em que a Renata disse que mais usa.
export const SWATCHES = [
  { name: 'AutoCAD', material: 'Latão escovado', kind: '2D', finish: 'brass', back: 'Plantas, projeto luminotécnico, cotas e detalhamento executivo.' },
  { name: 'SketchUp', material: 'Linho cru', kind: '3D', finish: 'linen', back: 'Modelagem dos ambientes e estudos de volume.' },
  { name: 'Promob', material: 'Carvalho natural', kind: '3D', finish: 'wood', back: 'Ambientes e móveis planejados em 3D.' },
  { name: 'V-Ray', material: 'Mármore branco', kind: 'Render', finish: 'marble', back: 'Imagens realistas do projeto, com luz e materiais.' },
  { name: 'Enscape', material: 'Vidro canelado', kind: 'Render', finish: 'reeded', back: 'Render e passeio pelo ambiente em tempo real.' },
  { name: 'Comunicação', material: 'Terracota', kind: 'Pessoas', finish: 'terracotta', back: 'Boa comunicação e trabalho em equipe.' },
  { name: 'Proatividade', material: 'Verde sálvia', kind: 'Pessoas', finish: 'sage', back: 'Proativa e resiliente na rotina de projeto.' },
];

export const CONTACT = [
  { k: 'E-mail', v: 'interioresrenatapires@gmail.com', href: 'mailto:interioresrenatapires@gmail.com' },
  { k: 'Telefone', v: '(62) 98463-6694', href: 'tel:+5562984636694' },
  { k: 'Local', v: 'Av. Craveiro · Aparecida de Goiânia — GO' },
];
