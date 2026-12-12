/* Realismo sem arquivos externos: texturas por shader, céu, folhagem e oclusão de ambiente */
import * as THREE from 'three';
import { EffectComposer } from './vendor/addons/postprocessing/EffectComposer.js';
import { RenderPass } from './vendor/addons/postprocessing/RenderPass.js';
import { GTAOPass } from './vendor/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from './vendor/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from './vendor/addons/postprocessing/OutputPass.js';

export const time = { value: 0 };

/* ---------- superfícies: o desenho segue a posição no mundo, então não estica em caixa nenhuma ---------- */
const WOOD = ['#c9a57e', '#b98f68', '#8a5a36', '#9c6f4b', '#c9b193'];
export function surfaceFor(color, o) {
  if (o.surface) return o.surface;
  if (o.transparent || o.emissive || o.map || (o.metalness ?? 0) > .2) return null;
  const hex = String(color).toLowerCase();
  if (WOOD.includes(hex)) return 'wood';
  const c = new THREE.Color(color).convertLinearToSRGB(), { r, g, b } = c;
  if (g > r * 1.06 && g > b * 1.12) return 'grass';
  if (Math.max(r, g, b) - Math.min(r, g, b) < .09 && r < .42) return 'asphalt';
  return 'plain';
}

const NOISE = `
varying vec3 vWP;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
/* detalhe fino some quando fica menor que um pixel: sem cintilação */
float fine(vec2 p){ return mix(vn(p), .5, clamp(max(fwidth(p.x), fwidth(p.y)) * 1.4 - .2, 0., 1.)); }
vec2 planeUV(){ vec3 n = abs(normalize(cross(dFdx(vWP), dFdy(vWP)))); return n.y > .6 ? vWP.xz : (n.x > n.z ? vWP.zy : vWP.xy); }
`;
const PAINT = {
  plain: 'float k = (vn(p * .35) - .5) * .09 + (vn(p * 2.1) - .5) * .05 + (fine(p * 17.) - .5) * .09; diffuseColor.rgb *= 1. + k;',
  asphalt: 'float k = (vn(p * .25) - .5) * .16 + (fine(p * 9.) - .5) * .22 + (fine(p * 31.) - .5) * .18; diffuseColor.rgb *= 1. + k;',
  grass: `float a = vn(p * .22), b = vn(p * 1.3), c = fine(p * 8.), d = fine(p * 27.);
    diffuseColor.rgb *= .66 + a * .34 + b * .2 + c * .22 + d * .2; diffuseColor.r *= 1. + (a - .5) * .35;`,
  wood: `float col = floor(p.x / .2), off = h21(vec2(col, 3.)), row = floor(p.y / 1.5 + off);
    float tone = h21(vec2(col, row)), grain = fine(vec2(p.x * 45., p.y * 2.2 + tone * 9.));
    float joint = 1. - smoothstep(0., .012, abs(fract(p.x / .2) - .5) * .2 - .092) ;
    diffuseColor.rgb *= .8 + tone * .32 + (grain - .5) * .22;
    diffuseColor.rgb *= mix(1., .72, (1. - joint) * clamp(1. - fwidth(p.x) * 18., 0., 1.));`,
  paving: `vec2 q = p / .9; vec2 g = abs(fract(q) - .5); float line = smoothstep(.465, .5, max(g.x, g.y)) * clamp(1. - fwidth(q.x) * 9., 0., 1.);
    diffuseColor.rgb *= 1. + (h21(floor(q)) - .5) * .12 + (fine(p * 15.) - .5) * .1 - line * .22;`,
  facade: `diffuseColor.rgb *= 1. + (vn(p * .4) - .5) * .12 + (fine(p * 11.) - .5) * .08;
    if (abs(normalize(cross(dFdx(vWP), dFdy(vWP))).y) < .5) {
      vec2 cell = vec2(p.x / 1.9, p.y / 3.), f = fract(cell);
      float win = step(.24, f.x) * step(f.x, .76) * step(.3, f.y) * step(f.y, .8);
      vec3 pane = mix(vec3(.025, .045, .07), vec3(.2, .28, .36), h21(floor(cell)));
      diffuseColor.rgb = mix(diffuseColor.rgb, pane, mix(.28, win, clamp(1.6 - max(fwidth(cell.x), fwidth(cell.y)) * 3.5, 0., 1.)));
    }`,
  water: 'diffuseColor.rgb *= .88 + vn(p * .06 + time * .03) * .24;'
};

