import { inject } from '@vercel/analytics';
import { PROFILE, AREAS, TIMELINE, NEXT_STEP, FORMACAO, SKILLS, MATERIALS, CONTACT } from './data.js';

inject();

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ============================================================ conteúdo */
const ICONS = {
  cube: '<path d="M24 6 40 15v18L24 42 8 33V15z"/><path d="M8 15l16 9 16-9M24 24v18"/>',
  bulb: '<path d="M24 4v6M14 10l3 4M34 10l-3 4"/><path d="M16 18h16l-3 12H19z"/><path d="M20 30v6h8v-6M21 40h6"/>',
  // esquadro (régua triangular) com as marcas de medida na perna de baixo
  ruler: '<path d="M8 6v34h34z"/><path d="M15 23v10h10z"/><path d="M14 40v-4M20 40v-3M26 40v-4M32 40v-3M38 40v-4"/>',
  // chip de IA: processador com os pinos e o brilho da IA no centro
  spark: '<rect x="12" y="12" width="24" height="24" rx="4"/><path d="M18 6v6M24 6v6M30 6v6M18 36v6M24 36v6M30 36v6M6 18h6M6 24h6M6 30h6M36 18h6M36 24h6M36 30h6"/><path d="M24 17.5c.6 3.6 2.4 5.4 6 6-3.6.6-5.4 2.4-6 6-.6-3.6-2.4-5.4-6-6 3.6-.6 5.4-2.4 6-6z"/>',
};
const icon = (k) => `<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ICONS[k]}</svg>`;

// sobre: anos com projetos contados a partir de PROFILE.since, para não ficar desatualizado
{
  const [y, m] = PROFILE.since.split('-').map(Number);
  const now = new Date();
  const anos = Math.floor((now.getFullYear() * 12 + now.getMonth() - (y * 12 + m - 1)) / 12);
  $('#stat-anos').textContent = `${anos} ${anos === 1 ? 'ano' : 'anos'}`;
}




// ícones das habilidades
const LINE_ICONS = {
  chat: '<path d="M4 4h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3.5V14H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M18 8h2a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-3.5-3H12a2 2 0 0 1-2-2"/><path d="M6 8h6M6 10.5h4"/>',
  team: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.4 2.7-6 6-6s6 2.6 6 6"/><path d="M15.5 4.9a3 3 0 0 1 0 6"/><path d="M17.5 14.4c2 .8 3.5 2.9 3.5 5.6"/>',
  bolt: '<path d="M13.5 2 4.5 13.5H11L10 22l9-11.5h-6.5z"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
  cap: '<path d="M2 9.5 12 4.5l10 5-10 5z"/><path d="M6 11.5v4.5c0 1.6 2.7 3 6 3s6-1.4 6-3v-4.5"/><path d="M22 9.5v5.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  pin: '<path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 15h6M9 18h4"/>',
  sprout: '<path d="M12 21v-8.5"/><path d="M12 12.5C12 8 15 5 20.5 5c0 5.3-3.4 7.5-8.5 7.5z"/><path d="M12 15c0-3.4-2.7-6-7.5-6 0 4.4 2.7 6 7.5 6z"/><path d="M7 21h10"/>',
};
function skillIcon(s, size = 40) {
  const i = s.icon || {};
  if (i.brand) return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path fill="${i.color}" d="${i.brand}"/></svg>`;
  if (i.img) return `<img class="ico-img${i.wide ? ' is-wide' : ''}" src="${esc(i.img)}" alt="" width="${size}" height="${size}" loading="lazy" />`;
  if (i.line) return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LINE_ICONS[i.line]}</svg>`;
  return `<span class="ico-mono" aria-hidden="true">${esc(i.mono || s.name[0])}</span>`;
}
const STACK = SKILLS.filter((s) => s.group);
$('#stat-stack').textContent = STACK.length;
const SOFT = SKILLS.filter((s) => !s.group);
const iconBox = (s, size, cls = '') => `<span class="ibox${s.icon?.line ? ' is-line' : ''}${s.icon?.img && s.icon?.wide ? ' is-wide' : ''} ${cls}"${s.icon?.color ? ` style="--brand:${s.icon.color}"` : ''}>${skillIcon(s, size)}</span>`;

// o que eu faço: uma frente por cartão, numerada como componente, com os logotipos dos softwares
$('#components').innerHTML = AREAS.map((a, i) => `
  <article class="comp">
    <header class="comp-h">
      <span class="comp-thumb">${icon(a.icon)}</span>
      <span class="comp-n">${String(i + 1).padStart(2, '0')}</span>
    </header>
    <h3>${esc(a.title)}</h3>
    <p class="comp-text">${esc(a.text)}</p>
    <ul class="comp-tools" aria-label="Softwares">${a.tools.map((id) => SKILLS.find((k) => k.id === id)).filter(Boolean).map((k) => `
      <li>${iconBox(k, 14, 'ibox-xs')}${esc(k.name)}</li>`).join('')}
    </ul>
  </article>`).join('');

