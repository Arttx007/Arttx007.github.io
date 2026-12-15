/* Torre com andares, 8 unidades por andar, térreo com lazer, estacionamento e rua */
import { THREE, box, disc, group, mat, apartment, trees, car, lamp, city, label, seeded, CAR_COLORS } from './lib.js';

export const FH = 3;                 // pé-direito entre pavimentos
export const UW = 6.2, UD = 7.2, CORRIDOR = 1.8;
export const LEN = UW * 4, DEPTH = UD * 2 + CORRIDOR;

/* finais 01..08: 01-04 face +z (nascente), 05-08 face -z (poente). pontas: 01,04,05,08 */
export const SLOTS = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
  const front = i < 4, col = front ? i : 7 - i;
  return {
    final: i + 1, col, front,
    x: -LEN / 2 + UW * col + UW / 2,
    z: (front ? 1 : -1) * (CORRIDOR / 2 + UD / 2),
    end: col === 0 || col === 3,
    sun: front ? 'nascente' : 'poente'
  };
});

/* planta humanizada em SVG, mesma divisão do apartamento 3D */
export function planSVG(mirror = false) {
  const r = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
  const t = (x, y, s) => `<text x="${mirror ? 260 - x : x}" y="${y}" text-anchor="middle">${s}</text>`;
  return `<svg class="plan" viewBox="0 0 260 235" role="img" aria-label="Planta do apartamento"><g ${mirror ? 'transform="translate(260 0) scale(-1 1)"' : ''}>
    ${r(10, 10, 240, 190, '#e8d9c2')}${r(150, 10, 100, 70, '#dfe5e8')}${r(36, 200, 188, 28, '#d6d0c4')}
    <path d="M10 10H250V200M10 200V10M10 200H44M216 200H250M116 10V74M10 98H78M150 10V48M178 80H250" fill="none" stroke="#3b3630" stroke-width="4"/>
    ${r(30, 18, 52, 66, '#8d99ae')}${r(36, 22, 18, 12, '#fff')}${r(58, 22, 18, 12, '#fff')}${r(14, 74, 40, 18, '#bfae94')}
    ${r(160, 18, 16, 20, '#fff')}${r(188, 18, 28, 18, '#bfae94')}${r(220, 44, 24, 30, '#cfe3e8')}
    ${r(228, 92, 18, 64, '#6b7178')}${r(228, 160, 18, 22, '#c9ced3')}
    ${r(18, 128, 26, 66, '#c7bcab')}${r(60, 136, 66, 50, '#c4998d')}${r(78, 146, 20, 30, '#8a684c')}${r(136, 132, 6, 58, '#222')}
    <circle cx="188" cy="166" r="17" fill="#a98a6d"/></g>
    <g class="room-names">${t(64, 110, 'suíte')}${t(206, 66, 'banho')}${t(196, 120, 'cozinha')}${t(92, 122, 'estar')}${t(188, 196, 'jantar')}${t(130, 219, 'varanda')}</g></svg>`;
}

