// Sala de estar em 3D, montada aqui mesmo com primitivas (sem modelo externo).
// Dois modos: "sketch" imita a modelagem (faces claras, arestas pretas, céu e chão)
// e "render" imita um render (materiais, sombras e luzes quentes, com refino progressivo).
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SEL_BLUE = 0x2a6df4;

/* ------------------------------------------------------------ texturas de canvas */
const texCache = new Map();
function patternTexture(pattern, color) {
  const key = `${pattern}|${color}`;
  if (texCache.has(key)) return texCache.get(key);
  const S = 256;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = color;
  g.fillRect(0, 0, S, S);
  const rnd = mulberry(key.length * 977);
  if (pattern === 'wood') {
    for (let i = 0; i < 46; i++) {
      const y = rnd() * S;
      g.strokeStyle = `rgba(${rnd() > 0.5 ? '60,35,15' : '255,235,200'},${0.06 + rnd() * 0.12})`;
      g.lineWidth = 1 + rnd() * 3;
      g.beginPath();
      for (let x = 0; x <= S; x += 8) g.lineTo(x, y + Math.sin(x / 40 + i) * 3);
      g.stroke();
    }
    g.fillStyle = 'rgba(40,25,10,.18)';
    for (let i = 1; i < 4; i++) g.fillRect(0, (i * S) / 4, S, 1.5); // juntas das réguas
  } else if (pattern === 'linen') {
    for (let i = 0; i < S; i += 3) {
      g.fillStyle = `rgba(90,70,50,${0.05 + rnd() * 0.08})`;
      g.fillRect(i, 0, 1, S);
      g.fillRect(0, i, S, 1);
    }
  } else if (pattern === 'marble') {
    for (let v = 0; v < 6; v++) {
      g.strokeStyle = `rgba(120,110,105,${0.15 + rnd() * 0.25})`;
      g.lineWidth = 0.6 + rnd() * 1.6;
      g.beginPath();
      let x = rnd() * S, y = 0;
      g.moveTo(x, y);
      while (y < S) { x += (rnd() - 0.5) * 40; y += 12 + rnd() * 20; g.lineTo(x, y); }
      g.stroke();
    }
  } else if (pattern === 'reeded') {
    for (let x = 0; x < S; x += 16) {
      const gr = g.createLinearGradient(x, 0, x + 16, 0);
      gr.addColorStop(0, 'rgba(255,255,255,.55)');
      gr.addColorStop(0.5, 'rgba(255,255,255,.05)');
      gr.addColorStop(1, 'rgba(60,80,75,.22)');
      g.fillStyle = gr;
      g.fillRect(x, 0, 16, S);
    }
  } else if (pattern === 'brushed') {
    for (let i = 0; i < S; i++) {
      g.fillStyle = `rgba(255,240,200,${rnd() * 0.12})`;
      g.fillRect(0, i, S, 1);
    }
  } else {
    for (let i = 0; i < 1600; i++) {
      g.fillStyle = `rgba(${rnd() > 0.5 ? '255,255,255' : '0,0,0'},${rnd() * 0.12})`;
      g.fillRect(rnd() * S, rnd() * S, 2, 2);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  texCache.set(key, t);
  return t;
}
function mulberry(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------ temperatura de cor */
const K_STOPS = [
  [2700, [255, 169, 87]],
  [3000, [255, 190, 126]],
  [3500, [255, 214, 170]],
  [4000, [255, 232, 208]],
];
export function kelvinRgb(k) {
  for (let i = 0; i < K_STOPS.length - 1; i++) {
    const [k0, c0] = K_STOPS[i];
    const [k1, c1] = K_STOPS[i + 1];
    if (k <= k1) {
      const t = (k - k0) / (k1 - k0);
      return c0.map((v, j) => Math.round(v + (c1[j] - v) * t));
    }
  }
  return K_STOPS.at(-1)[1];
}

/* ------------------------------------------------------------ cena */
export function createScene(host, { photo, onHover, onSelect, onProgress, onPaint }) {
  const canvas = document.createElement('canvas');
  canvas.className = 'vp-canvas';
  canvas.setAttribute('aria-label', 'Modelo 3D de uma sala de estar. Arraste para girar.');
  canvas.setAttribute('role', 'img');
  host.prepend(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const DPR = Math.min(devicePixelRatio || 1, 2);
  renderer.setPixelRatio(DPR);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.05, 400);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.zoomToCursor = true; // como no SketchUp: o zoom vai na direção do cursor
  controls.zoomSpeed = 1.2;
  controls.minDistance = 0.6;
  controls.maxDistance = 50; // dá para afastar até ver a sala pequena no terreno
  controls.maxPolarAngle = Math.PI * 0.495;
  // toque: um dedo gira, dois dedos dão zoom (pinça) e deslocam
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
  // o OrbitControls grava touch-action: none no canvas; quem decide é o CSS (rola a página fora da tela cheia)
  canvas.style.touchAction = '';
  // zoom em direção ao cursor só no mouse: na pinça o OrbitControls usa coordenadas da página (com a rolagem),
  // o ponto cai fora do 3D e a pinça vira um deslocamento. No toque, a pinça aproxima o centro da vista.
  canvas.addEventListener('pointerdown', (e) => { controls.zoomToCursor = e.pointerType !== 'touch'; }, { capture: true });

  /* ---- fundo do modo esboço: céu em degradê + chão */
  const skyC = document.createElement('canvas');
  skyC.width = 2; skyC.height = 256;
  const sg = skyC.getContext('2d');
  const grd = sg.createLinearGradient(0, 0, 0, 256);
  grd.addColorStop(0, '#9dbfdf');
  grd.addColorStop(1, '#e6edf1');
  sg.fillStyle = grd; sg.fillRect(0, 0, 2, 256);
  const skyTex = new THREE.CanvasTexture(skyC);
  skyTex.colorSpace = THREE.SRGBColorSpace;
  const renderBg = new THREE.Color('#17110d');

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ color: '#c3c1b1' }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.101;
  scene.add(ground);

  /* ---- eixos (vermelho, verde, azul), com o lado negativo pontilhado */
  const axes = new THREE.Group();
  const O = new THREE.Vector3(-2.65, 0.002, 2);
  const axis = (dir, color) => {
    const pos = new THREE.Line(new THREE.BufferGeometry().setFromPoints([O, O.clone().addScaledVector(dir, 60)]), new THREE.LineBasicMaterial({ color }));
    const neg = new THREE.Line(new THREE.BufferGeometry().setFromPoints([O, O.clone().addScaledVector(dir, -60)]), new THREE.LineDashedMaterial({ color, dashSize: 0.18, gapSize: 0.14 }));
    neg.computeLineDistances();
    axes.add(pos, neg);
  };
  axis(new THREE.Vector3(1, 0, 0), 0xd23a2a);
  axis(new THREE.Vector3(0, 0, -1), 0x3a9a3a);
  axis(new THREE.Vector3(0, 1, 0), 0x2a55d4);
  scene.add(axes);

  /* ---- montagem dos objetos */
  const entities = [];
  const meshes = [];
  const DEFAULT_FACE = '#f6f4ef';

  function entity(name, dims) {
    const g = new THREE.Group();
    g.userData = { name, dims };
    entities.push(g);
    scene.add(g);
    return g;
  }
  function part(group, geo, pos, base, opts = {}) {
    const m = new THREE.Mesh(geo, null);
    m.position.set(...pos);
    if (opts.rot) m.rotation.set(...opts.rot);
    m.castShadow = opts.cast !== false;
    m.receiveShadow = true;
    m.userData = { base, entity: group, noPaint: !!opts.noPaint, special: opts.special, repeat: opts.repeat || [1, 1] };
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 28), new THREE.LineBasicMaterial({ color: 0x1b1b1b }));
    edges.raycast = () => {};
    m.add(edges);
    m.userData.edges = edges;
    group.add(m);
    meshes.push(m);
    return m;
  }
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const M = (color, pattern, rough = 0.8, metal = 0, extra = {}) => ({ color, pattern, rough, metal, ...extra });

  const oak = M('#b5875a', 'wood', 0.55);
  const wall = M('#ece2d6', 'grain', 0.95);
  const accentWall = M('#d9b9a0', 'grain', 0.95);
  const linen = M('#ddd2bf', 'linen', 0.95);
  const brass = M('#b8904f', 'brushed', 0.35, 0.85);
  const marble = M('#f1ede8', 'marble', 0.2);
  const terracotta = M('#b2603e', 'grain', 0.9);
  const sage = M('#8f9c7f', 'grain', 0.85);
  const ink = M('#2b2420', null, 0.6);

  // piso e paredes
  const piso = entity('Piso', '5,00 m × 4,00 m');
  part(piso, box(5, 0.1, 4), [0, -0.05, 0], oak, { repeat: [3, 3], cast: false });
  const paredes = entity('Parede de fundo', '5,15 m × 2,80 m');
  part(paredes, box(5.3, 2.8, 0.15), [-0.075, 1.4, -2.075], accentWall, { cast: false });
  const lateral = entity('Parede lateral', '4,00 m × 2,80 m');
  part(lateral, box(0.15, 2.8, 4), [-2.575, 1.4, 0], wall, { cast: false });

  // tapete
  const tapete = entity('Tapete', '2,60 m × 1,80 m');
  part(tapete, box(2.6, 0.02, 1.8), [0.25, 0.01, -0.45], terracotta, { cast: false });

  // sofá
  const sofa = entity('Sofá', '2,40 m × 0,90 m × 0,82 m');
  part(sofa, box(2.0, 0.24, 0.9), [0.25, 0.2, -1.5], linen);
  part(sofa, box(2.4, 0.52, 0.2), [0.25, 0.56, -1.85], linen);
  part(sofa, box(0.2, 0.58, 0.9), [-0.85, 0.37, -1.5], linen);
  part(sofa, box(0.2, 0.58, 0.9), [1.35, 0.37, -1.5], linen);
  part(sofa, box(0.98, 0.14, 0.66), [-0.25, 0.39, -1.42], linen);
  part(sofa, box(0.98, 0.14, 0.66), [0.75, 0.39, -1.42], linen);
  part(sofa, box(2.0, 0.08, 0.9), [0.25, 0.04, -1.5], ink);

  // mesa de centro
  const mesa = entity('Mesa de centro', 'Ø 0,90 m × 0,42 m');
  part(mesa, new THREE.CylinderGeometry(0.45, 0.45, 0.04, 48), [0.25, 0.4, -0.3], marble);
  part(mesa, new THREE.CylinderGeometry(0.07, 0.1, 0.38, 24), [0.25, 0.19, -0.3], brass);

  // quadro com a foto
  const quadro = entity('Quadro · Renata Pires', '0,62 m × 1,04 m');
  part(quadro, box(0.62, 1.04, 0.04), [0.25, 1.62, -1.98], brass);
  const fotoMesh = part(quadro, new THREE.PlaneGeometry(0.5, 0.889), [0.25, 1.62, -1.959], null, { noPaint: true, special: 'photo', cast: false });
  fotoMesh.userData.edges.visible = false;

  // pendente
  const pendente = entity('Pendente', 'Ø 0,50 m');
  part(pendente, new THREE.CylinderGeometry(0.006, 0.006, 0.78, 6), [0.25, 2.41, -0.3], ink, { noPaint: true, cast: false });
  part(pendente, new THREE.CylinderGeometry(0.05, 0.25, 0.24, 40, 1, true), [0.25, 1.9, -0.3], brass, { cast: false });
  const bulbA = part(pendente, new THREE.SphereGeometry(0.05, 16, 12), [0.25, 1.82, -0.3], null, { noPaint: true, special: 'bulb', cast: false });

  // luminária de piso
  const lumi = entity('Luminária de piso', '1,60 m');
  part(lumi, new THREE.CylinderGeometry(0.16, 0.18, 0.03, 32), [1.85, 0.015, -1.55], brass);
  part(lumi, new THREE.CylinderGeometry(0.012, 0.012, 1.4, 8), [1.85, 0.72, -1.55], brass, { noPaint: true });
  part(lumi, new THREE.CylinderGeometry(0.17, 0.22, 0.26, 36, 1, true), [1.85, 1.5, -1.55], linen, { cast: false });
  const bulbB = part(lumi, new THREE.SphereGeometry(0.04, 16, 12), [1.85, 1.45, -1.55], null, { noPaint: true, special: 'bulb', cast: false });

  // vaso com planta
  const vaso = entity('Vaso com planta', 'Ø 0,40 m × 1,25 m');
  part(vaso, new THREE.CylinderGeometry(0.2, 0.16, 0.42, 24), [-1.95, 0.21, -1.45], terracotta);
  part(vaso, new THREE.IcosahedronGeometry(0.42, 0), [-1.95, 0.85, -1.45], sage, { rot: [0.3, 0.6, 0] });
  part(vaso, new THREE.IcosahedronGeometry(0.26, 0), [-1.85, 1.2, -1.35], sage, { rot: [0.9, 0.1, 0.4] });

  // prateleira e livros na parede lateral
  const prat = entity('Prateleira', '1,40 m');
  part(prat, box(0.26, 0.035, 1.4), [-2.37, 1.45, -0.1], oak);
  const livros = entity('Livros', '');
  const bookC = ['#7a5d4c', '#2f3b3a', '#c9a77c', '#8c4a35', '#e8dfd2'];
  let z = -0.7;
  for (let i = 0; i < 7; i++) {
    const h = 0.2 + ((i * 37) % 9) / 100;
    const w = 0.035 + ((i * 13) % 4) / 100;
    part(livros, box(0.18, h, w), [-2.38, 1.4675 + h / 2, z + w / 2], M(bookC[i % bookC.length], 'grain', 0.8));
    z += w + 0.006;
  }
  part(livros, box(0.18, 0.08, 0.24), [-2.38, 1.5075, 0.3], M('#cdbba4', 'grain', 0.8)); // pilha deitada

  // aparador
  const aparador = entity('Aparador', '1,20 m × 0,40 m × 0,70 m');
  part(aparador, box(0.4, 0.06, 1.2), [-2.25, 0.7, 0.75], oak);
  part(aparador, box(0.36, 0.64, 0.04), [-2.25, 0.34, 0.17], oak);
  part(aparador, box(0.36, 0.64, 0.04), [-2.25, 0.34, 1.33], oak);
  part(aparador, new THREE.CylinderGeometry(0.07, 0.05, 0.22, 20), [-2.25, 0.84, 1.05], marble);

  /* ---- foto */
  const photoTex = new THREE.TextureLoader().load(photo, () => { dirty = true; restartProgressive(); });
  photoTex.colorSpace = THREE.SRGBColorSpace;

  /* ---- luzes */
  const sketchAmb = new THREE.HemisphereLight(0xffffff, 0xb9b6a8, 2.0);
  const sketchSun = new THREE.DirectionalLight(0xffffff, 1.5);
  sketchSun.position.set(4, 7, 5);
  scene.add(sketchAmb, sketchSun);

  const renderHemi = new THREE.HemisphereLight(0xffe9d2, 0x20160f, 0.35);
  const pendantLight = new THREE.PointLight(0xffbe7e, 9, 0, 2);
  pendantLight.position.set(0.25, 1.78, -0.3);
  pendantLight.castShadow = true;
  pendantLight.shadow.mapSize.set(1024, 1024);
  pendantLight.shadow.bias = -0.002;
  const floorLight = new THREE.PointLight(0xffbe7e, 5, 0, 2);
  floorLight.position.set(1.85, 1.42, -1.55);
  floorLight.castShadow = true;
  floorLight.shadow.mapSize.set(512, 512);
  floorLight.shadow.bias = -0.002;
  const spot = new THREE.SpotLight(0xffbe7e, 30, 0, 0.42, 0.7, 2);
  spot.position.set(0.25, 2.78, -1.1);
  spot.target.position.set(0.25, 1.55, -2);
  spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024);
  spot.shadow.bias = -0.0015;
  const renderLights = [renderHemi, pendantLight, floorLight, spot, spot.target];
  scene.add(...renderLights);

  const LIGHTS = { pendente: [pendantLight, bulbA], piso: [floorLight, bulbB], destaque: [spot] };
  const lightOn = { pendente: true, piso: true, destaque: true };
  let kelvin = 3000;
  let dimmer = 1;
  const BASE_INT = new Map([[pendantLight, 9], [floorLight, 5], [spot, 30]]);

  /* ---- estado */
  let mode = 'sketch';
  let tool = 'select';
  let paint = null;
  let hovered = null;
  let selected = quadro;
  let dirty = true;
  let running = true;

  const selBox = new THREE.Box3Helper(new THREE.Box3(), SEL_BLUE);
  scene.add(selBox);

  /* ---- materiais */
  function makeMat(mesh) {
    const { base, special, repeat } = mesh.userData;
    const p = mesh.userData.paint || base;
    if (special === 'photo') {
      return mode === 'sketch'
        ? new THREE.MeshBasicMaterial({ map: photoTex })
        : new THREE.MeshStandardMaterial({ map: photoTex, roughness: 0.45 });
    }
    if (special === 'bulb') {
      const [r, g, b] = kelvinRgb(kelvin);
      return new THREE.MeshBasicMaterial({ color: new THREE.Color(`rgb(${r},${g},${b})`) });
    }
    let map = null;
    if (p.pattern && (mode === 'render' || mesh.userData.paint)) {
      map = patternTexture(p.pattern, p.color).clone();
      map.repeat.set(...repeat);
      map.needsUpdate = true;
    }
    if (mode === 'sketch') {
      const painted = !!mesh.userData.paint;
      return new THREE.MeshLambertMaterial({ color: painted ? (map ? '#ffffff' : p.color) : DEFAULT_FACE, map: painted ? map : null, side: THREE.DoubleSide });
    }
    return new THREE.MeshStandardMaterial({
      color: map ? '#ffffff' : p.color, map, roughness: p.rough ?? 0.8, metalness: p.metal ?? 0, side: THREE.DoubleSide,
    });
  }
  function refreshMaterials(list = meshes) {
    for (const m of list) {
      if (m.material) { m.material.map && m.material.map !== photoTex && m.material.map.dispose(); m.material.dispose(); }
      m.material = makeMat(m);
    }
    dirty = true;
  }

  function applyLights() {
    const [r, g, b] = kelvinRgb(kelvin);
    const col = new THREE.Color(`rgb(${r},${g},${b})`);
    for (const [key, [light, bulb]] of Object.entries(LIGHTS)) {
      light.color.copy(col);
      light.intensity = lightOn[key] ? BASE_INT.get(light) * dimmer : 0;
      if (bulb) { bulb.visible = lightOn[key]; bulb.material?.color?.copy(col); }
    }
    dirty = true;
    restartProgressive();
  }

  function setMode(next) {
    mode = next;
    const sk = mode === 'sketch';
    scene.background = sk ? skyTex : renderBg;
    ground.visible = sk;
    axes.visible = sk;
    sketchAmb.visible = sketchSun.visible = sk;
    renderLights.forEach((l) => (l.visible = !sk));
    for (const m of meshes) m.userData.edges.visible = sk && m.userData.special !== 'photo';
    renderer.toneMapping = sk ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    selBox.visible = sk && !!selected;
    refreshMaterials();
    applyLights();
    setHover(null);
    startProgressive();
  }

  /* ---- refino progressivo do render
     Só na entrada do modo Render. Depois disso, girar, mudar luz ou pintar
     redesenha direto em resolução cheia, sem borrar. */
  const STEPS = [0.14, 0.22, 0.34, 0.5, 0.7, 0.85, 1];
  let prog = { i: STEPS.length, t: 0 };
  function startProgressive() {
    if (mode !== 'render' || REDUCE) return;
    prog = { i: 0, t: 0 };
    dirty = true;
  }
  function finishProgressive() {
    if (prog.i >= STEPS.length) return;
    prog.i = STEPS.length;
    renderer.setPixelRatio(DPR);
    renderer.setSize(W, H, false);
    onProgress?.(STEPS.length, STEPS.length);
  }
  function restartProgressive() {
    // interação: termina o refino na hora e redesenha nítido
    finishProgressive();
    dirty = true;
  }

  /* ---- câmera e cenas */
  const SCENES = {
    ambiente: { pos: [4.4, 3.0, 4.6], target: [0, 0.95, -0.6] },
    retrato: { pos: [0.25, 1.62, 0.55], target: [0.25, 1.62, -2] },
    planta: { pos: [0.01, 9.5, 0.6], target: [0, 0, -0.1] },
    estar: { pos: [-1.6, 1.25, 1.6], target: [0.5, 0.7, -1.2] },
  };
  let tween = null;
  function goScene(name, instant = false) {
    const s = SCENES[name];
    if (!s) return;
    const to = { pos: new THREE.Vector3(...s.pos), target: new THREE.Vector3(...s.target) };
    if (instant || REDUCE) {
      camera.position.copy(to.pos);
      controls.target.copy(to.target);
      controls.update();
      dirty = true;
      restartProgressive();
      return;
    }
    tween = { from: { pos: camera.position.clone(), target: controls.target.clone() }, to, t0: performance.now(), dur: 950 };
  }
  function zoom(f) {
    const off = camera.position.clone().sub(controls.target);
    const d = THREE.MathUtils.clamp(off.length() * f, controls.minDistance, controls.maxDistance);
    camera.position.copy(controls.target).add(off.setLength(d));
    controls.update();
    dirty = true;
    restartProgressive();
  }

  /* ---- ferramentas */
  function setTool(t) {
    tool = t;
    controls.mouseButtons.LEFT = t === 'pan' ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE;
    controls.touches.ONE = t === 'pan' ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE;
    canvas.dataset.tool = t;
  }
  function setPaint(p) { paint = p; }

  /* ---- interação: hover, seleção e pintura */
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function pick(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(meshes, false)[0];
    return hit ? hit.object : null;
  }
  function setHover(mesh) {
    const ent = mesh ? mesh.userData.entity : null;
    if (ent === hovered) return;
    if (hovered) hovered.traverse((o) => o.userData.edges && o.userData.edges.material.color.set(0x1b1b1b));
    hovered = ent;
    if (hovered && mode === 'sketch') hovered.traverse((o) => o.userData.edges && o.userData.edges.material.color.set(SEL_BLUE));
    canvas.style.cursor = '';
    onHover?.(hovered ? { name: hovered.userData.name, dims: hovered.userData.dims } : null);
    dirty = true;
  }
  function select(ent) {
    selected = ent;
    if (ent) selBox.box.setFromObject(ent);
    selBox.visible = !!ent && mode === 'sketch';
    onSelect?.(ent ? { name: ent.userData.name, dims: ent.userData.dims } : null);
    dirty = true;
  }

  // um toque só conta como clique se nenhum outro dedo entrou no gesto (fim de uma pinça não seleciona nada)
  let down = null;
  let lastTap = null;
  const fingers = new Set();
  canvas.addEventListener('pointerdown', (e) => {
    if (e.isPrimary) fingers.clear(); // gesto novo
    fingers.add(e.pointerId);
    down = fingers.size === 1 ? { x: e.clientX, y: e.clientY } : null;
  });
  const lift = (e) => { fingers.delete(e.pointerId); };
  canvas.addEventListener('pointercancel', (e) => { lift(e); down = null; });
  // toque duplo (ou duplo clique) enquadra a sala de novo
  canvas.addEventListener('dblclick', () => host.dispatchEvent(new CustomEvent('frame')));
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    if (e.buttons) return;
    setHover(pick(e));
  });
  canvas.addEventListener('pointerleave', () => setHover(null));
  canvas.addEventListener('pointerup', (e) => {
    lift(e);
    if (!down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y) > (e.pointerType === 'touch' ? 12 : 6);
    down = null;
    if (moved) return;
    if (e.pointerType === 'touch') {
      const now = performance.now();
      if (lastTap && now - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 36) {
        lastTap = null;
        host.dispatchEvent(new CustomEvent('frame'));
        return;
      }
      lastTap = { t: now, x: e.clientX, y: e.clientY };
    }
    const mesh = pick(e);
    if (tool === 'paint' && paint && mesh && !mesh.userData.noPaint) {
      const ent = mesh.userData.entity;
      const list = [];
      ent.traverse((o) => { if (o.isMesh && !o.userData.noPaint) { o.userData.paint = paint; list.push(o); } });
      refreshMaterials(list);
      restartProgressive();
      onPaint?.({ name: ent.userData.name, material: paint.name });
      return;
    }
    if (tool === 'select') select(mesh ? mesh.userData.entity : null);
  });