// stack agrupada por etapa (como a stack de um dev)
const groups = [...new Set(STACK.map((s) => s.group))];
$('#stack').innerHTML = groups.map((g) => `
  <section class="stack-group" aria-label="${esc(g)}">
    <p class="stack-g">${esc(g)}</p>
    <ul class="stack-list">
      ${STACK.filter((s) => s.group === g).map((s) => `
      <li class="ext">
        ${iconBox(s, 30)}
        <div class="ext-body">
          <p class="ext-name">${esc(s.name)}</p>
          <p class="ext-text">${esc(s.back)}</p>
        </div>
        <ul class="ext-tags">${s.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      </li>`).join('')}
    </ul>
  </section>`).join('');

$('#soft').innerHTML = SOFT.map((s) => `
  <li class="soft-card">
    ${iconBox(s, 26)}
    <div><p class="soft-name">${esc(s.name)}</p><p class="soft-text">${esc(s.back)}</p></div>
  </li>`).join('');

// stack na capa: só os ícones; a dica mostra o nome e onde ela usa (tabindex para aparecer também no teclado)
$('#hero-stack').innerHTML = STACK.map((s) => {
  const tip = `${s.name} · ${s.tags.join(', ')}`;
  return `<li tabindex="0" title="${esc(tip)}">${iconBox(s, 26, 'ibox-hero')}<span class="sr">${esc(tip)}</span></li>`;
}).join('');

// balde de tinta: materiais do 3D, independentes da stack e das habilidades
// trajetória em escada: do mais antigo (degrau de baixo) ao atual, mais o próximo degrau tracejado
const STEPS = [...TIMELINE].reverse().concat({ ...NEXT_STEP, future: true });
// cursos de cada degrau, com o ícone resolvido (software da stack ou ícone próprio)
const coursesOf = (t) => FORMACAO.filter((f) => f.step === t.role).map((f) => ({ ...f, icon: f.icon || SKILLS.find((k) => k.id === f.skill)?.icon }));
// degrau atual mostra o ano corrente
const yearOf = (t) => (t.future ? 'próximo' : t.current ? String(new Date().getFullYear()) : (t.period.match(/\d{4}/) || [''])[0]);
$('#stairs').style.setProperty('--n', STEPS.length);
$('#stairs').innerHTML = STEPS.map((t, i) => `
  <li class="step${t.current ? ' is-current' : ''}${t.future ? ' is-future' : ''}" style="--i:${i}">
    <div class="step-card">
      <p class="step-ym" aria-hidden="true">${esc(yearOf(t))}</p>
      <p class="step-period">${esc(t.period)}${t.current ? '<span class="step-now">Atual</span>' : ''}</p>
      <h3>${esc(t.role)}</h3>
      <p class="step-org">${esc(t.org)}</p>
      <ul class="step-items">${t.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      ${coursesOf(t).map((c) => `<p class="step-course">${iconBox(c, 14, 'ibox-xs')}<span><b>${esc(c.title)}</b> · ${esc(c.note)}</span></p>`).join('')}
    </div>
    <span class="step-dim" aria-hidden="true"></span>
    <div class="step-block" aria-hidden="true">
      <span class="step-year">${esc(yearOf(t))}</span>
      <span class="step-n">Degrau ${i + 1}</span>
      <span class="step-badges">${coursesOf(t).map((c) => `<span title="${esc(c.title)} · ${esc(c.note)}">${iconBox(c, 18, 'ibox-sm')}</span>`).join('')}</span>
    </div>
  </li>`).join('');

// contato: linhas grandes e clicáveis, com ícone
$('#contact').innerHTML = CONTACT.map((c) => {
  const inner = `${iconBox(c, 22)}<span class="ct-txt"><span class="ck">${esc(c.k)}</span><span class="cv">${esc(c.v)}</span></span>`;
  if (!c.href) return `<li><div class="ct-row">${inner}</div></li>`;
  const ext = c.external ? ' target="_blank" rel="noopener"' : '';
  const dl = c.download ? ` download="${esc(c.download)}"` : '';
  return `<li><a class="ct-row${c.download ? ' is-dl' : ''}" href="${esc(c.href)}"${ext}${dl}>${inner}<span class="ct-go" aria-hidden="true">${c.download ? '↓' : '↗'}</span></a></li>`;
}).join('');

$('#mini-swatches').innerHTML = MATERIALS.map((m) => `
  <li><button type="button" class="mini" data-id="${m.id}" title="${esc(m.name)}" aria-pressed="false"><span class="chip f-${m.id}" aria-hidden="true"></span><span class="sr">${esc(m.name)}</span></button></li>`).join('');

/* ============================================================ painéis recolhíveis */
$$('[data-panel] .panel-h button').forEach((b) => b.addEventListener('click', () => {
  const p = b.closest('[data-panel]');
  const open = !p.classList.contains('open');
  p.classList.toggle('open', open);
  b.setAttribute('aria-expanded', String(open));
}));

/* ============================================================ barra de status */
const sbText = $('#sb-text');
const vcb = $('#vcb');
const HINTS = {
  select: 'Selecionar: clique num objeto para ver o que é. Arraste para girar.',
  orbit: 'Orbitar: arraste para girar a câmera. Role o mouse para aproximar ou afastar.',
  pan: 'Deslocar: arraste para mover a vista.',
  paint: 'Balde de tinta: escolha um material na bandeja e clique num objeto.',
};
let tool = 'select';
let paint = null;
function hint() {
  if (tool === 'paint' && paint) return `Balde de tinta · ${paint.name}: clique num objeto para pintar.`;
  return HINTS[tool];
}
function status(text) { sbText.textContent = text; }

/* ============================================================ seleção na página
   Como no programa: clicar em qualquer coisa da página a seleciona. Ela ganha a caixa azul
   com alças e a etiqueta "Entidade selecionada", e a caixa Medidas mostra o tamanho dela no sistema
   métrico (1 px de CSS = 0,2646 mm, a medida física que o navegador usa).
   Só uma entidade fica selecionada por vez; no início é a foto da capa. O 3D tem a seleção própria. */
{
  const clip = (t, n = 32) => { t = (t || '').trim().replace(/\s+/g, ' '); return t.length > n ? `${t.slice(0, n - 1)}…` : t; };
  const txt = (el, sel) => clip(el.querySelector(sel)?.textContent);
  // nomes melhores para as peças conhecidas; o resto recebe o tipo e um trecho do texto
  const KNOWN = [
    ['.wl-photo .sel-box', () => 'Renata Pires'],
    ['.photo', () => 'Foto · Renata Pires'],
    ['.comp', (el) => `Componente · ${txt(el, 'h3')}`],
    ['.ext', (el) => `Extensão · ${txt(el, '.ext-name')}`],
    ['.soft-card', (el) => txt(el, '.soft-name')],
    ['.step-card', (el) => `Degrau · ${txt(el, 'h3')}`],
    ['.stats > div', (el) => `Número · ${txt(el, 'dt')}`],
    ['#contact li', (el) => `Contato · ${txt(el, '.ck')}`],
    ['.ibox', () => 'Ícone'],
  ];
  const KIND = {
    IMG: 'Imagem', SVG: 'Ícone', P: 'Texto', SPAN: 'Texto', B: 'Texto', EM: 'Texto', SMALL: 'Texto', STRONG: 'Texto',
    H1: 'Título', H2: 'Título', H3: 'Título', A: 'Link', BUTTON: 'Botão', LI: 'Item', UL: 'Lista', OL: 'Lista',
    SECTION: 'Seção', ARTICLE: 'Cartão', FIGURE: 'Figura', FIGCAPTION: 'Legenda', HEADER: 'Cabeçalho', FOOTER: 'Rodapé',
    DL: 'Números', DT: 'Texto', DD: 'Número', MAIN: 'Página', NAV: 'Menu', DIV: 'Grupo', LABEL: 'Campo', OUTPUT: 'Valor',
  };
  function nameOf(el) {
    const known = KNOWN.find(([sel]) => el.matches(sel));
    if (known) return known[1](el);
    const kind = KIND[el.tagName.toUpperCase()] || 'Entidade';
    const label = el.getAttribute('alt') || el.getAttribute('aria-label') || (kind === 'Ícone' ? '' : el.textContent);
    return label && label.trim() ? `${kind} · ${clip(label)}` : kind;
  }
  // o que não entra: o 3D (seleção própria), as barras fixas, a própria caixa e as dicas
  const OUT = '#modelo .app, .titlebar, .statusbar, .credit-pop, .page-sel, .tip';
  function entityAt(target) {
    if (!(target instanceof Element) || target.closest(OUT)) return null;
    let el = target.closest('svg') || target; // dentro de um ícone, o ícone inteiro
    if (el.closest('.wl-photo .sel-box')) return $('.wl-photo .sel-box');
    for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      // a seção inteira (ou o miolo dela, que leva o título) não vira entidade
      if (el.matches('section, main') || el.querySelector('.dlg-title, h1')) return null;
      const r = el.getBoundingClientRect();
      if (r.width >= 2 && r.height >= 2) return el; // pula o que não tem caixa (display: contents etc.)
    }
    return null;
  }
  // px de CSS para o sistema métrico, na unidade que deixa o número legível
  const MM = 25.4 / 96;
  // as duas medidas na mesma unidade, escolhida pela maior delas
  function sizeOf(el) {
    const r = el.getBoundingClientRect();
    const w = r.width * MM, h = r.height * MM, big = Math.max(w, h);
    const [div, dec, unit] = big < 10 ? [1, 1, 'mm'] : big < 1000 ? [10, 1, 'cm'] : [1000, 2, 'm'];
    const f = (v) => (v / div).toFixed(dec).replace('.', ',');
    return `${f(w)} × ${f(h)} ${unit}`;
  }

  const hero = $('.wl-photo');
  const heroBox = $('.wl-photo .sel-box');
  const box = document.createElement('div');
  box.className = 'page-sel';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = '<span class="grip g1"></span><span class="grip g2"></span><span class="grip g3"></span><span class="grip g4"></span><span class="ps-tag"><span>Entidade selecionada</span><b></b></span>';
  document.body.append(box);
  let current = null;
  function place() {
    if (!current) return;
    const r = current.getBoundingClientRect();
    const pad = r.width < 80 || r.height < 40 ? 4 : 8; // peças pequenas ganham uma folga menor
    box.style.transform = `translate(${r.left - pad}px, ${r.top - pad}px)`;
    box.style.width = `${r.width + pad * 2}px`;
    box.style.height = `${r.height + pad * 2}px`;
    // a etiqueta não sai da tela: se passar da borda direita, desliza para dentro
    const tag = $('.ps-tag', box);
    tag.style.translate = '';
    const over = tag.getBoundingClientRect().right - (innerWidth - 8);
    if (over > 0) tag.style.translate = `${-Math.min(over, Math.max(0, r.left - pad - 8))}px 0`;
  }
  let raf = 0;
  const queue = () => { if (current && !raf) raf = requestAnimationFrame(() => { raf = 0; place(); }); };
  const ro = new ResizeObserver(queue);
  function choose(el) {
    if (current) ro.unobserve(current);
    const isHero = el === heroBox;
    const name = nameOf(el);
    hero.classList.toggle('is-off', !isHero);
    current = isHero ? null : el;
    box.classList.toggle('on', !isHero);
    if (!isHero) {
      $('b', box).textContent = name;
      ro.observe(el);
      place();
    }
    vcb.textContent = sizeOf(el);
    status(`Entidade selecionada: ${name}`);
  }
  document.addEventListener('click', (e) => {
    const el = entityAt(e.target);
    if (el) choose(el);
  });
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  vcb.textContent = sizeOf(heroBox);
}

