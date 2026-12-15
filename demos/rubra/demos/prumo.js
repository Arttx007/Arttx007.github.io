/* Edifício Prumo: 18 andares, andar que abre mobiliado, dia/noite e tour 360° */
import { THREE, $, $$, stage, mat, lampMat, navButtons, modal, helpCards, openWa, seeded, mobile, reduce } from './lib.js';
import { buildBlock, grounds, planSVG, SLOTS, FH } from './predio.js';

export const brand = { title: 'Edifício Prumo', theme: 'prumo' };

const FLOORS = 18;
const KINDS = {
  ponta: { name: 'Tipo de ponta', note: 'Finais 01, 04, 05 e 08 · 2 quartos com suíte e varanda, duas fachadas', area: '52,30 m²' },
  meio: { name: 'Tipo de meio', note: 'Finais 02, 03, 06 e 07 · 2 quartos com suíte e varanda', area: '46,80 m²' },
  garden: { name: 'Garden', note: 'Térreo · 2 quartos com suíte e área privativa', area: '52,30 + 24,60 m²' }
};
const SIDE = (s) => `${s.sun === 'nascente' ? 'Frente leste, sol da manhã' : 'Frente oeste, sol da tarde'} · ${s.end ? 'esquina da torre' : 'meio da fachada'}`;
const AMENITIES = ['piscina', 'gourmet', 'salao', 'praca', 'pet', 'academia', 'play', 'quadra', 'bike', 'portaria'];