export function buildBlock(parent,{ floors, x = 0, z = 0, rotY = 0, base, accent, trim, glass, litRatio = .3, penthouse = true, seed = 5 }) {
  const rnd = seeded(seed);
  const root = group(parent, x, 0, z);
  root.rotation.y = rotY;
  const wallMat = mat(base), accentMat = mat(accent), trimMat = mat(trim);
  const dark = new THREE.MeshStandardMaterial({ color: glass, roughness: .12, metalness: .55 });
  const lit = new THREE.MeshStandardMaterial({ color: glass, roughness: .12, metalness: .55, emissive: '#ffbf6e', emissiveIntensity: 0 });
  const out = { root, floors: [], units: [], lit, height: floors * FH };

  for (let f = 1; f <= floors; f++) {
    const level = group(root, 0, (f - 1) * FH, 0);
    const shell = group(level);
    box(level, LEN + .35, .22, DEPTH + .35, trimMat, 0, -.11);          // laje
    box(shell, LEN - .2, FH - .22, CORRIDOR, wallMat, 0, .11);          // circulação
    const rec = { level, shell, inside: null, f, units: [] };
    for (const s of SLOTS) {
      const u = group(shell, s.x, .11, s.z);
      const dir = s.front ? 1 : -1;
      const garden = f === 1, top = penthouse && f === floors;
      const body = box(u, UW - .06, FH - .22, UD - .15, wallMat, 0, 0, -dir * .07);
      const face = dir * (UD / 2 - .06);
      const w1 = box(u, 2.5, 1.75, .12, rnd() < litRatio ? lit : dark, -1.45, .55, face);
      const w2 = box(u, 1.7, 1.2, .12, rnd() < litRatio ? lit : dark, 1.6, 1, face);
      box(u, .42, FH - .22, .16, accentMat, s.col % 2 ? -2.88 : 2.88, 0, face + dir * .02);
      if (garden) box(u, UW - .4, .06, 1.9, '#7fa05d', 0, -.1, dir * (UD / 2 + .95));
      else {
        box(u, 3, .12, 1, trimMat, -1.45, .05, dir * (UD / 2 + .45));
        box(u, 3, .85, .07, mat('#cfe2ea', { transparent: true, opacity: .45, roughness: .05 }), -1.45, .17, dir * (UD / 2 + .93), false);
        box(u, 3.04, .07, .1, trimMat, -1.45, 1.02, dir * (UD / 2 + .93), false);
      }
      if (s.end) {                                                      // janela de canto nas pontas
        const side = s.col === 0 ? -1 : 1;
        box(u, .12, 1.4, 2, rnd() < litRatio ? lit : dark, side * (UW / 2), .8, -dir * .6);
      }
      if (top) box(u, UW - 1.4, .9, 2.4, accentMat, 0, FH - .22, -dir * 1.8);
      const info = { slot: s, f, meshes: [body, w1, w2], body, group: u, floorRec: rec };
      for (const m of info.meshes) m.userData.unit = info;
      rec.units.push(info);
      out.units.push(info);
    }
    out.floors.push(rec);
  }

  /* cobertura */
  const roof = group(root, 0, floors * FH, 0);
  box(roof, LEN + .5, .4, DEPTH + .5, trimMat, 0, -.1);
  box(roof, LEN + .5, .9, .25, wallMat, 0, .3, DEPTH / 2 + .1);
  box(roof, LEN + .5, .9, .25, wallMat, 0, .3, -DEPTH / 2 - .1);
  box(roof, .25, .9, DEPTH, wallMat, LEN / 2 + .1, .3);
  box(roof, .25, .9, DEPTH, wallMat, -LEN / 2 - .1, .3);
  box(roof, 6.5, 3.2, 5.5, accentMat, 0, .3);
  disc(roof, 1.3, 2.1, '#d9dde0', -7, .3);
  disc(roof, 1.3, 2.1, '#d9dde0', 7, .3);
  out.roof = roof;
  const fins = [-1, 1].map((side) => box(root, .5, floors * FH, 1.9, accentMat, side * (LEN / 2 + .1), 0, 0)); // empenas

  /* mostra o interior mobiliado de um andar (criado só quando pedido) */
  out.openFloor = (n) => {
    for (const rec of out.floors) {
      rec.level.visible = n === 0 || rec.f <= n;
      rec.shell.visible = rec.f !== n;
      if (rec.inside) rec.inside.visible = rec.f === n;
    }
    roof.visible = n === 0;
    fins.forEach((m) => { m.visible = n === 0; });
    const rec = out.floors[n - 1];
    if (!rec || rec.inside) return;
    rec.inside = group(rec.level, 0, .12, 0);
    box(rec.inside, LEN, .08, CORRIDOR, '#9d978c', 0, -.08);   // 1 cm acima da laje: no mesmo plano pisca
    for (const info of rec.units) {
      const s = info.slot;
      const cell = group(rec.inside, s.x, 0, s.z);
      cell.rotation.y = s.front ? 0 : Math.PI;
      apartment(cell, UW - .1, UD - .1, { mirror: s.col % 2 === 1, cover: ['#8d99ae', '#a96a5a', '#6f8f7a'][s.final % 3] });
      const hitbox = box(cell, UW - .2, .06, UD - .2, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), 0, 1.25, 0, false);
      hitbox.userData.unit = info;
      info.hit = hitbox;
    }
  };

  /* separa os pavimentos (0..1) */
  out.explode = (k) => {
    for (const rec of out.floors) rec.level.position.y = (rec.f - 1) * FH * (1 + k * .75);
    roof.position.y = floors * FH * (1 + k * .75);
    fins.forEach((m) => { m.visible = k < .02; });
  };
  /* posição de mundo do centro de uma unidade */
  out.worldPos = (info) => info.group.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 1.2, 0));
  return out;
}

