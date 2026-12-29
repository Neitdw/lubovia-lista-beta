// Clubovia — ruch na boisku. Wyłącznie grafika: treść i formularz działają bez tego pliku.
(() => {
  const YELLOW = '#F5C518', BLACK = '#141414', TURF = '#1d1d1b', WHITE = '#F4F4F2', GRAY = '#77776f';
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = id => document.getElementById(id);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = t => t * t * (3 - 2 * t);
  const TAU = Math.PI * 2;

  function fit(canvas) {
    const w = canvas.clientWidth, h = canvas.clientHeight, d = Math.min(devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d);
    }
    const c = canvas.getContext('2d');
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
    return [c, w, h];
  }
  const dot = (c, x, y, r, color) => { c.beginPath(); c.arc(x, y, Math.max(r, 0), 0, TAU); c.fillStyle = color; c.fill(); };

  // Sceny rysujemy tylko wtedy, gdy są na ekranie.
  const scenes = [];
  const watch = new IntersectionObserver(es => es.forEach(e => {
    const s = scenes.find(x => x.el === e.target);
    s.on = e.isIntersecting; if (s.on) wake();
  }), { rootMargin: '80px' });
  function scene(el, draw) { scenes.push({ el, draw, on: false }); watch.observe(el); }
  let raf = 0, last = 0;
  function wake() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }
  function loop(now) {
    raf = 0;
    const dt = Math.min((now - last) / 1000, .05); last = now;
    const active = scenes.filter(s => s.on);
    active.forEach(s => s.draw(now / 1000, dt));
    if (active.length && !calm.matches) raf = requestAnimationFrame(loop);
  }
  addEventListener('resize', wake);
  calm.addEventListener('change', wake);
  document.fonts?.ready.then(wake);

  /* ---------- Boisko w perspektywie ---------- */
  const stage = $('stage'), pitch = $('pitch'), stations = [...document.querySelectorAll('.stations li')];
  const SPOTS = [[-32, 15], [-11, -13], [12, 15], [33, -13]];            // metry od środka boiska
  const MATES = [[-49, 0], [-34, -20], [-22, 2], [2, 26], [6, -26], [24, 0], [42, 14]];
  const arc = (u, v, r, a, b) => Array.from({ length: 41 }, (_, i) => { const t = lerp(a, b, i / 40); return [u + r * Math.cos(t), v + r * Math.sin(t)]; });
  const box = (u0, u1, v) => [[u0, -v], [u1, -v], [u1, v], [u0, v]];
  const MARKS = [
    [[-52.5, -34], [52.5, -34], [52.5, 34], [-52.5, 34], [-52.5, -34]], [[0, -34], [0, 34]], arc(0, 0, 9.15, 0, TAU),
    box(-52.5, -36, 20.15), box(-52.5, -47, 9.15), box(52.5, 36, 20.15), box(52.5, 47, 9.15),
    arc(-41.5, 0, 9.15, -.925, .925), arc(41.5, 0, 9.15, Math.PI - .925, Math.PI + .925)
  ];
  scene(stage, time => {
    const [c, w, h] = fit(pitch);
    const tall = w < 861, rect = stage.getBoundingClientRect(), still = calm.matches;
    // 0: scena wchodzi od dołu ekranu, 1: kamera jest dokładnie nad boiskiem
    const p = still ? 1 : clamp((innerHeight * .8 - rect.top) / (innerHeight * 1.35));
    const k = smooth(p), e = lerp(.19, Math.PI / 2, k), D = 95;
    const flat = tall ? Math.min(w * .9 / 68, h * .76 / 105) : Math.min(w * .88 / 105, h * .76 / 68);
    const s = flat * lerp(tall ? 1.9 : 1.55, 1, k), f = s * D;
    const horizon = -h * .19, cy = lerp(horizon + f * Math.tan(.19), h * .55, k), cx = w / 2;
    const P = (u, v, y = 0) => {
      const X = tall ? v : u, Z = tall ? u : v, depth = Math.max(D + Z * Math.cos(e) - y * Math.sin(e), 4);
      return [cx + f * X / depth, cy - f * (Z * Math.sin(e) + y * Math.cos(e)) / depth, f / depth];
    };
    const line = pts => { c.beginPath(); pts.forEach((q, i) => { const [x, y] = P(...q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); };
    const sky = e > 1.45 ? -1 : cy - f * Math.tan(e);
    c.fillStyle = BLACK; c.fillRect(0, Math.max(sky, 0), w, h);
    c.fillStyle = TURF;
    for (let i = 0; i < 14; i += 2) { const a = -52.5 + i * 7.5; line([[a, -34], [a + 7.5, -34], [a + 7.5, 34], [a, 34]]); c.fill(); }
    c.strokeStyle = WHITE; c.lineWidth = 2; c.lineJoin = 'round'; c.globalAlpha = .62;
    MARKS.forEach(m => { line(m); c.stroke(); });
    c.globalAlpha = 1;
    MATES.forEach(m => { const [x, y, z] = P(...m); c.beginPath(); c.ellipse(x, y, z * .8, z * .8 * Math.max(Math.sin(e), .3), 0, 0, TAU); c.fillStyle = GRAY; c.fill(); });

    // Jedna piłka, cztery stanowiska: te same dane krążą po całej akademii
    const beat = time / 1.7, from = Math.floor(beat) % 4, t = smooth(clamp((beat % 1) / .62)), to = (from + 1) % 4;
    c.strokeStyle = YELLOW; c.lineWidth = 3;
    SPOTS.forEach((a, i) => { c.globalAlpha = still ? .8 : i === from ? 1 : .32; const b = SPOTS[(i + 1) % 4]; line([a, i === from && !still ? [lerp(a[0], b[0], t), lerp(a[1], b[1], t)] : b]); c.stroke(); });
    c.globalAlpha = 1;
    const show = still ? 1 : clamp((p - .45) / .25);
    stage.style.setProperty('--show', show);
    SPOTS.forEach((a, i) => {
      const [x, y, z] = P(...a), r = z * 1.5, lit = still || (t > .9 ? to : from) === i;
      c.beginPath(); c.ellipse(x, y, r, r * Math.max(Math.sin(e), .3), 0, 0, TAU);
      c.fillStyle = lit ? YELLOW : BLACK; c.fill(); c.strokeStyle = YELLOW; c.lineWidth = 3; c.stroke();
      stations[i].style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      stations[i].classList.toggle('on', lit);
    });
    if (!still) {
      const a = SPOTS[from], b = SPOTS[to], u = lerp(a[0], b[0], t), v = lerp(a[1], b[1], t);
      const [x, y, z] = P(u, v, 1 + 22 * t * (1 - t));
      dot(c, x, y, z * .85, WHITE);
    }
  });

  /* ---------- Przycisk na telefonie: tylko gdy nie widać innego wezwania ---------- */
  const sticky = document.querySelector('.sticky-cta'), seen = new Set([1]);
  sticky.classList.add('off');
  const hide = new IntersectionObserver(es => {
    seen.delete(1);
    es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
    sticky.classList.toggle('off', seen.size > 0);
  });
  document.querySelectorAll('.hero, .values-foot, #beta').forEach(el => hide.observe(el));
})();
