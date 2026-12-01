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
  (D.fonts && D.fonts.ready ? D.fonts.ready : Promise.resolve()).then(() => {
    $$('[data-lines]').forEach((el) => {
      if (reduce || !window.SplitType) return;
      const s = new SplitType(el, { types: 'lines', lineClass: 'split-line' });
      (s.lines || []).forEach((l) => { const sp = D.createElement('span'); while (l.firstChild) sp.appendChild(l.firstChild); l.appendChild(sp); });
      lineIO.observe(el);
    });
    if (gsapOK) ScrollTrigger.refresh();
  });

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

  // ---------- ribbon: drifts, speeds up with scroll velocity ----------
  (function ribbon() {
    const rb = $('#ribbon'); if (!rb || reduce) return;
    let x = 0, half = rb.scrollWidth / 2, last = performance.now(), vis = true;
    addEventListener('resize', () => (half = rb.scrollWidth / 2));
    new IntersectionObserver(([e]) => (vis = e.isIntersecting)).observe(rb);
    (function loop(now) {
      requestAnimationFrame(loop);
      const dt = Math.min(50, now - last); last = now;
      if (!vis) return;
      const boost = lenis ? Math.min(6, Math.abs(lenis.velocity || 0) * 0.18) : 0;
      x -= (0.045 + boost * 0.12) * dt;
      if (-x >= half) x += half;
      rb.style.transform = `translate3d(${x}px,0,0)`;
    })(last);
  })();

  // ---------- scroll-scrubbed moments ----------
  if (gsapOK && !reduce) {
    const pimg = $('.problem-img img');
    if (pimg) gsap.fromTo(pimg, { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.problem-img', start: 'top bottom', end: 'bottom top', scrub: true } });

    // the van photo drifts slower than the page
    const hb = $('#heroBg');
    if (hb) gsap.to(hb, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  }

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

  // ---------- reviews: auto-rotating, draggable, infinite ----------
  (function carousel() {
    const root = $('#carousel'), track = $('#carTrack');
    if (!root || !track) return;
    const data = JSON.parse(($('#rvData') || {}).textContent || '[]');
    const originals = [...track.children];
    originals.forEach((c) => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); $$('button,a', k).forEach((b) => (b.tabIndex = -1)); track.appendChild(k); });
    const pad = () => parseFloat(getComputedStyle($('.wrap')).paddingLeft) || 24;
    let setW = 0, x = 0, vel = 0, pending = 0, last = performance.now();
    let dragging = false, captured = false, lastX = 0, lastT = 0, moved = 0, hover = false, vis = true, dlgOpen = false;
    const BASE = reduce ? 0 : 0.042; // px per ms
    const measure = () => { setW = track.children[originals.length].offsetLeft - originals[0].offsetLeft; };
    measure(); x = pad(); addEventListener('resize', measure);
    (D.fonts && D.fonts.ready ? D.fonts.ready : Promise.resolve()).then(measure);
    const wrap = () => { while (x <= -setW + pad()) x += setW; while (x > pad()) x -= setW; };
    const step = () => originals[0].offsetWidth + 18;

    root.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      dragging = true; captured = false; moved = 0; lastX = e.clientX; lastT = performance.now(); vel = 0; pending = 0;
    });
    root.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const now = performance.now(), dx = e.clientX - lastX, dt = Math.max(1, now - lastT);
      moved += Math.abs(dx);
      if (!captured && moved > 6) { captured = true; root.setPointerCapture(e.pointerId); root.classList.add('dragging'); }
      if (captured) { x += dx; wrap(); vel = vel * 0.6 + (dx / dt) * 0.4; }
      lastX = e.clientX; lastT = now;
    });
    const end = () => { if (!dragging) return; dragging = false; root.classList.remove('dragging'); vel = Math.max(-3, Math.min(3, vel)); };
    root.addEventListener('pointerup', end); root.addEventListener('pointercancel', end); root.addEventListener('lostpointercapture', end);
    root.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    root.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
    root.addEventListener('pointerleave', () => { hover = false; });
    root.addEventListener('focusin', () => (hover = true)); root.addEventListener('focusout', () => (hover = false));
    new IntersectionObserver(([e]) => (vis = e.isIntersecting)).observe(root);
    $('#carPrev').addEventListener('click', () => { pending += step(); });
    $('#carNext').addEventListener('click', () => { pending -= step(); });

    (function loop(now) {
      requestAnimationFrame(loop);
      const dt = Math.min(50, now - last); last = now;
      if (!vis || dragging) return;
      if (pending) { const d = pending * (1 - Math.pow(0.86, dt / 16)); x += d; pending -= d; if (Math.abs(pending) < 0.5) pending = 0; vel = 0; }
      else { const target = hover || dlgOpen ? 0 : -BASE; vel += (target - vel) * (1 - Math.pow(0.94, dt / 16)); x += vel * dt; }
      wrap();
      track.style.transform = `translate3d(${x}px,0,0)`;
    })(last);

    // full review dialog
    const dlg = $('#rvDialog');
    if (dlg && typeof dlg.showModal === 'function') {
      track.addEventListener('click', (e) => {
        const b = e.target.closest('.rc-more'); if (!b) return;
        const r = data[+b.dataset.i]; if (!r) return;
        $('#rvFull').textContent = r.text;
        $('#rvName').innerHTML = ''; const nb = D.createElement('span'); nb.textContent = r.name; const sm = D.createElement('small'); sm.textContent = 'Verified Google review';
        $('#rvName').append(nb, sm);
        dlg.showModal(); dlgOpen = true; lenis && lenis.stop();
      });
      const close = () => dlg.open && dlg.close();
      $('#rvClose').addEventListener('click', close);
      dlg.addEventListener('click', (e) => { const r = dlg.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close(); });
      dlg.addEventListener('close', () => { dlgOpen = false; lenis && lenis.start(); });
    } else {
      $$('.rc-more').forEach((b) => b.remove());
    }
  })();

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
