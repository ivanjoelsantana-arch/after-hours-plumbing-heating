// templates/service.mjs — the conversion template for local service businesses.
// Markup only. Styles: templates/service/site.css. Behaviour: templates/service/{loader,site}.js.
// The shared engine (_shared/premium2.*) still provides grain, cursor, Lenis, reveals and footer FX.

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const stars = (n = 5) => `<span class="stars" aria-label="${n} out of 5 stars">${'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.2 4.7 18.1l1.1-6L1.4 7.9l6-.8z"/></svg>'.repeat(n)}</span>`;
const initial = (name) => esc(name.trim()[0].toUpperCase());

const reviewQuote = (r) => `
          <figure class="wq">
            <div class="wq-top">${stars()}<span class="wq-src">Google review</span></div>
            <blockquote>${esc(r.text)}</blockquote>
            <figcaption><span class="av" aria-hidden="true">${initial(r.name)}</span><span class="wq-name">${esc(r.name)}</span></figcaption>
          </figure>`;

const card = (r, i) => {
  const len = r.text.length;
  const size = len < 90 ? 'short' : len < 240 ? 'mid' : 'long';
  let shown = r.text;
  if (len > 300) { shown = r.text.slice(0, 280); shown = shown.slice(0, shown.lastIndexOf(' ')) + '…'; }
  return `
      <article class="rc rc-${size}" data-i="${i}">
        <div class="rc-top">${stars()}<span class="rc-g">Google</span></div>
        <p class="rc-text">${esc(shown)}</p>
        ${len > 300 ? `<button class="rc-more" type="button" data-i="${i}">Read the full review</button>` : ''}
        <div class="rc-who"><span class="av" aria-hidden="true">${initial(r.name)}</span><span><b>${esc(r.name)}</b><small>Verified Google review</small></span></div>
      </article>`;
};