/* ============================================================ escada da trajetória */
// A escada é desenhada conforme a página rola, como a ferramenta Linha: primeiro o piso,
// depois o contorno de cada degrau (parede, piso de cima, parede). Com o contorno fechado,
// a face recebe a hachura e o texto entra. Rolando para cima, o desenho volta.
{
  const stairs = $('#stairs');
  const wrap = stairs.parentElement;
  // trilho: a escada fica parada na tela enquanto a rolagem desenha, depois a página segue
  const track = document.createElement('div');
  track.className = 'stairs-track';
  wrap.before(track);
  track.append(wrap, Object.assign(document.createElement('div'), { className: 'stairs-run' }));
  const steps = $$('.step', stairs);
  const blocks = steps.map((el) => $('.step-block', el));
  const n = steps.length;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const RISE_CM = 17.5; // altura de um degrau de verdade
  const m = (cm) => `${(cm / 100).toFixed(2).replace('.', ',')} m`;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const role = (i) => STEPS[i].role;
  const FLOOR = 0.12;          // parte do trajeto que traça o piso
  const LINE = 0.7;            // dentro de cada degrau: até aqui é o contorno, depois a face
  const span = (1 - FLOOR) / n;

  // contornos em SVG, um por degrau, medidos dos blocos
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'stairs-draw');
  svg.setAttribute('aria-hidden', 'true');
  const paths = steps.map(() => svg.appendChild(document.createElementNS(NS, 'path')));
  stairs.appendChild(svg);
  let lens = [];
  function measure() {
    const o = stairs.getBoundingClientRect();
    lens = blocks.map((b, i) => {
      const r = b.getBoundingClientRect();
      const x0 = r.left - o.left + 0.75, x1 = r.right - o.left - 0.75;
      const y0 = r.top - o.top + 0.75, yb = r.bottom - o.top;
      paths[i].setAttribute('d', `M${x0} ${yb}V${y0}H${x1}V${yb}`);
      const len = 2 * (yb - y0) + (x1 - x0);
      paths[i].style.strokeDasharray = len;
      return len;
    });
    svg.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`);
  }

  // a escada para centralizada entre a barra de título e a de status
  let stick = 0;
  function pin() {
    const top = $('.titlebar').offsetHeight;
    const bottom = innerHeight - $('.statusbar').offsetHeight;
    stick = Math.max(top + 16, top + (bottom - top - wrap.offsetHeight) / 2);
    wrap.style.top = `${stick}px`;
  }
  // 0 quando o piso começa a entrar na tela; 1 quando acaba o trecho em que a escada fica parada
  function progress() {
    const t = track.getBoundingClientRect();
    const lead = innerHeight * 0.3;
    const run = t.height - wrap.offsetHeight;
    return clamp((stick + lead - t.top) / Math.max(1, run + lead));
  }

  let last = -1;
  function draw(p) {
    if (p === last) return;
    last = p;
    stairs.style.setProperty('--floor', clamp(p / FLOOR).toFixed(3));
    let active = -1;
    steps.forEach((el, i) => {
      const k = clamp((p - FLOOR - i * span) / span);
      const line = clamp(k / LINE);
      const face = clamp((k - LINE) / (1 - LINE));
      paths[i].style.strokeDashoffset = (lens[i] || 0) * (1 - line);
      paths[i].style.opacity = k > 0 && k < 1 ? 1 : 0;
      el.style.setProperty('--g', face.toFixed(3));
      el.classList.toggle('is-drawn', k >= 1);
      el.classList.toggle('is-up', face > 0.5);
      el.classList.toggle('is-rising', k > 0 && k < 1);
      if (k > 0 && k < 1) {
        active = i;
        $('.step-dim', el).textContent = m(RISE_CM * (i + 1) * Math.min(1, line * 2.2));
      }
    });
    if (active >= 0) {
      const el = steps[active];
      $('#vcb').textContent = $('.step-dim', el).textContent;
      status(`Linha · degrau ${active + 1} de ${n}: ${role(active)}`);
      // no celular a escada é mais larga que a tela: a vista acompanha o degrau que está sendo desenhado
      if (wrap.scrollWidth > wrap.clientWidth) wrap.scrollLeft = el.offsetLeft + el.offsetWidth / 2 - wrap.clientWidth / 2;
    } else if (p >= 1) {
      status(`Escada pronta: ${n - 1} degraus até hoje e o próximo em obra.`);
      $('#vcb').textContent = m(RISE_CM * n);
    }
    stairs.classList.toggle('is-built', p >= 1);
  }

  if (still) {
    stairs.style.setProperty('--floor', 1);
    steps.forEach((el) => { el.style.setProperty('--g', 1); el.classList.add('is-up', 'is-drawn'); });
  } else {
    // o desenho persegue a rolagem com folga: cada quadro anda uma fração do que falta,
    // então os trancos da rodinha viram um traço contínuo
    let raf = 0;
    let shown = 0;
    const tick = () => {
      const target = progress();
      shown += (target - shown) * 0.08;
      if (Math.abs(target - shown) < 0.0005) shown = target;
      draw(Math.round(shown * 10000) / 10000);
      raf = shown === target ? 0 : requestAnimationFrame(tick);
    };
    const queue = () => { if (!raf && !mobile.matches) raf = requestAnimationFrame(tick); };
    // no celular a escada vira uma linha do tempo vertical: sem trilho nem desenho, cada etapa entra ao aparecer
    const mobile = matchMedia('(max-width: 560px)');
    const seen = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-seen'); seen.unobserve(e.target); }
    }), { rootMargin: '0px 0px -12% 0px' });
    function mode() {
      if (mobile.matches) {
        track.classList.remove('is-on');
        wrap.style.top = '';
        stairs.style.setProperty('--floor', 1);
        steps.forEach((el) => { el.style.setProperty('--g', 1); el.classList.add('is-up', 'is-drawn'); el.classList.remove('is-rising'); seen.observe(el); });
        paths.forEach((p) => { p.style.opacity = 0; });
      } else {
        track.classList.add('is-on');
        pin();
        measure();
        last = -1;
        shown = progress();
        draw(shown);
      }
    }
    mode();
    mobile.addEventListener('change', mode);
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', () => { if (mobile.matches) return; pin(); measure(); last = -1; queue(); });
    document.fonts?.ready.then(() => { if (mobile.matches) return; pin(); measure(); last = -1; queue(); });
  }
}

/* ============================================================ modelo 3D */
let api = null;
const viewport = $('#viewport');
const leaderLine = $('.leader polyline');
const leaderDot = $('.leader circle');
const leaderLabel = $('.leader-label');

function webglOk() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

async function boot() {
  if (!webglOk()) {
    viewport.classList.add('no-gl');
    $('#vp-hint').textContent = 'Seu navegador não abriu o 3D. O resto do portfólio continua aqui embaixo.';
    return;
  }
  const { createScene, kelvinRgb } = await import('./scene.js');
  status(hint());
  api = createScene(viewport, {
    photo: '/img/renata.jpg',
    onHover(info) {
      if (info) { status(`${info.name}${tool === 'paint' && paint ? ` · clique para pintar com ${paint.name.toLowerCase()}` : ''}`); vcb.textContent = info.dims || '—'; }
      else status(hint());
    },
    onSelect(info) {
      $('#ent-name').textContent = info ? info.name : 'Nada selecionado';
      $('#ent-dims').textContent = info ? info.dims || '—' : '—';
      vcb.textContent = info ? info.dims || '—' : '—';
    },
    onPaint(info) { status(`${info.name} pintado com ${info.material.toLowerCase()}.`); },
    onProgress(i, n) { $('#vfb-pass').textContent = i >= n ? 'pronto' : `passe ${i}/${n}`; $('.noise').style.opacity = String(Math.max(0, 0.55 * (1 - i / n))); viewport.classList.toggle('rendering', i < n); },
  });

  // etiqueta com linha de chamada até o quadro
  api.onFrame((p) => {
    const show = p.visible && api.mode === 'sketch';
    leaderLabel.style.opacity = show ? '' : '0';
    $('.leader').style.opacity = show ? '' : '0';
    if (!show) return;
    const W = viewport.clientWidth;
    const lx = Math.min(W - 170, p.x + 70);
    const ly = Math.max(52, p.y - 64);
    leaderLabel.style.transform = `translate(${lx}px, ${ly}px)`;
    leaderLine.setAttribute('points', `${p.x},${p.y} ${lx},${ly + 18}`);
    leaderDot.setAttribute('cx', p.x);
    leaderDot.setAttribute('cy', p.y);
  });

  const setLightVar = (k) => { const [r, g, b] = kelvinRgb(+k); document.documentElement.style.setProperty('--light', `${r} ${g} ${b}`); };
  setLightVar(3000);
  $('#kelvin').addEventListener('input', (e) => { api.setKelvin(e.target.value); $('#kelvin-out').textContent = `${e.target.value} K`; setLightVar(e.target.value); });
  $('#dimmer').addEventListener('input', (e) => { api.setDimmer(e.target.value); $('#dim-out').textContent = `${Math.round(e.target.value * 100)}%`; });
  $$('#lightmix [data-light]').forEach((c) => c.addEventListener('change', () => api.setLight(c.dataset.light, c.checked)));
  $('#save-img').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = api.saveImage();
    a.download = 'render-renata-pires.png';
    a.click();
  });
}
// o 3D só carrega quando o visitante chega perto dele
const bootIO = new IntersectionObserver(([en]) => {
  if (!en.isIntersecting) return;
  bootIO.disconnect();
  boot();
}, { rootMargin: '600px 0px' });
bootIO.observe(viewport);

/* ---- ferramentas */
function setTool(t) {
  tool = t;
  $$('.tool[data-tool]').forEach((b) => { const on = b.dataset.tool === t; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
  viewport.dataset.tool = t;
  api?.setTool(t);
  status(hint());
}
function setPaint(id) {
  paint = MATERIALS.find((m) => m.id === id) || null;
  $$('.mini').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
  api?.setPaint(paint);
  setTool('paint');
}
function setMode(m) {
  if (!api) return;
  api.setMode(m);
  const r = m === 'render';
  viewport.classList.toggle('is-render', r);
  $$('.style-card').forEach((b) => { const on = b.dataset.style === m; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
  const rb = $('[data-act="render"]');
  rb.classList.toggle('is-on', r);
  rb.setAttribute('aria-pressed', String(r));
  status(r ? 'Render: ajuste as luzes no painel e arraste para girar o ambiente.' : hint());
}
function goScene(name) {
  api?.goScene(name);
  $$('.scenetabs [role=tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.scene === name)));
}

$('.toolbar').addEventListener('click', (e) => {
  const b = e.target.closest('.tool');
  if (!b) return;
  if (b.dataset.tool) return setTool(b.dataset.tool);
  const act = b.dataset.act;
  if (act === 'zoom-in') api?.zoom(0.8);
  if (act === 'zoom-out') api?.zoom(1.25);
  if (act === 'extents') goScene('ambiente');
  if (act === 'render') setMode(api?.mode === 'render' ? 'sketch' : 'render');
});
$('.vp-full').addEventListener('click', () => toggleFull());
// tela cheia: botão no canto superior direito recolhe a barra lateral e o 3D ocupa o espaço
const trayBtn = $('.vp-tray');
function setTray(off) {
  appEl.classList.toggle('tray-off', off);
  trayBtn.setAttribute('aria-pressed', String(off));
  trayBtn.dataset.tip = off ? 'Mostrar o painel' : 'Recolher o painel';
  trayBtn.removeAttribute('title');
  $('span', trayBtn).textContent = trayBtn.dataset.tip;
}
trayBtn.addEventListener('click', () => setTray(!appEl.classList.contains('tray-off')));
// painel de luzes do render: recolhe para uma barrinha e abre de novo
{
  const mix = $('#lightmix');
  const head = $('.lm-title', mix);
  head.addEventListener('click', () => {
    const min = mix.classList.toggle('is-min');
    head.setAttribute('aria-expanded', String(!min));
    head.dataset.tip = min ? 'Mostrar as luzes' : 'Minimizar as luzes';
    head.removeAttribute('title');
  });
}
$$('.style-card').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.style)));
$('.scenetabs').addEventListener('click', (e) => { const b = e.target.closest('[data-scene]'); if (b) goScene(b.dataset.scene); });
$('#mini-swatches').addEventListener('click', (e) => { const b = e.target.closest('.mini'); if (b) setPaint(b.dataset.id); });
$('#clear-paint').addEventListener('click', () => { api?.clearPaint(); status('Pintura removida. O modelo voltou ao original.'); });

/* ---- tela cheia
   Usa a tela cheia do navegador; onde ela não existe para elementos (iPhone), o app
   ocupa a janela inteira por CSS. */
const appEl = $('#modelo .app');
const fullBtn = $('[data-act="full"]');
const canNativeFull = !!(appEl.requestFullscreen || appEl.webkitRequestFullscreen);
function isFull() { return appEl.classList.contains('is-max'); }
function syncFull(on) {
  appEl.classList.toggle('is-max', on);
  document.documentElement.classList.toggle('app-max', on);
  fullBtn.classList.toggle('is-on', on);
  fullBtn.setAttribute('aria-pressed', String(on));
  fullBtn.dataset.tip = on ? 'Sair da tela cheia (F ou Esc)' : 'Tela cheia (F)';
  fullBtn.removeAttribute('title');
  $('span', fullBtn).textContent = on ? 'Sair da tela cheia' : 'Tela cheia';
  if (on) status(touchUI ? 'Tela cheia: toque no botão do canto para sair.' : 'Tela cheia: aperte Esc ou F para sair.');
  if (touchUI) showHint(on ? HINT_FULL : HINT_INLINE);
  if (!on) setTray(false); // fora da tela cheia o painel sempre aparece
}
async function toggleFull(force) {
  const on = force ?? !isFull();
  if (canNativeFull) {
    try {
      if (on && !document.fullscreenElement && !document.webkitFullscreenElement) {
        const req = appEl.requestFullscreen ? appEl.requestFullscreen({ navigationUI: 'hide' }) : appEl.webkitRequestFullscreen();
        // alguns navegadores (ou páginas dentro de outra) ignoram o pedido sem avisar
        await Promise.race([Promise.resolve(req), new Promise((r) => setTimeout(r, 400))]);
        if (document.fullscreenElement || document.webkitFullscreenElement) return; // o fullscreenchange sincroniza
      }
      if (!on && (document.fullscreenElement || document.webkitFullscreenElement)) {
        await (document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen());
        return;
      }
    } catch { /* sem permissão: cai no modo por CSS */ }
  }
  syncFull(on);
  if (on) appEl.scrollIntoView({ block: 'start' });
}
// no celular a tela cheia trava na horizontal (Android); onde não dá para travar (iPhone),
// um aviso cobre o 3D em pé até o aparelho ser girado
const handheld = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 820;
function lockLandscape(on) {
  const o = screen.orientation;
  if (!handheld || !o) return;
  if (on) o.lock?.('landscape').catch(() => { /* sem suporte: fica o aviso para girar */ });
  else o.unlock?.();
}
appEl.insertAdjacentHTML('beforeend', `
  <div class="rotate-hint" role="status">
    <svg viewBox="0 0 48 48" width="56" height="56" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="15" y="6" width="18" height="30" rx="3"/><path d="M22 31h4"/>
      <path d="M8 30a16 16 0 0 0 16 12M9 37l-1-7 7 1" class="rh-arrow"/>
    </svg>
    <p>Gire o celular para ver o modelo na horizontal</p>
    <button type="button" class="rh-exit">Sair da tela cheia</button>
  </div>`);
$('.rh-exit', appEl).addEventListener('click', () => toggleFull(false));

const onFsChange = () => {
  const on = !!(document.fullscreenElement || document.webkitFullscreenElement);
  syncFull(on);
  lockLandscape(on);
};
document.addEventListener('fullscreenchange', onFsChange);
document.addEventListener('webkitfullscreenchange', onFsChange);

// atalhos de teclado, como no programa
addEventListener('keydown', (e) => {
  if (e.target.closest('input, textarea, select') || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (e.key === ' ' && e.target === document.body) { e.preventDefault(); setTool('select'); }
  else if (k === 'o') setTool('orbit');
  else if (k === 'h') setTool('pan');
  else if (k === 'b') setTool('paint');
  else if (k === 'z' && e.shiftKey) goScene('ambiente');
  else if (k === 'r') setMode(api?.mode === 'render' ? 'sketch' : 'render');
  else if (k === 'f') toggleFull();
  else if (e.key === 'Escape' && appEl.classList.contains('is-max')) toggleFull(false);
});

// some a dica do viewport depois da primeira interação
// no celular, fora da tela cheia, deslizar para cima e para baixo rola a página; o resto é do 3D
const touchUI = matchMedia('(hover: none)').matches;
const HINT_INLINE = 'Deslize de lado para girar · dois dedos para zoom';
const HINT_FULL = 'Um dedo gira · dois dedos dão zoom · toque duplo enquadra';
function showHint(text) {
  const h = $('#vp-hint');
  h.textContent = text;
  h.classList.remove('gone');
  viewport.addEventListener('pointerdown', () => h.classList.add('gone'), { once: true });
}
showHint(touchUI ? HINT_INLINE : $('#vp-hint').textContent);
viewport.addEventListener('frame', () => goScene('ambiente'));

/* ============================================================ menu ativo ao rolar */
const links = $$('.menubar a');
const io = new IntersectionObserver((entries) => {
  for (const en of entries) {
    if (!en.isIntersecting) continue;
    links.forEach((a) => a.classList.toggle('is-on', a.getAttribute('href') === `#${en.target.id}`));
  }
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main > section[id]').forEach((s) => io.observe(s));

