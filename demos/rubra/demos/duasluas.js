/* Condomínio Duas Luas: 2 blocos, espelho de vendas, explodir, sol e lazer */
import { THREE, $, $$, stage, mat, label, navButtons, modal, helpCards, toast, openWa, seeded, mobile } from './lib.js';
import { buildBlock, grounds, planSVG, FH } from './predio.js';

export const brand = { title: 'Condomínio Duas Luas', theme: 'duasluas' };

const TYPES = [
  { id: 'varanda', name: '2 quartos com varanda', note: 'Finais 02, 03, 06 e 07', area: 44.41 },
  { id: 'suite', name: '2 quartos com suíte e varanda', note: 'Finais 01, 04, 05 e 08', area: 52.3 },
  { id: 'pcd', name: '1 quarto adaptado (PcD)', note: 'Térreo, 44,41 m²', area: 44.41 },
  { id: 'garden', name: '2 quartos e garden', note: 'Térreo com área privativa', area: 44.41, out: 18.2 },
  { id: 'sgarden', name: '2 quartos, suíte e garden', note: 'Térreo, garden com spa', area: 52.3, out: 24.6 },
  { id: 'cob2', name: 'Cobertura duplex 2 quartos', note: '89,91 m², terraço', area: 89.91, out: 21.4 },
  { id: 'cob3', name: 'Cobertura duplex 3 quartos', note: '97,58 m², suíte e terraço', area: 97.58, out: 26.8 }
];
const typeOf = (u, floors) => {
  if (u.f === floors) return u.slot.end ? 'cob3' : 'cob2';
  if (u.f === 1) return u.slot.final === 6 ? 'pcd' : u.slot.end ? 'sgarden' : 'garden';
  return u.slot.end ? 'suite' : 'varanda';
};
const AMENITIES = {
  'Piscina e salão': [['piscina', 'Piscina com solário'], ['salao', 'Salão de festas'], ['gourmet', 'Espaço gourmet']],
  'Esporte e família': [['quadra', 'Quadra'], ['play', 'Playground'], ['academia', 'Academia ao ar livre'], ['pet', 'Pet place']],
  'Jardins e serviços': [['praca', 'Praça de convivência'], ['bike', 'Bicicletário'], ['portaria', 'Portaria 24h']]
};
const m2 = (n) => n.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) + ' m²';

