// Conteúdo do site, tirado do currículo da Renata.
// Para trocar textos, datas ou contatos, mexa só aqui.

export const AREAS = [
  {
    id: 'promob',
    n: '01',
    title: 'Projetos 3D',
    tool: 'Promob · SketchUp',
    text: 'Modelo o ambiente inteiro em 3D, com móveis, acabamentos e cores, para o cliente ver o espaço pronto antes da obra começar.',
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
    tool: 'AutoCAD · Revit',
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
export const SWATCHES = [
  { name: 'Promob', material: 'Carvalho natural', kind: 'Projeto 3D', finish: 'wood', back: 'Modelagem de ambientes e móveis planejados.' },
  { name: 'AutoCAD', material: 'Latão escovado', kind: 'Luminotécnico e executivo', finish: 'brass', back: 'Planta de iluminação, cotas e detalhamento.' },
  { name: 'SketchUp', material: 'Linho cru', kind: 'Modelagem 3D', finish: 'linen', back: 'Estudos de volume e ambientes. Nível intermediário.' },
  { name: 'Revit', material: 'Concreto aparente', kind: 'Projeto arquitetônico', finish: 'concrete', back: 'Projeto arquitetônico em BIM.' },
  { name: 'Detalhamento', material: 'Mármore branco', kind: 'Projeto executivo', finish: 'marble', back: 'Vistas e especificações para a execução.' },
  { name: 'Comunicação', material: 'Terracota', kind: 'Pessoas', finish: 'terracotta', back: 'Boa comunicação e trabalho em equipe.' },
  { name: 'Proatividade', material: 'Verde sálvia', kind: 'Pessoas', finish: 'sage', back: 'Proativa e resiliente na rotina de projeto.' },
];

export const CONTACT = [
  { k: 'E-mail', v: 'interioresrenatapires@gmail.com', href: 'mailto:interioresrenatapires@gmail.com' },
  { k: 'Telefone', v: '(62) 98463-6694', href: 'tel:+5562984636694' },
  { k: 'Local', v: 'Av. Craveiro · Aparecida de Goiânia — GO' },
];