/* ============================================================ dicas (tooltips) no padrão do app
   Troca a dica nativa do navegador (atributo title) por uma no estilo do site.
   O title vira data-tip na primeira vez que o mouse passa, então a dica nativa não aparece junto.
   Atalho entre parênteses no fim ("Orbitar (O)") vira uma tecla desenhada. */
{
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.setAttribute('role', 'tooltip');
  tip.id = 'tip';
  document.body.append(tip);
  let owner = null;

  const take = (el) => {
    if (el.hasAttribute('title')) { el.dataset.tip = el.getAttribute('title'); el.removeAttribute('title'); }
    return el.dataset.tip;
  };
  function render(text) {
    const m = text.match(/^(.*?)\s*\(([^()]{1,24})\)$/);
    if (!m) { tip.textContent = text; return; }
    tip.innerHTML = `${esc(m[1])} ${m[2].split(/\s+ou\s+/).map((k) => `<kbd>${esc(k)}</kbd>`).join('<span class="tip-or">ou</span>')}`;
  }
  function show(el) {
    const text = take(el);
    if (!text) return;
    owner = el;
    render(text);
    tip.classList.remove('is-right', 'is-below');
    tip.style.left = '0px'; tip.style.top = '0px';
    tip.classList.add('on');
    const r = el.getBoundingClientRect();
    const t = tip.getBoundingClientRect();
    const vertBar = el.closest('.toolbar') && getComputedStyle(el.closest('.toolbar')).flexDirection === 'column';
    let x, y;
    if (vertBar) {
      x = r.right + 10; y = r.top + r.height / 2 - t.height / 2;
      tip.classList.add('is-right');
    } else {
      x = r.left + r.width / 2 - t.width / 2;
      y = r.top - t.height - 10;
      if (y < $('.titlebar').offsetHeight + 4) { y = r.bottom + 10; tip.classList.add('is-below'); }
      x = Math.max(8, Math.min(innerWidth - t.width - 8, x));
      tip.style.setProperty('--ax', `${r.left + r.width / 2 - x}px`);
    }
    tip.style.left = `${Math.round(x)}px`;
    tip.style.top = `${Math.round(y)}px`;
    el.setAttribute('aria-describedby', 'tip');
  }
  function hide() {
    if (owner) owner.removeAttribute('aria-describedby');
    owner = null;
    tip.classList.remove('on');
  }
  const target = (e) => e.target.closest?.('[title], [data-tip]');
  document.addEventListener('pointerover', (e) => { if (e.pointerType === 'touch') return; const el = target(e); if (el && el !== owner) show(el); });
  document.addEventListener('pointerout', (e) => { if (owner && !owner.contains(e.relatedTarget)) hide(); });
  document.addEventListener('focusin', (e) => { const el = target(e); if (el && el.matches(':focus-visible')) show(el); });
  document.addEventListener('focusout', hide);
  document.addEventListener('pointerdown', hide);
  addEventListener('scroll', hide, { passive: true });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
}

