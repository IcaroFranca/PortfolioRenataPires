import '@fontsource-variable/fraunces';
import '@fontsource-variable/manrope';
import './style.css';
import { inject } from '@vercel/analytics';
import { AREAS, TIMELINE, FORMACAO, SWATCHES, CONTACT } from './data.js';

inject();

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ------------------------------------------------------------ ícones */
const ICONS = {
  cube: '<path d="M24 6 40 15v18L24 42 8 33V15z"/><path d="M8 15l16 9 16-9M24 24v18"/>',
  bulb: '<path d="M24 4v6M14 10l3 4M34 10l-3 4"/><path d="M16 18h16l-3 12H19z"/><path d="M20 30v6h8v-6M21 40h6"/>',
  ruler: '<path d="M6 34 34 6l8 8-28 28z"/><path d="M14 26l3 3M18 22l4 4M22 18l3 3M26 14l4 4M30 10l3 3"/>',
};
const icon = (k) => `<svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ICONS[k]}</svg>`;

/* ------------------------------------------------------------ conteúdo */
$('#cards').innerHTML = AREAS.map((a) => `
  <article class="card" data-area="${a.id}">
    <div class="card-top"><span class="card-n">${a.n}</span>${icon(a.icon)}</div>
    <h3>${esc(a.title)}</h3>
    <p class="card-tool">${esc(a.tool)}</p>
    <p>${esc(a.text)}</p>
  </article>`).join('');

$('#timeline').innerHTML = TIMELINE.map((t) => `
  <li class="tl${t.current ? ' is-current' : ''}">
    <p class="tl-period">${esc(t.period)}${t.current ? '<span class="now">atual</span>' : ''}</p>
    <div class="tl-body">
      <h3>${esc(t.role)}</h3>
      <p class="tl-org">${esc(t.org)}</p>
      <p>${esc(t.text)}</p>
    </div>
  </li>`).join('');

$('#formacao').innerHTML = FORMACAO.map((f) => `<li><span>${esc(f.title)}</span><em>${esc(f.note)}</em></li>`).join('');

$('#swatches').innerHTML = SWATCHES.map((s, i) => `
  <li class="sw">
    <button class="sw-inner" type="button" aria-pressed="false" aria-label="${esc(s.name)}: ${esc(s.back)}">
      <span class="sw-face sw-front">
        <span class="sw-chip f-${s.finish}" aria-hidden="true"></span>
        <span class="sw-meta"><b>${esc(s.name)}</b><small>${esc(s.material)}</small></span>
        <span class="sw-ref" aria-hidden="true">REF. ${String(i + 1).padStart(2, '0')}</span>
      </span>
      <span class="sw-face sw-back" aria-hidden="true">
        <small>${esc(s.kind)}</small>
        <span>${esc(s.back)}</span>
      </span>
    </button>
  </li>`).join('');

$('#contato-list').innerHTML = CONTACT.map((c) => {
  const v = c.href ? `<a href="${esc(c.href)}">${esc(c.v)}<span aria-hidden="true"> ↗</span></a>` : `<span>${esc(c.v)}</span>`;
  return `<li><span class="ck">${esc(c.k)}</span>${v}</li>`;
}).join('');

// virar amostras no toque/clique (no hover o CSS já vira)
$('#swatches').addEventListener('click', (e) => {
  const b = e.target.closest('.sw-inner');
  if (!b) return;
  b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
});

/* ------------------------------------------------------------ cena: luz */
const room = $('#room');
const sw = $('#switch');
const kelvin = $('#kelvin');
const kOut = $('#kelvin-out');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 2700 K → âmbar, 4000 K → branco neutro (aproximação para tela)
const K_STOPS = [
  [2700, [255, 169, 87]],
  [3000, [255, 190, 126]],
  [3500, [255, 214, 170]],
  [4000, [255, 232, 208]],
];
function kToRgb(k) {
  for (let i = 0; i < K_STOPS.length - 1; i++) {
    const [k0, c0] = K_STOPS[i];
    const [k1, c1] = K_STOPS[i + 1];
    if (k <= k1) {
      const t = (k - k0) / (k1 - k0);
      return c0.map((v, j) => Math.round(v + (c1[j] - v) * t));
    }
  }
  return K_STOPS[K_STOPS.length - 1][1];
}
function setKelvin(k) {
  const [r, g, b] = kToRgb(+k);
  document.documentElement.style.setProperty('--light', `${r} ${g} ${b}`);
  kOut.textContent = `${k} K`;
}
kelvin.addEventListener('input', () => setKelvin(kelvin.value));
setKelvin(kelvin.value);

function setLit(on) {
  document.body.classList.toggle('lit', on);
  sw.setAttribute('aria-pressed', String(on));
  $('.switch-label', sw).textContent = on ? 'Apagar a luz' : 'Acender a luz';
}
sw.addEventListener('click', () => setLit(!document.body.classList.contains('lit')));

// facho de luz segue o cursor (ou o dedo)
let target = { x: 0.7, y: 0.45 };
let cur = { ...target };
let raf = 0;
function apply() {
  room.style.setProperty('--lx', `${(cur.x * 100).toFixed(2)}%`);
  room.style.setProperty('--ly', `${(cur.y * 100).toFixed(2)}%`);
}
function tick() {
  cur.x += (target.x - cur.x) * 0.14;
  cur.y += (target.y - cur.y) * 0.14;
  apply();
  if (Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.0005) raf = requestAnimationFrame(tick);
  else raf = 0;
}
function aim(e) {
  const r = room.getBoundingClientRect();
  target = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
  room.classList.add('touched');
  if (reduce) { cur = { ...target }; apply(); return; }
  if (!raf) raf = requestAnimationFrame(tick);
}
room.addEventListener('pointermove', aim);
room.addEventListener('pointerdown', aim);

// começa com o facho na foto
function centerOnPhoto() {
  const r = room.getBoundingClientRect();
  const p = $('.arch', room).getBoundingClientRect();
  target = cur = { x: (p.left + p.width / 2 - r.left) / r.width, y: (p.top + p.height * 0.35 - r.top) / r.height };
  apply();
}
centerOnPhoto();
addEventListener('resize', () => { if (!room.classList.contains('touched')) centerOnPhoto(); });

/* ------------------------------------------------------------ revelar ao rolar */
const io = new IntersectionObserver((entries) => {
  for (const en of entries) if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
}, { rootMargin: '0px 0px -10% 0px' });
document.querySelectorAll('.sec-head, .card, .tl, .sw, .sobre-grid, .formacao, .contato-card').forEach((el) => io.observe(el));

// header ganha fundo depois da cena
const top = $('.top');
new IntersectionObserver(([en]) => top.classList.toggle('solid', !en.isIntersecting), { rootMargin: '-64px 0px 0px 0px' }).observe(room);
