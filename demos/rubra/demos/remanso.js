/* Vila Remanso: 395 lotes à beira da represa, filtros, sol por lote e tour guiado */
import { THREE, $, $$, stage, mat, box, disc, group, trees, label, car, navButtons, modal, helpCards, toast, openWa, seeded, mobile, reduce, CAR_COLORS } from './lib.js';

export const brand = { title: 'Vila Remanso', theme: 'remanso' };

const TYPES = [
  ['res', 'Residencial 15 × 30', '450 m²'], ['ampla', 'Esquina ampliada', '463 a 875 m²'], ['clube', 'Perto do Clube Náutico', 'até 250 m'],
  ['verde', 'Divisa com o verde', 'sem vizinho de fundo'], ['praca', 'Frente para praça', 'praça e rotatória'], ['esquina', 'Lote de esquina', 'duas ruas']
];
const ROT = .45, CW = 5, CD = 11, PER_ROW = 10, COLS = 4, ROWS = 5;
const SW = PER_ROW * CW + 7, SD = CD * 2 + 7;          // passo entre quadras (inclui rua)
const CLUB = [-62, -92];
const POI = [
  ['Vida náutica', [[1, 'Clube Náutico', CLUB[0], CLUB[1]], [2, 'Píer', -62, -122], [3, 'Garagem de barcos', -96, -94]]],
  ['Lazer', [[4, 'Piscina com borda infinita', -48, -100], [5, 'Espaço gourmet', -77, -86], [6, 'Fire pit', -30, -98], [7, 'Mirante', -8, -101]]],
  ['Esportes', [[8, 'Campo de futebol', 34, -94], [9, 'Quadras de tênis de saibro', 70, -92], [10, 'Beach tênis', 8, -88], [11, 'Academia e sauna', -80, -102]]],
  ['Família', [[12, 'Playground', 98, -90], [13, 'Praça central', 0, 0], [14, 'Portaria', 0, 92]]]
];
const COMPASS = ['Norte', 'Nordeste', 'Leste', 'Sudeste', 'Sul', 'Sudoeste', 'Oeste', 'Noroeste'];
const hhmm = (h) => `${String(Math.floor(h)).padStart(2, '0')}:${h % 1 ? '30' : '00'}`;

/* azimute do sol (0 = norte, 90 = leste) no hemisfério sul */
export const sunAzimuth = (h, summer) => summer ? 112 + ((h - 5.5) / 13) * 136 : (65 - ((h - 6.5) / 11) * 130 + 360) % 360;
const sunUp = (h, summer) => summer ? h >= 5.5 && h <= 18.5 : h >= 6.5 && h <= 17.5;
const facesSun = (bearing, h, summer) => sunUp(h, summer) && Math.abs(((sunAzimuth(h, summer) - bearing + 540) % 360) - 180) < 90;