/* ============================================================ créditos do site: popup temporário
   Entra como no programa: a ferramenta Retângulo desenha a borda, a face é preenchida, o texto
   aparece e o cartão fica selecionado (caixa azul com alças) por um instante. Uma barra conta o
   tempo até ele sumir sozinho; o mouse em cima pausa. Aparece em todo acesso. */
{
  const pop = $('#creditPop');
  const rect = $('.cp-edge rect', pop);
  let prevStatus = '';
  const fit = () => {
    rect.setAttribute('width', Math.max(0, pop.offsetWidth - 2));
    rect.setAttribute('height', Math.max(0, pop.offsetHeight - 2));
  };
  function hide() {
    if (pop.hidden || pop.classList.contains('out')) return;
    pop.classList.add('out');
    // os filhos também disparam animationend (que sobe até aqui): espera o do próprio cartão
    const done = (e) => {
      if (e.target !== pop || e.animationName !== 'cp-out') return;
      pop.removeEventListener('animationend', done);
      pop.hidden = true;
      pop.classList.remove('on', 'out');
    };
    pop.addEventListener('animationend', done);
    if (sbText.textContent.startsWith('Retângulo')) status(prevStatus);
  }
  function show() {
    pop.hidden = false;
    fit();
    prevStatus = sbText.textContent;
    status('Retângulo: desenhando os créditos do site.');
    void pop.offsetWidth; // aplica o estado inicial antes de começar a animação
    pop.classList.add('on');
    setTimeout(() => { if (sbText.textContent.startsWith('Retângulo')) status(prevStatus); }, 1600);
  }
  addEventListener('resize', () => { if (!pop.hidden) fit(); });
  // só fecha quando a barra do tempo acaba (a barra também tem a animação de aparecer)
  $('.cp-bar', pop).addEventListener('animationend', (e) => { if (e.animationName === 'cp-timer') hide(); });
  setTimeout(show, 2200);
}

