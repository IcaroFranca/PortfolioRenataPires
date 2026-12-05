// Conteúdo do site, tirado do currículo da Renata.
// Para trocar textos, datas ou contatos, mexa só aqui.

export const PROFILE = {
  name: 'Renata Pires',
  role: 'Analista de projetos',
  org: 'Flexibase',
  study: 'Arquitetura e Urbanismo (cursando)',
  city: 'Aparecida de Goiânia — GO',
  since: '2022-02', // primeiro mês com projetos (Carol Santana Interiores)
};

// tools: ids da stack (SKILLS) usados em cada frente; aparecem com o logotipo.
export const AREAS = [
  {
    id: 'promob',
    title: 'Projetos 3D',
    tools: ['sketchup', 'promob', 'vray', 'enscape'],
    text: 'Modelo o ambiente inteiro em 3D, com móveis, acabamentos e cores, e faço o render para o cliente ver o espaço pronto antes da obra começar.',
    icon: 'cube',
  },
  {
    id: 'luz',
    title: 'Projeto luminotécnico',
    tools: ['autocad'],
    text: 'Distribuo os pontos de luz, escolho o tipo de luminária e defino a temperatura de cor de cada ambiente.',
    icon: 'bulb',
  },
  {
    id: 'exec',
    title: 'Projetos executivos',
    tools: ['autocad'],
    text: 'Detalho o projeto com vistas, cotas e especificações para a marcenaria e a obra executarem do jeito que foi desenhado.',
    icon: 'ruler',
  },
  {
    id: 'ia',
    title: 'IA integrada',
    tools: ['claude', 'codex'],
    text: 'Conecto o Claude e o Codex às minhas ferramentas por MCP para automatizar tarefas repetitivas e sobrar mais tempo para o projeto.',
    icon: 'spark',
  },
];