export function surface(material, kind) {
  if (!kind || !PAINT[kind]) return material;
  material.onBeforeCompile = (s) => {
    s.uniforms.time = time;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
      .replace('#include <fog_vertex>', `#include <fog_vertex>
        vec4 wp = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        vWP = (modelMatrix * wp).xyz;`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float time;\n' + NOISE)
      .replace('#include <color_fragment>', `#include <color_fragment>\n{ vec2 p = planeUV(); ${PAINT[kind]} }`);
    if (kind === 'water') {
      /* ondas: inclina a normal para o céu refletir quebrado */
      s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec2 p = vWP.xz; float t = time * .6;
          vec2 a = vec2(vn(p * .9 + t), vn(p * .9 - t + 7.)) - .5, b = vec2(fine(p * 3.1 - t * 1.7), fine(p * 3.1 + t * 1.3 + 3.)) - .5;
          vec2 w = a * .22 + b * .12;
          normal = normalize(normal + (viewMatrix * vec4(w.x, 0., w.y, 0.)).xyz); }`);
    }
  };
  material.customProgramCacheKey = () => 'surf-' + kind;
  return material;
}

/* ---------- céu em panorama (serve de fundo e de reflexo nos vidros e na água) ---------- */
const skies = new Map();
export function skyFor(color) {
  if (skies.has(color)) return skies.get(color);
  const base = new THREE.Color(color).convertLinearToSRGB();
  const lum = base.r * .3 + base.g * .59 + base.b * .11;
  const warm = base.r > base.b * 1.08;
  const night = lum < .3;
  const [top, mid, low] = night ? ['#050a1f', '#142048', '#4a3f66'] : warm ? ['#6d86b8', '#d9a99a', '#ffd3a1'] : ['#4f86c6', '#9fc2e4', '#e4ecf0'];
  const w = 2048, h = 1024;
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, h / 2);
  grad.addColorStop(0, top); grad.addColorStop(.62, mid); grad.addColorStop(1, low);
  g.fillStyle = grad; g.fillRect(0, 0, w, h / 2);
  const ground = g.createLinearGradient(0, h / 2, 0, h);
  ground.addColorStop(0, low); ground.addColorStop(.25, night ? '#2a2630' : '#a9a294'); ground.addColorStop(1, night ? '#15141a' : '#6f6a5e');
  g.fillStyle = ground; g.fillRect(0, h / 2, w, h / 2);
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  if (night) {
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${.2 + rnd() * .7})`; g.fillRect(rnd() * w, rnd() * h * .4, 1.6, 1.6); }
  } else {
    for (let i = 0; i < 70; i++) {                       // nuvens: montes de manchas macias
      const x = rnd() * w, y = h * (.14 + rnd() * .31), s = 30 + rnd() * 90;
      for (let k = 0; k < 14; k++) {
        const px = x + (rnd() - .5) * s * 3.4, py = y + (rnd() - .5) * s * .55, r = s * (.35 + rnd() * .6);
        const puff = g.createRadialGradient(px, py, 0, px, py, r);
        puff.addColorStop(0, warm ? 'rgba(255,226,206,.2)' : 'rgba(255,255,255,.2)'); puff.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = puff; g.fillRect(px - r, py - r, r * 2, r * 2);
      }
    }
  }
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.mapping = THREE.EquirectangularReflectionMapping;
  const sky = { texture, horizon: new THREE.Color(low), night };
  skies.set(color, sky);
  return sky;
}