const V = Date.now().toString(36); // cache-buster: every build gets fresh JS/CSS URLs
export const page = (s) => `<!DOCTYPE html>
<html lang="en-CA" class="is-loading">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>After Hours Plumbing &amp; Heating | 24/7 Plumbing &amp; Heating in Steinbach, MB</title>
<meta name="description" content="Furnace out? Water in the basement? After Hours Plumbing &amp; Heating has served Steinbach and southeast Manitoba since 2004. On call 24/7 for homes, businesses and farms. Call (204) 371-2300.">
<meta name="theme-color" content="#141a33">
<meta property="og:type" content="website">
<meta property="og:title" content="After Hours Plumbing &amp; Heating | No heat. No water. No waiting.">
<meta property="og:description" content="Steinbach’s 24/7 plumbing and heating crew since 2004. Fourteen five-star Google reviews.">
<meta property="og:image" content="assets/og.jpg">
<link rel="icon" type="image/png" sizes="48x48" href="assets/icon-48.png">
<link rel="apple-touch-icon" href="assets/icon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${s.font}&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="assets/logo.png">
<link rel="preload" as="image" href="assets/van.webp">
<link rel="stylesheet" href="_shared/premium2.css?v=${V}">
<link rel="stylesheet" href="_site/site.css?v=${V}">
<style>
  :root{--bg:${s.bg};--bg2:${s.bg2};--ink:${s.ink};--muted:${s.muted};--accent:${s.accent};--navy:${s.navy};
    --paper:${s.paper};--paper-ink:${s.paperInk};--paper-muted:${s.paperMuted};--ice:${s.ice};
    --hair:color-mix(in oklch,var(--ink) 13%,transparent);--disp:${s.disp};--sans:${s.sans}}
</style>
<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'Plumber', name: 'After Hours Plumbing & Heating Ltd.',
  url: s.site, telephone: s.phone.officeTel, image: 'assets/og.jpg', foundingDate: '2004',
  address: { '@type': 'PostalAddress', streetAddress: s.address.line1, addressLocality: s.address.city, addressRegion: s.address.region, postalCode: s.address.postal, addressCountry: 'CA' },
  geo: { '@type': 'GeoCoordinates', latitude: 49.5345517, longitude: -96.7029574 },
  areaServed: 'Steinbach and southeast Manitoba',
})}</script>
</head>
<body>

<!-- ============ LOADER: the thermostat ============ -->
<div id="loader" role="status" aria-label="Loading After Hours Plumbing and Heating">
  <canvas id="ldFrost" aria-hidden="true"></canvas>
  <div class="ld-glow" aria-hidden="true"></div>
  <div class="ld-dial" aria-hidden="true">
    <div class="ld-ticks" id="ldTicks"></div>
    <div class="ld-needle" id="ldNeedle"><i></i></div>
    <div class="ld-center">
      <div class="ld-place">Steinbach, MB</div>
      <div class="ld-temp"><span id="ldT">−32</span><span class="ld-deg">°</span></div>
      <div class="ld-status"><span id="ldS">2:07 AM. Furnace out.</span></div>
      <img class="ld-logo" id="ldLogo" src="assets/logo.png" alt="" width="336" height="208">
    </div>
  </div>
  <div class="ld-foot" aria-hidden="true"><span>After Hours Plumbing &amp; Heating</span><span id="ldPct">00</span></div>
</div>
<script src="_site/loader.js?v=${V}"></script>

<!-- ============ NAV ============ -->
<nav id="nav" aria-label="Main">
  <a class="logo" href="#top" aria-label="After Hours Plumbing and Heating, back to top"><img src="assets/logo.png" alt="After Hours Plumbing &amp; Heating Ltd." width="336" height="208"></a>
  <div class="nl"><a href="#worries">Why us</a><a href="#services">Services</a><a href="#reviews">Reviews</a><a href="#contact">Contact</a></div>
  <a class="ncta" href="tel:${s.phone.emergencyTel}" data-magnetic><span class="pulse" aria-hidden="true"></span><span class="ncta-k">24/7</span><span class="ncta-n">${s.phone.emergency}</span></a>
</nav>

<!-- ============ HERO: the real van, after hours ============ -->
<header class="hero" id="top">
  <div class="hero-bg" id="heroBg" aria-hidden="true"><img src="assets/van.webp" srcset="assets/van-1000.webp 1000w, assets/van.webp 1920w" sizes="100vw" alt="" width="1920" height="1440" fetchpriority="high"></div>
  <div class="hero-glow" aria-hidden="true"></div>
  <div class="hero-in">
    <div class="hud" id="hud" aria-live="off"><span class="hud-dot" aria-hidden="true"></span><span id="hudTime">Steinbach, MB</span><span class="hud-sep" id="hudTempSep" hidden>·</span><span id="hudTemp" hidden></span><span class="hud-sep">·</span><span class="hud-on">On call now</span></div>
    <p class="eye h-anim">${s.eye}</p>
    <h1 class="h-hero" id="h1">${s.h1}</h1>
    <p class="lede h-anim">${s.lede}</p>
    <div class="ctas h-anim">
      <a class="btn btn-primary" href="tel:${s.phone.emergencyTel}" data-magnetic><span class="btn-k">24/7 emergency line</span><span class="btn-n">${s.phone.emergency}</span></a>
      <a class="btn btn-ghost" href="tel:${s.phone.officeTel}" data-magnetic><span class="btn-k">Book service or a quote</span><span class="btn-n">${s.phone.office}</span></a>
    </div>
    <ul class="trust h-anim">${s.trust.map((t, i) => `<li>${i === 0 ? stars() : ''}${t}</li>`).join('')}</ul>
  </div>
  <div class="hero-hint" id="heroHint" aria-hidden="true"><span id="hintText">Scroll</span><i></i></div>
</header>

<!-- ============ RIBBON ============ -->
<div class="ribbon" aria-hidden="true"><div class="ribbon-track" id="ribbon">${[...s.ribbon, ...s.ribbon].map(t => `<span>${t}</span><b></b>`).join('')}</div></div>

<!-- ============ THE PROBLEM ============ -->
<section class="problem" aria-labelledby="problemH">
  <div class="wrap">
    <p class="kicker" data-reveal>${s.problem.k}</p>
    <h2 class="big" id="problemH" data-lines>${s.problem.h}</h2>
    <div class="problem-grid">
      <div class="problem-copy" data-reveal><p>${s.problem.p1}</p><p>${s.problem.p2}</p></div>
    </div>
  </div>
</section>

<!-- ============ THE SEVEN WORRIES ============ -->
<section class="worries" id="worries" aria-labelledby="worriesH">
  <div class="wrap">
    <header class="w-head">
      <p class="kicker" data-reveal>${s.worriesHead.k}</p>
      <h2 id="worriesH" data-lines>${s.worriesHead.h}</h2>
      <p class="w-intro" data-reveal>${s.worriesHead.p}</p>
    </header>
    <ol class="w-list">
${s.worries.map((w, i) => `      <li class="worry">
        <div class="w-left">
          <div class="w-num"><span>Worry</span>${String(i + 1).padStart(2, '0')}</div>
          <p class="w-q">“${w.q}”</p>
        </div>
        <div class="w-right">
          <p class="w-label" data-reveal><span></span>The straight answer</p>
          <h3 data-reveal>${w.h}</h3>
          <p class="w-p" data-reveal>${w.p}</p>
          ${w.pledge ? `<blockquote class="pledge" data-reveal><p>“${w.pledge}”</p><cite>Our promise, in writing</cite></blockquote>` : ''}
          <div class="w-reviews" data-reveal>${w.reviews.map(reviewQuote).join('')}
          </div>
        </div>
      </li>`).join('\n')}
    </ol>
    <div class="mid-cta" data-reveal>
      <h3>${s.midCta}</h3>
      <div class="ctas">
        <a class="btn btn-primary" href="tel:${s.phone.emergencyTel}" data-magnetic><span class="btn-k">24/7 emergency line</span><span class="btn-n">${s.phone.emergency}</span></a>
        <a class="btn btn-dark" href="tel:${s.phone.officeTel}" data-magnetic><span class="btn-k">Book service or a quote</span><span class="btn-n">${s.phone.office}</span></a>
      </div>
    </div>
  </div>
</section>

<!-- ============ THE VAN (real photo) ============ -->
<section class="van" id="about" aria-labelledby="vanH">
  <div class="wrap van-head">
    <p class="kicker" data-reveal>${s.van.k}</p>
    <h2 id="vanH" data-lines>${s.van.h}</h2>
  </div>
  <div class="wrap van-body">
    <p class="van-p" data-reveal>${s.van.p}</p>
    <div class="van-side">
      <blockquote class="van-q" data-reveal>“${s.van.q}”</blockquote>
      <dl class="van-facts" data-reveal>${s.van.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    </div>
  </div>
</section>

<!-- ============ SERVICES ============ -->
<section class="services" id="services" aria-labelledby="svcH">
  <div class="wrap">
    <div class="svc-head">
      <p class="kicker" data-reveal>${s.servicesHead.k}</p>
      <h2 id="svcH" data-lines>${s.servicesHead.h}</h2>
    </div>
    <div class="svc-list" id="svcList">
${s.services.map(v => `      <div class="svc" data-img="assets/${v.img}.webp" data-reveal>
        <div class="svc-n">${v.n}</div>
        <div class="svc-t"><h3>${v.t}</h3><p class="svc-tag">${v.tag}</p></div>
        <p class="svc-p">${v.p}</p>
        <img class="svc-img" src="assets/${v.img}.webp" alt="${v.alt}" loading="lazy" width="1000" height="667">
      </div>`).join('\n')}
    </div>
    <div class="program" data-reveal>
      <h3>${s.program.h}</h3>
      <div><p>${s.program.p}</p><a class="tlink" href="tel:${s.phone.officeTel}">Ask about a Service Program <span aria-hidden="true">→</span></a></div>
    </div>
  </div>
  <div class="svc-float" id="svcFloat" aria-hidden="true"><img alt="" id="svcFloatImg"></div>
</section>

<!-- ============ REVIEWS CAROUSEL ============ -->
<section class="reviews" id="reviews" aria-labelledby="rvH">
  <div class="wrap rv-head">
    <div>
      <p class="kicker" data-reveal>${s.reviewsHead.k}</p>
      <h2 id="rvH" data-lines>${s.reviewsHead.h}</h2>
    </div>
    <div class="rv-badge" data-reveal>
      <div class="rv-score">4.5</div>
      <div>${stars()}<p>${s.reviewsHead.p}</p></div>
    </div>
  </div>
  <div class="carousel" id="carousel" aria-roledescription="carousel" aria-label="Google reviews of After Hours Plumbing and Heating">
    <div class="car-track" id="carTrack">${s.reviews.map(card).join('')}
    </div>
  </div>
  <div class="wrap car-foot">
    <div class="car-btns"><button type="button" id="carPrev" aria-label="Previous review">←</button><button type="button" id="carNext" aria-label="Next review">→</button><span>Drag, swipe or sit back</span></div>
    <a class="tlink" href="${s.googleReviews}" target="_blank" rel="noopener">See every review on Google <span aria-hidden="true">↗</span></a>
  </div>
</section>
<dialog id="rvDialog" data-lenis-prevent>
  <button class="dlg-x" type="button" id="rvClose" aria-label="Close">×</button>
  <div class="rc-top">${stars()}<span class="rc-g">Google review</span></div>
  <p id="rvFull"></p>
  <p class="dlg-name" id="rvName"></p>
</dialog>
<script type="application/json" id="rvData">${JSON.stringify(s.reviews).replace(/</g, '\\u003c')}</script>

<!-- ============ FINAL CALL ============ -->
<section class="final" id="contact" aria-labelledby="finalH">
  <div class="final-glow" aria-hidden="true"></div>
  <div class="wrap">
    <p class="kicker" data-reveal>${s.final.k}</p>
    <h2 id="finalH" data-lines>${s.final.h}</h2>
    <p class="final-p" data-reveal>${s.final.p}</p>
    <div class="final-lines" data-reveal>
      <a class="fl fl-hot" href="tel:${s.phone.emergencyTel}" data-magnetic><span class="fl-k"><span class="pulse" aria-hidden="true"></span>Emergency · 24 hours, 7 days</span><span class="fl-n">${s.phone.emergency}</span><span class="fl-go" aria-hidden="true">Call now →</span></a>
      <a class="fl" href="tel:${s.phone.officeTel}" data-magnetic><span class="fl-k">Office · ${s.hours}</span><span class="fl-n">${s.phone.office}</span><span class="fl-go" aria-hidden="true">Book or get a quote →</span></a>
    </div>
    <div class="final-meta" data-reveal>
      <a href="${s.directions}" target="_blank" rel="noopener">${s.address.line1}, ${s.address.city}, ${s.address.region} ${s.address.postal} <span aria-hidden="true">↗</span></a>
      <button type="button" class="tlink" id="saveContact">Save our numbers to your phone <span aria-hidden="true">↓</span></button>
    </div>
    <p class="ps" data-reveal>${s.final.ps}</p>
  </div>
</section>

<!-- ============ VISIT / MAP ============ -->
<section class="visit" id="visit" aria-labelledby="visitH">
  <div class="wrap visit-grid">
    <div class="visit-card" data-reveal>
      <div>
        <p class="kicker">Find the shop</p>
        <h2 id="visitH">Right here in <em>Steinbach.</em></h2>
      </div>
      <dl class="visit-list">
        <div><dt>Address</dt><dd>${s.address.line1}<br>${s.address.city}, ${s.address.region} ${s.address.postal}</dd></div>
        <div><dt>Office</dt><dd><a href="tel:${s.phone.officeTel}">${s.phone.office}</a> · ${s.hours}</dd></div>
        <div><dt>Emergency, 24/7</dt><dd><a href="tel:${s.phone.emergencyTel}">${s.phone.emergency}</a></dd></div>
      </dl>
      <a class="visit-btn" href="${s.directions}" target="_blank" rel="noopener">Get directions <span aria-hidden="true">↗</span></a>
    </div>
    <div class="map" data-reveal>
      <iframe src="${s.mapEmbed}" title="Map showing After Hours Plumbing &amp; Heating at ${s.address.line1}, ${s.address.city}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
    </div>
  </div>
</section>

<!-- ============ FOOTER ============ -->
<footer>
  <div class="wrap foot">
    <div class="foot-brand"><img src="assets/logo.png" alt="After Hours Plumbing &amp; Heating Ltd." width="336" height="208" loading="lazy"><p>Plumbing and heating for homes, businesses and farms in Steinbach and southeast Manitoba since 2004.</p></div>
    <div class="foot-col"><h4>Call</h4><a href="tel:${s.phone.emergencyTel}">24/7 emergency ${s.phone.emergency}</a><a href="tel:${s.phone.officeTel}">Office ${s.phone.office}</a><span>Office hours ${s.hours}</span></div>
    <div class="foot-col"><h4>Visit</h4><a href="${s.directions}" target="_blank" rel="noopener">${s.address.line1}<br>${s.address.city}, ${s.address.region} ${s.address.postal}</a></div>
    <div class="foot-col"><h4>Explore</h4><a href="#worries">Why us</a><a href="#services">Services</a><a href="#reviews">Reviews</a><a href="#contact">Contact</a></div>
  </div>
  <div class="wrap foot-base"><span>© ${new Date().getFullYear()} After Hours Plumbing &amp; Heating Ltd. All rights reserved.</span><a href="${s.site}privacy-policy/">Privacy policy</a></div>
</footer>

<!-- mobile call bar -->
<div class="callbar" id="callbar"><a href="tel:${s.phone.emergencyTel}" class="cb-hot"><span class="pulse" aria-hidden="true"></span>24/7 Emergency</a><a href="tel:${s.phone.officeTel}">Book service</a></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://unpkg.com/lenis@1.1.14/dist/lenis.min.js"></script>
<script src="https://unpkg.com/split-type@0.3.4/umd/index.min.js"></script>
<script src="_shared/premium2.js?v=${V}"></script>
<script>window.AH_SITE=${JSON.stringify({ office: s.phone.officeTel, emergency: s.phone.emergencyTel, address: s.address, url: s.site })};</script>
<script src="_site/site.js?v=${V}"></script>
</body>
</html>`;