// Mais recente primeiro.
export const TIMELINE = [
  {
    period: 'jun 2024 — atual',
    current: true,
    role: 'Analista de projetos',
    org: 'Flexibase',
    items: ['Projetos arquitetônicos', 'Projetos executivos', 'Projetos 3D', 'IA integrada às ferramentas'],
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
  org: 'Graduação na Anhanguera',
  items: ['O próximo degrau'],
};

// Formação e cursos: cada um aparece com ícone no degrau da escada em que aconteceu.
// step = cargo do degrau (TIMELINE[].role ou NEXT_STEP.role).
// icon: igual ao das habilidades; skill = usa o ícone do software da stack com esse id.
// logo da faculdade (arquivo enviado pela Renata), em public/img/logos
const ANHANGUERA = { img: '/img/logos/anhanguera.webp', color: '#F94D12' };

export const FORMACAO = [
  { title: 'Informática', note: 'intermediário', step: 'Auxiliar financeiro', icon: { line: 'monitor' } },
  { title: 'Curso de Promob', note: 'concluído', step: 'Projetista 3D', skill: 'promob' },
  // 10 períodos com formatura no 1º sem. de 2028: o 1º período foi no 2º sem. de 2023
  { title: 'Ingresso em Arquitetura e Urbanismo', note: 'Anhanguera · 2º sem. de 2023', step: 'Projetista 3D', icon: ANHANGUERA },
  { title: 'Curso de SketchUp', note: 'intermediário', step: 'Estágio de arquitetura', skill: 'sketchup' },
  { title: 'Curso de Revit', note: 'concluído em 2026', step: 'Analista de projetos',
    icon: { brand: 'M24 22.665H2.994c-.519 0-.838-.293-.835-.723.001.042.002-.148.003-.463.142-.083.283-.165.427-.247l.078-.045.07-.058.015-.013.127-.078 1.294-.804h1.134c3.35 0 11.817 0 16.548.007.159 0 .631 0 1.002-.371.371-.372.37-.853.37-1.011-.008-2.057-.001-4.109.005-6.16.008-2.39.016-4.86 0-7.298v-.063l.61-.007c.169-.003.143.197.143.296.014 5.68-.02 11.36.015 17.038zM14.326 8.982c.006-.281.006-.56.006-.859-.009-.5-.395-1.055-.916-1.055-.435 0-.919.006-1.432.006v3.01h1.432c.52 0 .9-.584.91-1.102zM3.887 19.234 3.853 1.363l.007-.025.026-.003h17.313c.51.232.943.56 1.033 1.16.023 1.052 0 1.896 0 2.854.001.023-.002.036 0 .059.03 4.489-.022 8.963-.005 13.453 0 .285-.072.38-.37.38-5.99-.008-17.97-.007-17.97-.007zm5.624-3.971h2.395l.057-.051v-3.5c.316.001.57-.005.787-.005.075 0 .348.075.449.286.36.757.692 1.531 1.125 2.25.583.967 1.704 1.204 2.469 1.204.528 0 .528-.024.528-.245 0-.423-.006-.935-.006-1.374-.403-.039-.734-.163-.929-.541-.362-.705-.74-1.401-1.119-2.114.248-.072.218-.057.302-.092.859-.357 1.139-.951 1.213-1.71.05-.503.059-1.144.025-1.395-.112-.833-.378-1.454-1.036-1.932-.773-.562-1.678-.657-2.582-.687a62.395 62.395 0 0 0-3.678.012v9.894zm-5.658-13.9C1.631 2.64.98 3.087.223 3.513.025 3.622 0 3.895 0 4.1l.02 17.45c.575-.357 3.293-1.96 3.867-2.316L3.853 1.363z', color: '#186BFF' } },
  { title: 'Claude com MCP', note: 'experimentando desde dez 2026', step: 'Analista de projetos', skill: 'claude' },
  { title: 'Codex com MCP', note: 'experimentando desde dez 2026', step: 'Analista de projetos', skill: 'codex' },
  { title: 'Arquitetura e Urbanismo', note: 'Anhanguera · cursando · previsão: 1º sem. de 2028', step: 'Arquiteta e urbanista', icon: ANHANGUERA },
];


// Habilidades: os softwares (com group) formam a stack; os outros são o jeito de trabalhar.
// Softwares na ordem em que a Renata disse que mais usa.
// icon.brand: logotipo (caminho SVG de simple-icons.org, viewBox 0 0 24 24) na cor da marca.
// icon.img: arquivo do logotipo oficial em public/img/logos (baixado do site do fabricante).
// icon.mono: ícone provisório com a inicial, se faltar o logotipo.
// icon.line: ícone de traço desenhado para o site (ver LINE_ICONS em main.js).
// icon.tile: onde os ícones aparecem soltos, 'soft' mantém uma placa clara (logo em texto, como o Promob)
//   e 'solid' põe o ícone branco numa placa na cor da marca (Claude, Codex).
export const SKILLS = [
  {
    id: 'autocad', name: 'AutoCAD', group: 'Desenho 2D', tags: ['Plantas', 'Luminotécnico', 'Executivo'], kind: 'Software · 2D',
    back: 'Plantas, projeto luminotécnico, cotas e detalhamento executivo',
    icon: { brand: 'M3.8672 1.0527v.0157L0 3.3848v17.914l3.8965-2.332h18.3398V2.3301c0-.702-.5773-1.2774-1.2793-1.2774H3.8672zm7.5058 4.0098h3.3008l2.9844 9.9512h-2.5879l-.5683-2.1895h-2.9844l-.5703 2.1621h-2.416l2.8417-9.9238zm11.8633.0273v14.877H4.172l-2.0684 1.2383v.4648c0 .702.5793 1.2774 1.2813 1.2774H24V5.0898h-.7637zM12.9668 6.6816l-.9941 4.3243h2.0468l-1.0527-4.3243z', color: '#E51050' },
  },
  {
    id: 'sketchup', name: 'SketchUp', group: 'Modelagem 3D', tags: ['Ambientes', 'Volumetria'], kind: 'Software · 3D',
    back: 'Modelagem dos ambientes e estudos de volume',
    icon: { brand: 'M.968 9.027l7.717 4.428-.006 1.32-4.39-2.518-2.763 1.57 7.148 4.12.005 1.27-7.658-4.405c.02.516.488 2.106 1.383 3.337.91 1.247 1.946 1.776 1.946 1.776L11.428 24V11.849L.975 5.846zm22.064-3.8L15.22.723S13.982 0 12.008 0C9.952 0 8.76.746 8.76.746l-7.236 4.14 11.009 6.328V24l7.245-4.136s1.295-.715 2.279-2.414c.867-1.496.975-2.943.975-2.943zM11.251 7.308s1.615-.298 2.98.49l2.171 1.25s.003 1.097.003 2.736c0 1.313-1.112 2.674-1.112 2.674l.002-4.816zm6.402 10.562l-2.358 1.353v-1.269l1.835-1.05c1.748-1.26 2.037-3.117 2.037-3.761l-.007-5.705-5.006-2.881s-.76-.499-2.129-.499c-1.367 0-2.113.461-2.113.461L8.154 5.53l-1.11-.641L9.473 3.5s.95-.527 2.544-.527c1.462 0 2.6.571 2.6.571L20.27 6.81l-.007 6.226c.04.957-.406 3.296-2.61 4.835z', color: '#005F9E' },
  },
  {
    id: 'promob', name: 'Promob', group: 'Modelagem 3D', tags: ['Móveis planejados', 'Interiores'], kind: 'Software · 3D',
    back: 'Ambientes e móveis planejados em 3D',
    icon: { img: '/img/logos/promob.webp', wide: true, color: '#1a1a1a', tile: 'soft' },
  },
  {
    id: 'vray', name: 'V-Ray', group: 'Render', tags: ['Imagens realistas', 'Iluminação'], kind: 'Software · Render',
    back: 'Imagens realistas do projeto, com luz e materiais',
    icon: { img: '/img/logos/vray.svg', color: '#2857af' },
  },
  {
    id: 'enscape', name: 'Enscape', group: 'Render', tags: ['Tempo real', 'Passeio virtual'], kind: 'Software · Render',
    back: 'Render e passeio pelo ambiente em tempo real',
    icon: { img: '/img/logos/enscape.svg', color: '#f7941d' },
  },
  // IA: logotipos do Simple Icons (Claude; o do Codex é o da OpenAI, que não tem ícone próprio lá).
  {
    id: 'claude', name: 'Claude', group: 'IA integrada', tags: ['MCP', 'Automação'], kind: 'IA · MCP',
    back: 'Conectado às ferramentas por MCP para agilizar tarefas repetitivas do projeto',
    icon: { brand: 'm4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z', color: '#D97757', tile: 'solid' },
  },
  {
    id: 'codex', name: 'Codex', group: 'IA integrada', tags: ['MCP', 'Scripts'], kind: 'IA · MCP',
    back: 'Testando com MCP para automatizar etapas e criar pequenos scripts',
    icon: { brand: 'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z', color: '#1a1a1a', tile: 'solid' },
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

// Mensagem que já vem escrita quando a pessoa abre o WhatsApp pelo site.
const WA_TEXT = encodeURIComponent('Olá, Renata! Vi seu portfólio e quero conversar sobre um projeto.');

export const CONTACT = [
  { k: 'WhatsApp', v: '(62) 98463-6694', href: `https://wa.me/5562984636694?text=${WA_TEXT}`, external: true, icon: { brand: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z', color: '#25D366' } },
  { k: 'E-mail', v: 'interioresrenatapires@gmail.com', href: 'mailto:interioresrenatapires@gmail.com', icon: { line: 'mail', color: '#2f7de1' } },
  { k: 'Local', v: 'Aparecida de Goiânia — GO', icon: { line: 'pin', color: '#d9443a' } },
  { k: 'Currículo', v: 'Baixar em PDF', href: '/curriculo-renata-pires.pdf', download: 'curriculo-renata-pires.pdf', icon: { line: 'doc', color: '#b2603e' } },
];