export function start(root) {
  const st = stage(root, { sky: '#dce9ec', shadowSize: 170, maxDistance: 480, fogNear: 360, fogFar: 760 });
  const { scene, camera } = st;
  const rnd = seeded(41);

  /* terreno, represa e morros */
  box(scene, 900, 2, 470, '#c9d6a2', 0, -2.1, 125, false);
  const water = mat('#2f6f80', { roughness: .12, metalness: .35, surface: 'water' });
  box(scene, 900, .2, 360, water, 0, -1.4, -290, false);
  box(scene, 900, 1.3, 5, '#e6d6ac', 0, -1.35, -111, false);
  for (let i = 0; i < 26; i++) {
    const r = 40 + rnd() * 55, hill = new THREE.Mesh(new THREE.ConeGeometry(r * 1.6, r * .55, 7), mat(['#7d9a72', '#8aa77c', '#6f8e6a'][i % 3], { flatShading: true }));
    hill.position.set(-430 + i * 34 + rnd() * 20, r * .22 - 3, -420 - rnd() * 60);
    scene.add(hill);
  }
  box(scene, 250, .12, 150, mat('#77736d', { surface: 'asphalt' }), 0, 0, 2, false).rotation.y = ROT;   // ruas de terra batida

  /* quadras e lotes */
  const land = group(scene);
  land.rotation.y = ROT;
  const lots = [], tree = [];
  const praca = { col: 1, row: 2 };
  let quadra = 0;
  for (let row = 0; row < ROWS; row++) for (let col = 0; col < COLS; col++) {
    quadra++;
    const qx = (col - (COLS - 1) / 2) * SW, qz = (row - (ROWS - 1) / 2) * SD;
    box(land, PER_ROW * CW + 1.2, .22, CD * 2 + 1.2, '#8f9a63', qx, 0, qz, false);
    const canvas = Object.assign(document.createElement('canvas'), { width: 1000, height: 440 });
    const g = canvas.getContext('2d');
    g.font = '600 30px "Red Hat Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3f3a2a';
    let num = 0;
    for (let side = 0; side < 2; side++) for (let i = 0; i < PER_ROW; i++) {
      const lx = qx - (PER_ROW * CW) / 2 + CW * i + CW / 2, lz = qz + (side ? CD / 2 : -CD / 2);
      if (col === praca.col && row === praca.row && side === 0 && i >= 3 && i <= 7) continue;
      num++;
      const corner = i === 0 || i === PER_ROW - 1;
      const m = box(land, CW - .28, .3, CD - .28, '#f4d77c', lx, 0, lz, false);
      const world = new THREE.Vector3(lx, 0, lz).applyAxisAngle(new THREE.Vector3(0, 1, 0), ROT);
      const front = new THREE.Vector3(0, 0, side ? 1 : -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), ROT);
      const bearing = (Math.atan2(front.x, -front.z) * 180 / Math.PI + 360) % 360;
      const dist = Math.hypot(world.x - CLUB[0], world.z - CLUB[1]) * 3;   // 1 unidade = 3 m
      const green = (row === 0 && side === 0) || (row === ROWS - 1 && side === 1);
      const square = Math.abs(col - praca.col) + Math.abs(row - praca.row) === 1 && corner;
      const wide = corner && (quadra + i + side) % 2 === 0;
      const lot = {
        quadra, num, mesh: m, world, bearing, dist,
        area: wide ? 463 + Math.round(rnd() * 412) : 450,
        cota: Math.round(762 + (world.z + 90) / 14 + rnd() * 2), fall: (rnd() * 3.4).toFixed(1).replace('.', ','),
        free: rnd() < .28,
        tags: [!wide && 'res', wide && 'ampla', dist <= 250 && 'clube', green && 'verde', square && 'praca', corner && 'esquina'].filter(Boolean)
      };
      m.userData.lot = lot;
      lots.push(lot);
      g.fillText(String(num).padStart(2, '0'), 12 + (i + .5) * (976 / PER_ROW), side ? 330 : 110);
      if (rnd() < .13) tree.push({ x: world.x + (rnd() - .5) * 2, z: world.z + (rnd() - .5) * 3, s: .6 + rnd() * .4 });
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(PER_ROW * CW + 1.2, CD * 2 + 1.2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    plane.rotation.x = -Math.PI / 2; plane.position.set(qx, .33, qz); land.add(plane);
    if (col === praca.col && row === praca.row) {
      disc(land, 8.5, .5, '#cfe0a8', qx + 2.5, 0, qz - CD / 2);
      disc(land, 3, .8, '#e9e6df', qx + 2.5, 0, qz - CD / 2); disc(land, 2.6, .86, mat('#52bcd3', { roughness: .1 }), qx + 2.5, 0, qz - CD / 2);
      const w = new THREE.Vector3(qx + 2.5, 0, qz - CD / 2).applyAxisAngle(new THREE.Vector3(0, 1, 0), ROT);
      POI[3][1][1][2] = w.x; POI[3][1][1][3] = w.z;
    }
  }

  /* beach club, marina e esportes */
  const [cx, cz] = CLUB;
  box(scene, 40, .5, 24, '#c9a57e', cx, 0, cz - 4);
  box(scene, 18, 4.4, 8, '#f6f1e6', cx - 4, .5, cz + 2);
  box(scene, 15, 3, .2, mat('#2c4653', { roughness: .08, metalness: .6 }), cx - 4, .9, cz - 2.1);
  box(scene, 21, .5, 11, '#a5483a', cx - 4, 4.9, cz + 2);
  box(scene, 8, 3.4, 6, '#f6f1e6', cx - 17, .5, cz + 6); box(scene, 9.5, .4, 7.5, '#a5483a', cx - 17, 3.9, cz + 6);
  box(scene, 14, .35, 7, mat('#35c3d6', { roughness: .06, metalness: .3, surface: 'water' }), cx + 12, .35, cz - 9, false);
  for (let i = 0; i < 6; i++) { box(scene, 1, .4, 2.4, '#ffffff', cx + 6 + i * 2.4, .5, cz - 2); if (i % 2) disc(scene, 1.4, .18, '#a5122f', cx + 6 + i * 2.4, 2.8, cz - 3); }
  box(scene, 3.4, .35, 26, '#a98a6d', cx, -1, cz - 31);
  box(scene, 20, .35, 3.4, '#a98a6d', cx, -1, cz - 44);
  for (let i = 0; i < 12; i++) disc(scene, .3, 2.2, '#6d503a', cx + (i % 2 ? 1.5 : -1.5), -2, cz - 20 - Math.floor(i / 2) * 4.6);
  const boats = [];
  for (let i = 0; i < 7; i++) {
    const b = group(scene, cx - 12 + i * 4.4 + (i > 3 ? 4 : 0), -1.1, cz - 40 - (i % 2) * 9);
    b.rotation.y = rnd() * .6 - .3 + (i % 2) * Math.PI;
    box(b, 1.6, .6, 4, '#ffffff'); box(b, 1.3, .5, 1.6, i % 3 ? '#0f2b45' : '#a5122f', 0, .6, .3);
    const bow = new THREE.Mesh(new THREE.ConeGeometry(.8, 1.4, 4), mat('#ffffff'));
    bow.rotation.set(-Math.PI / 2, 0, 0); bow.position.set(0, .3, -2.6); b.add(bow);
    boats.push(b);
  }
  box(scene, 12, 4, 9, '#dcd6c8', -96, 0, -94); box(scene, 13, .6, 10, '#5b6168', -96, 4, -94);
  box(scene, 24, .2, 15, '#4f9a52', 34, 0, -94, false);
  for (const [w, d, x, z] of [[23, .2, 0, -7], [23, .2, 0, 7], [.2, 14, -11.5, 0], [.2, 14, 11.5, 0], [.2, 14, 0, 0]]) box(scene, w, .02, d, '#ffffff', 34 + x, .21, -94 + z, false);
  for (const x of [-11, 11]) box(scene, .4, 2, 4, '#ffffff', 34 + x, .2, -94);
  for (const x of [62, 78]) { box(scene, 13, .2, 18, '#cc7048', x, 0, -92, false); box(scene, 9, .02, 14, '#d98560', x, .21, -92, false); box(scene, 10, 1, .12, '#f4f1ea', x, .2, -92); }
  for (const x of [1, 15]) { box(scene, 11, .2, 14, '#ecd9a4', x, 0, -88, false); box(scene, 11, 1.6, .1, mat('#ffffff', { transparent: true, opacity: .55 }), x, .2, -88); }
  box(scene, 14, .15, 12, '#d9b26f', 98, 0, -90, false); box(scene, 2.4, .25, 2.4, '#c33b3b', 96, 2, -90); box(scene, .4, 2, .4, '#33353a', 96, 0, -90); disc(scene, 2, .25, '#3b6ea5', 102, .3, -92);
  disc(scene, 5, .3, '#b9a98f', -30, 0, -98); disc(scene, 1.1, .8, '#4a4d52', -30, .3, -98); disc(scene, .6, .9, mat('#ff8a3c', { emissive: '#ff5a1a', emissiveIntensity: 1 }), -30, .4, -98);
  disc(scene, 5, 1.6, '#c9a57e', -8, 0, -101); for (let i = 0; i < 8; i++) box(scene, .2, 1, .2, '#6d503a', -8 + Math.cos(i * .785) * 4.7, 1.6, -101 + Math.sin(i * .785) * 4.7);
  box(scene, 9, 3.6, 6, '#f6f1e6', -80, 0, -104); box(scene, 10, .5, 7, '#5b6168', -80, 3.6, -104);
  box(scene, 16, 4, 4, '#f6f1e6', 0, 0, 92); box(scene, 20, .6, 7, '#a5483a', 0, 4, 92); box(scene, 6, .1, 40, '#9b9da3', 0, 0, 112, false);
  for (let i = 0; i < 4; i++) car(scene, i % 2 ? 1.5 : -1.5, 100 + i * 9, 0, CAR_COLORS[i]);
  label(scene, 'REPRESA DO REMANSO', 20, -1.2, -175, 9, '#cfe8ee');

  /* vegetação */
  const free = (x, z) => {
    const p = new THREE.Vector3(x, 0, z).applyAxisAngle(new THREE.Vector3(0, 1, 0), -ROT);
    const inLots = Math.abs(p.x) < (COLS * SW) / 2 + 3 && Math.abs(p.z) < (ROWS * SD) / 2 + 3;
    const inClub = z < -76 && z > -112 && x > -108 && x < 108;
    return !inLots && !inClub && !(Math.abs(x) < 6 && z > 80);
  };
  for (let i = 0; i < 2600 && tree.length < 1400; i++) {
    const x = -250 + rnd() * 500, z = -106 + rnd() * 290;
    if (free(x, z)) tree.push({ x, z, s: 1 + rnd() * 1.1 });
  }
  for (let x = -230; x < 230; x += 6) if (Math.abs(x - cx) > 26) tree.push({ x, z: -108 - rnd() * 1.5, s: .9 + rnd() * .6 });
  for (let i = 0; i < 12; i++) tree.push({ x: cx - 18 + i * 3.4, z: cz + 11, s: .8, palm: true });
  trees(scene, tree, ['#6f9c52', '#8fb35e', '#5d8a4a', '#a9bf6a', '#4b7a43']);

  /* interface */
  const colors = { free: mat('#f4d77c'), sold: mat('#c9c3b6'), match: mat('#4fbf74', { emissive: '#2f9a55', emissiveIntensity: .25 }), sel: mat('#c8102e', { emissive: '#c8102e', emissiveIntensity: .45 }), hov: mat('#ffd9a8') };
  const filter = new Set(), favs = new Set();
  let current = null, hour = 9.5, summer = true, tab = 'lots', spin = false, tour = null;
  const match = (l) => l.free && filter.size && [...filter].some((t) => l.tags.includes(t));
  const paintLot = (l) => { l.mesh.material = l === current ? colors.sel : match(l) ? colors.match : l.free ? colors.free : colors.sold; l.mesh.scale.y = l === current ? 1.4 : match(l) ? .9 : .3; l.mesh.position.y = l.mesh.scale.y / 2; };
  const paint = () => lots.forEach(paintLot);

  const ui = root.appendChild(Object.assign(document.createElement('div'), { className: 'ui' }));
  ui.innerHTML = `
    <header class="top">
      <div class="logo"><b>VILA REMANSO</b><small>CLUBE E REPRESA</small></div>
      <div class="sub"><b>Condomínio fechado à beira da represa</b><small>SERRA DO REMANSO · MG · ${lots.length} LOTES</small></div>
      <button class="ghost" id="tourBtn">● Ver o tour guiado</button>
      <button class="ghost" id="favBtn" aria-label="Favoritos">♥ <span>0</span></button>
      <button class="cta" id="table">Receber tabela de preços</button>
    </header>
    <aside class="panel left" id="panel">
      <nav class="tabs pill"><button data-tab="lots" class="on">Lotes</button><button data-tab="fun">Lazer</button><button data-tab="sun">Sol</button><button data-tab="about">A Vila</button><button class="x" id="closePanel" aria-label="Fechar painel">×</button></nav>
      <div class="body" id="body"></div>
    </aside>
    <button class="open-panel" id="openPanel">☰ Filtros de lotes e lazer</button>
    <aside class="panel right" id="card" hidden></aside>
    <div class="hint" id="hint">Clique em um lote para ver medidas, sol e cota</div>
    <div class="tip" id="tip" hidden></div>
    <div class="caption" id="caption" hidden><p></p><button class="ghost" id="stopTour">Encerrar tour</button></div>`;
  const body = $('#body', ui);

  const sunControls = () => `<p class="sunline"><b>☀ <span data-hour>${hhmm(hour)}</span></b> ${summer ? '21 dez' : '21 jun'}</p>
    <input type="range" min="6" max="18.5" step=".5" value="${hour}" data-range aria-label="Hora do dia">
    <div class="actions"><span class="seg"><button data-season="1" class="${summer ? 'on' : ''}">Verão</button><button data-season="0" class="${summer ? '' : 'on'}">Inverno</button></span><button class="ghost" id="sunset">Pôr do sol</button></div>`;

  function render() {
    const top = body.scrollTop;
    if (tab === 'lots') {
      const q = current?.quadra ?? 1;
      body.innerHTML = `<p class="legend"><span class="livre2"><b>${lots.filter((l) => l.free).length}</b>&nbsp;disponíveis</span><span class="vendida">indisponíveis</span></p>
        <h4>Tipos de lote</h4>${TYPES.map(([id, name, note]) => `<label class="row"><input type="checkbox" data-type="${id}" ${filter.has(id) ? 'checked' : ''}><span><b>${name}</b><small>${note}</small></span><em>${lots.filter((l) => l.free && l.tags.includes(id)).length}</em></label>`).join('')}
        <p class="fine">O número conta os lotes disponíveis. Toque num tipo para acendê-lo no mapa.</p>
        <div class="finder"><label>Quadra<select id="selQ">${Array.from({ length: COLS * ROWS }, (_, i) => `<option ${i + 1 === q ? 'selected' : ''}>${i + 1}</option>`).join('')}</select></label>
        <label>Lote<select id="selL">${lots.filter((l) => l.quadra === q).map((l) => `<option ${l === current ? 'selected' : ''}>${l.num}</option>`).join('')}</select></label>
        <button class="cta" id="seeLot">Ver lote</button></div>`;
    } else if (tab === 'fun') {
      body.innerHTML = POI.map(([g, list]) => `<h4>${g}</h4>${list.map(([n, name]) => `<button class="poi" data-poi="${n}"><i>${n}</i>${name}</button>`).join('')}`).join('');
    } else if (tab === 'sun') {
      body.innerHTML = `<h4>Sol na maquete</h4><p>Escolha a hora e a estação para ver as sombras mudarem.</p>${sunControls()}`;
    } else {
      body.innerHTML = `<h4>A Vila Remanso</h4><p>Lotes a partir de 450 m², Clube Náutico, marina e esportes na orla da represa.</p>
        <ul class="facts"><li><b>${lots.length}</b> lotes</li><li><b>${COLS * ROWS}</b> quadras</li><li><b>14</b> espaços de lazer</li><li><b>450</b> m² de lote padrão</li></ul>
        <p class="fine">Projeto fictício de demonstração. Medidas, cotas, preços e disponibilidade são ilustrativos.</p>`;
    }
    body.scrollTop = top;
  }

  function setHour(h, s = summer) {
    hour = h; summer = s;
    st.setSun(Math.min(17.9, Math.max(6.1, h)), s);
    st.setSky(h >= 17 || h <= 7 ? '#f1c6a4' : '#dce9ec');
    
    $$('[data-hour]', ui).forEach((x) => { x.textContent = hhmm(h); });
    $$('[data-range]', ui).forEach((x) => { x.value = h; });
    updateSunBar();
  }
  function updateSunBar() {
    const bar = $('#sunbar', ui);
    if (!bar || !current) return;
    bar.innerHTML = Array.from({ length: 26 }, (_, i) => 6 + i * .5).map((h) =>
      `<i class="${facesSun(current.bearing, h, summer) ? 'on' : sunUp(h, summer) ? 'day' : ''}${h === hour ? ' now' : ''}"></i>`).join('');
    const now = facesSun(current.bearing, hour, summer);
    $('#sunNow', ui).textContent = now ? 'Frente ao sol agora' : 'Frente na sombra agora';
    $('#sunNow', ui).classList.toggle('on', now);
  }
  const sunHours = (l, s) => Array.from({ length: 28 }, (_, i) => 5.5 + i * .5).filter((h) => facesSun(l.bearing, h, s)).length / 2;

  function openLot(l) {
    if (tour) stopTour();
    const prev = current;
    current = l;
    if (prev) paintLot(prev);
    paintLot(l);
    const dir = COMPASS[Math.round(l.bearing / 45) % 8];
    const morning = Array.from({ length: 12 }, (_, i) => 6 + i * .5).filter((h) => facesSun(l.bearing, h, true)).length;
    const evening = Array.from({ length: 12 }, (_, i) => 12.5 + i * .5).filter((h) => facesSun(l.bearing, h, true)).length;
    const card = $('#card', ui);
    card.hidden = false;
    card.innerHTML = `<button class="x" id="closeCard" aria-label="Fechar">×</button>
      <small class="kicker">Quadra ${String(l.quadra).padStart(2, '0')} · Lote ${String(l.num).padStart(2, '0')} · ${l.free ? 'disponível' : 'indisponível'}</small>
      <p class="big">${l.area.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} m²</p><p>${l.area === 450 ? '15 × 30 m' : 'esquina ampliada'}</p>
      <p class="tags">${l.tags.filter((t) => t !== 'res').map((t) => `<span>${TYPES.find((x) => x[0] === t)[1]}</span>`).join('')}</p>
      <dl><div><dt>Frente para</dt><dd>${dir}<small>${Math.round(l.bearing)}° do norte</small></dd></div>
      <div><dt>Sol na frente</dt><dd>${morning >= evening ? 'Da manhã' : 'Da tarde'}<small>verão ${String(sunHours(l, true)).replace('.', ',')} h · inverno ${String(sunHours(l, false)).replace('.', ',')} h</small></dd></div>
      <div><dt>Cota</dt><dd>~${l.cota} m<small>desnível ~${l.fall} m</small></dd></div>
      <div><dt>Clube Náutico</dt><dd>${Math.round(l.dist)} m<small>em linha reta</small></dd></div></dl>
      <h4>Sol neste lote <span class="badge" id="sunNow"></span></h4><div class="sunbar" id="sunbar"></div><div class="scale"><span>6h</span><span>9h</span><span>12h</span><span>15h</span><span>18h</span></div>
      ${sunControls()}
      <button class="cta wide" id="want">${l.free ? 'Quero este lote' : 'Quero opções parecidas'}</button>
      <button class="ghost wide" id="fav">♥ ${favs.has(l) ? 'Favoritado' : 'Favoritar'}</button>`;
    updateSunBar();
    const p = l.world;
    st.flyTo([p.x + 22, 36, p.z + 38], [p.x, 0, p.z]);
    if (tab === 'lots') render();
    if (mobile()) $('#panel', ui).classList.remove('open');
  }
  function closeLot() {
    const prev = current;
    current = null;
    if (prev) paintLot(prev);
    $('#card', ui).hidden = true;
  }

  const numbered = POI.flatMap(([, list]) => list).map((p) => {
    const pin = st.pin([p[2], 6, p[3]], String(p[0]), () => goPoi(p[0]), 'numpin');
    pin.el.title = p[1];
    return pin;
  });
  numbered.forEach((p) => p.el.setAttribute('aria-label', p.el.title));
  function goPoi(n) {
    if (tour) stopTour();
    const p = POI.flatMap(([, list]) => list).find((x) => x[0] === n);
    st.flyTo([p[2] + 26, 30, p[3] + 40], [p[2], 0, p[3]]);
    $('#hint', ui).textContent = p[1];
    if (mobile()) $('#panel', ui).classList.remove('open');
  }

  const HOME = mobile() ? [[40, 220, 230], [-12, 0, -20]] : [[34, 128, 142], [-14, 0, -30]];
  const home = () => { if (tour) stopTour(); closeLot(); st.flyTo(...HOME); };

  const STOPS = [
    [[160, 150, 150], [0, 0, -30], 'Vila Remanso: um condomínio fechado na beira da represa.'],
    [[0, 36, 150], [0, 0, 88], 'A chegada é pela portaria, com controle de acesso.'],
    [[40, 60, 40], [-16, 0, -6], 'As quadras se organizam em torno da praça central.'],
    [[-26, 30, -40], [cx, 0, cz - 6], 'Na orla, o Clube Náutico com piscina de borda infinita.'],
    [[-20, 24, -150], [cx, 0, cz - 30], 'O píer e a marina colocam o barco a poucos passos de casa.'],
    [[96, 40, -30], [48, 0, -92], 'Tênis, futebol e beach tênis ficam ao lado.'],
    [HOME[0], HOME[1], 'Agora escolha o seu lote. Os filtros mostram o que está disponível.']
  ];
  function runTour() {
    stopTour();
    closeLot();
    $('#panel', ui).classList.remove('open');
    const cap = $('#caption', ui);
    cap.hidden = false; $('#hint', ui).hidden = true;
    let i = 0;
    const step = () => {
      if (i >= STOPS.length) return stopTour();
      const [pos, at, text] = STOPS[i++];
      $('p', cap).textContent = text;
      st.flyTo(pos, at, 2600);
      tour = setTimeout(step, 4600);
    };
    step();
  }
  function stopTour() {
    clearTimeout(tour); tour = null;
    $('#caption', ui).hidden = true; $('#hint', ui).hidden = false;
  }

  const help = (first) => {
    const m = modal(`<h4>Mapa interativo · Vila Remanso</h4><h3>Como explorar a maquete</h3>
      <span class="seg"><button data-dev="m" class="${mobile() ? 'on' : ''}">Celular / tablet</button><button data-dev="d" class="${mobile() ? '' : 'on'}">Computador</button></span><div id="how"></div>
      <button class="cta wide" data-close>Começar a explorar</button>${first ? '<button class="ghost wide" data-close id="mTour">Ver o tour guiado</button>' : ''}`);
    const how = (m_) => { $('#how', m).innerHTML = helpCards(m_ ? [['↻', 'Girar', 'Arraste com um dedo'], ['✥', 'Mover', 'Arraste com dois dedos'], ['⊕', 'Aproximar', 'Pinça com dois dedos'], ['☝', 'Ver um lote', 'Toque no lote: medidas, sol e cota']]
      : [['↻', 'Girar', 'Arraste com o botão esquerdo'], ['✥', 'Mover', 'Arraste com o botão direito'], ['⊕', 'Aproximar', 'Rodinha do mouse'], ['☝', 'Ver um lote', 'Clique no lote: medidas, sol e cota']]); };
    how(mobile());
    m.addEventListener('click', (e) => {
      const d = e.target.dataset.dev;
      if (d) { how(d === 'm'); $$('[data-dev]', m).forEach((b) => b.classList.toggle('on', b === e.target)); }
      if (e.target.id === 'mTour') runTour();
    });
  };
  const nav = navButtons(ui, st, { home, help: () => help(false), extra: '<button id="spin" aria-label="Girar sozinho">⟳</button>' });
  nav.addEventListener('click', (e) => { if (e.target.id === 'spin') { spin = !spin; e.target.classList.toggle('on', spin); } });

  ui.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.tab) { tab = d.tab; $$('[data-tab]', ui).forEach((x) => x.classList.toggle('on', x === b)); render(); }
    else if (d.poi) goPoi(+d.poi);
    else if (d.season) { setHour(hour, d.season === '1'); $$('[data-season]', ui).forEach((x) => x.classList.toggle('on', x.dataset.season === d.season)); }
    else if (b.id === 'sunset') setHour(17.5);
    else if (b.id === 'seeLot') openLot(lots.find((l) => l.quadra === +$('#selQ', ui).value && l.num === +$('#selL', ui).value));
    else if (b.id === 'closeCard') { closeLot(); render(); }
    else if (b.id === 'openPanel') $('#panel', ui).classList.add('open');
    else if (b.id === 'closePanel') $('#panel', ui).classList.remove('open');
    else if (b.id === 'tourBtn') runTour();
    else if (b.id === 'stopTour') { stopTour(); st.flyTo(...HOME); }
    else if (b.id === 'table') openWa('Olá! Quero a tabela de preços da Vila Remanso.');
    else if (b.id === 'want') openWa(`Olá! Tenho interesse na quadra ${current.quadra}, lote ${current.num} da Vila Remanso.`);
    else if (b.id === 'fav') {
      favs.has(current) ? favs.delete(current) : favs.add(current);
      b.textContent = favs.has(current) ? '♥ Favoritado' : '♥ Favoritar';
      $('#favBtn span', ui).textContent = favs.size;
    } else if (b.id === 'favBtn') {
      if (favs.size) openWa(`Olá! Favoritei na Vila Remanso: ${[...favs].map((l) => `Q${l.quadra} L${l.num}`).join(', ')}.`);
      else toast('Abra um lote e toque em Favoritar.');
    }
  });
  ui.addEventListener('input', (e) => { if (e.target.matches('[data-range]')) setHour(+e.target.value); });
  ui.addEventListener('change', (e) => {
    const t = e.target.dataset.type;
    if (t) { e.target.checked ? filter.add(t) : filter.delete(t); paint(); render(); }
    if (e.target.id === 'selQ') $('#selL', ui).innerHTML = lots.filter((l) => l.quadra === +e.target.value).map((l) => `<option>${l.num}</option>`).join('');
  });

  const tip = $('#tip', ui);
  let hovered = null;
  st.onPick(() => lots.map((l) => l.mesh), (hit) => { if (hit) openLot(hit.object.userData.lot); }, (hit, e) => {
    const l = hit?.object.userData.lot ?? null;
    if (l !== hovered) { if (hovered) paintLot(hovered); hovered = l; if (l && l !== current) l.mesh.material = colors.hov; }
    tip.hidden = !l;
    if (l) { tip.textContent = `Quadra ${l.quadra} · Lote ${l.num} · ${l.free ? 'disponível' : 'indisponível'}`; tip.style.translate = `${e.clientX + 14}px ${e.clientY + 14}px`; }
  });
  st.renderer.domElement.addEventListener('pointerdown', () => { if (tour) stopTour(); });
  const up = new THREE.Vector3(0, 1, 0);
  st.onTick((now) => {
    if (reduce) return;
    boats.forEach((b, i) => { b.position.y = -1.1 + Math.sin(now / 700 + i) * .12; b.rotation.z = Math.sin(now / 900 + i * 2) * .04; });
    if (spin) camera.position.sub(st.controls.target).applyAxisAngle(up, .0025).add(st.controls.target);
  });

  paint();
  setHour(hour);
  render();
  if (!mobile()) $('#panel', ui).classList.add('open');
  st.flyTo([180, 200, 210], HOME[1], 0);
  st.flyTo(...HOME, 2400);
  help(true);
}