export function start(root) {
  const st = stage(root, { sky: '#ece8ef', shadowSize: 70 });
  const { scene } = st;
  const spots = grounds(scene, { items: { accent: '#7b4fa0', treeColors: ['#5d8a4a', '#6f9c52', '#9c7bc4', '#4b7a43', '#b092d4'] }, streetName: 'RUA DOS IPÊS', lot: { z: -12, rows: 2 } });

  const look = { base: '#f6f4f0', accent: '#6b4486', trim: '#e3dfd8', glass: '#52606e', litRatio: 0 };
  const blocks = [
    { name: 'Bloco 01', floors: 17, b: buildBlock(scene, { ...look, floors: 17, rotY: Math.PI / 2, seed: 5 }) },
    { name: 'Bloco 02', floors: 8, b: buildBlock(scene, { ...look, floors: 8, x: -31, z: 15, rotY: Math.PI / 2, seed: 9, accent: '#3f5c46' }) }
  ];
  const rnd = seeded(33);
  const units = [];
  blocks.forEach((bl, bi) => {
    label(scene, bl.name.toUpperCase(), bi ? -31 : 0, .1, bi ? 31 : 16, 2.2);
    for (const u of bl.b.units) {
      u.block = bi;
      u.number = u.f * 100 + u.slot.final;
      u.type = typeOf(u, bl.floors);
      const r = rnd();
      u.status = r < .62 ? 'livre' : r < .75 ? 'reserva' : 'vendida';
      u.base = u.body.material;
      units.push(u);
    }
  });

  const hl = mat('#e8b4ff', { emissive: '#8a3fb5', emissiveIntensity: .35 });
  const sel = mat('#ff9d4d', { emissive: '#ff7a1a', emissiveIntensity: .55 });
  const hov = mat('#d9c4e8');
  const filter = { types: new Set(), sun: null };
  const favs = new Set();
  let current = null, mode = 'maquete', block = 0, explodeK = 0, explodeTo = 0;

  const matches = (u) => (filter.types.size || filter.sun) &&
    (!filter.types.size || filter.types.has(u.type)) && (!filter.sun || u.slot.sun === filter.sun);
  const paint = () => { for (const u of units) u.body.material = u === current ? sel : matches(u) && u.status === 'livre' ? hl : u.base; };

  const ui = root.appendChild(Object.assign(document.createElement('div'), { className: 'ui' }));
  ui.innerHTML = `
    <header class="top">
      <div class="logo"><b>DUAS LUAS</b><small>CONDOMÍNIO</small></div>
      <div class="sub"><b>1 a 3 quartos · varanda, garden ou cobertura</b><small>BAIRRO DO SERENO · BELO HORIZONTE</small></div>
      <button class="ghost" id="favBtn" aria-label="Favoritos">♥ <span>0</span></button>
      <button class="cta" id="table">Receber tabela de preços</button>
    </header>
    <button class="open-panel" id="openPanel">☰ Unidades e lazer</button>
    <aside class="panel left" id="panel">
      <nav class="tabs"><button data-tab="units" class="on">Unidades</button><button data-tab="fun">Lazer</button><button data-tab="about">O Duas Luas</button><button class="x" id="closePanel" aria-label="Fechar painel">×</button></nav>
      <div class="body" id="body"></div>
    </aside>
    <aside class="panel right" id="card" hidden></aside>
    <div class="modes">
      <button data-mode="maquete" class="on">▦ Maquete</button><button data-mode="explodir">☰ Explodir</button><button data-mode="lazer">❀ Térreo e lazer</button>
    </div>
    <div class="hint" id="hint">Clique numa unidade para ver a planta</div>
    <div class="tip" id="tip" hidden></div>`;

  const grid = () => {
    const bl = blocks[block];
    const cells = [...bl.b.floors].reverse().map((rec) => `<i>${rec.f === bl.floors ? 'Cob' : rec.f + 'º'}</i>` +
      rec.units.map((u) => `<button data-u="${units.indexOf(u)}" class="${u.status}${u === current ? ' sel' : ''}${matches(u) ? ' hl' : ''}" aria-label="Apto ${u.number}, ${u.status}">${u.number}</button>`).join('')).join('');
    return `<div class="grid8"><i></i>${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<i>0${n}</i>`).join('')}${cells}</div>`;
  };
  const body = $('#body', ui);
  let tab = 'units';
  function render() {
    const top = body.scrollTop;
    if (tab === 'units') {
      body.innerHTML = `<h4>Tipologias</h4>${TYPES.map((t) => {
        const n = units.filter((u) => u.type === t.id && u.status === 'livre').length;
        return `<label class="row"><input type="checkbox" data-type="${t.id}" ${filter.types.has(t.id) ? 'checked' : ''}><span><b>${t.name}</b><small>${t.note}</small></span><em>${n}</em></label>`;
      }).join('')}
      <h4>Posição do sol</h4><div class="two">
        <button class="chip ${filter.sun === 'nascente' ? 'on' : ''}" data-sun="nascente"><b>☀ Nascente</b><small>sol da manhã</small></button>
        <button class="chip ${filter.sun === 'poente' ? 'on' : ''}" data-sun="poente"><b>☀ Poente</b><small>sol da tarde</small></button></div>
      <h4>Espelho de unidades <span class="seg">${blocks.map((b, i) => `<button data-block="${i}" class="${i === block ? 'on' : ''}">${b.name}</button>`).join('')}</span></h4>
      ${grid()}
      <p class="legend"><span class="livre">livre</span><span class="reserva">reservada</span><span class="vendida">vendida</span></p>`;
    } else if (tab === 'fun') {
      body.innerHTML = '<p>Lazer completo no térreo, entregue equipado e decorado.</p>' + Object.entries(AMENITIES).map(([g, list]) =>
        `<h4>${g}</h4><div class="two">${list.map(([id, name]) => `<button class="chip dot" data-spot="${id}">${name}</button>`).join('')}</div>`).join('');
    } else {
      body.innerHTML = `<h4>O empreendimento</h4><p>Dois blocos, ${units.length} apartamentos e térreo de lazer no Bairro do Sereno.</p>
      <ul class="facts"><li><b>17</b> andares no Bloco 01</li><li><b>8</b> andares no Bloco 02</li><li><b>8</b> unidades por andar</li><li><b>${units.filter((u) => u.status === 'livre').length}</b> disponíveis</li></ul>
      <p class="fine">Projeto fictício de demonstração. Áreas, disponibilidade e plantas são ilustrativas.</p>`;
    }
    body.scrollTop = top;
  }

  const spotPins = Object.values(spots).map((s) => st.pin(s.pos, '', () => goSpot(s.id), 'dotpin'));
  spotPins.forEach((p, i) => { p.el.title = Object.values(spots)[i].name; p.visible = false; });

  const HOME = mobile() ? [[110, 70, 100], [-4, 22, 0]] : [[88, 52, 78], [-8, 20, -4]];
  function home() {
    st.flyTo(...HOME);
  }
  function setMode(m) {
    mode = m;
    closeUnit(false);
    $$('[data-mode]', ui).forEach((b) => b.classList.toggle('on', b.dataset.mode === m));
    explodeTo = m === 'explodir' ? 1 : 0;
    spotPins.forEach((p) => { p.visible = m === 'lazer'; });
    $('#hint', ui).textContent = m === 'lazer' ? 'Toque num ponto para ver de perto' : 'Clique numa unidade para ver a planta';
    if (m === 'maquete') home();
    if (m === 'explodir') st.flyTo([118, 82, 104], [-6, 36, -2]);
    if (m === 'lazer') st.flyTo([72, 62, 48], [14, 0, -4]);
  }
  function goSpot(id) {
    if (mode !== 'lazer') setMode('lazer');
    const s = spots[id];
    st.flyTo([s.pos[0] + 22, 20, s.pos[2] + 18], s.pos);
    $('#hint', ui).textContent = s.name;
    if (mobile()) $('#panel', ui).classList.remove('open');
  }

  function openUnit(u) {
    if (mode !== 'maquete') {
      mode = 'maquete'; explodeTo = explodeK = 0; blocks.forEach((x) => x.b.explode(0));
      spotPins.forEach((p) => { p.visible = false; });
      $$('[data-mode]', ui).forEach((b) => b.classList.toggle('on', b.dataset.mode === 'maquete'));
    }
    current = u;
    block = u.block;
    const bl = blocks[u.block];
    blocks.forEach((x, i) => x.b.openFloor(i === u.block ? u.f : 0));
    paint(); render();
    scene.updateMatrixWorld(true);
    const p = bl.b.worldPos(u);
    const side = u.slot.front ? 1 : -1;
    st.flyTo([p.x + side * 11, p.y + 22, p.z + 8], [p.x, p.y - 1, p.z]);
    const t = TYPES.find((x) => x.id === u.type);
    const card = $('#card', ui);
    card.hidden = false;
    card.innerHTML = `<button class="x" id="closeCard" aria-label="Fechar">×</button>
      <small class="kicker">${bl.name} · ${u.f}º andar · final 0${u.slot.final}</small>
      <h2>Apto ${u.number}</h2><p class="accent">${t.name}</p>
      <p class="big">${m2(t.area)}</p>
      <dl><div><dt>Área coberta</dt><dd>${m2(t.area)}</dd></div><div><dt>Área descoberta</dt><dd>${t.out ? m2(t.out) : '—'}</dd></div>
      <div><dt>Sol</dt><dd>${u.slot.sun === 'nascente' ? 'Nascente' : 'Poente'}<small>sol da ${u.slot.sun === 'nascente' ? 'manhã' : 'tarde'}</small></dd></div>
      <div><dt>Andar</dt><dd>${u.f}º de ${bl.floors}<small>~${(u.f - 1) * FH} m de altura</small></dd></div></dl>
      ${planSVG(u.slot.col % 2 === 1)}
      <div class="price"><small>Valor</small> Sob consulta<br><small>${u.status === 'livre' ? 'Disponível' : u.status === 'reserva' ? 'Reservada' : 'Vendida'}</small></div>
      <div class="actions"><button class="cta" id="want">${u.status === 'vendida' ? 'Ver opções parecidas' : 'Quero esta unidade'}</button>
      <button class="ghost" id="fav">♥ ${favs.has(u) ? 'Favoritado' : 'Favoritar'}</button></div>`;
    $('#hint', ui).textContent = `Apto ${u.number}`;
    if (mobile()) $('#panel', ui).classList.remove('open');
  }
  function closeUnit(back = true) {
    if (!current) return;
    current = null;
    $('#card', ui).hidden = true;
    blocks.forEach((x) => x.b.openFloor(0));
    paint(); render();
    $('#hint', ui).textContent = 'Clique numa unidade para ver a planta';
    if (back) home();
  }

  const help = () => modal(`<div class="logo big"><b>DUAS LUAS</b><small>CONDOMÍNIO</small></div><h3>Explore o Duas Luas em 3D</h3>
    <p>Escolha seu apartamento andar por andar, veja a planta, o sol de cada unidade e conheça o lazer.</p>
    ${helpCards([['↻', 'Girar', mobile() ? 'Arraste com um dedo' : 'Clique e arraste; botão direito move a maquete'], ['⊕', 'Aproximar', mobile() ? 'Pinça com dois dedos' : 'Rodinha do mouse'], ['☝', 'Ver um apartamento', 'Clique numa unidade: planta, áreas e sol'], ['☰', 'Explodir', 'Separa os pavimentos do prédio']])}
    <button class="cta wide" data-close>Começar a explorar</button>`);
  navButtons(ui, st, { home: () => { closeUnit(false); setMode('maquete'); }, help });

  ui.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.tab) { tab = d.tab; $$('[data-tab]', ui).forEach((x) => x.classList.toggle('on', x === b)); render(); if (tab === 'fun') setMode('lazer'); }
    else if (d.mode) setMode(d.mode);
    else if (d.u) openUnit(units[+d.u]);
    else if (d.block) { block = +d.block; render(); }
    else if (d.sun) {
      filter.sun = filter.sun === d.sun ? null : d.sun;
      st.setSun(filter.sun === 'poente' ? 16 : filter.sun === 'nascente' ? 8 : 10);
      paint(); render();
    }
    else if (d.spot) goSpot(d.spot);
    else if (b.id === 'closeCard') closeUnit();
    else if (b.id === 'closePanel') $('#panel', ui).classList.remove('open');
    else if (b.id === 'openPanel') $('#panel', ui).classList.add('open');
    else if (b.id === 'table') openWa('Olá! Quero a tabela de preços do Condomínio Duas Luas.');
    else if (b.id === 'want') openWa(`Olá! Tenho interesse no apto ${current.number} do ${blocks[current.block].name} (Duas Luas).`);
    else if (b.id === 'fav') {
      favs.has(current) ? favs.delete(current) : favs.add(current);
      b.textContent = favs.has(current) ? '♥ Favoritado' : '♥ Favoritar';
      $('#favBtn span', ui).textContent = favs.size;
    } else if (b.id === 'favBtn') {
      if (favs.size) openWa(`Olá! Favoritei no Duas Luas: ${[...favs].map((u) => `${u.number} (${blocks[u.block].name})`).join(', ')}.`);
      else toast('Abra uma unidade e toque em Favoritar.');
    }
  });
  ui.addEventListener('change', (e) => {
    const t = e.target.dataset.type;
    if (!t) return;
    e.target.checked ? filter.types.add(t) : filter.types.delete(t);
    paint(); render();
  });

  const tip = $('#tip', ui);
  let hovered = null;
  st.onPick(
    () => units.flatMap((u) => current && u.hit ? [u.hit, ...u.meshes] : u.meshes),
    (hit) => { if (hit) openUnit(hit.object.userData.unit); },
    (hit, e) => {
      const u = hit?.object.userData.unit ?? null;
      if (u !== hovered) { paint(); hovered = u; if (u && u !== current) u.body.material = hov; }
      tip.hidden = !u;
      if (u) { tip.textContent = `Apto ${u.number} · ${u.status}`; tip.style.translate = `${e.clientX + 14}px ${e.clientY + 14}px`; }
    }
  );
  st.onTick(() => {
    if (Math.abs(explodeTo - explodeK) < .001) return;
    explodeK = THREE.MathUtils.lerp(explodeK, explodeTo, .08);
    blocks.forEach((x) => x.b.explode(explodeK));
  });

  render();
  if (!mobile()) $('#panel', ui).classList.add('open');
  st.flyTo([150, 90, 130], HOME[1], 0);
  st.flyTo(...HOME, 2200);
  help();
}