controls.addEventListener('change', () => { if (!tween) finishProgressive(); dirty = true; });

  /* ---- tamanho */
  let W = 1, H = 1;
  function resize() {
    W = Math.max(1, host.clientWidth);
    H = Math.max(1, host.clientHeight);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    finishProgressive();
    renderer.setSize(W, H, false);
    // mudar o tamanho apaga o canvas; redesenha na hora, senão o quadro vazio aparece (pisca ao animar o painel)
    if (running) {
      controls.update();
      renderer.render(scene, camera);
      dirty = false;
      onFrame?.(projectAnchor());
    } else {
      dirty = true;
    }
  }
  new ResizeObserver(resize).observe(host);

  /* ---- etiqueta com linha de chamada (texto do SketchUp) */
  const anchor = new THREE.Vector3(0.56, 2.1, -1.95);
  const tmp = new THREE.Vector3();
  function projectAnchor() {
    tmp.copy(anchor).project(camera);
    const visible = tmp.z < 1 && Math.abs(tmp.x) < 1.1 && Math.abs(tmp.y) < 1.1;
    return { x: (tmp.x * 0.5 + 0.5) * W, y: (-tmp.y * 0.5 + 0.5) * H, visible };
  }

  /* ---- laço */
  let onFrame = null;
  function loop(now) {
    requestAnimationFrame(loop);
    if (!running) return;
    if (tween) {
      const k = Math.min(1, (now - tween.t0) / tween.dur);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      camera.position.lerpVectors(tween.from.pos, tween.to.pos, e);
      controls.target.lerpVectors(tween.from.target, tween.to.target, e);
      dirty = true;
      if (k >= 1) { tween = null; restartProgressive(); }
    }
    if (controls.update()) dirty = true;

    if (mode === 'render' && prog.i < STEPS.length) {
      if (now - prog.t > 110) {
        renderer.setPixelRatio(DPR * STEPS[prog.i]);
        renderer.setSize(W, H, false);
        onProgress?.(prog.i + 1, STEPS.length);
        prog.i++;
        prog.t = now;
        dirty = true;
      }
    } else if (mode === 'sketch' && renderer.getPixelRatio() !== DPR) {
      renderer.setPixelRatio(DPR);
      renderer.setSize(W, H, false);
      dirty = true;
    }

    if (dirty) {
      renderer.render(scene, camera);
      dirty = false;
      onFrame?.(projectAnchor());
    }
  }

  setTool('select');
  setMode('sketch');
  goScene('ambiente', true);
  resize();
  select(quadro);
  requestAnimationFrame(loop);

  // pausa quando o viewport sai da tela
  new IntersectionObserver(([en]) => { running = en.isIntersecting; if (running) dirty = true; }).observe(host);

  return {
    setMode, setTool, setPaint, goScene, zoom,
    setKelvin(k) { kelvin = +k; applyLights(); refreshMaterials(meshes.filter((m) => m.userData.special === 'bulb')); },
    setDimmer(v) { dimmer = +v; applyLights(); },
    setLight(key, on) { lightOn[key] = on; applyLights(); },
    onFrame(fn) { onFrame = fn; dirty = true; },
    clearPaint() { const list = meshes.filter((m) => m.userData.paint); list.forEach((m) => (m.userData.paint = null)); refreshMaterials(list); restartProgressive(); },
    saveImage() {
      const prev = renderer.getPixelRatio();
      renderer.setPixelRatio(DPR);
      renderer.setSize(W, H, false);
      renderer.render(scene, camera);
      const url = canvas.toDataURL('image/png');
      renderer.setPixelRatio(prev);
      renderer.setSize(W, H, false);
      dirty = true;
      return url;
    },
    get mode() { return mode; },
  };
}
