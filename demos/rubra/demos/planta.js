/* Planta única do apartamento do Solstício: a vista de cima e o passeio por dentro usam as mesmas paredes,
   portas e móveis. x: -9.2..9.2 (entrada em +x), z: -5 (fundos)..5 (fachada), varanda até 6.3. */
import { THREE, mat, box, disc, group, furn } from './lib.js';

const T = .11, DOOR_H = 2.15;

/* paredes: [eixo, posição, de, até, [[centro, largura, tipo, lado para onde a porta abre]]] */
function walls(suites) {
  return [
    ['x', -5, -9.2, 9.2, [[-3.3, 1.8, 'window'], [.3, .8, 'window'], [3.9, 1.8, 'window'], [7.7, 1.2, 'window']]],
    ['x', 5, -9.2, 9.2, [[-6.4, 3, 'glass'], [.4, 4.4, 'glass'], [7.1, 2, 'window']]],
    ['z', -9.2, -5, 5, [[-2.4, .9, 'window']]],
    ['z', 9.2, -5, 5, [[-.6, 1, 'closed', -1]]],
    ['x', .2, -9.2, 9.2, [[-7.4, .95, 'door', -1], [-4.6, .95, 'door', 1], [.6, 2.4, 'open'], [6.4, .95, 'door', 1]]],
    ['z', -3.6, .2, 5, []],
    ['z', 5, .2, 5, [[2.2, 1.1, 'door', 1]]],
    ['z', -5.6, -5, .2, []],
    ['x', -1.4, -5.6, 9.2, [[-2.2, .95, 'door', -1], [.3, .9, 'door', -1], [3, .95, 'door', -1], [7.6, .9, 'door', -1]]],
    ['z', -1, -5, -1.4, []],
    ['z', 1.6, -5, -1.4, suites ? [[-2.5, .85, 'door', 1]] : []],
    ['z', 6.2, -5, -1.4, []]
  ];
}

/* cômodos: onde a pessoa fica, para onde olha, o caminho até a circulação e as portas visíveis */
export function rooms(suites) {
  const a = suites ? 'Escritório' : 'Quarto', b = suites ? 'Suíte 2' : 'Quarto 2';
  return {
    Entrada: { eye: [8.5, -.6], look: [2, -.6], via: [], doors: [['Sala', .6, .2], ['Cozinha', 6.4, .2], ['Suíte', -4.6, .2], [a, -2.2, -1.4], ['Banho', .3, -1.4], [b, 3, -1.4]] },
    Sala: { eye: [4.3, .75], look: [-1.6, 3.6], via: [[.6, 1], [.6, -.6]], doors: [['Cozinha', 5, 2.2], ['Varanda', -.2, 5], ['Entrada', .6, .2]] },
    Cozinha: { eye: [7.9, 4.5], look: [7.2, 1], via: [[8, 2.7], [6.4, .9], [6.4, -.6]], doors: [['Sala', 5, 2.2], ['Entrada', 6.4, .2]] },
    'Suíte': { eye: [-5.2, 4.5], look: [-6.6, 1.8], via: [[-4.6, .9], [-4.6, -.6]], doors: [['Entrada', -4.6, .2]] },
    [a]: { eye: [-4.55, -2.5], look: [-2.4, -3], via: [[-2.2, -2.6], [-2.2, -.6]], doors: [['Entrada', -2.2, -1.4]] },
    [b]: { eye: [5.05, -2.25], look: [2.5, -3.1], via: [[3, -2], [3, -.6]], doors: [['Entrada', 3, -1.4]] },
    Banho: { eye: [1.1, -4.05], look: [-.2, -2.9], via: [[.3, -2], [.3, -.6]], doors: [['Entrada', .3, -1.4]] },
    Varanda: { eye: [3.4, 5.7], look: [-3, 6.1], via: [[-.2, 5.5], [-.2, 4.4], [.6, 1], [.6, -.6]], doors: [['Sala', -.2, 5]] }
  };
}

/* passos de um cômodo ao outro, sempre pelas portas */
export function route(list, from, to) {
  const direct = { 'Sala>Cozinha': [[4.4, 2.2], [5.7, 2.2], [8, 2.5]], 'Sala>Varanda': [[-.2, 4.4], [-.2, 5.5]] };
  const A = list[from], B = list[to];
  const mid = direct[`${from}>${to}`] ?? direct[`${to}>${from}`]?.slice().reverse() ?? [...A.via, ...B.via.slice().reverse()];
  return [A.eye, ...mid, B.eye];
}

