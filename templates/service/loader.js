/* loader.js — runs immediately (before the CDN scripts) so the loader animates at once.
   The thermostat: frost on the glass, -32° outside, the dial climbs to 21°, the frost melts
   from the centre, the logo lands, then a warm circle opens onto the site.
   Also exposes AH.makeFrost(w,h) so the hero can reuse the same procedural frost. */
(function () {
  const D = document, root = D.documentElement;
  const AH = (window.AH = window.AH || {});
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);

  // ---------- procedural frost (shared with the hero) ----------
  AH.makeFrost = function (w, h) {
    const c = D.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'), m = Math.min(w, h), R = Math.random, S = m / 900;
    const canBlur = 'filter' in x;
    const fog = (cells, alpha, blur) => {
      const nw = Math.max(2, Math.round(cells * w / m)), nh = Math.max(2, Math.round(cells * h / m));
      const n = D.createElement('canvas'); n.width = nw; n.height = nh;
      const nx = n.getContext('2d'), id = nx.createImageData(nw, nh);
      for (let i = 0; i < id.data.length; i += 4) { id.data[i] = 214; id.data[i + 1] = 228; id.data[i + 2] = 248; id.data[i + 3] = Math.pow(R(), 1.6) * 255; }
      nx.putImageData(id, 0, 0);
      x.save(); x.globalAlpha = alpha; x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
      if (blur && canBlur) x.filter = `blur(${blur}px)`;
      x.drawImage(n, 0, 0, w, h); x.restore();
    };
    fog(5, 0.5, m * 0.035); fog(16, 0.32, m * 0.01); fog(70, 0.16, 1.2);

    // window frost: curving fern stems that grow in from the edges, with 60deg side
    // branches and twigs (batched into 3 paths), plus fine "needle" texture at the rim
    const P = [new Path2D(), new Path2D(), new Path2D()];
    function fern(x0, y0, a, len, lvl) {
      const steps = Math.max(2, Math.round(len / (lvl === 0 ? 7 : 5)));
      const seg = len / steps, curl = (R() - 0.5) * (lvl === 0 ? 0.06 : 0.1), p = P[lvl];
      let cx = x0, cy = y0, side = R() < 0.5 ? 1 : -1;
      p.moveTo(cx, cy);
      for (let i = 0; i < steps; i++) {
        a += curl + (R() - 0.5) * 0.09;
        cx += Math.cos(a) * seg; cy += Math.sin(a) * seg;
        p.lineTo(cx, cy);
        if (lvl < 2 && i > 0 && R() < (lvl === 0 ? 0.58 : 0.45)) {
          const remain = len * (1 - i / steps);
          const bl = remain * (lvl === 0 ? 0.28 + R() * 0.2 : 0.38 + R() * 0.25);
          const ang = Math.PI / 3 + (R() - 0.5) * 0.3;
          fern(cx, cy, a + side * ang, bl, lvl + 1);
          if (R() < 0.55) fern(cx, cy, a - side * ang, bl * (0.7 + R() * 0.3), lvl + 1);
          side = -side;
        }
      }
    }
    const k = Math.min(1.6, (w * h) / (1440 * 900));
    const stems = Math.round(46 + 40 * k);
    for (let i = 0; i < stems; i++) {
      const e = (R() * 4) | 0, t = R(), inset = Math.pow(R(), 3) * m * 0.22;
      let sx, sy, a;
      if (e === 0) { sx = t * w; sy = inset; a = Math.PI / 2; }
      else if (e === 1) { sx = w - inset; sy = t * h; a = Math.PI; }
      else if (e === 2) { sx = t * w; sy = h - inset; a = -Math.PI / 2; }
      else { sx = inset; sy = t * h; a = 0; }
      // corners grow the longest ferns, like real glass
      const corner = Math.pow(Math.abs(t - 0.5) * 2, 2);
      a += (R() - 0.5) * 1.3;
      fern(sx, sy, a, (70 + R() * 150 + corner * 140) * S, 0);
    }
    // needles: short random strokes hugging the rim
    for (let i = 0; i < 2600 * k + 900; i++) {
      const e = (R() * 4) | 0, t = R(), d = Math.pow(R(), 2) * m * 0.3, l = (2 + R() * 6) * Math.max(1, S), a = R() * 6.283;
      let nx, ny;
      if (e === 0) { nx = t * w; ny = d; } else if (e === 1) { nx = w - d; ny = t * h; } else if (e === 2) { nx = t * w; ny = h - d; } else { nx = d; ny = t * h; }
      P[2].moveTo(nx, ny); P[2].lineTo(nx + Math.cos(a) * l, ny + Math.sin(a) * l);
    }
    x.lineCap = 'round'; x.lineJoin = 'round';
    if (canBlur) { x.save(); x.filter = 'blur(2.5px)'; x.lineWidth = 2.6 * Math.max(1, S); x.strokeStyle = 'rgba(196,220,255,.2)'; x.stroke(P[0]); x.stroke(P[1]); x.restore(); }
    const widths = [1.15, 0.8, 0.55], alphas = [0.52, 0.4, 0.3];
    P.forEach((p, i) => { x.lineWidth = widths[i] * Math.max(1, S); x.strokeStyle = `rgba(236,244,255,${alphas[i]})`; x.stroke(p); });
    for (let i = 0; i < 320; i++) { x.fillStyle = `rgba(240,248,255,${0.15 + R() * 0.5})`; x.beginPath(); x.arc(R() * w, R() * h, R() * 1.2 + 0.2, 0, 7); x.fill(); }

    // dense at the window edges, thin in the middle
    x.globalCompositeOperation = 'destination-in';
    x.save(); x.translate(w / 2, h / 2); x.scale(w / m, h / m);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, m * 0.75);
    g.addColorStop(0, 'rgba(0,0,0,.14)'); g.addColorStop(0.42, 'rgba(0,0,0,.3)'); g.addColorStop(0.75, 'rgba(0,0,0,.8)'); g.addColorStop(1, 'rgba(0,0,0,1)');
    x.fillStyle = g; x.fillRect(-w, -h, w * 2, h * 2); x.restore();
    x.globalCompositeOperation = 'source-over';
    return c;
  };

  // ---------- the loader ----------
  const L = D.getElementById('loader');
  AH.revealed = false;
  AH.onReveal = (fn) => (AH.revealed ? fn() : addEventListener('ah:revealed', fn, { once: true }));
  if (!L) { AH.revealed = true; root.classList.remove('is-loading'); return; }

  let seen = false; try { seen = sessionStorage.getItem('ah-seen') === '1'; } catch (e) {}
  const speed = reduce ? 0.25 : seen ? 0.5 : 1;
  const T_PROGRESS = 2050 * speed, T_LOGO = 480 * speed, T_REVEAL = 880 * (reduce ? 0.4 : seen ? 0.7 : 1);

  const ticksG = D.getElementById('ldTicks'), dot = D.getElementById('ldDot');
  const tEl = D.getElementById('ldT'), sEl = D.getElementById('ldS'), pctEl = D.getElementById('ldPct');
  const NS = 'http://www.w3.org/2000/svg', N = 56, A0 = 135, SPAN = 270, C = 160;
  const ticks = [];
  for (let i = 0; i < N; i++) {
    const a = ((A0 + (SPAN * i) / (N - 1)) * Math.PI) / 180, major = i % 5 === 0;
    const r1 = major ? 128 : 134, r2 = 146;
    const l = D.createElementNS(NS, 'line');
    l.setAttribute('x1', C + Math.cos(a) * r1); l.setAttribute('y1', C + Math.sin(a) * r1);
    l.setAttribute('x2', C + Math.cos(a) * r2); l.setAttribute('y2', C + Math.sin(a) * r2);
    l.setAttribute('class', major ? 'tk mj' : 'tk');
    ticksG.appendChild(l); ticks.push(l);
  }
  const status = [[0, '2:07 AM. Furnace out.'], [0.3, 'Calling After Hours…'], [0.58, 'Tech on the way.'], [0.86, 'Heat’s back on.']];

  // frost on the loader glass
  const cv = D.getElementById('ldFrost'), cx = cv.getContext('2d');
  let W = innerWidth, H = innerHeight, tex = null;
  cv.width = W; cv.height = H;
  try { tex = AH.makeFrost(W, H); AH.frostCache = { w: W, h: H, tex }; } catch (e) { tex = null; }

  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let loaded = D.readyState === 'complete';
  addEventListener('load', () => (loaded = true), { once: true });
  const t0 = performance.now(), HARD_CAP = 6500;
  let phase = 'progress', tPhase = t0, lastStatus = -1, lit = -1;

  function drawFrost(p) {
    if (!tex) return;
    cx.globalCompositeOperation = 'source-over'; cx.clearRect(0, 0, W, H);
    cx.globalAlpha = 1; cx.drawImage(tex, 0, 0);
    const maxR = Math.hypot(W, H) * 0.5, r = Math.max(1, ease(p) * maxR * 0.62), soft = Math.max(40, r * 0.35);
    cx.globalCompositeOperation = 'destination-out';
    const g = cx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, r + soft);
    g.addColorStop(0, 'rgba(0,0,0,.95)'); g.addColorStop(r / (r + soft), 'rgba(0,0,0,.8)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    // warm melt line
    cx.globalCompositeOperation = 'lighter';
    const rg = cx.createRadialGradient(W / 2, H / 2, r * 0.7, W / 2, H / 2, r + soft);
    rg.addColorStop(0, 'rgba(241,106,52,0)'); rg.addColorStop(0.75, `rgba(241,106,52,${0.16 * p})`); rg.addColorStop(1, 'rgba(241,106,52,0)');
    cx.fillStyle = rg; cx.fillRect(0, 0, W, H);
    cx.globalCompositeOperation = 'source-over';
  }

  function setProgress(p) {
    const temp = Math.round(-32 + 53 * p);
    tEl.textContent = temp < 0 ? '−' + Math.abs(temp) : String(temp);
    pctEl.textContent = String(Math.round(p * 100)).padStart(2, '0');
    const on = Math.round(p * (N - 1));
    if (on !== lit) { for (let i = 0; i < N; i++) ticks[i].classList.toggle('on', i <= on && p > 0.001); lit = on; }
    const a = ((A0 + SPAN * p) * Math.PI) / 180;
    dot.setAttribute('cx', C + Math.cos(a) * 118); dot.setAttribute('cy', C + Math.sin(a) * 118);
    L.style.setProperty('--p', p.toFixed(3));
    let si = 0; status.forEach(([th], i) => { if (p >= th) si = i; });
    if (si !== lastStatus) {
      lastStatus = si; sEl.classList.remove('in'); void sEl.offsetWidth;
      sEl.textContent = status[si][1]; sEl.classList.add('in');
    }
  }

  function finish() {
    L.remove(); root.classList.remove('is-loading');
    try { sessionStorage.setItem('ah-seen', '1'); } catch (e) {}
    AH.revealed = true; dispatchEvent(new Event('ah:revealed'));
  }

  function frame(now) {
    const el = now - tPhase;
    if (phase === 'progress') {
      const p = Math.min(1, el / T_PROGRESS);
      setProgress(easeIO(p)); drawFrost(easeIO(p));
      if (p >= 1 && (loaded || now - t0 > HARD_CAP)) { phase = 'logo'; tPhase = now; L.classList.add('ld-done'); }
    } else if (phase === 'logo') {
      drawFrost(1);
      if (el >= T_LOGO) {
        phase = 'reveal'; tPhase = now; L.classList.add('ld-open'); AH.revealStart = true;
        const hero = D.querySelector('.hero'); if (hero) hero.classList.add('go');
        dispatchEvent(new Event('ah:revealstart'));
      }
    } else if (phase === 'reveal') {
      const p = Math.min(1, el / T_REVEAL), r = easeIO(p) * Math.hypot(W, H) * 0.56;
      const m = `radial-gradient(circle at 50% 50%, transparent ${r}px, black ${r + 1.5}px)`;
      L.style.webkitMaskImage = m; L.style.maskImage = m;
      L.style.setProperty('--rv', p.toFixed(3));
      drawFrost(1);
      if (p >= 1) { finish(); return; }
    }
    requestAnimationFrame(frame);
  }
  setProgress(0); drawFrost(0);
  requestAnimationFrame(frame);
})();