/* térreo: terreno, muro, lazer, vagas, rua e vizinhança. Retorna os pontos de lazer */
export function grounds(scene, { items, ground = '#9f998e', neighbours = '#dcd8d0', neighbourGlass, streetName, lot = { z: 14, rows: 3 } }) {
  const rnd = seeded(21);
  box(scene, 520, .2, 520, ground, 0, -.45, 0, false);
  box(scene, 92, .22, 80, '#d8d2c5', 0, -.22, 0, false);               // terreno
  for (const [w, d, x, z] of [[92, .5, 0, -40], [.5, 80, -46, 0], [.5, 80, 46, 0]]) box(scene, w, 2, d, '#e6e1d6', x, 0, z);
  box(scene, 40, 1.4, .4, '#e6e1d6', -26, 0, 40);
  box(scene, 40, 1.4, .4, '#e6e1d6', 26, 0, 40);
  box(scene, 7, 3.4, 4, '#4a4d52', -2.5, 0, 38);                        // portaria
  box(scene, 8, .35, 5, '#f1ede4', -2.5, 3.4, 38);
  /* ruas */
  for (const [w, d, x, z] of [[220, 12, 0, 49], [12, 220, -55, 0], [12, 220, 55, 0], [220, 12, 0, -49]]) box(scene, w, .1, d, '#55575c', x, -.24, z, false);
  for (let x = -90; x <= 90; x += 7) box(scene, 3, .02, .22, '#e9e6df', x, -.13, 49, false);
  if (streetName) label(scene, streetName, 20, -.1, 53, 2.4, '#e9e6df');

  const spot = {};
  const at = (id, name, x, z) => { spot[id] = { id, name, pos: [x, 2.2, z] }; };
  const [px, pz] = [25, 22];
  /* piscina e deck */
  box(scene, 20, .15, 13, '#b98a63', px, 0, pz, false);
  box(scene, 12.6, .25, 6.6, '#eef1f2', px, 0, pz - 1.5, false);
  box(scene, 12, .3, 6, mat('#2fb4cf', { roughness: .08, metalness: .25, surface: 'water' }), px, .02, pz - 1.5, false);
  for (let i = 0; i < 5; i++) {
    box(scene, .75, .3, 1.9, '#f4f1ea', px - 7 + i * 3.4, .15, pz + 4.5);
    if (i % 2) { disc(scene, .06, 2.2, '#8a8f96', px - 5.3 + i * 3.4, .15, pz + 4.5); disc(scene, 1.2, .14, items.accent, px - 5.3 + i * 3.4, 2.3, pz + 4.5); }
  }
  at('piscina', 'Piscina', px, pz - 1.5);
  /* salão e gourmet (térreo coberto) */
  const club = group(scene, 27, 0, 4);
  box(club, 15, 3.2, 8, '#f1ede4');
  box(club, 12, 2.1, .15, mat('#26323d', { roughness: .1, metalness: .6 }), 0, .3, 4.05);
  box(club, 16, .35, 9.4, '#3e4147', 0, 3.2, .4);
  at('salao', 'Salão de festas', 23, 4); at('gourmet', 'Espaço gourmet', 31, 8);
  /* quadra */
  box(scene, 15, .14, 10, '#2f7d62', 30, 0, -14, false);
  for (const [w, d, x, z] of [[14, .14, 0, -4.5], [14, .14, 0, 4.5], [.14, 9, -7, 0], [.14, 9, 7, 0], [.14, 9, 0, 0]]) box(scene, w, .02, d, '#ffffff', 30 + x, .14, -14 + z, false);
  for (const s of [-6.8, 6.8]) { box(scene, .2, 3, .2, '#33353a', 30 + s, 0, -14); box(scene, .12, .9, 1.4, '#ffffff', 30 + s, 2.6, -14); }
  at('quadra', 'Quadra', 30, -14);
  /* playground */
  box(scene, 12, .14, 10, '#d9b26f', 30, 0, -30, false);
  box(scene, 2, .2, 2, '#c33b3b', 28, 1.6, -30);
  for (const [x, z] of [[-.9, -.9], [.9, -.9], [-.9, .9], [.9, .9]]) box(scene, .14, 1.6, .14, '#33353a', 28 + x, 0, -30 + z);
  const slide = box(scene, .8, .1, 3, '#f2b33d', 30.2, .8, -30); slide.rotation.z = -.5; slide.rotation.y = Math.PI / 2;
  disc(scene, 1.5, .18, '#3b6ea5', 33.5, .2, -32);
  at('play', 'Playground', 29, -30);
  /* pet place */
  box(scene, 10, .14, 8, '#8fb36a', 14, 0, -33, false);
  for (const [w, d, x, z] of [[10, .08, 0, -4], [10, .08, 0, 4], [.08, 8, -5, 0], [.08, 8, 5, 0]]) box(scene, w, .8, d, '#7a5a3e', 14 + x, 0, -33 + z);
  box(scene, 1.4, .5, .3, '#c33b3b', 13, .1, -33); box(scene, 1, .9, 1, '#c9a57e', 17, 0, -35);
  at('pet', 'Pet place', 14, -33);
  /* academia ao ar livre */
  box(scene, 9, .14, 7, '#6a6e75', -1, 0, -33, false);
  for (let i = 0; i < 4; i++) { box(scene, .12, 1.6, .12, '#f2b33d', -4 + i * 2, 0, -33); box(scene, 1.1, .12, .12, '#f2b33d', -4 + i * 2, 1.5, -33); box(scene, .7, .4, 1.2, '#2b2d31', -4 + i * 2, .14, -31.5); }
  at('academia', 'Academia', -1, -33);
  /* praça com bancos */
  disc(scene, 6.5, .14, '#cdb99a', -33, 0, -28);
  disc(scene, 1.6, .5, '#e9e6df', -33, .1, -28); disc(scene, 1.3, .55, mat('#52bcd3', { roughness: .1 }), -33, .12, -28);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .6; const b = box(scene, 2, .45, .6, '#8a684c', -33 + Math.cos(a) * 4.5, .1, -28 + Math.sin(a) * 4.5); b.rotation.y = -a + Math.PI / 2; }
  at('praca', 'Praça de convivência', -33, -28);
  /* bicicletário */
  for (let i = 0; i < 6; i++) { const w = new THREE.Mesh(new THREE.TorusGeometry(.42, .05, 6, 18), mat('#24262a')); w.position.set(-20 + i * .8, .5, -36); w.rotation.y = Math.PI / 2; scene.add(w); }
  box(scene, 6, .12, 2.4, '#3e4147', -18, 2.2, -36);
  for (const x of [-20.8, -15.2]) box(scene, .12, 2.2, .12, '#3e4147', x, 0, -36);
  at('bike', 'Bicicletário', -18, -36);
  /* estacionamento */
  box(scene, 24, .08, lot.rows * 9 - 1, '#77797f', -31, 0, lot.z, false);
  const first = lot.z - (lot.rows - 1) * 4.5;
  for (let row = 0; row < lot.rows; row++) for (let i = 0; i <= 7; i++) {
    box(scene, .1, .02, 4.6, '#e9e6df', -42 + i * 3.1, .09, first + row * 9, false);
    if (i < 7 && rnd() < .6) car(scene, -40.45 + i * 3.1, first + row * 9, rnd() < .5 ? 0 : Math.PI, CAR_COLORS[Math.floor(rnd() * CAR_COLORS.length)]);
  }
  at('portaria', 'Portaria 24h', -2.5, 38);
  for (let i = 0; i < 9; i++) car(scene, -80 + i * 19 + rnd() * 6, i % 2 ? 46.5 : 51.5, i % 2 ? Math.PI / 2 : -Math.PI / 2, CAR_COLORS[Math.floor(rnd() * CAR_COLORS.length)]);

  const t = [];
  for (let x = -42; x <= 42; x += 6) if (Math.abs(x + 2.5) > 7) t.push({ x, z: 37, s: .9 + rnd() * .3 });
  for (let z = -34; z <= 30; z += 7) { t.push({ x: 43, z, s: .8 + rnd() * .5 }); if (z < -2) t.push({ x: -43, z, s: .8 + rnd() * .4 }); }
  for (const [x, z] of [[14, 30], [14, 16], [36, 30], [36, 15], [17, 24]]) t.push({ x, z, s: 1, palm: true });
  for (let i = 0; i < 26; i++) t.push({ x: -40 + rnd() * 22, z: -38 + rnd() * 18, s: .6 + rnd() * .5 });
  for (let x = -90; x <= 90; x += 11) t.push({ x, z: 58, s: .8 }, { x, z: -58, s: .8 });
  trees(scene, t.filter((p) => !(Math.hypot(p.x + 33, p.z + 28) < 7)), items.treeColors);
  for (const [x, z] of [[-19, 28], [-19, 8], [-19, -10], [14, 38], [40, 38], [-40, 38], [18, -22], [-22, -26]]) lamp(scene, x, z);
  city(scene, { inner: 68, outer: 210, count: 230, wall: neighbours, glass: neighbourGlass });
  return spot;
}
