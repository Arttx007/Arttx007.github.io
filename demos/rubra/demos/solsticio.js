/* Solstício: tour cinematográfico — fachada, andar, unidade, interiores e rooftop */
import { THREE, $, $$, stage, mat, box, disc, group, trees, furn, openWa, seeded, mobile, reduce } from './lib.js';
import { apartmentPlan, rooms, route } from './planta.js';

export const brand = { title: 'Solstício', theme: 'solsticio' };

const FLOORS = 9, FH = 3.4, W = 42, D = 22;
const UNITS = [
  { n: 1, x: -11.2, z: 5.5, area: 118, plan: '2 suítes', rot: 0, mirror: false },
  { n: 2, x: 11.2, z: 5.5, area: 118, plan: '2 suítes', rot: 0, mirror: true },
  { n: 3, x: -11.2, z: -5.5, area: 132, plan: '3 quartos', rot: Math.PI, mirror: true },
  { n: 4, x: 11.2, z: -5.5, area: 132, plan: '3 quartos', rot: Math.PI, mirror: false }
];
const ROOF = [
  ['Piscina', 5, 5], ['Spa', -16, -6], ['Fitness', -13, 5], ['Lounge', -2, -3], ['Espaço gourmet', 15, -5]
];

/* céu de fim de tarde com serra e luzes da cidade */
function skyTexture(w, h, horizon) {
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, h * horizon);
  [['#101b3a', 0], ['#33406a', .45], ['#9a6a7c', .78], ['#e9a06a', .93], ['#ffd29a', 1]].forEach(([col, at]) => sky.addColorStop(at, col));
  g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const rnd = seeded(91);
  for (const [color, base, amp] of [['#4a4468', horizon - .05, .09], ['#2b2c48', horizon, .06]]) {
    g.fillStyle = color; g.beginPath(); g.moveTo(0, h);
    for (let x = 0; x <= w; x += w / 40) g.lineTo(x, h * (base - amp * (.4 + .6 * Math.abs(Math.sin(x * .006 + base * 9) + rnd() * .3 - .15))));
    g.lineTo(w, h); g.fill();
  }
  g.fillStyle = '#15162a'; g.fillRect(0, h * (horizon + .02), w, h);
  for (let i = 0; i < 700; i++) {
    g.fillStyle = rnd() < .7 ? 'rgba(255,196,120,.8)' : 'rgba(190,215,255,.7)';
    g.fillRect(rnd() * w, h * (horizon - .01 + rnd() * rnd() * .2), 2, 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function start(root) {
  const st = stage(root, { sky: '#2b2c48', shadowSize: 60, exposure: 1.35, env: .55, hemi: 1.15, aoRadius: .9, minDistance: .01, maxDistance: 400, fov: 36, fogNear: 220, fogFar: 700, bloom: .28 });
  const { scene, camera, controls } = st;
  const sky = skyTexture(1600, 900, .66);
  sky.mapping = THREE.UVMapping;
  scene.background = sky;
  st.hemi.color.set('#9fb0e8'); st.hemi.groundColor.set('#5a4438');
  st.sun.position.set(-90, 60, 110); st.sun.color.set('#ffb682'); st.sun.intensity = 1.7;

  const rnd = seeded(63);
  const stone = mat('#e8ddcc'), wood = mat('#8a5a36', { roughness: .6 }), dark = mat('#2c241f');
  const glass = new THREE.MeshStandardMaterial({ color: '#8fb4c9', transparent: true, opacity: .2, roughness: .04, metalness: .8 });
  const glow = [1.15, .75, .4, .12].map((e) => new THREE.MeshStandardMaterial({ color: '#5a3d28', emissive: '#ffae62', emissiveIntensity: e }));
  const lamp = new THREE.MeshStandardMaterial({ color: '#fff0d0', emissive: '#ffd08a', emissiveIntensity: 2.2 });

  /* terreno, jardim e vizinhos */
  box(scene, 400, .3, 260, '#2a2a30', 0, -.6, -40, false);
  box(scene, 76, .5, 46, '#3b4a32', 0, -.5, 4, false);
  box(scene, 30, .2, 7, mat('#1d6d86', { roughness: .04, metalness: .6, surface: 'water' }), 0, 0, 21, false);
  for (let x = -14; x <= 14; x += 4) box(scene, .25, .3, .25, lamp, x, 0, 25.4, false);
  const palms = [];
  for (const x of [-33, -28, -24, -19, 19, 24, 28, 33]) palms.push({ x: x + rnd() * 2, z: 15 + rnd() * 9, s: .7 + rnd() * .5, palm: true });
  for (let i = 0; i < 60; i++) { const x = -37 + rnd() * 74; if (Math.abs(x) > 23) palms.push({ x, z: -16 + rnd() * 40, s: .8 + rnd() * .6 }); }
  trees(scene, palms, ['#2f4a30', '#3d5a34', '#27402c']);
  for (let i = 0; i < 46; i++) {
    const side = i % 2 ? 1 : -1, w = 7 + rnd() * 8, h = 3 + rnd() * (i % 9 ? 8 : 20);
    const x = side * (44 + rnd() * 70), z = -70 + rnd() * 75;
    box(scene, w, h, w * .8, '#4a4552', x, -.4, z);
    for (let y = 1.4; y < h - 1; y += 2.6) for (let k = -w / 2 + 1; k < w / 2 - 1; k += 2) if (rnd() < .3) box(scene, 1, .9, .1, glow[1], x + k, y, z + w * .4 + .03, false);
  }

  /* torre */
  const floors = [], bands = [];
  const lobby = group(scene);
  box(lobby, W - 2, 4.2, D - 3, glow[2], 0, 0, -.5, false);
  box(lobby, W - 1.6, 4.2, .15, glass, 0, 0, D / 2 - 1.6, false);
  for (let x = -W / 2 + 2; x <= W / 2 - 2; x += 5.4) box(lobby, .45, 4.2, .6, wood, x, 0, D / 2 - 1.5);
  box(lobby, W + 5, .5, D + 4, stone, 0, 4.2);
  const BASE = 4.7;
  for (let f = 1; f <= FLOORS; f++) {
    const y = BASE + (f - 1) * FH;
    const level = group(scene, 0, y, 0);
    const shell = group(level);
    box(shell, W + 3.4, .42, D + 3, stone, 0, FH - .42);                 // laje de cima: some quando o andar abre
    box(shell, W + 3.2, .08, D + 2.8, wood, 0, FH - .5, 0, false);        // forro de madeira
    for (const s of [-1, 1]) {
      for (let i = 0; i < 8; i++) {                                       // luz de cada ambiente
        const bx = -W / 2 + (i + .5) * (W / 8);
        box(shell, W / 8 - .25, FH - .65, .15, glow[Math.floor(rnd() * 4)], bx, .1, s * (D / 2 - 2.6), false);
        box(shell, 1.1 + rnd(), .8, .6, dark, bx + (rnd() - .5) * 2, .1, s * (D / 2 - 1.9), false);
      }
      box(shell, W - .4, FH - .55, .08, glass, 0, 0, s * (D / 2 - 1.2), false);
      for (let x = -W / 2; x <= W / 2; x += W / 8) box(shell, .09, FH - .5, .14, dark, x, 0, s * (D / 2 - 1.2));
      box(shell, W + 3, .95, .05, glass, 0, 0, s * (D / 2 + 1.3), false);  // guarda-corpo
      box(shell, W + 3.05, .07, .12, dark, 0, .95, s * (D / 2 + 1.3), false);
    }
    for (const x of [-W / 2, -W / 4 - 1.5, W / 4 + 1.5, W / 2]) box(shell, .7, FH - .4, D - 1.6, wood, x, 0, 0);
    const band = box(level, W + 3.6, FH - .45, .1, new THREE.MeshBasicMaterial({ color: '#ffd48a', transparent: true, opacity: 0, depthWrite: false }), 0, 0, D / 2 + 1.65, false);
    band.userData.floor = f;
    bands.push(band);
    floors.push({ f, y, level, shell, inside: null, free: UNITS.map(() => rnd() < .68) });
  }

  /* rooftop */
  const roofY = BASE + FLOORS * FH;
  const roof = group(scene, 0, roofY, 0);
  box(roof, W + 3.4, .3, D + 3, '#c9b193', 0, 0);
  for (const s of [-1, 1]) { box(roof, W + 3.4, 1.1, .08, glass, 0, .3, s * (D / 2 + 1.4), false); box(roof, .08, 1.1, D + 2.8, glass, s * (W / 2 + 1.6), .3, 0, false); }
  box(roof, 6, 3.4, 6, '#d9cdbb', 0, .3, -7);
  box(roof, 13, .45, 6.4, '#efe8da', 5, .3, 5);
  box(roof, 12, .5, 5.4, mat('#27b6cf', { roughness: .03, metalness: .35, emissive: '#0d7f9a', emissiveIntensity: .3, surface: 'water' }), 5, .32, 5, false);
  for (let i = 0; i < 5; i++) box(roof, .9, .35, 2.2, '#f4f1ea', -.5 + i * 2.7, .3, 10.4);
  disc(roof, 2.6, .8, '#8a5a36', -16, .3, -6); disc(roof, 2.1, .85, mat('#4cc6da', { roughness: .05, emissive: '#0d7f9a', emissiveIntensity: .3, surface: 'water' }), -16, .32, -6);
  box(roof, 10, .12, 8, '#4a4b52', -13, .3, 5);
  for (let i = 0; i < 4; i++) { box(roof, .8, .35, 1.8, '#22252a', -16.5 + i * 2.3, .42, 3.6); box(roof, .1, 1.1, .1, '#c9ced3', -16.5 + i * 2.3, .42, 2.8); box(roof, .9, .1, .1, '#c9ced3', -16.5 + i * 2.3, 1.5, 2.8); disc(roof, .35, .2, '#a5122f', -16.5 + i * 2.3, .42, 7); }
  furn.rug(group(roof, 0, .31, 0), -3, -3, 7, 6, '#b9a58a');
  const lounge = group(roof, 0, .3, 0);
  furn.sofa(lounge, -3, -5.4, 0, '#e9e1d3'); furn.sofa(lounge, -5.6, -3, Math.PI / 2, '#e9e1d3'); furn.coffee(lounge, -3, -3);
  const gourmet = group(roof, 15, .3, -5);
  furn.kitchen(gourmet, -1, -3, 4); furn.dining(gourmet, -2.4, 1); furn.dining(gourmet, 1.8, 1);
  for (const [x, z] of [[-4.5, -3.6], [4.5, -3.6], [-4.5, 3], [4.5, 3]]) box(gourmet, .2, 3, .2, wood, x, 0, z);
  for (let x = -4.5; x <= 4.5; x += .9) box(gourmet, .18, .15, 7, wood, x, 3, -.3);
  const greenery = [];
  for (let x = -20; x <= 20; x += 3.6) greenery.push({ x, z: -11, s: .55, y: .3 });
  for (const [x, z] of [[-20, 10], [20, 10], [-8, 10], [13, 5]]) greenery.push({ x, z, s: .45, y: .3, palm: true });
  trees(roof, greenery, ['#3f6a3a', '#54804a']);
  for (let x = -18; x <= 18; x += 6) box(roof, .18, .35, .18, lamp, x, .3, 11.8, false);

  /* planta mobiliada de um andar, criada quando pedida */
  function buildInside(rec) {
    rec.inside = group(rec.level, 0, .1, 0);
    box(rec.inside, W, .12, D, '#8d857a', 0, -.14);
    box(rec.inside, 4.2, 1.6, 8, '#3a352f', 0, 0, 0);
    for (let i = 0; i < 9; i++) box(rec.inside, 1.7, .12, .55, '#cfc6b8', .8, 1.6, -3.2 + i * .75);
    rec.units = UNITS.map((u) => {
      const g = group(rec.inside, u.x, 0, u.z);
      g.rotation.y = u.rot;
      apartmentPlan(g, { mirror: u.mirror, suites: u.plan === '2 suítes', height: 1.4 });
      const shade = box(g, 18.4, .05, 11.6, new THREE.MeshBasicMaterial({ color: '#0c0809', transparent: true, opacity: 0, depthWrite: false }), 0, 2.4, .65, false);
      shade.userData.unit = u.n;
      return shade;
    });
  }

  /* interiores: um cômodo por vez, longe da torre */
  const roomSet = group(scene, 600, 0, 0);
  roomSet.visible = false;
  const panorama = new THREE.Mesh(new THREE.CylinderGeometry(26, 26, 30, 40, 1, true), new THREE.MeshBasicMaterial({ map: skyTexture(2048, 640, .62), side: THREE.BackSide, fog: false }));
  panorama.position.y = 3; roomSet.add(panorama);
  /* o apartamento por dentro, montado uma vez por tipo de planta */
  const homes = new Map();
  const homeLight = new THREE.PointLight('#ffd2a0', 8, 11, 1.8);
  roomSet.add(homeLight);
  function homeOf(u) {
    const key = `${u.mirror}-${u.plan}`;
    if (!homes.has(key)) {
      const g = group(roomSet);
      apartmentPlan(g, { mirror: u.mirror, suites: u.plan === '2 suítes', ceiling: true });
      homes.set(key, g);
    }
    homes.forEach((g, k) => { g.visible = k === key; });
  }

  /* interface */
  const ui = root.appendChild(Object.assign(document.createElement('div'), { className: 'ui' }));
  ui.innerHTML = `
    <header class="top">
      <div class="brandline"><small>LANÇAMENTO</small><b>SOLSTÍCIO</b></div>
      <nav class="crumbs" id="crumbs"></nav>
      <button class="cta" id="talk">Falar com consultor</button>
    </header>
    <aside class="floorlist" id="list"><h4>Andares</h4>
      <button data-roof><b>Rooftop</b><span>lazer</span></button>
      ${[...floors].reverse().map((r) => `<button data-floor="${r.f}"><b>${r.f}º andar</b><span>${r.free.filter(Boolean).length} disp.</span></button>`).join('')}
    </aside>
    <div class="headline" id="head"></div>
    <div class="stepper bottom" id="stepper" hidden><button data-step="-1" aria-label="Andar abaixo">⌄</button><b></b><button data-step="1" aria-label="Andar acima">⌃</button></div>
    <div class="roomtabs" id="rooms" hidden></div>
    <button class="skip" id="skip" hidden>PULAR ›</button>
    <p class="disclaimer">Imagens ilustrativas · projeto fictício · demonstração Rubra</p>
    <div class="fade" id="fade"></div>
    <div class="tip" id="tip" hidden></div>`;

  let nav = 0, room = 'Sala', view = 'facade', floor = 0, unit = 0, pins = [], dest = null, skipTimer = 0;
  const dropPins = () => { walking = null; controls.enabled = true; pins.forEach((p) => p.remove()); pins = []; };
  const clearPins = () => { nav++; dropPins(); };

  const roomList = (n) => rooms(UNITS[n - 1].plan === '2 suítes');
  const eyeAt = ([x, z], u) => new THREE.Vector3(600 + (u.mirror ? -x : x), 1.62, z);
  let walking = null;
  function setFov(f) { camera.fov = f; camera.updateProjectionMatrix(); }
  const roomFov = () => (mobile() ? 78 : 62);
  addEventListener('resize', () => { if (view === 'room') setFov(roomFov()); });
  const outFov = () => 36 * (camera.aspect < 1 ? 1 + (1 - camera.aspect) * .75 : 1);

  function move(pos, at, ms = 1900) {
    dest = [pos, at];
    st.flyTo(pos, at, ms);
    clearTimeout(skipTimer);
    $('#skip', ui).hidden = reduce || ms < 900;
    skipTimer = setTimeout(() => { $('#skip', ui).hidden = true; }, ms);
  }
  const fade = (then) => {
    if (reduce) return then();
    const f = $('#fade', ui);
    f.classList.add('on');
    const id = ++nav;   // outro clique antes do fim cancela este destino
    setTimeout(() => { f.classList.remove('on'); if (id === nav) then(); }, 420);
  };

  function lockCamera(mode) {
    const inside = mode === 'room';
    controls.enableZoom = controls.enablePan = false;
    controls.enableRotate = inside;
    controls.rotateSpeed = inside ? -.35 : 1;
    controls.minPolarAngle = inside ? Math.PI * .3 : 0;
    controls.maxPolarAngle = inside ? Math.PI * .68 : Math.PI * .6;
    controls.autoRotate = false;
    if (!inside) setFov(outFov());
  }

  function show(f) {
    for (const rec of floors) {
      rec.level.visible = !f || rec.f <= f;
      rec.shell.visible = rec.f !== f;
      if (rec.inside) rec.inside.visible = rec.f === f;
    }
    roof.visible = !f;
    scene.background = f ? new THREE.Color('#140f11') : sky;
  }
  const crumbs = (list) => { $('#crumbs', ui).innerHTML = list.map(([label, go, on]) => `<button data-crumb="${go}" class="${on ? 'on' : ''}" ${go ? '' : 'disabled'}>${label}</button>`).join('<i></i>'); };
  const head = (kicker, title, text = '', extra = '') => { $('#head', ui).innerHTML = `<small>${kicker}</small><h1>${title}</h1>${text ? `<p>${text}</p>` : ''}${extra}`; };
  const panels = (o) => { $('#list', ui).hidden = !o.list; $('#stepper', ui).hidden = !o.step; $('#rooms', ui).hidden = !o.rooms; bands.forEach((b) => { b.visible = !!o.list; b.material.opacity = 0; }); };

  const facadePose = () => mobile() ? [[0, 22, 150], [0, 17, 0]] : [[0, 20, 96], [0, 17.5, 0]];

  function facade(ms = 1600) {
    view = 'facade'; floor = unit = 0;
    clearPins(); lockCamera('fixed'); roomSet.visible = false;
    show(0); panels({ list: true });
    crumbs([['Fachada', 'facade', true], ['Andar', ''], ['Unidade', ''], ['Interiores', '']]);
    head('PASSEIO EM 3D', 'Onde o fim de tarde mora.', 'Toque num pavimento para ver a planta e entrar num apartamento, ou suba até a cobertura.');
    move(...facadePose(), ms);
  }

  function openFloor(n) {
    const rec = floors[n - 1];
    view = 'floor'; floor = n; unit = 0;
    clearPins(); lockCamera('fixed'); roomSet.visible = false;
    if (!rec.inside) buildInside(rec);
    show(n); panels({ step: true });
    rec.units.forEach((s) => { s.material.opacity = 0; });
    $('#stepper b', ui).textContent = `${n}º andar`;
    crumbs([['Fachada', 'facade'], [`${n}º andar`, 'floor', true], ['Unidade', ''], ['Interiores', '']]);
    head(`${rec.free.filter(Boolean).length} DE 4 DISPONÍVEIS · SELECIONE UMA UNIDADE`, `${n}º andar`);
    move([0, rec.y + (mobile() ? 112 : 62), mobile() ? 20 : 16], [0, rec.y, mobile() ? 0 : 1.5]);
    pins = UNITS.map((u, i) => st.pin([u.x, rec.y + 2.6, u.z],
      `<b class="${rec.free[i] ? '' : 'no'}"></b>${n}0${u.n} <small>${u.area} m² · ${u.plan}</small>`, () => openUnit(u.n), 'tag'));
  }

  function openUnit(n) {
    const rec = floors[floor - 1], u = UNITS[n - 1];
    view = 'unit'; unit = n; room = 'Entrada';
    clearPins(); lockCamera('fixed'); roomSet.visible = false;
    show(floor); panels({ rooms: true });
    rec.units.forEach((s, i) => { s.material.opacity = i === n - 1 ? 0 : .72; });
    const name = `${floor}0${n}`, free = rec.free[n - 1];
    crumbs([['Fachada', 'facade'], [`${floor}º andar`, 'floor'], [`Unidade ${name}`, 'unit', true], ['Interiores', 'room']]);
    head(`${free ? 'DISPONÍVEL' : 'VENDIDA'} · FRENTE ${u.z > 0 ? 'NORTE' : 'SUL'}`, `Apartamento ${name}`,
      `${u.area} m² privativos · ${u.plan} · varanda gourmet · 2 vagas.`,
      `<div class="actions"><button class="cta" data-room="Entrada">Entrar pela porta →</button><button class="ghost" id="want">Tenho interesse</button></div>`);
    const side = mobile() ? 0 : -3;
    move([u.x + side, rec.y + (mobile() ? 56 : 42), u.z + 17], [u.x + side, rec.y, u.z + 2.5]);
    const list = roomList(n);
    $('#rooms', ui).innerHTML = Object.keys(list).map((r) => `<button data-room="${r}">${r}</button>`).join('');
    if (!mobile()) {
      const spin = u.rot ? -1 : 1, flip = u.mirror ? -1 : 1;
      pins = Object.entries(list).map(([r, { eye, look }]) => st.pin(
        [u.x + spin * flip * (eye[0] + look[0]) / 2, rec.y + 1.8, u.z + spin * (eye[1] + look[1]) / 2], r, () => openRoom(r), 'tag'));
    }
  }

  function openRoom(name) {
    const u = UNITS[unit - 1];
    if (view === 'room') {                    // já está dentro: caminha pelas portas até lá
      if (walking) fade(() => arrive(name));
      else if (name !== room) walk(route(roomList(unit), room, name), name);
      return;
    }
    fade(() => {
      view = 'room';
      clearPins(); $('#skip', ui).hidden = true;
      homeOf(u);
      roomSet.visible = true;
      lockCamera('room'); panels({ rooms: true });
      setFov(roomFov());
      scene.background = new THREE.Color('#1a1315');
      arrive(name);
    });
  }

  /* para a câmera no cômodo, com as portas dele marcadas */
  function arrive(name) {
    const u = UNITS[unit - 1], r = roomList(unit)[name];
    dropPins();
    room = name;
    const eye = eyeAt(r.eye, u);
    const dir = eyeAt(r.look, u).setY(1.3).sub(eye).normalize();
    st.flyTo(eye.toArray(), eye.clone().addScaledVector(dir, .05).toArray(), 0);
    homeLight.position.set(eye.x - 600, 2.5, eye.z);
    pins = r.doors.map(([to, x, z], i) => st.pin(eyeAt([x, z], u).setY(1.45 + (i % 3 - 1) * .45).toArray(), `${to} →`, () => openRoom(to), 'tag'));
    title(name, 'ARRASTE PARA OLHAR · TOQUE NUMA PORTA PARA ENTRAR');
  }

  function title(name, kicker) {
    $$('[data-room]', ui).forEach((b) => b.classList.toggle('on', b.dataset.room === name));
    $('#rooms .on', ui)?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    crumbs([['Fachada', 'facade'], [`${floor}º andar`, 'floor'], [`Unidade ${floor}0${unit}`, 'unit'], [name, 'room', true]]);
    head(kicker, name);
  }

  function walk(path, name) {
    const u = UNITS[unit - 1];
    clearPins();
    room = name;
    title(name, 'INDO ATÉ');
    const pts = path.map((q) => eyeAt(q, u));
    pts[0].copy(camera.position);
    const lens = pts.slice(1).map((q, i) => q.distanceTo(pts[i]));
    const total = lens.reduce((a, b) => a + b, 0);
    if (reduce || total < .1) return arrive(name);
    controls.enabled = false;
    const dir = controls.target.clone().sub(camera.position).normalize();
    const r = roomList(unit)[name];
    const end = eyeAt(r.look, u).sub(eyeAt(r.eye, u)).setY(0).normalize();
    walking = { pts, lens, total, dir, end, name, start: performance.now(), ms: Math.min(5200, 500 + total * 260) };
  }
  const along = (w, s) => {
    let i = 0;
    while (i < w.lens.length - 1 && s > w.lens[i]) s -= w.lens[i++];
    return w.pts[i].clone().lerp(w.pts[i + 1], Math.min(1, w.lens[i] ? s / w.lens[i] : 1));
  };
  st.onTick((now) => {
    if (!walking) return;
    const w = walking, k = Math.min(1, Math.max(0, (now - w.start) / w.ms));
    const s = w.total * (k * k * (3 - 2 * k));
    const pos = along(w, s);
    const ahead = along(w, s + 1.3).sub(pos);
    if (k > .65) w.dir.lerp(w.end, .12).normalize();
    else if (ahead.lengthSq() > .05) w.dir.lerp(ahead.setY(0).normalize(), .12).normalize();
    camera.position.copy(pos);
    controls.target.copy(pos).addScaledVector(w.dir, .05);
    camera.lookAt(controls.target);
    homeLight.position.set(pos.x - 600, 2.5, pos.z);
    if (k >= 1) arrive(w.name);
  });

  function rooftop(spot) {
    view = 'roof'; floor = unit = 0;
    clearPins(); lockCamera('fixed'); roomSet.visible = false;
    show(0); panels({});
    crumbs([['Fachada', 'facade'], ['Rooftop · Lazer', 'roof', true], [spot ?? 'Ambientes', '']]);
    const s = ROOF.find((r) => r[0] === spot);
    if (s) {
      move([s[1] + 8, roofY + 9, s[2] + 13], [s[1], roofY + 1, s[2]]);
      head('ROOFTOP · 10º PAVIMENTO', spot, '', '<div class="actions"><button class="cta" data-crumb="roof">← Ver todo o rooftop</button><button class="ghost" id="want">Tenho interesse</button></div>');
    } else {
      move([0, roofY + (mobile() ? 108 : 52), mobile() ? 30 : 30], [0, roofY, mobile() ? 0 : 3]);
      head('EXCLUSIVO DOS MORADORES', 'Lazer no rooftop', 'Um pavimento inteiro de frente para a vista. Toque num ambiente para chegar mais perto.', '<div class="actions"><button class="cta" data-spot="Piscina">Ir à piscina →</button><button class="ghost" id="want">Tenho interesse</button></div>');
      pins = ROOF.map(([name, x, z]) => st.pin([x, roofY + 2.4, z], `→ ${name}`, () => rooftop(name), 'tag'));
    }
  }

  ui.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.floor) openFloor(+d.floor);
    else if (b.hasAttribute('data-roof')) rooftop();
    else if (d.spot) rooftop(d.spot);
    else if (d.step) openFloor(Math.min(FLOORS, Math.max(1, floor + +d.step)));
    else if (d.room) openRoom(d.room);
    else if (d.crumb) {
      const go = { facade: () => facade(view === 'room' ? 0 : 1600), floor: () => openFloor(floor), unit: () => openUnit(unit), room: () => { if (view !== 'room') openRoom(room); }, roof: () => rooftop() }[d.crumb];
      view === 'room' && d.crumb !== 'room' ? fade(go) : go();
    }
    else if (b.id === 'skip') { b.hidden = true; st.flyTo(...dest, 0); }
    else if (b.id === 'talk') openWa('Olá! Quero falar com um consultor sobre o Solstício.');
    else if (b.id === 'want') openWa(`Olá! Tenho interesse no Solstício${unit ? `, unidade ${floor}0${unit}` : ''}.`);
  });
  $('#list', ui).addEventListener('pointerover', (e) => {
    const f = +(e.target.closest('[data-floor]')?.dataset.floor ?? 0);
    bands.forEach((b) => { b.material.opacity = b.userData.floor === f ? .3 : 0; });
  });

  const tip = $('#tip', ui);
  st.onPick(
    () => view === 'facade' ? bands : view === 'floor' || view === 'unit' ? floors[floor - 1].units : [],
    (hit) => {
      if (!hit) return;
      if (view === 'facade') openFloor(hit.object.userData.floor);
      else openUnit(hit.object.userData.unit);
    },
    (hit, e) => {
      if (view !== 'facade') { tip.hidden = true; return; }
      const f = hit?.object.userData.floor ?? 0;
      bands.forEach((b) => { b.material.opacity = b.userData.floor === f ? .3 : 0; });
      $$('[data-floor]', ui).forEach((b) => b.classList.toggle('on', +b.dataset.floor === f));
      tip.hidden = !f;
      if (f) { tip.textContent = `${f}º andar · ${floors[f - 1].free.filter(Boolean).length} disponíveis`; tip.style.translate = `${e.clientX + 14}px ${e.clientY + 14}px`; }
    }
  );
  /* paralaxe suave na fachada */
  let mx = 0, my = 0;
  addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  let flightEnd = 0;
  st.onTick((now) => {
    if (view !== 'facade' || reduce || mobile() || now < flightEnd) return;
    const [p] = facadePose();
    camera.position.x += (p[0] + mx * 9 - camera.position.x) * .03;
    camera.position.y += (p[1] - my * 4 - camera.position.y) * .03;
  });
  ui.addEventListener('click', () => { flightEnd = performance.now() + 2200; });

  st.flyTo([34, 8, 150], [0, 20, 0], 0);
  flightEnd = performance.now() + 4200;
  facade(4000);
}
