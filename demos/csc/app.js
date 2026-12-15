(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var reduz = root.classList.contains('reduz');
  var D = (window.ESTOQUE || []).map(function (c, i) { c.i = i; return c; });
  var CORES = { Branca: '#f5f5f2', Preta: '#15171a', Prata: '#c4c7cc', Cinza: '#7b7f86', Vermelha: '#c1272d', Azul: '#2a4f9a' };
  var brl = function (n) { return 'R$ ' + n.toLocaleString('pt-BR'); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); };

  /* ---------- dados derivados ---------- */
  var marcas = []; D.forEach(function (c) { if (marcas.indexOf(c.marca) < 0) marcas.push(c.marca); });
  var precos = D.filter(function (c) { return c.valor; }).map(function (c) { return c.valor; });
  var minimo = Math.min.apply(null, precos);
  $('#n-preco').textContent = brl(minimo);
  var tot = { total: D.length, marcas: marcas.length };
  $('#faixa').innerHTML = (function () { var h = marcas.map(function (m) { return '<span>' + esc(m) + '</span>'; }).join(''); return h + h; })();

  /* ---------- estoque ---------- */
  var estado = { marca: '', busca: '', preco: '', cambio: '', ordem: '' };
  var chips = $('#chips');
  chips.innerHTML = ['Todas'].concat(marcas).map(function (m, i) { return '<button class="chip" type="button" data-m="' + (i ? esc(m) : '') + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + esc(m) + '</button>'; }).join('');

  function cartao(c) {
    var img = c.foto ? '<img src="' + c.foto + '" alt="' + esc(c.marca + ' ' + c.modelo) + '" loading="lazy" width="480" height="360"/>' : '<span class="car-sem">' + esc(c.marca + ' ' + c.modelo.split(' ')[0]) + '<br/>foto em breve</span>';
    var et = c.status && c.status !== '-' ? '<span class="etq">' + esc(c.status) + '</span>' : '';
    var info = [c.ano, c.cor, c.km !== 'n/i' ? c.km + ' km' : null, c.cambio !== 'n/i' ? c.cambio : null].filter(Boolean).join(' · ');
    return '<button class="car" type="button" data-i="' + c.i + '"><span class="car-img">' + img + et + (c.foto ? '<span class="ilus">Foto ilustrativa</span>' : '') + '</span><span class="car-tx"><small>' + esc(c.marca) + '</small><h3>' + esc(c.modelo) + '</h3><p>' + esc(info) + '</p><span class="car-pe"><span class="preco' + (c.valor ? '' : ' cons') + '">' + (c.valor ? brl(c.valor) : 'Preço sob consulta') + '</span><span class="seta"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span></span></button>';
  }
  var grade = $('#grade');
  function filtra() {
    var q = estado.busca.toLowerCase().trim();
    var f = D.filter(function (c) {
      if (estado.marca && c.marca !== estado.marca) return false;
      if (estado.cambio && c.cambio !== estado.cambio) return false;
      if (q && (c.marca + ' ' + c.modelo + ' ' + c.cambio + ' ' + c.cor + ' ' + c.comb + ' ' + c.ano).toLowerCase().indexOf(q) < 0) return false;
      if (estado.preco) { var p = estado.preco.split('-'); if (!c.valor || c.valor < +p[0] || c.valor > +p[1]) return false; }
      return true;
    });
    if (estado.ordem === 'menor') f.sort(function (a, b) { return (a.valor || 1e9) - (b.valor || 1e9); });
    else if (estado.ordem === 'maior') f.sort(function (a, b) { return (b.valor || 0) - (a.valor || 0); });
    else if (estado.ordem === 'novo') f.sort(function (a, b) { return b.anoN - a.anoN; });
    else f.sort(function (a, b) { return a.i - b.i; });
    grade.innerHTML = f.length ? f.map(cartao).join('') : '<p class="vazio">Nenhum carro com esses filtros. Tente limpar a busca.</p>';
    $('#cont').textContent = f.length + (f.length === 1 ? ' carro' : ' carros');
    if (window.gsap && !reduz && f.length) gsap.from($$('.car', grade), { y: 30, opacity: 0, duration: .6, stagger: .04, ease: 'power3.out', clearProps: 'all' });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  chips.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    estado.marca = b.dataset.m; $$('.chip', chips).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); filtra();
  });
  $('#busca').addEventListener('input', function (e) { estado.busca = e.target.value; filtra(); });
  $('#faixa-preco').addEventListener('change', function (e) { estado.preco = e.target.value; filtra(); });
  $('#cambio').addEventListener('change', function (e) { estado.cambio = e.target.value; filtra(); });
  $('#ordem').addEventListener('change', function (e) { estado.ordem = e.target.value; filtra(); });
  filtra();

  /* ---------- ficha ---------- */
  var dlg = $('#ficha'), lenis = null;
  grade.addEventListener('click', function (e) {
    var b = e.target.closest('.car'); if (!b) return;
    var c = D[+b.dataset.i];
    $('#f-img').innerHTML = c.foto ? '<img src="' + c.foto + '" alt="' + esc(c.marca + ' ' + c.modelo) + '"/><span class="ilus">Foto ilustrativa: modelo e cor podem variar</span>' : '<span class="car-sem">foto em breve</span>';
    $('#f-marca').textContent = c.marca;
    $('#f-nome').textContent = c.modelo;
    $('#f-preco').textContent = c.valor ? brl(c.valor) : 'Preço sob consulta';
    var nd = function (v) { return v === 'n/i' ? 'Consulte a loja' : v; };
    $('#f-dl').innerHTML = [['Ano', c.ano], ['Quilometragem', c.km === 'n/i' ? 'Consulte a loja' : c.km + ' km'], ['Combustível', nd(c.comb)], ['Câmbio', nd(c.cambio)], ['Cor', c.cor], ['Portas', c.portas]].map(function (p) { return '<div><dt>' + p[0] + '</dt><dd>' + esc(p[1]) + '</dd></div>'; }).join('');
    dlg.showModal(); if (lenis) lenis.stop();
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-fechar]')) dlg.close(); });
  dlg.addEventListener('close', function () { if (lenis) lenis.start(); });

  /* ---------- botões de WhatsApp (exemplo) ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-wa]'); if (!a) return;
    e.preventDefault();
    if (dlg.open) dlg.close();
    alert('Exemplo da Artm: no site real, isto abriria o WhatsApp da loja.');
  });

  /* ---------- menu mobile ---------- */
  var mb = $('.menu-b');
  mb.addEventListener('click', function () { var o = document.body.classList.toggle('menu-aberto'); mb.setAttribute('aria-expanded', o); });
  $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { document.body.classList.remove('menu-aberto'); mb.setAttribute('aria-expanded', 'false'); }); });

  /* ---------- movimento ---------- */
  function contadores() {
    $$('[data-n]').forEach(function (el) {
      var alvo = tot[el.dataset.n]; el.textContent = reduz ? alvo : 0;
      if (reduz || !window.gsap) return;
      var o = { v: 0 }; gsap.to(o, { v: alvo, duration: 1.6, ease: 'power2.out', delay: .4, onUpdate: function () { el.textContent = Math.round(o.v); } });
    });
  }
  function semMovimento() { $$('[data-n]').forEach(function (el) { el.textContent = tot[el.dataset.n]; }); root.classList.add('js-pronto'); }
  if (!window.gsap || reduz) { semMovimento(); return; }

  gsap.registerPlugin(ScrollTrigger, window.SplitText);
  try {
    lenis = new Lenis({ lerp: .09 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]'); if (!a || a.hasAttribute('data-wa') || a.getAttribute('href') === '#') return;
      var t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -40 }); }
    });
  } catch (x) { lenis = null; }
  if (lenis) lenis.stop();

  // abertura: contador + barra, depois a cortina sobe
  var ab = $('.abre'), n = $('.abre-n'), barra = $('.abre-linha i');
  var c0 = { v: 0 };
  var tl = gsap.timeline({ onComplete: function () { root.classList.add('js-pronto'); if (lenis) lenis.start(); intro(); } });
  tl.to(c0, { v: 100, duration: 1.7, ease: 'power2.inOut', onUpdate: function () { n.textContent = Math.round(c0.v) + '%'; } }, 0)
    .to(barra, { scaleX: 1, duration: 1.7, ease: 'power2.inOut' }, 0)
    .to('.abre-in', { y: -30, opacity: 0, duration: .5, ease: 'power2.in' }, 1.9)
    .to(ab, { clipPath: 'inset(0 0 100% 0)', duration: .9, ease: 'power4.inOut' }, 2.1);
  gsap.set(ab, { clipPath: 'inset(0 0 0% 0)' });

  function intro() {
    contadores();
    var h1 = $('.hero .tit'), sp = null;
    gsap.from('.hero-img', { scale: 1.18, duration: 2.4, ease: 'power3.out' });
    if (window.SplitText) { try { sp = new SplitText(h1, { type: 'words' }); gsap.from(sp.words, { yPercent: 110, opacity: 0, duration: 1, stagger: .07, ease: 'power4.out' }); } catch (x) { sp = null; } }
    gsap.from($$('.hero [data-h]').filter(function (e) { return e !== h1 || !sp; }), { y: 36, opacity: 0, duration: .9, stagger: .12, ease: 'power3.out', delay: .1 });
  }

  // revelação por seção
  $$('[data-r]').forEach(function (el) {
    gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  // título das seções entra palavra por palavra
  if (window.SplitText) $$('.sec .tit, .trilho-cab .tit, .cta .tit').forEach(function (t) {
    try { var s = new SplitText(t, { type: 'words' }); gsap.from(s.words, { yPercent: 100, opacity: 0, duration: .9, stagger: .06, ease: 'power4.out', scrollTrigger: { trigger: t, start: 'top 85%', once: true } }); } catch (x) {}
  });
  // paralaxe do herói
  gsap.to('.hero-img', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  // cabeçalho: some ao descer, volta ao subir
  var topo = $('#topo'), ult = 0;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: function (s) {
    var y = s.scroll(); topo.classList.toggle('fundo', y > 40);
    topo.classList.toggle('esc', y > ult && y > 300 && !document.body.classList.contains('menu-aberto')); ult = y;
  } });
  // etapas: trilho horizontal fixo na rolagem (desktop)
  ScrollTrigger.matchMedia({
    '(min-width: 761px)': function () {
      var tr = $('#trilho'), pin = $('#pin'), prog = $('.prog i');
      $('.prog').style.display = 'block';
      var dist = function () { return Math.max(0, tr.scrollWidth - window.innerWidth); };
      gsap.to(tr, { x: function () { return -dist(); }, ease: 'none', scrollTrigger: { trigger: pin, start: 'top 12%', end: function () { return '+=' + dist(); }, pin: true, scrub: 1, invalidateOnRefresh: true, onUpdate: function (s) { gsap.set(prog, { scaleX: s.progress }); } } });
    }
  });
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
