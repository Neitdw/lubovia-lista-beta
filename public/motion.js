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

  /* ---------- Koszulki: lekko kołyszą się od przewijania ---------- */
  const shirts = [...document.querySelectorAll('.shirt')].map(el => ({ el, a: 0, v: 0 }));
  let prevY = scrollY;
  scene($('rail'), (time, dt) => {
    const speed = clamp((scrollY - prevY) / Math.max(dt, .008) / 1000, -3, 3); prevY = scrollY;
    if (calm.matches) return;
    shirts.forEach((s, i) => {
      s.v += (speed * (26 + i * 7) * (i % 2 ? -1 : 1) - s.a * 38 - s.v * 2.6) * dt;
      s.a = clamp(s.a + s.v * dt, -7, 7);
      s.el.style.setProperty('--sway', s.a.toFixed(2) + 'deg');
    });
  });

  /* ---------- Problem: ustawienie rozjeżdża się wraz z przewijaniem ---------- */
  const TEAM = [[.5, .92], [.14, .7], [.38, .76], [.62, .76], [.86, .7], [.27, .49], [.5, .55], [.73, .49], [.17, .22], [.5, .15], [.83, .22]];
  const LINKS = [[0, 2], [0, 3], [1, 2], [2, 3], [3, 4], [1, 5], [2, 6], [3, 6], [4, 7], [5, 6], [6, 7], [5, 8], [6, 9], [7, 10], [8, 9], [9, 10]];
  const LOST = [[.03, .3], [.2, .95], [.15, .1], [.47, .88], [.72, .97], [.33, .42], [.41, .06], [.95, .8], [.62, .3], [.8, .12], [.985, .36]];
  const drift = $('drift');
  scene(drift, time => {
    const [c, w, h] = fit(drift), r = clamp(w / 90, 7, 15), box = drift.getBoundingClientRect();
    const p = calm.matches ? .85 : smooth(clamp((innerHeight * .58 - box.top) / (innerHeight * .5)));
    const pts = TEAM.map((a, i) => {
      const wob = calm.matches ? 0 : p * 5;
      return [r + (w - 2 * r) * lerp(1 - a[1], LOST[i][0], p) + Math.sin(time * .7 + i * 2) * wob, r + (h - 2 * r) * lerp(a[0], LOST[i][1], p) + Math.cos(time * .6 + i) * wob];
    });
    c.strokeStyle = BLACK; c.lineWidth = 2;
    // Podania przestają docierać: linia urywa się w połowie drogi
    LINKS.forEach(([a, b], i) => {
      const reach = lerp(1, i % 3 ? 0 : .42, p); if (reach < .02) return;
      c.setLineDash(p > .15 ? [7, 7] : []);
      c.beginPath(); c.moveTo(...pts[a]); c.lineTo(lerp(pts[a][0], pts[b][0], reach), lerp(pts[a][1], pts[b][1], reach)); c.stroke();
    });
    c.setLineDash([]);
    pts.forEach(q => dot(c, ...q, r, BLACK));
  });

  /* ---------- Filary: ta sama jedenastka przyjmuje pięć ustawień ---------- */
  const board = $('board'), list = document.querySelector('.pillars'), articles = [...list.children];
  const chain = Array.from({ length: 10 }, (_, i) => [i, i + 1]);
  const FORMS = [
    { pts: TEAM.map(p => [...p, 1]), links: LINKS },
    { pts: [[.5, .9, 1], [.1, .5, 1], [.36, .68, 1], [.64, .68, 1], [.9, .46, 1], [.28, .4, 1], [.52, .47, 1], [.74, .32, 1], [.16, .17, 1], [.5, .13, 1.35], [.84, .14, 1]], links: [[0, 2], [2, 6], [6, 5], [5, 8], [8, 9]], arrows: true, rivals: [[.24, .28], [.42, .26], [.6, .25], [.78, .23], [.38, .56], [.62, .57]] },
    { pts: TEAM.map((_, i) => { const t = i / 10; return [.07 + .8 * t, .9 - .68 * t ** 1.5, .35 + 2.3 * t * t]; }), links: chain },
    { pts: [[.5, .16, 1.3], [.86, .5, 1.3], [.5, .84, 1.3], [.14, .5, 1.3], [.25, .25, .45], [.75, .25, .45], [.5, .5, 2.6], [.75, .75, .45], [.25, .75, .45], [.37, .2, .3], [.63, .8, .3]], links: [[0, 6], [1, 6], [2, 6], [3, 6]], names: ['mental', 'motoryka', 'technika', 'fitness'] },
    { pts: TEAM.map((_, i) => [.06 + .088 * i, .88 - .15 * Math.floor(i / 2), i === 10 ? 1.7 : .85]), links: chain, steps: true }
  ];
  const men = FORMS[0].pts.map(p => ({ x: p[0], y: p[1], r: p[2], vx: 0, vy: 0, vr: 0 }));
  const alpha = FORMS.map((_, i) => i ? 0 : 1);
  scene(board, (time, dt) => {
    const [c, w, h] = fit(board), still = calm.matches, mid = innerHeight * (innerWidth < 861 ? .72 : .55);
    let now = 0, best = 1e9;
    articles.forEach((a, i) => { const b = a.getBoundingClientRect(), d = Math.abs((b.top + b.bottom) / 2 - mid); if (d < best) { best = d; now = i; } });
    list.classList.add('live'); articles.forEach((a, i) => a.classList.toggle('now', i === now));
    const F = FORMS[now], R = clamp(Math.min(w, h) / 38, 7, 14), m = 3;
    const X = x => w * (.04 + .92 * x), Y = y => h * (.04 + .92 * y);
    // połowa boiska jako tło tablicy
    c.strokeStyle = '#4b4b47'; c.lineWidth = 2;
    c.strokeRect(m, m, w - 2 * m, h - 2 * m);
    c.strokeRect(w * .22, m, w * .56, h * .24); c.strokeRect(w * .37, m, w * .26, h * .09);
    c.beginPath(); c.arc(w / 2, h - m, Math.min(w, h) * .17, Math.PI, TAU); c.stroke();
    men.forEach((q, i) => {
      const [x, y, r] = F.pts[i];
      if (still) { q.x = x; q.y = y; q.r = r; return; }
      const stiff = 62 - i * 2.4;
      for (const [key, vel, to] of [['x', 'vx', x], ['y', 'vy', y], ['r', 'vr', r]]) { q[vel] += ((to - q[key]) * stiff - q[vel] * 13) * dt; q[key] += q[vel] * dt; }
    });
    FORMS.forEach((G, g) => {
      alpha[g] = still ? +(g === now) : lerp(alpha[g], +(g === now), 1 - Math.exp(-dt * (g === now ? 3.2 : 12)));
      if (alpha[g] < .01) return;
      c.globalAlpha = alpha[g]; c.strokeStyle = YELLOW; c.lineWidth = 2.5;
      (G.rivals || []).forEach(([x, y]) => { const s = R * .6; x = X(x); y = Y(y); c.save(); c.strokeStyle = WHITE; c.beginPath(); c.moveTo(x - s, y - s); c.lineTo(x + s, y + s); c.moveTo(x + s, y - s); c.lineTo(x - s, y + s); c.stroke(); c.restore(); });
      G.links.forEach(([a, b]) => {
        const p = men[a], q = men[b], x1 = X(p.x), y1 = Y(p.y), x2 = X(q.x), y2 = Y(q.y);
        c.beginPath(); c.moveTo(x1, y1);
        if (G.steps) c.lineTo(x2, y1);
        if (!G.arrows) { c.lineTo(x2, y2); c.stroke(); return; }
        const ang = Math.atan2(y2 - y1, x2 - x1), gap = R * q.r + 6, ex = x2 - Math.cos(ang) * gap, ey = y2 - Math.sin(ang) * gap;
        c.lineTo(ex, ey); c.stroke();
        c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex - 11 * Math.cos(ang - .5), ey - 11 * Math.sin(ang - .5)); c.lineTo(ex - 11 * Math.cos(ang + .5), ey - 11 * Math.sin(ang + .5)); c.closePath(); c.fillStyle = YELLOW; c.fill();
      });
      c.fillStyle = WHITE; c.font = `680 ${clamp(w / 32, 14, 18)}px Archivo, sans-serif`; c.textAlign = 'center';
      (G.names || []).forEach((n, i) => c.fillText(n, clamp(X(men[i].x), 46, w - 46), Y(men[i].y) + (i ? R * 1.3 + 22 : -R * 1.3 - 11)));
    });
    c.globalAlpha = 1;
    men.forEach(q => dot(c, X(q.x), Y(q.y), R * q.r, YELLOW));
  });

  /* ---------- Warianty A/B/C i rozstawienie 14 modułów ---------- */
  const routes = $('routes');
  scene(routes, () => {
    const p = calm.matches ? 1 : clamp((innerHeight * .92 - routes.getBoundingClientRect().top) / (innerHeight * .55));
    routes.style.setProperty('--draw', p); routes.style.setProperty('--end', clamp((p - .85) / .15));
  });
  const squad = $('squad');
  [...squad.querySelectorAll('li')].forEach((li, i) => {
    li.style.setProperty('--mx', i % 2 ? 75 : 25); li.style.setProperty('--my', 6 + Math.floor(i / 2) * 14.3);
  });
  scene(squad, () => {
    const b = squad.getBoundingClientRect(), p = calm.matches ? 1 : clamp((innerHeight * .95 - b.top) / (innerHeight * .62));
    squad.style.setProperty('--k', (.82 * (1 - smooth(p))).toFixed(4));
  });

  /* ---------- Bramka: piłka zbliża się z każdym wymaganym polem ---------- */
  const goal = $('goal'), net = goal.querySelector('.net'), ball = goal.querySelector('.ball'), form = $('signup-form');
  let filled = 0, shot = 0, at = 0;
  const count = () => { filled = [form.email.value && form.email.validity.valid, form.club.value.trim(), form.role.value, form.consent.checked].filter(Boolean).length; wake(); };
  form.addEventListener('input', count); form.addEventListener('change', count);
  document.addEventListener('clubovia:goal', () => { shot = performance.now() / 1000; wake(); });
  function weave(push) {
    const at = (x, y) => { const d = Math.exp(-((x - 440) ** 2 + (y - 125) ** 2) / 9000) * push; return `${(x + d * 16).toFixed(1)} ${(y - d * 26).toFixed(1)}`; };
    let d = '';
    for (let x = 60; x < 560; x += 25) for (let y = 40, m = 'M'; y <= 300; y += 20, m = 'L') d += m + at(x, y);
    for (let y = 60; y < 300; y += 20) for (let x = 40, m = 'M'; x <= 560; x += 20, m = 'L') d += m + at(x, y);
    net.setAttribute('d', d);
  }
  weave(0);
  let woven = 0;
  scene(goal, (time, dt) => {
    at = calm.matches ? filled : lerp(at, filled, 1 - Math.exp(-dt * 7));
    let x = 300, y = 366 - at * 13, r = 28 - at * 2.2, push = 0;
    if (shot) {
      const t = calm.matches ? 9 : time - shot, fly = clamp(t / .5), q = 1 - (1 - fly) ** 2;
      x = lerp(300, 440, q); y = lerp(314, 125, q); r = lerp(19, 13, q);
      if (fly === 1) {
        const a = t - .5; push = Math.exp(-a * 2.4) * Math.cos(a * 9);
        const drop = clamp((a - .25) / .55); y = lerp(125, 287, drop * drop);
      }
    }
    ball.setAttribute('cx', x); ball.setAttribute('cy', y); ball.setAttribute('r', r);
    if (Math.abs(push - woven) > .002) { weave(push); woven = push; }
  });

  /* ---------- Przycisk na telefonie: tylko gdy nie widać innego wezwania ---------- */
  const sticky = document.querySelector('.sticky-cta'), seen = new Set([1]);
  sticky.classList.add('off');
  const hide = new IntersectionObserver(es => {
    seen.delete(1);
    es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
    sticky.classList.toggle('off', seen.size > 0);
  });
  document.querySelectorAll('.hero, .section-cta, #beta').forEach(el => hide.observe(el));
})();