export function start(root) {
  const st = stage(root, { sky: '#0e1330', shadowSize: 75, hemi: .95 });
  const { scene, camera } = st;
  const neighbourGlass = new THREE.MeshStandardMaterial({ color: '#6d7480', emissive: '#ffcf8a', emissiveIntensity: 0, roughness: .4 });
  const spots = grounds(scene, { items: { accent: '#b3122b' }, ground: '#938c80', neighbours: '#c4beb4', neighbourGlass, streetName: 'AV. DO PRUMO' });
  const tower = buildBlock(scene, { floors: FLOORS, rotY: Math.PI / 2, base: '#d6bfb1', accent: '#8e1c2c', trim: '#efe7df', glass: '#33414f', litRatio: .38, seed: 17, penthouse: false });

  const rnd = seeded(77);
  for (const u of tower.units) {
    u.number = u.f * 100 + u.slot.final;
    u.kind = u.f === 1 ? 'garden' : u.slot.end ? 'ponta' : 'meio';
    u.free = rnd() < .66;
    u.base = u.body.material;
  }
  const hl = mat('#ff6a78', { emissive: '#e0203a', emissiveIntensity: .6 });
  const hov = mat('#ffb0a6', { emissive: '#e0203a', emissiveIntensity: .25 });
  let floor = 0, picked = 12, unit = null, kind = null, night = true, spin = false, tab = 'apts';

  function setNight(on) {
    night = on;
    st.setSky(on ? '#0e1330' : '#bcd4ea');
    
    st.setSun(on ? 17.4 : 10.5);
    st.sun.intensity = on ? .35 : 2.5;
    if (on) st.sun.color.set('#8ea2ff');
    st.hemi.intensity = on ? .95 : .55;
    scene.environmentIntensity = on ? .12 : .35;
    tower.lit.emissiveIntensity = on ? 1.5 : 0;
    lampMat.emissiveIntensity = on ? 2.4 : 0;
    neighbourGlass.emissiveIntensity = on ? .35 : 0;
  }

  const ui = root.appendChild(Object.assign(document.createElement('div'), { className: 'ui' }));
  ui.innerHTML = `
    <header class="top">
      <div class="logo"><b>PRUMO</b><small>EDIFÍCIO RESIDENCIAL</small></div>
      <nav class="menu"><button data-go="about">Empreendimento</button><button data-go="apts">Andares</button><button data-go="fun">Lazer</button></nav>
      <button class="ghost" id="dayNight"></button><button class="ghost" id="spin">Tour 360°</button><button class="cta" id="visit">Agendar visita</button>
    </header>
    <button class="open-panel" id="openPanel">☰ Apartamentos e lazer</button>
    <aside class="panel left" id="panel">
      <nav class="tabs pill"><button data-tab="apts" class="on">Apartamentos</button><button data-tab="fun">Lazer</button><button data-tab="about">Sobre</button><button class="x" id="closePanel" aria-label="Fechar painel">×</button></nav>
      <div class="body" id="body"></div>
    </aside>
    <nav class="rail" id="rail" aria-label="Andares">${Array.from({ length: FLOORS }, (_, i) => FLOORS - i).map((n) => `<button data-floor="${n}">${n === 1 ? 'T' : n}</button>`).join('')}</nav>
    <div class="floorbar" id="floorbar" hidden>
      <button class="ghost" id="back">‹ Voltar</button>
      <div class="stepper"><button data-step="-1" aria-label="Andar abaixo">‹</button><b id="floorName"></b><button data-step="1" aria-label="Andar acima">›</button></div>
      <button class="ghost" id="topView">Vista de topo</button>
    </div>
    <aside class="panel right" id="card" hidden></aside>
    <div class="hint" id="hint">Escolha um andar na torre ou na barra ao lado</div>
    <div class="tip" id="tip" hidden></div>`;

  const body = $('#body', ui);
  const thumbs = {};
  function render() {
    if (tab === 'apts') {
      body.innerHTML = `<p>Escolha um andar na torre ou na barra ao lado: ele se abre com os oito apartamentos mobiliados.</p>
        ${Object.entries(KINDS).map(([id, k]) => `<button class="row kind ${kind === id ? 'on' : ''}" data-kind="${id}">${planSVG(id === 'meio')}<span><b>${k.name}</b><small>${k.note}</small></span></button>`).join('')}
        <button class="cta wide" id="enter">Entrar no ${picked}º andar</button>`;
    } else if (tab === 'fun') {
      body.innerHTML = `<p>Lazer completo do condomínio. Toque para ir até cada espaço.</p><div class="cards">${AMENITIES.map((id) =>
        `<button data-spot="${id}"><img src="${thumbs[id] ?? ''}" alt=""><span>${spots[id].name}</span></button>`).join('')}</div>`;
    } else {
      body.innerHTML = `<h4>Edifício Prumo</h4><p>Uma torre de 18 pavimentos com lazer completo no térreo, no bairro Alto do Prumo.</p>
        <ul class="facts"><li><b>18</b> pavimentos</li><li><b>8</b> apartamentos por andar</li><li><b>${tower.units.filter((u) => u.free).length}</b> disponíveis</li><li><b>2</b> quartos com suíte</li></ul>
        <p class="fine">Projeto fictício de demonstração. Áreas, disponibilidade e imagens são ilustrativas.</p>`;
    }
  }
  const setTab = (t) => { tab = t; $$('[data-tab]', ui).forEach((x) => x.classList.toggle('on', x.dataset.tab === t)); render(); if (mobile()) $('#panel', ui).classList.add('open'); };
  const paint = () => { for (const u of tower.units) u.body.material = kind && u.kind === kind && u.free ? hl : u.base; };

  const HOME = mobile() ? [[120, 55, 70], [0, 26, 0]] : [[96, 44, 62], [0, 25, -6]];
  const spotPins = AMENITIES.map((id) => {
    const p = st.pin(spots[id].pos, '<i></i>', () => goSpot(id), 'ringpin');
    p.el.title = spots[id].name;
    return p;
  });
  const aptPins = [];

  function inside(on) {
    $('#panel', ui).hidden = on;
    $('#rail', ui).hidden = on;
    $('#openPanel', ui).hidden = on;
    $('#floorbar', ui).hidden = !on;
    spotPins.forEach((p) => { p.visible = !on; });
  }

  function openFloor(n) {
    floor = picked = n;
    unit = null;
    spin = false;
    kind = null; paint();
    tower.openFloor(n);
    inside(true);
    $('#floorName', ui).textContent = n === 1 ? 'Térreo' : `${n}º andar`;
    $$('[data-floor]', ui).forEach((b) => b.classList.toggle('on', +b.dataset.floor === n));
    const y = (n - 1) * FH;
    st.flyTo(mobile() ? [30, y + 56, 24] : [24, y + 36, 24], [0, y, mobile() ? 0 : -2]);
    aptPins.splice(0).forEach((p) => p.remove());
    scene.updateMatrixWorld(true);
    const units = tower.floors[n - 1].units;
    for (const u of units) {
      const p = tower.worldPos(u);
      aptPins.push(st.pin([p.x, p.y + .6, p.z], `<b class="${u.free ? 'ok' : 'no'}"></b>${u.number}`, () => openApt(u), 'tag'));
    }
    const cell = (u) => `<button data-apt="${u.slot.final}" class="${u.free ? '' : 'sold'}">${u.number}</button>`;
    const card = $('#card', ui);
    card.hidden = false;
    card.innerHTML = `<small class="kicker">${n === 1 ? 'Térreo' : n + 'º andar'}</small><h2>Escolha o apartamento</h2>
      <p>Oito apartamentos por andar. Os de ponta abrem para duas fachadas; os de meio são espelhados entre si.</p>
      <div class="miniplan"><i>FACHADA OESTE</i><div>${units.filter((u) => !u.slot.front).sort((a, b) => a.slot.col - b.slot.col).map(cell).join('')}</div>
      <span></span><div>${units.filter((u) => u.slot.front).map(cell).join('')}</div><i>FACHADA LESTE</i></div>
      <div class="list">${units.map((u) => `<button data-apt="${u.slot.final}"><b>${u.number}</b><span>${KINDS[u.kind].name}<small>${SIDE(u.slot)}</small></span><em>${u.free ? '›' : 'vendido'}</em></button>`).join('')}</div>`;
    $('#hint', ui).textContent = 'Clique num apartamento para entrar nele';
  }

  function openApt(u) {
    unit = u;
    scene.updateMatrixWorld(true);
    const p = tower.worldPos(u);
    const side = u.slot.front ? 1 : -1;
    st.flyTo([p.x + side * 6, p.y + 12, p.z + 4.5], [p.x, p.y - 1.4, p.z]);
    aptPins.forEach((pin) => { pin.visible = false; });
    const k = KINDS[u.kind];
    $('#card', ui).innerHTML = `<button class="x" id="closeApt" aria-label="Fechar">×</button>
      <small class="kicker">${u.f === 1 ? 'Térreo' : u.f + 'º andar'} · ${u.free ? 'disponível' : 'vendido'}</small><h2>Apto ${u.number}</h2>
      <p class="accent">${k.name}</p><p class="big">${k.area}</p><p>${SIDE(u.slot)}</p>${planSVG(u.slot.col % 2 === 1)}
      <button class="cta wide" id="want">${u.free ? 'Quero este apartamento' : 'Ver opções parecidas'}</button>`;
    $('#hint', ui).textContent = 'Gire e aproxime para ver cada ambiente';
  }

  function home() {
    floor = 0; unit = null; spin = false;
    tower.openFloor(0);
    inside(false);
    $('#card', ui).hidden = true;
    aptPins.splice(0).forEach((p) => p.remove());
    $$('[data-floor]', ui).forEach((b) => b.classList.remove('on'));
    $('#hint', ui).textContent = 'Escolha um andar na torre ou na barra ao lado';
    st.flyTo(...HOME);
  }

  function goSpot(id) {
    if (floor) home();
    const s = spots[id];
    st.flyTo([s.pos[0] + 18, 16, s.pos[2] + 15], s.pos);
    $('#hint', ui).textContent = s.name;
    if (mobile()) $('#panel', ui).classList.remove('open');
  }

  const help = () => modal(`<div class="logo big"><b>PRUMO</b><small>EDIFÍCIO RESIDENCIAL</small></div><h3>Entre em qualquer andar</h3>
    ${helpCards([['↻', 'Girar', mobile() ? 'Arraste com um dedo' : 'Clique e arraste'], ['⊕', 'Aproximar', mobile() ? 'Pinça com dois dedos' : 'Rodinha do mouse'], ['▤', 'Abrir um andar', 'Toque na torre ou na barra de andares'], ['☾', 'Dia e noite', 'Troque a luz no topo da tela']])}
    <button class="cta wide" data-close>Começar a explorar</button>`);
  navButtons(ui, st, { home, help });

  const dn = () => { $('#dayNight', ui).textContent = night ? '☾ Noite' : '☀ Dia'; };
  ui.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.tab) { setTab(d.tab); if (d.tab === 'fun') st.flyTo([62, 55, 48], [16, 0, -4]); }
    else if (d.go) { if (floor) home(); setTab(d.go); if (d.go === 'fun') st.flyTo([62, 55, 48], [16, 0, -4]); else st.flyTo(...HOME); }
    else if (d.kind) { kind = kind === d.kind ? null : d.kind; paint(); render(); }
    else if (d.floor) openFloor(+d.floor);
    else if (d.step) openFloor(THREE.MathUtils.clamp(floor + +d.step, 1, FLOORS));
    else if (d.apt) openApt(tower.floors[floor - 1].units[+d.apt - 1]);
    else if (d.spot) goSpot(d.spot);
    else if (b.id === 'enter') openFloor(picked);
    else if (b.id === 'back') home();
    else if (b.id === 'closeApt') openFloor(floor);
    else if (b.id === 'topView') { const y = (floor - 1) * FH; st.flyTo([.1, y + 52, 0], [0, y, 0]); }
    else if (b.id === 'dayNight') { setNight(!night); dn(); }
    else if (b.id === 'spin') { if (floor) home(); spin = !spin; b.classList.toggle('on', spin); }
    else if (b.id === 'visit') openWa('Olá! Quero agendar uma visita ao Edifício Prumo.');
    else if (b.id === 'want') openWa(`Olá! Tenho interesse no apto ${unit.number} do Edifício Prumo.`);
    else if (b.id === 'openPanel') $('#panel', ui).classList.add('open');
    else if (b.id === 'closePanel') $('#panel', ui).classList.remove('open');
  });

  const tip = $('#tip', ui);
  let hovered = 0;
  st.onPick(
    () => tower.units.flatMap((u) => floor && u.hit ? [u.hit] : u.meshes),
    (hit) => {
      const u = hit?.object.userData.unit;
      if (!u) return;
      if (floor === u.f) openApt(u); else openFloor(u.f);
    },
    (hit, e) => {
      const u = hit?.object.userData.unit ?? null;
      const f = u && !floor ? u.f : 0;
      if (f !== hovered) {
        hovered = f; paint();
        if (f) for (const x of tower.floors[f - 1].units) x.body.material = hov;
      }
      tip.hidden = !u;
      if (u) { tip.textContent = floor ? `Apto ${u.number}` : `${u.f === 1 ? 'Térreo' : u.f + 'º andar'} · abrir`; tip.style.translate = `${e.clientX + 14}px ${e.clientY + 14}px`; }
    }
  );
  st.renderer.domElement.addEventListener('pointerdown', () => { spin = false; $('#spin', ui).classList.remove('on'); });
  const up = new THREE.Vector3(0, 1, 0);
  st.onTick(() => {
    if (spin && !reduce) camera.position.sub(st.controls.target).applyAxisAngle(up, .0035).add(st.controls.target);
  });

  /* miniaturas do lazer: fotografa a própria maquete de dia */
  setNight(false);
  const canvas = Object.assign(document.createElement('canvas'), { width: 240, height: 170 });
  const g = canvas.getContext('2d');
  scene.updateMatrixWorld(true);
  for (const id of AMENITIES) {
    const [x, y, z] = spots[id].pos;
    camera.position.set(x + 11, 9, z + 10);
    camera.lookAt(x, y - 1.5, z);
    st.renderer.render(scene, camera);
    const src = st.renderer.domElement;
    const w = Math.min(src.width, src.height * 240 / 170);
    g.drawImage(src, (src.width - w) / 2, (src.height - w * 170 / 240) / 2, w, w * 170 / 240, 0, 0, 240, 170);
    thumbs[id] = canvas.toDataURL('image/jpeg', .8);
  }
  setNight(true); dn();
  render();
  if (!mobile()) $('#panel', ui).classList.add('open');
  st.flyTo([160, 80, 100], HOME[1], 0);
  st.flyTo(...HOME, 2200);
  help();
}
