/* site.js — After Hours page behaviour. Runs after the engine (premium2.js), GSAP, Lenis, SplitType. */
(function () {
  const D = document, AH = (window.AH = window.AH || {});
  const $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const gsapOK = !!(window.gsap && window.ScrollTrigger);
  const lenis = window.__lenis || null;
  const hero = $('.hero'), nav = $('#nav');
  const onReveal = AH.onReveal || ((fn) => fn());

  // ---------- scroll lock while the loader plays ----------
  if (!AH.revealed && lenis) lenis.stop();
  onReveal(() => { if (lenis) lenis.start(); if (gsapOK) ScrollTrigger.refresh(); });
  addEventListener('load', () => gsapOK && ScrollTrigger.refresh());

  // ---------- hero headline: split on <br> (font-independent) ----------
  const h1 = $('#h1');
  if (h1 && !reduce) {
    h1.innerHTML = h1.innerHTML.split(/<br\s*\/?>/i).map((part, i) =>
      `<span class="split-line"><span style="transition-delay:${0.22 + i * 0.12}s">${part.trim()}</span></span>`).join('');
    h1.classList.add('split');
  }
  if (AH.revealStart || AH.revealed) hero && hero.classList.add('go');
  addEventListener('ah:revealstart', () => hero && hero.classList.add('go'), { once: true });

  // ---------- other headings: line reveals after fonts are ready ----------
  const lineIO = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    $$('.split-line', e.target).forEach((l, i) => setTimeout(() => l.classList.add('in'), i * 95));
    lineIO.unobserve(e.target);
  }), { rootMargin: '0px 0px -10% 0px', threshold: 0.2 });
  onReveal(() => (D.fonts && D.fonts.ready ? D.fonts.ready : Promise.resolve()).then(() => {
    $$('[data-lines]').forEach((el) => {
      if (reduce || !window.SplitType) return;
      const s = new SplitType(el, { types: 'lines', lineClass: 'split-line' });
      (s.lines || []).forEach((l) => { const sp = D.createElement('span'); while (l.firstChild) sp.appendChild(l.firstChild); l.appendChild(sp); });
      lineIO.observe(el);
    });
    if (gsapOK) ScrollTrigger.refresh();
  }));

  // ---------- nav, call bar, anchors ----------
  const callbar = $('#callbar');
  let finalInView = false;
  function onScroll() {
    const y = scrollY;
    nav.classList.toggle('solid', y > 40);
    if (callbar) callbar.classList.toggle('show', y > (hero ? hero.offsetHeight * 0.7 : 400) && !finalInView);
    const hint = $('#heroHint'); if (hint) hint.style.opacity = y > 30 ? 0 : '';
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const fin = $('#contact');
  if (fin) new IntersectionObserver(([e]) => { finalInView = e.isIntersecting; onScroll(); }, { threshold: 0.25 }).observe(fin);

  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const target = id === '#top' ? 0 : id.length > 1 ? $(id) : null;
    if (target === null) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: target === 0 ? 0 : -50, duration: 1.4 });
    else if (target === 0) scrollTo({ top: 0, behavior: 'smooth' }); else target.scrollIntoView({ behavior: 'smooth' });
  }));

  // ---------- HUD: live Steinbach time + temperature ----------
  const hudTime = $('#hudTime'), hudTemp = $('#hudTemp'), hudSep = $('#hudTempSep');
  try {
    const tf = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Winnipeg', hour: 'numeric', minute: '2-digit' });
    const tick = () => { hudTime.textContent = 'Steinbach · ' + tf.format(new Date()); };
    tick(); setInterval(tick, 20000);
  } catch (e) {}
  fetch('https://api.open-meteo.com/v1/forecast?latitude=49.526&longitude=-96.684&current=temperature_2m')
    .then((r) => r.json()).then((d) => {
      const t = Math.round(d && d.current && d.current.temperature_2m);
      if (!Number.isFinite(t)) return;
      hudTemp.textContent = (t < 0 ? '−' + Math.abs(t) : t) + '°C';
      hudTemp.hidden = false; hudSep.hidden = false;
    }).catch(() => {});

  // ---------- ribbon: pure CSS animation (runs on the GPU, never stutters with scroll) ----------
  onReveal(function ribbon() {
    const rb = $('#ribbon'); if (!rb || reduce) return;
    const set = () => rb.style.setProperty('--dur', Math.max(30, rb.scrollWidth / 2 / 42).toFixed(1) + 's');
    set(); (D.fonts && D.fonts.ready ? D.fonts.ready : Promise.resolve()).then(set);
    rb.classList.add('run');
  });

  // touch screens: let the browser own scroll (no scroll-linked JS that can fight the address bar)
  if (gsapOK) ScrollTrigger.config({ ignoreMobileResize: true });

  // ---------- services: a photo follows the cursor ----------
  (function services() {
    const fl = $('#svcFloat'), fi = $('#svcFloatImg');
    if (!fl || !fine || reduce) return;
    $$('.svc').forEach((r) => { const im = new Image(); im.src = r.dataset.img; });
    let tx = 0, ty = 0, cx = 0, cy = 0, on = false, sc = 0.85, started = false;
    $$('.svc').forEach((r) => {
      r.addEventListener('pointerenter', () => { if (fi.getAttribute('src') !== r.dataset.img) fi.src = r.dataset.img; on = true; fl.classList.add('on'); if (!started) { cx = tx; cy = ty; started = true; } });
      r.addEventListener('pointerleave', () => { on = false; fl.classList.remove('on'); });
    });
    addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() {
      requestAnimationFrame(loop);
      if (!started) return;
      cx += (tx - cx) * 0.13; cy += (ty - cy) * 0.13; sc += ((on ? 1 : 0.85) - sc) * 0.12;
      const w = fl.offsetWidth, h = fl.offsetHeight;
      let x = cx + 34; if (x + w > innerWidth - 16) x = cx - w - 34;
      const y = Math.min(innerHeight - h - 16, Math.max(16, cy - h / 2));
      fl.style.setProperty('--x', x + w / 2 + 'px'); fl.style.setProperty('--y', y + h / 2 + 'px');
      fl.style.setProperty('--rot', Math.max(-7, Math.min(7, (tx - cx) * 0.03)) + 'deg'); fl.style.setProperty('--sc', sc.toFixed(3));
    })();
  })();

  // ---------- reviews: auto-rotating (CSS, on the GPU), draggable (JS only while touched) ----------
  onReveal(function carousel() {
    const root = $('#carousel'), track = $('#carTrack');
    if (!root || !track) return;
    const data = JSON.parse(($('#rvData') || {}).textContent || '[]');
    const originals = [...track.children];
    originals.forEach((c) => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); $$('button,a', k).forEach((b) => (b.tabIndex = -1)); track.appendChild(k); });
    const SPEED = 42; // px per second
    let setW = 1, dur = 60, x = 0, vel = 0, raf = 0, dragging = false, captured = false, lastX = 0, lastT = 0, moved = 0;
    const measure = () => { setW = track.scrollWidth / 2; dur = setW / SPEED; track.style.setProperty('--dur', dur.toFixed(2) + 's'); };
    measure(); (D.fonts && D.fonts.ready ? D.fonts.ready : Promise.resolve()).then(measure);
    addEventListener('resize', () => { if (track.classList.contains('auto')) measure(); });
    const norm = (v) => { v = v % setW; return v > 0 ? v - setW : v; };
    const currentX = () => { const m = getComputedStyle(track).transform; return m && m !== 'none' ? new DOMMatrixReadOnly(m).m41 : x; };
    function toManual() { if (!track.classList.contains('auto')) return; x = currentX(); track.classList.remove('auto'); track.style.transform = `translate3d(${x}px,0,0)`; }
    function toAuto() {
      if (reduce) return;
      cancelAnimationFrame(raf); raf = 0;
      x = norm(x);
      track.style.transform = ''; track.style.animationDelay = (-(-x / setW) * dur).toFixed(3) + 's';
      track.classList.add('auto');
    }
    const place = () => { x = norm(x); track.style.transform = `translate3d(${x}px,0,0)`; };
    if (!reduce) toAuto();

    // drag + momentum
    root.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      dragging = true; captured = false; moved = 0; lastX = e.clientX; lastT = performance.now(); vel = 0;
    });
    root.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const now = performance.now(), dx = e.clientX - lastX, dt = Math.max(1, now - lastT);
      moved += Math.abs(dx);
      if (!captured && moved > 6) { captured = true; root.setPointerCapture(e.pointerId); root.classList.add('dragging'); cancelAnimationFrame(raf); toManual(); }
      if (captured) { x += dx; place(); vel = vel * 0.6 + (dx / dt) * 0.4; }
      lastX = e.clientX; lastT = now;
    });
    const glide = () => {
      let last = performance.now();
      (function f(now) {
        const dt = Math.min(40, now - last); last = now;
        vel *= Math.pow(0.94, dt / 16); x += vel * dt; place();
        if (Math.abs(vel) > 0.02) raf = requestAnimationFrame(f); else toAuto();
      })(last);
    };
    const end = () => {
      if (!dragging) return; dragging = false; root.classList.remove('dragging');
      if (captured) { vel = Math.max(-3, Math.min(3, vel)); glide(); }
    };
    root.addEventListener('pointerup', end); root.addEventListener('pointercancel', end); root.addEventListener('lostpointercapture', end);
    root.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);

    // arrow buttons: ease one card over, then hand back to the CSS animation
    const step = () => originals[0].offsetWidth + 18;
    function nudge(dir) {
      cancelAnimationFrame(raf); toManual();
      const from = x, to = x + dir * step(), t0 = performance.now(), T = 650;
      (function f(now) {
        const k = Math.min(1, (now - t0) / T), e = 1 - Math.pow(1 - k, 3);
        x = from + (to - from) * e; place();
        if (k < 1) raf = requestAnimationFrame(f); else toAuto();
      })(t0);
    }
    $('#carPrev').addEventListener('click', () => nudge(1));
    $('#carNext').addEventListener('click', () => nudge(-1));
    root.addEventListener('focusin', () => root.classList.add('hold')); root.addEventListener('focusout', () => root.classList.remove('hold'));

    // full review dialog
    const dlg = $('#rvDialog');
    if (dlg && typeof dlg.showModal === 'function') {
      track.addEventListener('click', (e) => {
        const b = e.target.closest('.rc-more'); if (!b) return;
        const r = data[+b.dataset.i]; if (!r) return;
        $('#rvFull').textContent = r.text;
        $('#rvName').innerHTML = ''; const nb = D.createElement('span'); nb.textContent = r.name; const sm = D.createElement('small'); sm.textContent = 'Verified Google review';
        $('#rvName').append(nb, sm);
        dlg.showModal(); root.classList.add('hold'); lenis && lenis.stop();
      });
      const close = () => dlg.open && dlg.close();
      $('#rvClose').addEventListener('click', close);
      dlg.addEventListener('click', (e) => { const r = dlg.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close(); });
      dlg.addEventListener('close', () => { root.classList.remove('hold'); lenis && lenis.start(); });
    } else {
      $$('.rc-more').forEach((b) => b.remove());
    }
  });

  // ---------- save our numbers (vCard) ----------
  const save = $('#saveContact');
  if (save) save.addEventListener('click', () => {
    const S = window.AH_SITE || {}, a = S.address || {};
    const v = ['BEGIN:VCARD', 'VERSION:3.0', 'N:;After Hours Plumbing & Heating;;;', 'FN:After Hours Plumbing & Heating', 'ORG:After Hours Plumbing & Heating Ltd.',
      `item1.TEL;TYPE=VOICE:${S.emergency}`, 'item1.X-ABLabel:24/7 Emergency',
      `item2.TEL;TYPE=WORK,VOICE:${S.office}`, 'item2.X-ABLabel:Office',
      `ADR;TYPE=WORK:;;${a.line1 || ''};${a.city || ''};${a.region || ''};${a.postal || ''};Canada`,
      `URL:${S.url || ''}`, 'NOTE:24/7 emergency line for no heat, no water and leaks. Office for bookings and quotes.', 'END:VCARD'].join('\r\n');
    const url = URL.createObjectURL(new Blob([v], { type: 'text/vcard' }));
    const l = D.createElement('a'); l.href = url; l.download = 'After-Hours-Plumbing-Heating.vcf';
    D.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  });
})();
