import { inject } from '@vercel/analytics';
import { PROFILE, AREAS, TIMELINE, NEXT_STEP, FORMACAO, SKILLS, MATERIALS, CONTACT } from './data.js';

inject();

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ============================================================ conteúdo */
const ICONS = {
  // cubo nos eixos tracejados do SketchUp (vermelho, verde e azul no programa)
  cube: '<path d="M24 9 39 17.5v16L24 42 9 33.5v-16z"/><path d="M9 17.5 24 26l15-8.5M24 26v16"/><path d="M24 26V3M39 33.5l7-4M9 33.5l-7-4" stroke-dasharray="2.5 2.5" stroke-width="1.2"/>',
  // lâmpada acesa: bulbo com filamento, rosca e os raios de luz
  bulb: '<path d="M18 31c-3.1-2.5-5-6.3-5-10.5C13 14.4 17.9 9.5 24 9.5s11 4.9 11 11c0 4.2-1.9 8-5 10.5V35H18z"/><path d="M19 39h10M21 43h6"/><path d="M21 31v-4l3-4 3 4v4" stroke-width="1.2"/><path d="M24 2v3M10.5 7.5l2.1 2.1M37.5 7.5l-2.1 2.1M5 20.5h3M40 20.5h3"/>',
  // esquadro (régua triangular) com as marcas de medida na perna de baixo
  ruler: '<path d="M8 6v34h34z"/><path d="M15 23v10h10z"/><path d="M14 40v-4M20 40v-3M26 40v-4M32 40v-3M38 40v-4"/>',
  // IA: metade cérebro (o pensamento), metade circuito (a máquina)
  spark: '<path d="M24 8c-2-3-7-3.5-9.5-.5-3.5-.5-6.5 2.5-6 6-3 1.5-4 5.5-2 8.5-2 3-1 7 2 8.5-.5 3.5 2.5 6.5 6 6 2.5 3 7.5 2.5 9.5-.5z"/><path d="M15 16c2 0 3.5 1.5 3.5 3.5M12 27c2.5 0 4 1.5 4 4"/><path d="M24 8v32"/><path d="M24 14h8l3-3M24 24h12M24 34h8l3 3"/><circle cx="37" cy="9.5" r="2"/><circle cx="38.5" cy="24" r="2"/><circle cx="37" cy="38.5" r="2"/>',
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
  // WhatsApp no mesmo traço: balão com a ponta embaixo à esquerda e o fone (desenho do Tabler Icons, MIT)
  whatsapp: '<path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>',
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
const iconBox = (s, size, cls = '') => `<span class="ibox${s.icon?.line ? ' is-line' : ''}${s.icon?.img && s.icon?.wide ? ' is-wide' : ''}${s.icon?.tile ? ` is-tile is-${s.icon.tile}` : ''} ${cls}"${s.icon?.color ? ` style="--brand:${s.icon.color}"` : ''}>${skillIcon(s, size)}</span>`;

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
// na capa, o Revit vem antes do Promob (na seção Stack a ordem segue as etapas)
const HERO_STACK = [...STACK];
const iP = HERO_STACK.findIndex((s) => s.id === 'promob');
const iR = HERO_STACK.findIndex((s) => s.id === 'revit');
if (iP >= 0 && iR >= 0) [HERO_STACK[iP], HERO_STACK[iR]] = [HERO_STACK[iR], HERO_STACK[iP]];
$('#hero-stack').innerHTML = HERO_STACK.map((s) => {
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

/* animações guiadas pela rolagem, como a escada: cada peça tem um progresso --t (0 a 1) calculado pela posição
   dela na tela; descer avança, subir desfaz. O CSS (html.scrub) desenha cada estado a partir de --t: linhas
   traçadas, ícones que entram com um pulo, textos que sobem, fotos que abrem. Sem movimento reduzido, nada disso
   liga e tudo aparece pronto. */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('scrub');
  const items = [];
  // el: a peça; delay: px a mais de rolagem antes de começar (para peças lado a lado não andarem juntas);
  // span: quanto da altura da tela a peça leva para completar; on: chamado com o progresso a cada quadro
  // start: em que altura da tela (fração, de cima) o topo da peça está quando ela começa
  const add = (el, { delay = 0, span = 0.32, start = 0.92, on } = {}) => { if (el) items.push({ el, delay, span, start, on, top: 0, t: -1, shown: 0 }); };
  const rowDelay = (el, i) => i * 46;

  // Sobre: a foto é ajustada com a Escala, o texto sobe, a régua dos números é traçada e os valores contam
  const sobre = $('.sobre-grid');
  const photo = $('.photo-sobre', sobre);
  const sobreImg = $('img', photo);
  if (sobreImg) sobreImg.loading = 'eager'; // não aparecer vazia enquanto é ajustada
  const SMALL = 0.38;
  const box = document.createElement('div');
  box.className = 'scale-box';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = '<i class="s1"></i><i class="s2"></i><i class="s3"></i><i class="s4"></i>';
  const cur = document.createElement('div');
  cur.className = 'scale-cursor';
  cur.setAttribute('aria-hidden', 'true');
  cur.innerHTML = '<svg width="26" height="26" viewBox="0 0 26 26"><path d="M4 2.5v16.8l4.4-4.3 2.8 6.5 2.8-1.2-2.8-6.4h6.2z" fill="#2a211c" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>'
    + '<svg class="ic-move" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9.3" fill="#fff" stroke="#2a6df4" stroke-width="1.2"/><path d="M5.5 14.5l9-9M5.5 14.5v-3.6M5.5 14.5h3.6M14.5 5.5h-3.6M14.5 5.5v3.6" fill="none" stroke="#2a6df4" stroke-width="1.3" stroke-linecap="round"/></svg>';
  document.body.append(box, cur);
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  // a foto só começa a crescer quando, ainda pequena, já está inteira na tela, e termina quando cabe inteira:
  // assim a alça do canto (e o cursor nela) fica à vista o tempo todo
  add(photo, {
    start: 0.66,
    span: 0.42,
    on(t) {
      // até 15% o cursor chega na alça; daí até 100% ele puxa e a foto cresce
      const k = ease(Math.min(1, Math.max(0, (t - 0.15) / 0.85)));
      photo.style.scale = String(SMALL + (1 - SMALL) * k);
      const r = photo.getBoundingClientRect();
      const active = t > 0.001 && t < 0.999;
      box.style.display = cur.style.display = active ? 'block' : 'none';
      if (!active) return;
      Object.assign(box.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
      const arrive = Math.min(1, t / 0.15);
      const cx = r.right + (1 - arrive) * 60;
      const cy = r.bottom + (1 - arrive) * 120;
      cur.style.transform = `translate(${cx}px, ${cy}px)`;
      cur.classList.toggle('is-grab', t > 0.15);
      vcb.textContent = `${Math.round((SMALL + (1 - SMALL) * k) * 100)}%`;
      status(t > 0.15 ? 'Escala: arraste a alça do canto para ajustar a foto' : 'Escala: pegue a alça do canto');
    },
  });
  $$('.lead, .sobre-body p', sobre).forEach((p) => { p.classList.add('scrub-rise'); add(p, { delay: 80 }); });
  const stats = $('.stats');
  $$('div', stats).forEach((d, i) => d.style.setProperty('--i', i));
  const counts = $$('dd', stats).map((dd) => {
    const m = dd.textContent.match(/^(\d+)(.*)$/);
    return m && { dd, end: +m[1], start: +m[1] > 1000 ? +m[1] - 5 : 0, rest: m[2] };
  }).filter(Boolean);
  add(stats, {
    on(t) {
      counts.forEach((c, i) => {
        const k = Math.min(1, Math.max(0, (t - 0.15 - i * 0.1) / 0.5));
        c.dd.textContent = `${Math.round(c.start + (c.end - c.start) * (1 - Math.pow(1 - k, 3)))}${c.rest}`;
      });
    },
  });

  // O que eu faço: um componente de cada vez, com os softwares aparecendo um a um
  $$('#components .comp').forEach((c, i) => {
    $$('.comp-tools li', c).forEach((li, j) => li.style.setProperty('--i', j));
    add(c, { delay: rowDelay(c, i % 4), span: 0.4 });
  });

  // Stack: cada extensão é instalada (e desinstalada ao subir), com o andamento na barra de status
  const exts = $$('#stack .ext');
  exts.forEach((el) => {
    const name = $('.ext-name', el).textContent;
    let was = 0;
    add(el, {
      span: 0.22,
      on(t) {
        if (t >= 0.5 && was < 0.5) status(`Instalando ${name}… (${exts.indexOf(el) + 1} de ${exts.length})`);
        if (t < 0.5 && was >= 0.5) status(`Desinstalando ${name}…`);
        was = t;
      },
    });
  });
  // o nome do grupo acompanha a primeira extensão dele
  $$('#stack .stack-group').forEach((g) => {
    const first = items.find((it) => it.el === $('.ext', g));
    if (first) { const prev = first.on; first.on = (t) => { g.style.setProperty('--t', t.toFixed(3)); prev?.(t); }; }
  });
  $$('#soft .soft-card').forEach((c, i) => add(c, { delay: rowDelay(c, i % 4) }));

  // Modelo 3D: a janela do programa abre; as ferramentas, as abas de cena e os painéis entram um a um
  const app3d = $('#modelo .app');
  if (app3d) {
    $$('.toolbar .tool', app3d).forEach((el, i) => el.style.setProperty('--i', i));
    $$('.scenetabs button', app3d).forEach((el, i) => el.style.setProperty('--i', i));
    $$('.tray > *', app3d).forEach((el, i) => el.style.setProperty('--i', i));
    add(app3d, { start: 0.95, span: 0.5 });
  }

  // Contato: o convite sobe e as formas de contato entram uma a uma (a foto fica parada: no fim da página
  // não há rolagem suficiente para ela terminar de abrir)
  $$('.contato-text > *').forEach((el, i) => { el.classList.add('scrub-rise'); add(el, { delay: i * 40 }); });
  $$('#contact li').forEach((li) => add(li, { span: 0.25 }));

  // posição de cada peça na página (medida sem os deslocamentos do efeito) e o laço que persegue o alvo
  function measure() {
    items.forEach((it) => it.el.style.setProperty('--t', '1'));
    photo.style.scale = '';
    items.forEach((it) => { it.top = it.el.getBoundingClientRect().top + scrollY; });
    items.forEach((it) => { it.el.style.setProperty('--t', it.shown.toFixed(3)); it.t = -1; }); // reaplica no próximo quadro
  }
  let raf = 0;
  // progresso de uma peça para a rolagem atual. Começa quando o topo dela chega em start (fração da tela) e termina
  // span de tela depois; perto do fim da página, onde não dá para rolar tanto, termina junto com a rolagem
  function progress(it) {
    const vh = innerHeight;
    const maxScroll = document.documentElement.scrollHeight - vh;
    const begin = it.top + it.delay - vh * it.start;
    const end = Math.min(begin + vh * it.span, maxScroll);
    if (end <= begin) return scrollY >= end ? 1 : 0;
    return Math.min(1, Math.max(0, (scrollY - begin) / (end - begin)));
  }
  function tick() {
    raf = 0;
    let moving = false;
    items.forEach((it) => {
      const target = progress(it);
      let s = it.shown + (target - it.shown) * 0.2;
      if (Math.abs(target - s) < 0.002) s = target;
      else moving = true;
      if (s !== it.t) {
        it.t = s;
        it.shown = s;
        it.el.style.setProperty('--t', s.toFixed(3));
        it.on?.(s);
      }
    });
    if (moving) raf = requestAnimationFrame(tick);
  }
  const queue = () => { if (!raf) raf = requestAnimationFrame(tick); };
  // começa já com o estado certo para onde a página abriu (sem animar o que está acima da tela)
  requestAnimationFrame(() => {
    measure();
    items.forEach((it) => { it.shown = progress(it); });
    tick();
  });
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', () => { measure(); queue(); });
  new ResizeObserver(() => { measure(); queue(); }).observe(document.body);
}

$('#mini-swatches').innerHTML = MATERIALS.map((m) => `
  <li><button type="button" class="mini" data-id="${m.id}" title="${esc(m.name)}" aria-pressed="false"><span class="chip f-${m.id}" aria-hidden="true"></span><span class="sr">${esc(m.name)}</span></button></li>`).join('');

/* ============================================================ painéis recolhíveis */
// o corpo do painel desliza: a altura (com o respiro) vai de 0 ao tamanho dele, ou volta a 0 antes de sumir
$$('[data-panel] .panel-h button').forEach((b) => b.addEventListener('click', () => {
  const p = b.closest('[data-panel]');
  const body = $('.panel-b', p);
  const open = !p.classList.contains('open');
  b.setAttribute('aria-expanded', String(open));
  body.getAnimations().forEach((a) => a.cancel());
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { p.classList.toggle('open', open); return; }
  p.classList.add('open');
  const cs = getComputedStyle(body);
  const full = { height: `${body.offsetHeight}px`, paddingTop: cs.paddingTop, paddingBottom: cs.paddingBottom, opacity: 1 };
  const shut = { height: '0px', paddingTop: '0px', paddingBottom: '0px', opacity: 0 };
  body.classList.add('is-anim');
  const anim = body.animate(open ? [shut, full] : [full, shut], { duration: 240, easing: 'cubic-bezier(.2, .7, .2, 1)' });
  anim.onfinish = () => { body.classList.remove('is-anim'); if (!open) p.classList.remove('open'); };
  anim.oncancel = () => body.classList.remove('is-anim');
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

/* depois da montagem, a capa também responde à rolagem: ao descer, cada peça sai de lado (para a borda de onde
   veio) quando chega perto do topo da tela; ao subir, volta para o lugar. Usa translate/rotate, que não brigam
   com o efeito de passar o mouse dos ícones (feito com transform). */
let heroScrubOn = false;
function heroScrub() {
  if (heroScrubOn || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  heroScrubOn = true;
  const parts = [];
  const add = (el, side, rot) => { if (el) parts.push({ el, side, rot }); };
  add($('.wl-photo'), 'right', 6);
  add($('.wl-name span'), 'left', -6);
  add($('.wl-name em'), 'left', 5);
  $$('.wl-cta .btn').forEach((b, i) => add(b, i ? 'right' : 'left', i ? 5 : -5));
  $$('#hero-stack li').forEach((li, i) => add(li, i % 2 ? 'right' : 'left', ((i % 3) - 1) * 9));
  function measure() {
    const W = innerWidth;
    parts.forEach((p) => {
      p.el.style.translate = '';
      p.el.style.rotate = '';
      const r = p.el.getBoundingClientRect();
      p.top = r.top + scrollY;
      p.dx = p.side === 'right' ? W - r.left + 60 : -(r.right + 60);
    });
  }
  let raf = 0;
  function apply() {
    raf = 0;
    const H = innerHeight;
    parts.forEach((p) => {
      // começa a sair quando o topo da peça passa de 1/4 da tela, e some de vez 35% de tela depois
      const k = Math.min(1, Math.max(0, (scrollY - (p.top - H * 0.25)) / (H * 0.35)));
      const e = k * k;
      p.el.style.translate = e ? `${(p.dx * e).toFixed(1)}px 0` : '';
      p.el.style.rotate = e ? `${(p.rot * e).toFixed(2)}deg` : '';
    });
  }
  const queue = () => { if (!raf) raf = requestAnimationFrame(apply); };
  measure();
  apply();
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', () => { measure(); queue(); });
}

/* capa montada ao abrir: cada peça (a foto, o nome, cada botão e cada ícone da stack) começa fora da tela e
   quatro cursores do programa a trazem para o lugar com a ferramenta Mover. A barra de status narra o movimento e a caixa Medidas
   mostra a distância de cada arraste. Rolar, clicar ou teclar durante a montagem a conclui na hora. */
{
  const root = document.documentElement;
  if (root.classList.contains('intro') && scrollY > 40) root.classList.toggle('intro', false); // abriu no meio da página
  if (!root.classList.contains('intro')) Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 900))]).then(heroScrub);
  if (root.classList.contains('intro')) {
    const anims = [];
    const cursors = [];
    let done = false;
    const track = (a) => { anims.push(a); return a; };
    const finish = () => {
      if (done) return;
      done = true;
      root.classList.toggle('intro', false);
      anims.forEach((a) => a.cancel());
      cursors.forEach((c) => c.parentNode?.removeChild(c));
      $$('.is-dragging').forEach((el) => el.classList.toggle('is-dragging', false));
      status('Modelo pronto. Role para explorar.');
      ['wheel', 'pointerdown', 'keydown', 'touchstart'].forEach((t) => removeEventListener(t, finish));
      setTimeout(heroScrub, 0); // depois que as peças voltam ao estilo normal
    };
    ['wheel', 'pointerdown', 'keydown', 'touchstart'].forEach((t) => addEventListener(t, finish, { passive: true }));

    const ARROW = '<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M4 2.5v16.8l4.4-4.3 2.8 6.5 2.8-1.2-2.8-6.4h6.2z" fill="COLOR" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    const MOVE = '<svg class="ic-move" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9.3" fill="#fff" stroke="COLOR" stroke-width="1.2"/><path d="M10 4v12M4 10h12M10 4 8.2 5.8M10 4l1.8 1.8M10 16l-1.8-1.8M10 16l1.8-1.8M4 10l1.8-1.8M4 10l1.8 1.8M16 10l-1.8-1.8M16 10l-1.8 1.8" fill="none" stroke="COLOR" stroke-width="1.3" stroke-linecap="round"/></svg>';
    function makeCursor(color, x, y) {
      const c = document.createElement('div');
      c.className = 'intro-cursor';
      c.setAttribute('aria-hidden', 'true');
      c.innerHTML = (ARROW + MOVE).replaceAll('COLOR', color) + `<span class="ic-tag" style="background:${color};opacity:0"></span>`;
      c.style.transform = `translate(${x}px, ${y}px)`;
      c._x = x; c._y = y;
      document.body.append(c);
      cursors.push(c);
      return c;
    }
    const EASE = 'cubic-bezier(.45, 0, .2, 1)';
    const moveTo = (c, x, y, duration) => {
      const a = track(c.animate([{ transform: `translate(${c._x}px, ${c._y}px)` }, { transform: `translate(${x}px, ${y}px)` }], { duration, easing: EASE, fill: 'forwards' }));
      c._x = x; c._y = y;
      return a.finished;
    };
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const fadeIn = (el, delay = 0) => track(el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay, easing: EASE, fill: 'forwards' }));
    const MM = 25.4 / 96;

    // só mede depois das fontes: com a fonte de reserva o layout é outro e as peças "de fora" cairiam dentro da tela
    const start = () => {
    // as peças: cada uma sai de uma borda da tela (dx, dy em px a partir do lugar final) e tem um nome para a etiqueta
    const W = innerWidth;
    const H = innerHeight;
    const pieces = [];
    const piece = (el, label, from) => { if (el) pieces.push({ el, label, from }); };
    const fromRight = (r) => ({ dx: W - r.left + 60, dy: 30, rot: 6 });
    const fromLeft = (r, dy = 0, rot = -6) => ({ dx: -(r.right + 60), dy, rot });
    const fromBottom = (r, dx = 0, rot = 0) => ({ dx, dy: Math.max(H - r.top, 0) + 60, rot });
    piece($('.wl-photo'), 'foto da capa', fromRight);
    piece($('.wl-name span'), 'Renata', (r) => fromLeft(r, -20, -6));
    piece($('.wl-name em'), 'Pires', (r) => fromLeft(r, 40, 5));
    $$('.wl-cta .btn').forEach((b, i) => piece(b, b.textContent.trim(), (r) => fromBottom(r, i ? 70 : -70, i ? 5 : -5)));
    $$('#hero-stack li').forEach((li, i, all) => piece(li, li.getAttribute('title')?.split(' · ')[0] || li.textContent.split(' · ')[0], (r) => fromBottom(r, (i - (all.length - 1) / 2) * 24, ((i % 3) - 1) * 9)));
    // posição final medida com as peças no lugar; depois cada uma vai para fora da tela e aparece
    pieces.forEach((p) => {
      p.rect = p.el.getBoundingClientRect();
      const f = p.from(p.rect);
      p.start = `translate(${f.dx}px, ${f.dy}px) rotate(${f.rot}deg)`;
      p.dist = Math.hypot(f.dx, f.dy);
      p.el.style.transform = p.start;
      p.el.style.opacity = '1';
    });
    const clean = () => pieces.forEach((p) => { p.el.style.transform = ''; p.el.style.opacity = ''; });

    // um arraste: o cursor vai buscar a peça fora da tela (pela borda mais próxima), pega e traz para o lugar
    const clampX = (x) => Math.min(W - 6, Math.max(6, x));
    const clampY = (y) => Math.min(H - 6, Math.max(6, y));
    async function drag(c, p) {
      const r = p.rect;
      const m = new DOMMatrix(p.start);
      // ponto da peça (já fora da tela) mais perto da área visível: é por ali que o cursor a segura
      const gx = clampX(r.left + r.width / 2) + m.e;
      const gy = clampY(r.top + r.height / 2) + m.f;
      await moveTo(c, gx, gy, 420);
      if (done) return;
      const tag = $('.ic-tag', c);
      c.classList.add('is-grab');
      tag.textContent = `Mover · ${p.label}`;
      tag.style.opacity = 1;
      p.el.classList.add('is-dragging');
      status(`Mover: ${p.label}`);
      vcb.textContent = `${(p.dist * MM / 10).toFixed(1).replace('.', ',')} cm`;
      await Promise.all([
        track(p.el.animate([{ transform: p.start }, { transform: 'none' }], { duration: 850, easing: EASE, fill: 'forwards' })).finished,
        moveTo(c, gx - m.e, gy - m.f, 850),
      ]);
      c.classList.toggle('is-grab', false);
      tag.style.opacity = 0;
      p.el.classList.toggle('is-dragging', false);
      p.placed?.();
      await wait(140);
    }

    // quatro cursores, cada um entrando por um canto; as peças são divididas entre eles na ordem
    const crew = [
      makeCursor('#2a6df4', W + 40, H * 0.3),
      makeCursor('#b2603e', -40, H * 0.4),
      makeCursor('#3e8f5a', W * 0.3, H + 40),
      makeCursor('#2a211c', W * 0.7, H + 40),
    ];
    status('Novo modelo: Portfólio.skp');
    fadeIn($('.wl-win > .dlg-h'));
    // o que aparece quando certas peças chegam: a etiqueta com a foto, os textos com o nome, o rótulo com a stack
    const byEl = (sel) => pieces.find((p) => p.el === $(sel));
    const photo = byEl('.wl-photo');
    if (photo) photo.placed = () => fadeIn($('.wl-tag'));
    const pires = byEl('.wl-name em');
    if (pires) pires.placed = () => { fadeIn($('.wl-k')); fadeIn($('.wl-role'), 120); fadeIn($('.wl-lead'), 240); };
    const firstIcon = pieces.find((p) => p.el.matches('#hero-stack li'));
    if (firstIcon) firstIcon.placed = () => fadeIn($('.wl-stack-k'));

    const jobs = crew.map((c, k) => (async () => {
      await wait(k * 220);
      for (let i = k; i < pieces.length; i += crew.length) {
        if (done) return;
        await drag(c, pieces[i]);
      }
      // sai pela borda de onde veio
      await moveTo(c, k === 0 ? W + 40 : k === 1 ? -40 : c._x, k > 1 ? H + 40 : c._y, 550);
    })());
    const end = () => { clean(); finish(); };
    Promise.all(jobs).then(() => setTimeout(end, 300), end);
    ['wheel', 'pointerdown', 'keydown', 'touchstart'].forEach((t) => addEventListener(t, clean, { once: true, passive: true }));
    };
    Promise.race([document.fonts?.ready, wait(900)]).then(() => { if (!done) start(); });
  }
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
    // a escada só escreve na barra de status enquanto aparece na tela (pulando direto para outra seção,
    // ela termina de se desenhar fora da vista e não pode atropelar a mensagem de quem está na tela)
    const r = wrap.getBoundingClientRect();
    const visible = r.bottom > 0 && r.top < innerHeight;
    if (!visible) {
      // nada na barra de status
    } else if (active >= 0) {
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
  // zoom: + e - (o = também, porque no teclado o + é Shift + =); Ctrl + e Ctrl - continuam com o navegador
  else if (e.key === '+' || e.key === '=') api?.zoom(0.8);
  else if (e.key === '-' || e.key === '_') api?.zoom(1.25);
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

