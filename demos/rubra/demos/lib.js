/* Base das demonstrações Rubra: cena, câmera, sol, marcadores, cenário e móveis */
import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';
import { RoundedBoxGeometry } from './vendor/addons/geometries/RoundedBoxGeometry.js';
import { time, surface, surfaceFor, skyFor, foliage, finishing } from './realismo.js';

export { THREE };
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const mobile = () => innerWidth < 760;
export const WA_PHONE = ''; // coloque seu número: 55 + DDD + número
export const wa = (text) => `https://api.whatsapp.com/send?${WA_PHONE && `phone=${WA_PHONE}&`}text=${encodeURIComponent(text)}`;
export const openWa = (text) => open(wa(text), '_blank', 'noopener');

/* sorteio estável: a mesma maquete em toda visita */
export function seeded(seed = 7) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

const mats = new Map();
export function mat(color, o = {}) {
  const key = color + JSON.stringify(o);
  if (!mats.has(key)) {
    const { surface: _, ...rest } = o;
    mats.set(key, surface(new THREE.MeshStandardMaterial({ color, roughness: .85, metalness: 0, ...rest }), surfaceFor(color, o)));
  }
  return mats.get(key);
}
const unit = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(.5, .5, 1, 14);
const roundedCache = new Map();
function rounded(w, h, d, radius) {
  const key = `${w.toFixed(2)},${h.toFixed(2)},${d.toFixed(2)}`;
  if (!roundedCache.has(key)) roundedCache.set(key, new RoundedBoxGeometry(w, h, d, 2, radius));
  return roundedCache.get(key);
}
/* caixa com a base em y */
export function box(parent, w, h, d, material, x = 0, y = 0, z = 0, cast = true) {
  const m = new THREE.Mesh(unit, typeof material === 'string' ? mat(material) : material);
  /* peça pequena (móvel, detalhe) ganha canto arredondado: pega luz como objeto de verdade */
  const low = Math.min(w, h, d);
  if (low >= .12 && Math.max(w, h, d) <= 2.6) m.geometry = rounded(w, h, d, Math.min(.08, low * .3));
  else m.scale.set(w, h, d);
  m.position.set(x, y + h / 2, z);
  m.castShadow = cast;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
export function disc(parent, r, h, material, x = 0, y = 0, z = 0) {
  const m = box(parent, r * 2, h, r * 2, material, x, y, z);
  m.geometry = cyl;
  m.scale.set(r * 2, h, r * 2);
  return m;
}
export function group(parent, x = 0, y = 0, z = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

export function stage(el, o = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = o.exposure ?? .9;
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#ffffff', o.fogNear ?? 260, o.fogFar ?? 620);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envs = new Map();
  const setEnv = (texture) => {
    if (!envs.has(texture)) envs.set(texture, pmrem.fromEquirectangular(texture).texture);
    scene.environment = envs.get(texture);
  };
  function setSky(color) {
    const sky = skyFor(color);
    scene.background = sky.texture;
    scene.fog.color.copy(sky.horizon);
    setEnv(sky.texture);
  }
  setSky(o.sky ?? '#e9e6e1');
  scene.environmentIntensity = o.env ?? .45;

  const camera = new THREE.PerspectiveCamera(o.fov ?? 38, 1, .3, 1500);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.maxPolarAngle = Math.PI * .47;
  controls.minDistance = o.minDistance ?? 12;
  controls.maxDistance = o.maxDistance ?? 340;

  const hemi = new THREE.HemisphereLight('#dce8ff', '#8d7c62', o.hemi ?? .55);
  const sun = new THREE.DirectionalLight('#fff1dc', 2.4);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(mobile() ? 1024 : 4096);
  const s = o.shadowSize ?? 90;
  Object.assign(sun.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 700 });
  sun.shadow.bias = -.0004;
  sun.shadow.normalBias = .04;
  scene.add(hemi, sun, sun.target);

  /* hora 6..18, estação: +x = leste, -z = norte (hemisfério sul: sol passa ao norte) */
  function setSun(hour, summer = true) {
    const a = ((hour - 6) / 12) * Math.PI;
    const h = Math.sin(a) * (summer ? 1 : .72) + .06;
    sun.position.set(Math.cos(a) * 200, h * 190 + 10, summer ? 35 : -130);
    sun.intensity = Math.max(0, Math.min(1, h * 2.2)) * 2.9;
    sun.color.set(h < .35 ? '#ffb27a' : '#fff1dc');
  }
  setSun(o.hour ?? 10);

  const ticks = [];
  let fly = null;
  function flyTo(pos, target, ms = 1100) {
    const to = new THREE.Vector3(...pos);
    const at = new THREE.Vector3(...target);
    if (reduce || !ms) {
      camera.position.copy(to); controls.target.copy(at); controls.update(); fly = null;
      return;
    }
    fly = { p0: camera.position.clone(), t0: controls.target.clone(), p1: to, t1: at, start: performance.now(), ms };
  }

  /* marcadores em HTML presos a pontos 3D */
  const layer = el.appendChild(Object.assign(document.createElement('div'), { className: 'pins' }));
  const pins = [];
  function pin(position, html, onClick, cls = '') {
    const b = layer.appendChild(Object.assign(document.createElement('button'), { className: 'pin ' + cls, type: 'button', innerHTML: html }));
    if (onClick) b.addEventListener('click', onClick);
    const p = { el: b, pos: new THREE.Vector3(...position), visible: true, remove: () => { b.remove(); pins.splice(pins.indexOf(p), 1); } };
    pins.push(p);
    return p;
  }
  const v = new THREE.Vector3();
  function placePins() {
    const w = el.clientWidth, h = el.clientHeight;
    for (const p of pins) {
      v.copy(p.pos).project(camera);
      const on = p.visible && v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05;
      p.el.style.display = on ? '' : 'none';
      if (on) p.el.style.transform = `translate(-50%,-50%) translate(${(v.x + 1) / 2 * w}px,${(1 - v.y) / 2 * h}px)`;
    }
  }

  /* clique e passagem do mouse, ignorando arrasto */
  const ray = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  function hit(e, targets) {
    const r = renderer.domElement.getBoundingClientRect();
    mouse.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    const seen = (obj) => { for (let n = obj; n; n = n.parent) if (!n.visible) return false; return true; };
    return ray.intersectObjects(targets(), false).find((h) => seen(h.object)) ?? null;
  }
  function onPick(targets, click, hover) {
    let down = null;
    const c = renderer.domElement;
    c.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; fly = null; });
    c.addEventListener('pointerup', (e) => {
      if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6) click(hit(e, targets), e);
      down = null;
    });
    c.addEventListener('pointermove', (e) => {
      if (down || e.pointerType === 'touch') return;
      const h = hit(e, targets);
      c.style.cursor = h ? 'pointer' : 'grab';
      hover?.(h, e);
    });
    c.addEventListener('pointerleave', (e) => hover?.(null, e));
  }

  function zoom(f) {
    const d = camera.position.clone().sub(controls.target);
    d.setLength(THREE.MathUtils.clamp(d.length() * f, controls.minDistance, controls.maxDistance));
    flyTo(controls.target.clone().add(d).toArray(), controls.target.toArray(), 350);
  }

  /* acabamento só onde a máquina aguenta: se ficar abaixo de ~28 quadros, volta ao render simples */
  const canFinish = !mobile() && renderer.getContext().getExtension('EXT_color_buffer_float');   // sem ela a tela sai preta
  let composer = canFinish ? finishing(renderer, scene, camera, { aoRadius: o.aoRadius, bloom: o.bloom }) : null;
  renderer.domElement.dataset.finish = composer ? 'on' : 'off';
  let frames = 0, slow = 0, last = 0;

  const resize = () => {
    const w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight;
    const ratio = Math.min(devicePixelRatio, mobile() || composer ? 1.25 : 1.75);
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h);
    composer?.setPixelRatio(ratio);
    composer?.setSize(w, h);
    camera.aspect = w / h;
    /* tela em pé: abre o campo para a maquete caber */
    camera.fov = (o.fov ?? 38) * (camera.aspect < 1 ? 1 + (1 - camera.aspect) * .75 : 1);
    camera.updateProjectionMatrix();
  };
  addEventListener('resize', resize);
  resize();

  const compass = { el: null };
  renderer.setAnimationLoop((now) => {
    if (fly) {
      const k = Math.min(1, (now - fly.start) / fly.ms);
      const e = k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
      camera.position.lerpVectors(fly.p0, fly.p1, e);
      controls.target.lerpVectors(fly.t0, fly.t1, e);
      if (k >= 1) fly = null;
    }
    controls.update();
    for (const t of ticks) t(now);
    if (compass.el) compass.el.style.rotate = `${controls.getAzimuthalAngle()}rad`;
    time.value = reduce ? 0 : now / 1000;
    if (composer) {
      composer.render();
      if (frames > 20 && frames <= 110 && last) slow += Math.min(100, now - last);
      if (++frames === 111 && slow / 90 > 36) {
        composer.passes.forEach((p) => p.dispose?.()); composer.dispose();
        composer = null; renderer.domElement.dataset.finish = 'off';
      }
      last = now;
    } else renderer.render(scene, camera);
    placePins();
  });

  return { renderer, scene, camera, controls, sun, hemi, setSun, setSky, setEnv, finished: () => !!composer, flyTo, pin, pins, onPick, zoom, compass, onTick: (f) => ticks.push(f) };
}