/* ---------- folhagem: cartões com folhas recortadas ---------- */
function leafTexture(draw) {
  const c = Object.assign(document.createElement('canvas'), { width: 256, height: 256 });
  let seed = 5;
  draw(c.getContext('2d'), () => (seed = (seed * 16807) % 2147483647) / 2147483647);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const blade = (g, x, y, len, wid, ang, tone) => {
  g.save(); g.translate(x, y); g.rotate(ang);
  g.fillStyle = `rgb(${tone},${tone},${tone})`;
  g.beginPath(); g.ellipse(len / 2, 0, len / 2, wid / 2, 0, 0, 7); g.fill();
  g.restore();
};
export function foliage() {
  const leaves = leafTexture((g, rnd) => {
    for (let i = 0; i < 420; i++) {
      const a = rnd() * 7, d = Math.sqrt(rnd()) * 112;
      blade(g, 128 + Math.cos(a) * d, 128 + Math.sin(a) * d, 14 + rnd() * 16, 7 + rnd() * 7, rnd() * 7, Math.round(150 + rnd() * 105));
    }
  });
  const frond = leafTexture((g, rnd) => {
    for (let x = 6; x < 250; x += 6) {
      const len = 118 * Math.sin(Math.PI * (.12 + .84 * x / 256));
      for (const s of [-1, 1]) blade(g, x, 128, len * (.85 + rnd() * .25), 9, s * (1.05 + rnd() * .12), Math.round(165 + rnd() * 90));
    }
    g.fillStyle = '#b9a06a'; g.fillRect(0, 125, 250, 6);
  });
  /* copa: 18 cartões espalhados numa esfera, com a normal apontando para fora */
  let seed = 9;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pos = [], nor = [], uv = [], q = new THREE.Quaternion(), v = new THREE.Vector3(), n = new THREE.Vector3();
  const quad = [[-1, -1, 0, 0], [1, -1, 1, 0], [1, 1, 1, 1], [-1, -1, 0, 0], [1, 1, 1, 1], [-1, 1, 0, 1]];
  for (let i = 0; i < 18; i++) {
    const center = new THREE.Vector3(rnd() - .5, rnd() - .5, rnd() - .5).normalize().multiplyScalar(.25 + rnd() * .5);
    q.setFromEuler(new THREE.Euler(rnd() * 6, rnd() * 6, rnd() * 6));
    for (const [x, y, u, w] of quad) {
      v.set(x * .62, y * .62, 0).applyQuaternion(q).add(center);
      n.copy(v).normalize().add(new THREE.Vector3(0, .35, 0)).normalize();
      pos.push(v.x, v.y, v.z); nor.push(n.x, n.y, n.z); uv.push(u, w);
    }
  }
  const crown = new THREE.BufferGeometry();
  crown.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  crown.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  crown.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  /* folha de palmeira: faixa que sai do tronco, sobe um pouco e cai */
  const palm = new THREE.PlaneGeometry(3.4, 1.5, 10, 2);
  const p = palm.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + 1.7, across = p.getY(i), k = x / 3.4;
    p.setXYZ(i, x, Math.sin(k * 2.1) * .75 - k * k * .95 - Math.abs(across) * .28, across * (1 - k * .35));
  }
  palm.computeVertexNormals();
  const material = (map) => new THREE.MeshStandardMaterial({ map, alphaTest: .45, side: THREE.DoubleSide, roughness: .8, shadowSide: THREE.DoubleSide });
  return { crown, palm, leafMat: material(leaves), palmMat: material(frond) };
}

/* ---------- acabamento: oclusão de ambiente nos cantos, antisserrilhado e brilho opcional ---------- */
export function finishing(renderer, scene, camera, { aoRadius = 1.1, bloom = 0 } = {}) {
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 2 });
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));
  const ao = new GTAOPass(scene, camera, 2, 2);
  ao.updateGtaoMaterial({ radius: aoRadius, distanceExponent: 1.5, thickness: 1, scale: 1.1, samples: 12 });
  ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
  ao.blendIntensity = .85;
  /* vidro, marcação invisível e folhas recortadas não podem escurecer os cantos como parede */
  ao._overrideVisibility = function () {
    this.scene.traverse((o) => {
      if (o.visible && (o.isPoints || o.isLine || o.material?.transparent || o.material?.alphaTest)) { o.visible = false; this._visibilityCache.push(o); }
    });
  };
  composer.addPass(ao);
  if (bloom) composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), bloom, .5, .92));
  composer.addPass(new OutputPass());
  return composer;
}