export function apartmentPlan(parent, { mirror = false, suites = false, height = 2.9, ceiling = false } = {}) {
  const g = group(parent);
  if (mirror) g.scale.x = -1;
  const plaster = mat('#efe8dc'), frame = mat('#3a2c22'), leaf = mat('#8a5a36', { roughness: .55 }), chrome = mat('#d9dde0', { metalness: .8, roughness: .25 });
  const pane = mat('#bfd8e6', { transparent: true, opacity: .16, roughness: .03, metalness: .6 });

  /* pisos: madeira geral e cerâmica nas áreas molhadas (1 cm acima, para não piscar) */
  box(g, 18.4, .1, 10, mat('#9c6f4b', { roughness: .45 }), 0, -.1);
  const tile = mat('#d8d4cc', { surface: 'paving', roughness: .35 });
  for (const [w, d, x, z] of [[3.5, 5.1, -7.4, -2.4], [2.5, 3.5, .3, -3.2], [4.1, 4.7, 7.1, 2.6], [2.9, 3.5, 7.7, -3.2]]) box(g, w, .1, d, tile, x, -.088, z, false);
  box(g, 18.4, .1, 1.35, mat('#b98f68'), 0, -.1, 5.7);
  box(g, 18.4, 1.05, .04, mat('#cfe2ea', { transparent: true, opacity: .3, roughness: .05 }), 0, 0, 6.34, false);
  box(g, 18.4, .07, .1, frame, 0, 1.05, 6.34, false);

  for (const [axis, c, from, to, holes] of walls(suites)) {
    const piece = (a, b, y0, y1, material = plaster, thick = T, cast = true) => {
      if (b - a < .01 || y1 - y0 < .01) return;
      const mid = (a + b) / 2, len = b - a;
      if (axis === 'x') box(g, len, y1 - y0, thick, material, mid, y0, c, cast);
      else box(g, thick, y1 - y0, len, material, c, y0, mid, cast);
    };
    let at = from;
    for (const [pos, width, type, swing] of holes.slice().sort((p, q) => p[0] - q[0])) {
      const a = pos - width / 2, b = pos + width / 2;
      piece(at, a, 0, height);
      at = b;
      if (type === 'window') {
        piece(a, b, 0, Math.min(1, height));
        piece(a, b, Math.min(2.2, height), height);
        piece(a, b, 1, Math.min(2.2, height), pane, .03, false);
        piece(a, b, 1, 1.05, frame, .16);
        continue;
      }
      const top = Math.min(type === 'glass' ? 2.45 : DOOR_H, height);
      piece(a, b, top, height);                                       // verga
      piece(a - .06, a, 0, top, frame, .17); piece(b, b + .06, 0, top, frame, .17);
      if (height > top) piece(a - .06, b + .06, top, top + .07, frame, .17);
      if (type === 'glass') {                                         // porta de correr com uma folha aberta
        piece(a, pos - .65, 0, top, pane, .03, false); piece(pos + .65, b, 0, top, pane, .03, false);
        piece(pos - .68, pos - .62, 0, top, frame, .06); piece(pos + .62, pos + .68, 0, top, frame, .06);
        continue;
      }
      if (type === 'open') continue;
      const w = width - .08;
      if (type === 'closed') {
        piece(a + .04, b - .04, 0, top - .02, leaf, .07);
        disc(g, .05, .1, chrome, c - .09, 1.02, b - .2);
        continue;
      }
      /* folha aberta a 90°, presa no batente */
      if (axis === 'x') {
        box(g, .06, top - .03, w, leaf, a + .04, 0, c + swing * (w / 2 + .03));
        box(g, .16, .04, .1, chrome, a + .04, 1.02, c + swing * (w - .1), false);
      } else {
        box(g, w, top - .03, .06, leaf, c + swing * (w / 2 + .03), 0, a + .04);
        box(g, .1, .04, .16, chrome, c + swing * (w - .1), 1.02, a + .04, false);
      }
    }
    piece(at, to, 0, height);
  }

  const art = (x, z, w, h, color, alongZ) => {
    box(g, alongZ ? .04 : w + .1, h + .1, alongZ ? w + .1 : .04, frame, x, 1.25, z, false);
    box(g, alongZ ? .06 : w, h, alongZ ? w : .06, color, x, 1.3, z, false);
  };
  /* suíte e banheiro da suíte */
  furn.bed(g, -8, 2.6, Math.PI / 2, '#7f2636');
  furn.rug(g, -7, 2.7, 3, 3, '#d8cdbc');
  furn.wardrobe(g, -3.95, 3, 2.2, -Math.PI / 2);
  furn.plant(g, -8.75, 4.5, 1.3);
  art(-9.12, 2.6, 1.3, .6, '#c9b08a', true);
  furn.bath(g, -8, -4.4);
  furn.wardrobe(g, -5.95, -3, 2.4, -Math.PI / 2);
  /* sala de estar e jantar */
  furn.rug(g, -2.1, 3, 2.8, 2.8, '#c7a592');
  furn.sofa(g, -.9, 3, -Math.PI / 2);
  furn.coffee(g, -2.25, 3);
  furn.tv(g, -3.3, 3, Math.PI / 2);
  furn.dining(g, 3.5, 3.3);
  furn.plant(g, -3.1, 4.55, 1.7);
  furn.plant(g, 4.55, 4.55, 1.3);
  art(-2.7, .27, 1.2, .8, '#a5122f');
  art(-1.2, .27, .7, .8, '#2f4a6b');
  if (ceiling) {
    disc(g, .22, .16, mat('#fff0d0', { emissive: '#ffd08a', emissiveIntensity: .8 }), 3.5, 2.1, 3.3);
    disc(g, .008, height - 2.26, frame, 3.5, 2.26, 3.3);
  }
  /* cozinha */
  furn.kitchen(g, 8.82, 2.3, 2.6, -Math.PI / 2);
  box(g, 1, .88, 1.5, mat('#5a4636'), 7, 0, 3.7);
  box(g, 1.15, .06, 1.65, mat('#f4f1ea', { roughness: .25 }), 7, .88, 3.7);
  for (const z of [3.3, 4.1]) { disc(g, .2, .07, '#d9d0c1', 6.15, .65, z); disc(g, .035, .65, frame, 6.15, 0, z); }
  disc(g, .16, .08, '#a5122f', 7, .94, 3.5);
  /* quartos dos fundos */
  if (suites) {
    furn.desk(g, -3.3, -4.55);
    furn.wardrobe(g, -5.25, -3.2, 1.6, Math.PI / 2);
    furn.sofa(g, -1.55, -3.4, -Math.PI / 2, '#b9ac97');
  } else {
    furn.bed(g, -3.4, -3.85, 0, '#c9b08a');
    furn.wardrobe(g, -5.25, -2.4, 1.4, Math.PI / 2);
    furn.desk(g, -1.45, -3.4, -Math.PI / 2);
  }
  furn.rug(g, -3.3, -3.2, 2.8, 2.2, '#b9ac97');
  furn.bed(g, 4.2, -3.85, 0, '#2f4a6b');
  furn.wardrobe(g, 5.85, -2.6, 1.7, -Math.PI / 2);
  furn.rug(g, 4, -3, 2.8, 2.2, '#d8cdbc');
  art(4.2, -1.5, 1.2, .6, '#a5122f');
  /* banheiro social e área de serviço */
  furn.bath(g, -.7, -3.6, Math.PI / 2);
  art(-.92, -3.75, .6, .7, chrome, true);
  for (const x of [7, 7.8]) { box(g, .68, .9, .65, mat('#f4f4f4', { roughness: .3 }), x, 0, -4.55); disc(g, .22, .03, '#4a4d52', x, .9, -4.55); }
  box(g, .6, .85, .55, '#d8d4cc', 8.7, 0, -4.55);
  /* entrada */
  box(g, 1.3, .82, .32, '#5a4636', 8, 0, .0);
  furn.plant(g, 8.85, -1.1, 1.1);
  art(5.4, .12, .9, .8, '#2f4a6b');

  /* varanda */
  furn.sofa(g, 6.5, 5.7, -Math.PI / 2, '#e9e1d3');
  furn.coffee(g, -5.5, 5.75);
  for (const x of [-8.7, 8.7]) furn.plant(g, x, 5.75, 1.6);

  if (ceiling) {
    const white = new THREE.MeshStandardMaterial({ color: '#f3ede3', roughness: .9, emissive: '#6a5a48', emissiveIntensity: .35 });
    box(g, 18.4, .1, 10, white, 0, height, 0, true);
    box(g, 18.4, .1, 1.35, mat('#8a5a36'), 0, height, 5.7, false);
    const lamp = mat('#fff0d0', { emissive: '#ffd08a', emissiveIntensity: 1.8 });
    for (const [x, z] of [[-6.4, 2.6], [-1.4, 2.6], [3, 2], [7.1, 2.4], [-3.3, -3.2], [3.9, -3.2], [.3, -3.2], [-7.4, -2.4], [7.7, -3.2], [-2, -.6], [3, -.6], [7.6, -.6]]) disc(g, .14, .03, lamp, x, height - .03, z);
  }
  return g;
}