/* botões de bússola, zoom, início e ajuda */
export function navButtons(parent, st, { home, help, extra = '' }) {
  const n = parent.appendChild(Object.assign(document.createElement('div'), { className: 'navctl' }));
  n.innerHTML = `<button data-n="north" title="Norte para cima"><i class="needle">▲<small>N</small></i></button>${extra}
    <button data-n="in" aria-label="Aproximar">+</button><button data-n="out" aria-label="Afastar">−</button>
    <button data-n="home" aria-label="Vista inicial">⌂</button><button data-n="help" aria-label="Como usar">?</button>`;
  st.compass.el = $('.needle', n);
  n.addEventListener('click', (e) => {
    const a = e.target.closest('button')?.dataset.n;
    if (a === 'in') st.zoom(.75);
    if (a === 'out') st.zoom(1.33);
    if (a === 'home') home();
    if (a === 'help') help();
    if (a === 'north') {
      const t = st.controls.target, d = st.camera.position.clone().sub(t);
      const r = Math.hypot(d.x, d.z);
      st.flyTo([t.x, t.y + d.y, t.z + r], t.toArray(), 700);
    }
  });
  return n;
}

export function modal(html) {
  const m = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'modal' }));
  m.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true">${html}</div>`;
  m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-close]')) m.remove(); });
  m.querySelector('button')?.focus();
  const esc = (e) => { if (e.key === 'Escape') m.remove(); if (!m.isConnected) removeEventListener('keydown', esc); };
  addEventListener('keydown', esc);
  return m;
}
export const helpCards = (rows) => rows.map(([i, t, d]) => `<div class="help-row"><i>${i}</i><div><b>${t}</b><span>${d}</span></div></div>`).join('');

