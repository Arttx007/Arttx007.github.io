/* Rubra — animações extras */
(() => {
  'use strict';
  document.documentElement.classList.add('fx');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v) => Math.min(1, Math.max(0, v));

  /* Prédio isométrico */
  const sec = document.getElementById('montagem');
  const svg = document.getElementById('riseSvg');
  const FLOORS = 12;
  const poly = (pts, fill, cls = '') => `<polygon class="${cls}" points="${pts}" fill="${fill}" stroke="rgba(255,255,255,.16)"/>`;
  // ponto na face: u (0..1) ao longo da aresta, v px acima da base
  const face = (x0, y0, x1, y1) => (u, v) => `${x0 + (x1 - x0) * u},${y0 + (y1 - y0) * u - v}`;
  let html = poly('260,480 470,545 260,610 50,545', 'none') +
    '<path d="M155 512L365 578M365 512L155 578M260 480V610M50 545H470" stroke="rgba(255,74,69,.35)" stroke-dasharray="4 6" fill="none"/>';
  const floors = [];
  for (let f = 0; f < FLOORS; f++) {
    const y = 545 - f * 34;
    const L = face(110, y, 260, y + 46);
    const R = face(260, y + 46, 410, y);
    let g = poly([L(0, 0), L(1, 0), L(1, 30), L(0, 30)].join(' '), '#15151b') +
      poly([R(0, 0), R(1, 0), R(1, 30), R(0, 30)].join(' '), '#1d1d25') +
      poly(`110,${y - 30} 260,${y + 16} 410,${y - 30} 260,${y - 76}`, '#2a2a33');
    [L, R].forEach((p, side) => {
      for (let w = 0; w < 4; w++) {
        const a = .08 + w * .23;
        const lit = (f * 5 + w * 3 + side) % 4 === 0 ? ' lit' : '';
        g += poly([p(a, 8), p(a + .15, 8), p(a + .15, 23), p(a, 23)].join(' '), '', 'win' + lit);
      }
    });
    floors.push(`<g class="floor">${g}</g>`);
  }
  svg.innerHTML = html + floors.join('');

  const els = svg.querySelectorAll('.floor');
  const num = document.getElementById('riseNum');
  const cap = document.getElementById('riseCap');
  const CAPS = [
    [0, 'Começa na implantação: o terreno e a planta baixa.'],
    [1, 'Cada pavimento ganha volume, janelas e orientação solar.'],
    [7, 'O cliente já entende altura, vista e posição.'],
    [FLOORS, 'Pronto: ele escolhe a unidade antes da primeira estaca.']
  ];

  /* Faixa de palavras */
  const bands = document.querySelectorAll('.bigband p');

  const frame = () => {
    const r = sec.getBoundingClientRect();
    // monta nos primeiros 85% do trecho; o resto segura o prédio pronto
    const n = reduce ? FLOORS : Math.round(clamp(-r.top / ((r.height - innerHeight) * .85)) * FLOORS);
    els.forEach((el, i) => el.classList.toggle('on', i < n));
    svg.classList.toggle('done', n === FLOORS);
    num.textContent = String(n).padStart(2, '0');
    cap.textContent = CAPS.filter(([min]) => n >= min).pop()[1];
    if (reduce) return;
    bands.forEach((p) => {
      const b = p.parentElement.getBoundingClientRect();
      const t = clamp((innerHeight - b.top) / (innerHeight + b.height));
      const max = Math.max(0, p.scrollWidth - innerWidth);
      p.style.transform = `translateX(${-max * (p.dataset.dir < 0 ? t : 1 - t)}px)`;
    });
  };
  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; frame(); });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  frame();

  /* Tabela em cascata */
  const table = document.querySelector('.cmp-table');
  table.querySelectorAll('tbody tr').forEach((tr, i) => tr.style.setProperty('--i', i));
  new IntersectionObserver(([e], io) => {
    if (e.isIntersecting) { table.classList.add('in'); io.disconnect(); }
  }, { threshold: .2 }).observe(table);
})();
