/* Rubra · Tour 3D — interações da landing page */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;
  const WA_PHONE = ''; // coloque seu número: 55 + DDD + número
  const waLink = (text) => `https://api.whatsapp.com/send?${WA_PHONE && `phone=${WA_PHONE}&`}text=${encodeURIComponent(text)}`;
  const LANG = ((document.documentElement.lang || 'pt').slice(0, 2).toLowerCase());
  const TX = {
    pt: { andar: (f) => f + 'º andar', unid: (l) => `8 unidades · ${l} disponíveis`, juntar: 'Juntar', explodir: 'Explodir',
      pergunta: (a, b) => `Pergunta ${a} de ${b}`, receber: 'Receber orçamento no WhatsApp', faltam: 'Preencha seu nome e a cidade do empreendimento.',
      ola: 'Olá, Rubra! Quero um orçamento de *Tour 3D* para empreendimento.', perfil: 'Perfil', tipo: 'Tipo', porte: 'Unidades/lotes', quando: 'Momento', cidade: 'Cidade',
      sou: (n, e) => `Meu nome é ${n}${e ? ', da ' + e : ''}.` },
    en: { andar: (f) => 'Floor ' + f, unid: (l) => `8 units · ${l} available`, juntar: 'Join', explodir: 'Explode',
      pergunta: (a, b) => `Question ${a} of ${b}`, receber: 'Get my quote on WhatsApp', faltam: 'Please fill in your name and the city of the development.',
      ola: 'Hi, Rubra! I would like a quote for a *3D Tour* for a development.', perfil: 'Profile', tipo: 'Type', porte: 'Units/lots', quando: 'Timing', cidade: 'City',
      sou: (n, e) => `My name is ${n}${e ? ', from ' + e : ''}.` },
    es: { andar: (f) => 'Piso ' + f, unid: (l) => `8 unidades · ${l} disponibles`, juntar: 'Unir', explodir: 'Explotar',
      pergunta: (a, b) => `Pregunta ${a} de ${b}`, receber: 'Recibir presupuesto por WhatsApp', faltam: 'Completa tu nombre y la ciudad del proyecto.',
      ola: '¡Hola, Rubra! Quiero un presupuesto de *Tour 3D* para un proyecto inmobiliario.', perfil: 'Perfil', tipo: 'Tipo', porte: 'Unidades/lotes', quando: 'Momento', cidade: 'Ciudad',
      sou: (n, e) => `Me llamo ${n}${e ? ', de ' + e : ''}.` },
  };
  const T = TX[LANG] || TX.pt;
  // Textos das demonstrações nos outros idiomas (os protótipos em si continuam em português).
  const DEMOS_TX = {
    en: {
      duasluas: { type: 'Residential building · 2 towers · 17 floors', tries: ['Tap <b>Explodir</b> and watch the floors separate', 'Select <b>Poente</b> to see who gets the afternoon sun', 'Click a unit: floor plan, areas and sun', 'Filter by type: garden, duplex penthouse, accessible…'] },
      prumo: { type: 'Residential tower · 18 floors · full amenities', tries: ['Pick a floor and watch it open up, furnished', 'Tap an apartment to see its details', 'Switch between day and night and start the <b>Tour 360°</b>', 'Visit the amenities in the <b>Lazer</b> tab'] },
      remanso: { type: 'Gated lot community · 395 lots · by the lake', tries: ['Tick a lot type and watch it light up on the map', 'Click a lot: size, sun and elevation', 'Change the sun hour, in winter and summer', 'Start the <b>guided tour</b> and just watch'] },
      solsticio: { type: 'Cinematic tour · 9 floors · rooftop', tries: ['Hover the facade and pick a floor', 'Tap a unit and watch its plan come into focus', 'Step into a room and drag to look around', 'Go up to the <b>Rooftop</b> and visit the amenities'] },
    },
    es: {
      duasluas: { type: 'Edificio residencial · 2 torres · 17 pisos', tries: ['Toca <b>Explodir</b> y mira los pisos separarse', 'Marca <b>Poente</b> y descubre quién recibe el sol de la tarde', 'Haz clic en una unidad: plano, áreas y sol', 'Filtra por tipología: garden, penthouse dúplex, accesible…'] },
      prumo: { type: 'Torre residencial · 18 pisos · amenidades completas', tries: ['Elige un piso y míralo abrirse amueblado', 'Toca un departamento para ver su ficha', 'Alterna entre día y noche y activa el <b>Tour 360°</b>', 'Recorre las amenidades en la pestaña <b>Lazer</b>'] },
      remanso: { type: 'Condominio de lotes · 395 lotes · junto a la represa', tries: ['Marca un tipo de lote y míralo encenderse en el mapa', 'Haz clic en un lote: medidas, sol y cota', 'Cambia la hora del sol, en invierno y verano', 'Activa el <b>tour guiado</b> y solo mira'] },
      solsticio: { type: 'Recorrido en 3D · 9 pisos · rooftop', tries: ['Recorre la fachada y elige un piso', 'Toca una unidad y mira el plano entrar en foco', 'Entra en un ambiente y arrastra para mirar alrededor', 'Sube al <b>Rooftop</b> y visita las amenidades'] },
    },
  };

  /* Eventos para Meta Pixel, TikTok, GA e GTM, se existirem na página */
  function track(name, data = {}) {
    try {
      if (window.fbq) {
        if (name === 'Lead' || name === 'Contact') fbq('track', name, data);
        else fbq('trackCustom', name, data);
      }
      if (window.ttq && (name === 'Lead' || name === 'Contact')) ttq.track(name === 'Lead' ? 'SubmitForm' : 'Contact', data);
      if (window.gtag) gtag('event', name, data);
      if (window.dataLayer) dataLayer.push({ event: name, ...data });
      // Monitoramento próprio : eventos de interação
      if (window.apTrack && !['cta_click', 'Lead', 'Contact', 'InitiateCheckout'].includes(name)) apTrack(name, data);
    } catch (e) { /* silencioso */ }
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-track]');
    if (t) track('cta_click', { id: t.dataset.track });
    /* Clique direto num link de WhatsApp conta como Contato */
    const wa = e.target.closest('a[href*="api.whatsapp.com"]');
    if (wa) track('Contact', { origem: (t && t.dataset.track) || 'whatsapp' });
  });

  const yr = $('#year');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Quebra em palavras ---------- */
  function splitWords(el) {
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(p));
            else { const s = document.createElement('span'); s.className = 'w'; s.textContent = p; frag.appendChild(s); }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
    return $$('.w', el);
  }
  $$('.split').forEach((el) => {
    splitWords(el).forEach((w, i) => { w.style.transitionDelay = (0.12 + i * 0.07) + 's'; });
    requestAnimationFrame(() => setTimeout(() => el.classList.add('in'), 60));
  });

  /* ---------- Revelação ao rolar ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach((el) => io.observe(el));

  /* Executa uma função só enquanto o elemento está visível */
  function whenVisible(el, cb) {
    let on = false;
    new IntersectionObserver(([e]) => { on = e.isIntersecting; cb(on); }, { threshold: 0.25 }).observe(el);
    return () => on;
  }

  /* ---------- Spotlight nos cards ---------- */
  if (finePointer) {
    document.addEventListener('pointermove', (e) => {
      const c = e.target.closest && e.target.closest('.spot');
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });

    /* Botões magnéticos */
    $$('.magnetic').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) / r.width;
        const y = (e.clientY - r.top - r.height / 2) / r.height;
        b.style.transform = `translate(${x * 8}px, ${y * 6 - 2}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }

  /* ---------- Rolagem: nav, device, texto revelado, plano, CTA fixo ---------- */
  const nav = $('#nav');
  const stage = $('#stage');
  const device = $('#device');
  const revealText = $('#revealText');
  const revealWords = revealText ? splitWords(revealText) : [];
  const plan = $('#plan');
  const sticky = $('#stickyCta');
  const hero = $('.hero');
  const finalSec = $('#orcamento');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  let ticking = false;
  function onScroll() {
    const vh = innerHeight;
    nav.classList.toggle('scrolled', scrollY > 30);

    if (device && !reduce) {
      const r = stage.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh * 0.75));
      device.style.setProperty('--tilt', (24 * (1 - p)).toFixed(2) + 'deg');
      device.style.setProperty('--sc', (0.92 + 0.08 * p).toFixed(3));
    }

    if (revealWords.length) {
      const r = revealText.getBoundingClientRect();
      const p = clamp((vh * 0.82 - r.top) / (r.height + vh * 0.3));
      const n = reduce ? revealWords.length : Math.round(p * revealWords.length);
      revealWords.forEach((w, i) => w.classList.toggle('on', i < n));
    }

    if (plan) {
      const r = plan.getBoundingClientRect();
      plan.style.setProperty('--plan', clamp((vh * 0.8 - r.top) / (vh * 0.5)).toFixed(3));
    }

    if (sticky) {
      const past = hero.getBoundingClientRect().bottom < 0;
      const fr = finalSec.getBoundingClientRect();
      const atFinal = fr.top < vh && fr.bottom > 0;
      sticky.classList.toggle('show', past && !atFinal);
    }
    ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* Link ativo na nav: a última seção cujo topo já passou do meio da tela */
  const navLinks = $$('.nav-links a').map((a) => ({ a, s: $(a.getAttribute('href')) })).filter((x) => x.s);
  function syncNav() {
    const mid = innerHeight * 0.5;
    let cur = null;
    navLinks.forEach((x) => { const r = x.s.getBoundingClientRect(); if (r.top < mid && r.bottom > 0) cur = x; });
    navLinks.forEach((x) => x.a.classList.toggle('act', x === cur));
  }
  addEventListener('scroll', () => requestAnimationFrame(syncNav), { passive: true });
  syncNav();

  /* ---------- Antes x Depois ---------- */
  const cmp = $('#compare');
  if (cmp) {
    const range = $('.cmp-range', cmp);
    let touched = false;
    const set = (v) => { cmp.style.setProperty('--pos', v + '%'); range.value = v; };
    range.addEventListener('input', () => { touched = true; set(range.value); });
    let played = false;
    whenVisible(cmp, (on) => {
      if (!on || played || touched || reduce) return;
      played = true;
      const keys = [[0, 50], [900, 22], [1900, 78], [2700, 50]];
      const t0 = performance.now();
      const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      (function frame(now) {
        if (touched) return;
        const t = now - t0;
        let i = keys.findIndex((k) => k[0] > t);
        if (i === -1) { set(50); return; }
        const [ta, va] = keys[i - 1]; const [tb, vb] = keys[i];
        set((va + (vb - va) * ease((t - ta) / (tb - ta))).toFixed(1));
        requestAnimationFrame(frame);
      })(t0);
    });
  }

  /* ---------- Bento A: escolha de andar ---------- */
  const vf = $('#vizFloors');
  if (vf) {
    const grid = $('.fp-grid', vf);
    const body = $('.tower-body', vf);
    const pop = $('.unit-pop', vf);
    const FLOORS = 18;
    const rows = [];
    for (let f = FLOORS; f >= 1; f--) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = f; b.dataset.f = f;
      b.setAttribute('aria-label', T.andar(f));
      grid.appendChild(b);
      const row = document.createElement('div');
      row.className = 'fl'; row.dataset.f = f;
      row.innerHTML = '<i></i>'.repeat(8);
      body.appendChild(row);
      rows.push(row);
    }
    let auto = true;
    const pick = (f) => {
      $$('button', grid).forEach((b) => b.classList.toggle('on', +b.dataset.f === f));
      rows.forEach((r) => { const rf = +r.dataset.f; r.classList.toggle('on', rf === f); r.classList.toggle('above', rf > f); });
      const free = 8 - ((f * 5) % 4) - 1;
      pop.innerHTML = `<b>${T.andar(f)}</b><small>${T.unid(free)}</small>`;
    };
    grid.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; auto = false; pick(+b.dataset.f); });
    pick(12);
    const seq = [12, 7, 16, 3, 10, 18, 5];
    let k = 0;
    const visible = whenVisible(vf, () => {});
    setInterval(() => { if (auto && visible() && !reduce) { k = (k + 1) % seq.length; pick(seq[k]); } }, 2200);
  }

  /* ---------- Bento B: sol ---------- */
  const vs = $('#vizSun');
  if (vs) {
    let auto = true;
    const set = (side) => { vs.dataset.side = side; $$('.sun-toggle button', vs).forEach((b) => b.classList.toggle('on', b.dataset.side === side)); };
    $$('.sun-toggle button', vs).forEach((b) => b.addEventListener('click', () => { auto = false; set(b.dataset.side); }));
    const visible = whenVisible(vs, () => {});
    setInterval(() => { if (auto && visible() && !reduce) set(vs.dataset.side === 'am' ? 'pm' : 'am'); }, 3200);
  }

  /* ---------- Bento C: espelho de vendas ---------- */
  const vm = $('#vizMirror');
  if (vm) {
    const g = $('.mirror-grid', vm);
    const countEl = $('#mirrorCount');
    const pattern = 'aaasaaraasaaasaaaasaraaaasaaaasasaaraaaasaaaasaa';
    let cells = [];
    let count = 111;
    const build = () => {
      g.innerHTML = '';
      cells = pattern.split('').map((c) => {
        const i = document.createElement('i');
        if (c === 's') i.className = 'sd';
        if (c === 'r') i.className = 'rs';
        g.appendChild(i);
        return i;
      });
      count = 111; countEl.textContent = count;
    };
    build();
    const visible = whenVisible(vm, () => {});
    setInterval(() => {
      if (!visible() || reduce) return;
      const free = cells.filter((c) => !c.className);
      if (free.length < 14) { build(); return; }
      const c = free[Math.floor(Math.random() * free.length)];
      c.classList.add('flash');
      setTimeout(() => { c.className = Math.random() < 0.35 ? 'rs' : 'sd'; }, 650);
      count -= 1; countEl.textContent = count;
    }, 2400);
  }

  /* ---------- Bento D: explodir ---------- */
  const ve = $('#vizExplode');
  if (ve) {
    let auto = true;
    const btn = $('.explode-btn', ve);
    const label = $('span', btn);
    const toggle = () => { const on = ve.classList.toggle('boom'); label.textContent = on ? T.juntar : T.explodir; };
    btn.addEventListener('click', () => { auto = false; toggle(); });
    const visible = whenVisible(ve, () => {});
    setInterval(() => { if (auto && visible() && !reduce) toggle(); }, 2600);
  }

  /* ---------- Bento H: lotes ---------- */
  const vl = $('#vizLots');
  if (vl) {
    const g = $('.lot-grid', vl);
    const lots = [];
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 12; c++) {
        const i = document.createElement('i');
        const tags = [];
        if (r === 0) i.className = 'green';
        else if (r === 3) i.className = 'road';
        else if (r >= 4 && (c === 5 || c === 6)) i.className = 'sq';
        else {
          if (r === 1) tags.push('verde');
          if (((r === 2 || r === 4 || r === 6) && (c === 0 || c === 11)) || (r === 1 && (c === 0 || c === 11)) || ((r === 4 || r === 6) && (c === 4 || c === 7))) tags.push('esq');
          if (r >= 4 && (c === 4 || c === 7)) tags.push('praca');
          if (r === 5 && (c === 4 || c === 7)) tags.push('praca');
          lots.push({ el: i, tags });
        }
        g.appendChild(i);
      }
    }
    let auto = true;
    const chips = $$('.lot-chips button', vl);
    const show = (f) => {
      chips.forEach((b) => b.classList.toggle('on', b.dataset.f === f));
      lots.forEach((l) => l.el.classList.toggle('hit', l.tags.includes(f)));
    };
    chips.forEach((b) => b.addEventListener('click', () => { auto = false; show(b.dataset.f); }));
    show('esq');
    let k = 0;
    const visible = whenVisible(vl, () => {});
    setInterval(() => { if (auto && visible() && !reduce) { k = (k + 1) % chips.length; show(chips[k].dataset.f); } }, 2800);
  }

  /* ---------- Abas (indicador deslizante) ---------- */
  function setupTabs(root, onChange) {
    const ind = $('.tab-ind', root);
    const btns = $$('[role=tab]', root);
    const move = (b) => { ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft}px)`; };
    const select = (b, silent) => {
      btns.forEach((x) => { x.setAttribute('aria-selected', String(x === b)); x.tabIndex = x === b ? 0 : -1; });
      move(b);
      if (!silent) onChange(b);
    };
    btns.forEach((b) => b.addEventListener('click', () => select(b)));
    root.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const i = btns.indexOf(document.activeElement);
      if (i < 0) return;
      const n = btns[(i + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length];
      n.focus(); select(n);
    });
    const sync = () => move(btns.find((b) => b.getAttribute('aria-selected') === 'true') || btns[0]);
    addEventListener('resize', sync);
    if (document.fonts) document.fonts.ready.then(sync);
    sync();
    return { select: (pred) => { const b = btns.find(pred); if (b) select(b); } };
  }

  /* ---------- Demonstrações ---------- */
  const DEMOS = {
    duasluas: {
      name: 'Condomínio Duas Luas', url: 'demos/?d=duasluas', short: 'seusite.com.br/duasluas', img: 'assets/duasluas.jpg',
      type: 'Edifício residencial · 2 blocos · 17 andares', loc: 'Bairro do Sereno · Belo Horizonte (fictício)',
      tries: ['Toque em <b>Explodir</b> e veja os andares se separarem', 'Marque <b>Poente</b> e descubra quem pega o sol da tarde', 'Clique numa unidade: planta, áreas e sol', 'Filtre por tipologia: garden, cobertura duplex, PcD…']
    },
    prumo: {
      name: 'Edifício Prumo', url: 'demos/?d=prumo', short: 'seusite.com.br/prumo', img: 'assets/prumo.jpg',
      type: 'Torre residencial · 18 andares · lazer completo', loc: 'Alto do Prumo (fictício)',
      tries: ['Escolha um andar e veja o pavimento se abrir mobiliado', 'Toque num apartamento e veja a ficha dele', 'Alterne entre <b>dia</b> e <b>noite</b> e ligue o <b>Tour 360°</b>', 'Visite o lazer pela aba <b>Lazer</b>']
    },
    remanso: {
      name: 'Vila Remanso', url: 'demos/?d=remanso', short: 'seusite.com.br/remanso', img: 'assets/remanso.jpg',
      type: 'Loteamento fechado · 395 lotes · beira da represa', loc: 'Serra do Remanso · MG (fictício)',
      tries: ['Marque um tipo de lote e veja-o acender no mapa', 'Clique num lote: medidas, sol e cota', 'Mude a hora do sol, no inverno e no verão', 'Ative o <b>tour guiado</b> e só assista']
    },
    solsticio: {
      name: 'Solstício', url: 'demos/?d=solsticio', short: 'seusite.com.br/solsticio', img: 'assets/solsticio.jpg',
      type: 'Passeio em 3D · 9 andares · rooftop', loc: 'Projeto fictício',
      tries: ['Passe pela fachada e escolha um andar', 'Toque numa unidade e veja a planta entrar em foco', 'Entre num cômodo e arraste para olhar em volta', 'Suba ao <b>Rooftop</b> e visite o lazer']
    }
  };
  if (DEMOS_TX[LANG]) Object.keys(DEMOS).forEach((k) => Object.assign(DEMOS[k], DEMOS_TX[LANG][k]));
  let current = 'duasluas';
  const screen = $('#demoScreen');
  const poster = $('#demoPoster');
  const side = $('#demoSide');

  function renderSide(key) {
    const d = DEMOS[key];
    $('#demoName').textContent = d.name;
    $('#demoType').textContent = d.type;
    $('#demoLoc').textContent = d.loc;
    $('#demoUrl').textContent = d.short;
    $('#demoTry').innerHTML = d.tries.map((t) => `<li>${t}</li>`).join('');
    side.classList.remove('swap'); void side.offsetWidth; side.classList.add('swap');
  }
  if (screen) {
    renderSide(current);
    setupTabs($('#demoTabs'), (b) => {
      const key = b.dataset.demo;
      if (key === current) return;
      current = key;
      screen.classList.add('swap');
      setTimeout(() => { poster.src = DEMOS[key].img; poster.onload = () => screen.classList.remove('swap'); }, 220);
      renderSide(key);
    });
    $('#demoStart').addEventListener('click', () => openViewer(current));
    $('#demoOpen').addEventListener('click', () => openViewer(current));
    $('#demoFs').addEventListener('click', () => openViewer(current));
  }

  /* ---------- Visualizador em tela cheia ---------- */
  const viewer = $('#viewer');
  const vBody = $('#viewerBody');
  let lastFocus = null;
  function openViewer(key) {
    const d = DEMOS[key];
    lastFocus = document.activeElement;
    $('#viewerTitle').textContent = d.name + ' · Tour 3D';
    $('#viewerNew').href = d.url;
    vBody.innerHTML = '';
    const f = document.createElement('iframe');
    f.src = d.url; f.title = 'Tour 3D — ' + d.name;
    f.allow = 'fullscreen; accelerometer; gyroscope';
    vBody.appendChild(f);
    viewer.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    viewer.requestFullscreen?.().catch(() => {});   // iPhone não tem: fica o visualizador cobrindo a página
    $('#viewerClose').focus();
    track('demo_fullscreen', { demo: key });
  }
  function closeViewer() {
    if (viewer.hidden) return;
    viewer.hidden = true;
    vBody.innerHTML = '';
    document.documentElement.style.overflow = '';
    if (document.fullscreenElement) document.exitFullscreen();
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $('#viewerClose').addEventListener('click', closeViewer);
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) closeViewer(); });
  $$('[data-close-viewer]').forEach((a) => a.addEventListener('click', closeViewer));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeViewer(); });
  $$('[data-open-tour]').forEach((b) => b.addEventListener('click', () => openViewer(b.dataset.openTour)));

  /* ---------- Jornada (sticky) ---------- */
  const steps = $$('.jstep');
  const screens = $$('.ph-screen');
  const bar = $('#journeyBar');
  const setStep = (n) => {
    steps.forEach((s) => s.classList.toggle('on', +s.dataset.step === n));
    screens.forEach((s) => s.classList.toggle('on', +s.dataset.step === n));
    if (bar) bar.style.height = (n / steps.length) * 100 + '%';
  };
  if (steps.length) {
    setStep(1);
    const jio = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setStep(+e.target.dataset.step); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach((s) => jio.observe(s));
  }

  /* ---------- Perfis ---------- */
  const roleTabs = $('#roleTabs');
  if (roleTabs) {
    setupTabs(roleTabs, (b) => {
      $$('.role').forEach((r) => r.classList.toggle('on', r.dataset.role === b.dataset.role));
    });
  }

  /* ---------- Contadores ---------- */
  $$('[data-count]').forEach((el) => {
    const target = +el.dataset.count;
    const cio = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      cio.disconnect();
      if (reduce) { el.textContent = target; return; }
      const t0 = performance.now();
      const dur = 1600;
      (function f(now) {
        const p = clamp((now - t0) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(f);
      })(t0);
    }, { threshold: 0.5 });
    cio.observe(el);
  });

  /* ---------- Depoimentos: loop contínuo ---------- */
  $$('.tcol-track').forEach((t) => {
    [...t.children].forEach((c) => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); t.appendChild(k); });
  });

  /* ---------- Quiz de orçamento → WhatsApp ---------- */
  const quiz = $('#quiz');
  if (quiz) {
    const qs = $$('.q', quiz);
    const next = $('#quizNext');
    const back = $('#quizBack');
    const stepEl = $('#quizStep');
    const barEl = $('#quizBar');
    const err = $('#quizErr');
    const nextLabel = next.innerHTML;
    let idx = 0;

    const go = (i) => {
      idx = clamp(i, 0, qs.length - 1);
      qs.forEach((q, k) => q.classList.toggle('on', k === idx));
      stepEl.textContent = T.pergunta(idx + 1, qs.length);
      barEl.style.width = ((idx + 1) / qs.length) * 100 + '%';
      back.disabled = idx === 0;
      next.innerHTML = idx === qs.length - 1
        ? T.receber + ' <svg class="arr" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
        : nextLabel;
      err.textContent = '';
    };
    const answered = (q) => {
      const r = $$('input[type=radio]', q);
      return !r.length || r.some((x) => x.checked);
    };
    const shake = (el) => {
      if (reduce || !el.animate) return;
      el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 300 });
    };

    quiz.addEventListener('change', (e) => {
      if (e.target.type !== 'radio') return;
      const q = e.target.closest('.q');
      if (qs.indexOf(q) === idx && idx < qs.length - 1) setTimeout(() => go(idx + 1), 260);
    });
    back.addEventListener('click', () => go(idx - 1));

    quiz.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = qs[idx];
      if (idx < qs.length - 1) {
        if (!answered(q)) { shake($('.opts', q)); return; }
        go(idx + 1);
        return;
      }
      const nome = quiz.elements.nome;
      const cidade = quiz.elements.cidade;
      [nome, cidade].forEach((i) => i.classList.toggle('bad', !i.value.trim()));
      if (!nome.value.trim() || !cidade.value.trim()) {
        err.textContent = T.faltam;
        (nome.value.trim() ? cidade : nome).focus();
        return;
      }
      const v = (n) => { const x = quiz.elements[n]; return x ? (x.value || '').trim() : ''; };
      const val = (n) => { const c = $(`input[name="${n}"]:checked`, quiz); return c ? c.value : '—'; };
      const msg = [
        T.ola,
        '',
        `• ${T.perfil}: ${val('perfil')}`,
        `• ${T.tipo}: ${val('tipo')}`,
        `• ${T.porte}: ${val('porte')}`,
        `• ${T.quando}: ${val('quando')}`,
        `• ${T.cidade}: ${v('cidade')}`,
        '',
        T.sou(v('nome'), v('empresa'))
      ].join('\n');
      const url = waLink(msg);
      track('Lead', { perfil: val('perfil'), tipo: val('tipo'), porte: val('porte'), momento: val('quando') });
      if (window.apTrack) apTrack('lead', { formulario: 'tour-3d', idioma: LANG, solucao: 'Tour 3D', perfil: val('perfil'), tipo: val('tipo'), porte: val('porte'), quando: val('quando'), cidade: v('cidade'), nome: v('nome'), empresa: v('empresa') });
      $('#quizLink').href = url;
      quiz.classList.add('sent');
      $('#quizDone').hidden = false;
      window.open(url, '_blank', 'noopener');
    });

    /* CTA de perfil pré-seleciona a 1ª resposta */
    $$('[data-role-cta]').forEach((a) => a.addEventListener('click', () => {
      const r = $(`input[name="perfil"][value="${a.dataset.roleCta}"]`, quiz);
      if (r) { r.checked = true; go(1); }
    }));
    go(0);
  }
})();