export function toast(text) {
  $('.toast')?.remove();
  const t = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'toast', textContent: text }));
  setTimeout(() => t.remove(), 3200);
}

/* ---------- cenário ---------- */

/* placa de texto deitada no chão (nome de rua, de bloco) */
export function label(parent, text, x, y, z, size = 6, color = '#6d675c', rot = 0) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 96;
  const g = c.getContext('2d');
  g.font = '600 52px "Red Hat Mono", monospace';
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = color;
  g.fillText(text, 256, 50);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size * 5.33, size), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  m.rotation.set(-Math.PI / 2, 0, rot);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

/* árvores instanciadas: tronco + 3 copas; palm = palmeira */
let flora = null, potLeaf = null;
export function trees(parent, list, colors = ['#5d8a4a', '#6f9c52', '#4b7a43', '#86a85a'], rnd = seeded(3)) {
  flora ??= foliage();
  const trunk = new THREE.CylinderGeometry(.11, .22, 1, 7);
  const round = list.filter((t) => !t.palm);
  const palms = list.filter((t) => t.palm);
  const mk = (geo, material, n) => {
    const m = new THREE.InstancedMesh(geo, material, Math.max(1, n));
    m.count = n; m.castShadow = true; m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const trunks = mk(trunk, mat('#6e5a47'), list.length);
  const crowns = mk(flora.crown, flora.leafMat, round.length * 3);
  const fronds = mk(flora.palm, flora.palmMat, palms.length * 9);
  const d = new THREE.Object3D(), c = new THREE.Color();
  let ti = 0, ci = 0, fi = 0;
  for (const t of list) {
    const s = t.s ?? 1, y = t.y ?? 0, h = (t.palm ? 5.2 : 2.2) * s;
    d.position.set(t.x, y + h / 2, t.z); d.scale.set(s, h, s); d.rotation.set(0, 0, 0); d.updateMatrix();
    trunks.setMatrixAt(ti++, d.matrix);
    const tone = t.color ?? colors[Math.floor(rnd() * colors.length)];
    if (t.palm) {
      for (let i = 0; i < 9; i++) {
        d.position.set(t.x, y + h, t.z); d.scale.setScalar(s * (.85 + rnd() * .3));
        d.rotation.set(0, (i / 9) * Math.PI * 2 + rnd() * .3, (i % 3) * .22 - .1, 'YZX'); d.updateMatrix();
        fronds.setMatrixAt(fi, d.matrix); fronds.setColorAt(fi++, c.set(tone).multiplyScalar(1.15));
      }
    } else {
      for (let i = 0; i < 3; i++) {
        const k = (i ? 1.05 : 1.55) * s;
        d.position.set(t.x + (i ? (rnd() - .5) * 1.8 * s : 0), y + h + (i ? (rnd() - .3) * s : .55 * s), t.z + (i ? (rnd() - .5) * 1.8 * s : 0));
        d.scale.set(k, k * .92, k); d.rotation.set(0, rnd() * 6, 0); d.updateMatrix();
        crowns.setMatrixAt(ci, d.matrix); crowns.setColorAt(ci++, c.set(tone).multiplyScalar(1 + rnd() * .35));
      }
    }
  }
}

export function car(parent, x, z, rot, color) {
  const g = group(parent, x, 0, z);
  g.rotation.y = rot;
  box(g, 1.9, .62, 4.2, mat(color, { roughness: .35, metalness: .3 }), 0, .35);
  box(g, 1.7, .55, 2.1, mat('#26303b', { roughness: .15, metalness: .6 }), 0, .95, -.15);
  box(g, 1.72, .08, 1.7, mat(color, { roughness: .35, metalness: .3 }), 0, 1.5, -.2);
  for (const sx of [-.9, .9]) for (const sz of [-1.35, 1.35]) {
    const w = disc(g, .36, .26, '#17181a', sx, .23, sz);
    w.rotation.z = Math.PI / 2; w.position.y = .36;
  }
  return g;
}
export const CAR_COLORS = ['#f2f2f2', '#c9ccd1', '#2b2d31', '#8d1f2b', '#2f4a6b', '#d8d3c8'];

/* poste de luz com lâmpada que acende à noite */
export const lampMat = new THREE.MeshStandardMaterial({ color: '#fff3d0', emissive: '#ffcf7a', emissiveIntensity: 0 });
export function lamp(parent, x, z) {
  box(parent, .14, 4.2, .14, '#3d3f44', x, 0, z);
  box(parent, .55, .18, .55, lampMat, x, 4.2, z, false);
}

/* quarteirões ao redor: prédios claros com faixas de janela */
export function city(parent, { inner = 60, outer = 190, count = 190, wall = '#dcd8d0', glass, seed = 11 }) {
  const rnd = seeded(seed);
  const walls = new THREE.InstancedMesh(unit, mat(wall, { surface: glass ? 'plain' : 'facade' }), count);
  const tones = ['#ffffff', '#f3e6d6', '#e3e9ee', '#f0d9cb', '#dfe6dc'], tint = new THREE.Color();
  const bands = new THREE.InstancedMesh(unit, glass ?? mat('#b7bdc4', { roughness: .4 }), count * 5);
  const roofs = new THREE.InstancedMesh(unit, mat('#b9876a'), count);
  const d = new THREE.Object3D();
  let n = 0, b = 0, r = 0;
  const step = 17;
  for (let gx = -outer; gx <= outer && n < count; gx += step) {
    for (let gz = -outer; gz <= outer && n < count; gz += step) {
      if (Math.max(Math.abs(gx), Math.abs(gz)) < inner || rnd() < .22) continue;
      const w = 6 + rnd() * 7, dp = 6 + rnd() * 7, tall = rnd() < .07;
      const h = tall ? 16 + rnd() * 18 : 3 + rnd() * 6;
      const x = gx + (rnd() - .5) * 4, z = gz + (rnd() - .5) * 4;
      d.position.set(x, h / 2, z); d.scale.set(w, h, dp); d.updateMatrix(); walls.setMatrixAt(n, d.matrix); walls.setColorAt(n++, tint.set(tones[Math.floor(rnd() * tones.length)]));
      for (let y = 2; glass && y < h - 1 && b < count * 5; y += 3) {
        d.position.set(x, y, z); d.scale.set(w + .08, 1, dp * .8); d.updateMatrix(); bands.setMatrixAt(b++, d.matrix);
      }
      if (!tall) { d.position.set(x, h + .25, z); d.scale.set(w + .4, .5, dp + .4); d.updateMatrix(); roofs.setMatrixAt(r++, d.matrix); }
    }
  }
  walls.count = n; bands.count = b; roofs.count = r;
  for (const m of [walls, bands, roofs]) { m.castShadow = true; m.receiveShadow = true; parent.add(m); }
}

/* ---------- móveis (metros). Frente da unidade = +z ---------- */
export const furn = {
  bed(p, x, z, rot = 0, cover = '#8d99ae') {
    const g = group(p, x, 0, z); g.rotation.y = rot;
    box(g, 1.7, .28, 2.1, '#8a684c');
    box(g, 1.6, .22, 2, '#f4f1ea', 0, .28);
    box(g, 1.64, .06, 1.25, cover, 0, .5, .4);
    box(g, .62, .14, .36, '#ffffff', -.4, .5, -.72);
    box(g, .62, .14, .36, '#ffffff', .4, .5, -.72);
    box(g, 1.75, .95, .1, '#6d503a', 0, 0, -1.08);
    box(g, .45, .45, .4, '#a98a6d', -1.12, 0, -.8);
    disc(g, .13, .24, mat('#ffe6bd', { emissive: '#ffb858', emissiveIntensity: .5 }), -1.12, .45, -.8);
  },
  sofa(p, x, z, rot = 0, color = '#c7bcab') {
    const g = group(p, x, 0, z); g.rotation.y = rot;
    box(g, 2.2, .32, .9, color, 0, .08);
    box(g, 2.2, .55, .22, color, 0, .3, -.38);
    for (const s of [-1.02, 1.02]) box(g, .18, .35, .9, color, s, .3);
    for (const s of [-.5, .5]) box(g, .95, .14, .68, '#d9d0c1', s, .4, .06);
    box(g, .4, .3, .14, '#8d1f2b', -.7, .52, -.2);
  },
  rug(p, x, z, w, d, color = '#a7766a') { box(p, w, .02, d, color, x, 0, z, false); },
  coffee(p, x, z) { box(p, 1, .06, .6, '#6d503a', x, .34, z); box(p, .8, .32, .4, '#2b2b2e', x, .02, z); },
  tv(p, x, z, rot = 0) {
    const g = group(p, x, 0, z); g.rotation.y = rot;
    box(g, 1.9, .42, .4, '#7b5c44');
    box(g, 1.5, .86, .06, mat('#101216', { roughness: .2, metalness: .5 }), 0, .72);
  },
  dining(p, x, z) {
    disc(p, .6, .06, '#8a684c', x, .72, z);
    disc(p, .07, .72, '#33353a', x, 0, z);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4, g = group(p, x + Math.cos(a) * .8, 0, z + Math.sin(a) * .8);
      g.rotation.y = -a - Math.PI / 2;
      box(g, .4, .06, .4, '#d9d0c1', 0, .45);
      box(g, .4, .45, .05, '#d9d0c1', 0, .5, -.18);
      box(g, .06, .45, .06, '#4a3a2c');
    }
  },
  kitchen(p, x, z, w = 2.6, rot = 0) {
    const g = group(p, x, 0, z); g.rotation.y = rot;
    box(g, w, .86, .62, '#4d5359');
    box(g, w + .04, .05, .66, '#e8e4dc', 0, .86);
    box(g, w, .6, .36, '#e8e4dc', 0, 1.5, -.13);
    box(g, .5, .02, .4, '#22252a', -w * .22, .91);
    box(g, .55, .02, .36, '#9aa1a8', w * .24, .91);
    box(g, .7, 1.8, .66, mat('#c9ced3', { metalness: .6, roughness: .3 }), w / 2 + .4);
  },
  bath(p, x, z, rot = 0) {
    const g = group(p, x, 0, z); g.rotation.y = rot;
    box(g, .38, .4, .55, '#fbfbfb', -.55, 0, .2);
    box(g, .42, .4, .18, '#fbfbfb', -.55, .4, -.1);
    box(g, .7, .8, .45, '#a98a6d', .15, 0, -.05);
    box(g, .74, .06, .48, '#fbfbfb', .15, .8, -.05);
    box(g, .9, .04, .9, '#cfe3e8', .75, .02, .7);
    box(g, .04, 1.3, .9, mat('#bfe3ee', { transparent: true, opacity: .35, roughness: .1 }), .29, .06, .7, false);
  },
  wardrobe(p, x, z, w = 1.6, rot = 0) {
    const g = group(p, x, 0, z); g.rotation.y = rot;
    box(g, w, 2.2, .55, '#d8cdbc');
    box(g, .03, 1.9, .02, '#8a684c', 0, .15, .29);
  },
  desk(p, x, z, rot = 0) {
    const g = group(p, x, 0, z); g.rotation.y = rot;
    box(g, 1.3, .05, .6, '#a98a6d', 0, .72);
    for (const s of [-.6, .6]) box(g, .05, .72, .55, '#33353a', s);
    box(g, .6, .36, .04, '#15171b', 0, .82, -.2);
    box(g, .45, .08, .45, '#33353a', 0, .45, .55);
  },
  plant(p, x, z, s = 1) {
    disc(p, .17 * s, .34 * s, '#b5654a', x, 0, z);
    flora ??= foliage();
    potLeaf ??= Object.assign(flora.leafMat.clone(), { color: new THREE.Color('#5c9650') });
    const leaf = new THREE.Mesh(flora.crown, potLeaf);
    leaf.scale.set(.34 * s, .46 * s, .34 * s); leaf.position.set(x, .7 * s, z); leaf.castShadow = true; p.add(leaf);
  }
};

/* apartamento mobiliado w×d, origem no centro, fachada em +z. wallH baixo = vista de cima */
export function apartment(parent, w, d, { wallH = 1.25, mirror = false, cover } = {}) {
  const g = group(parent);
  if (mirror) g.scale.x = -1;
  const wall = mat('#f1ede4');
  const W = w / 2, D = d / 2, t = .12;
  box(g, w, .1, d, '#c9a57e', 0, -.1);
  box(g, w * .42, .105, d * .36, '#dfe3e6', W - w * .21, -.1, -D + d * .18, false);
  const wl = (len, x, z, along = 'x') => box(g, along === 'x' ? len : t, wallH, along === 'x' ? t : len, wall, x, 0, z);
  wl(w, 0, -D); wl(d, -W, 0, 'z'); wl(d, W, 0, 'z');
  for (const s of [-1, 1]) wl(w * .14, s * W * .86, D);               // fachada com porta de varanda larga
  wl(d * .34, -W + w * .44, -D + d * .17, 'z');                        // suíte
  wl(w * .28, -W + w * .14, -D + d * .46);
  wl(d * .2, W - w * .42, -D + d * .1, 'z');                           // banheiro
  wl(w * .3, W - w * .15, -D + d * .36);
  furn.bed(g, -W + w * .2, -D + d * .19, 0, cover);
  furn.wardrobe(g, -W + .38, -D + d * .385, d * .13, Math.PI / 2);
  furn.bath(g, W - w * .22, -D + .45);
  furn.kitchen(g, W - .38, -D + d * .58, d * .22, -Math.PI / 2);
  furn.dining(g, W - w * .3, D - d * .2);
  furn.rug(g, -W + w * .27, D - d * .25, w * .38, d * .3);
  furn.sofa(g, -W + w * .12, D - d * .25, Math.PI / 2);
  furn.coffee(g, -W + w * .31, D - d * .25);
  furn.tv(g, -W + w * .51, D - d * .25, -Math.PI / 2);
  furn.plant(g, W - .4, D - .4);
  box(g, w * .8, .08, 1.1, '#bfb7a9', 0, -.1, D + .55);                // varanda
  box(g, w * .8, .75, .04, mat('#cfe6ee', { transparent: true, opacity: .4, roughness: .05 }), 0, 0, D + 1.08, false);
  furn.plant(g, -w * .32, D + .55, .8);
  return g;
}
