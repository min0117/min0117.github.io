/* =========================================================
   main.js
   1. setup (easings, GSAP/ScrollTrigger, Lenis)
   2. render WORK list + project pages from js/projects.js
   3. router + page transition
   4. motion per page  ← tweak timings here
   5. Home: Main + About merged into one desktop (folders, windows)

   Reference (matthieugivelet.com) — what it actually does, measured from its
   main.css / main.js:
     • text lines rise from translateY(105%) in 1.2s, cubic-bezier(.18,.66,.18,1),
       0.08–0.1s apart, inside overflow:hidden boxes
     • borders draw from the left, scaleX 0→1 in 1.7s, same curve
     • page change: page slides up 7rem, dark scrim fades in, a white sheet
       rises from the bottom (1s, cubic-bezier(.76,0,.47,.95)); then the new
       page is shown and its text lines rise again
     • hover: image scale 1.02 + arrow slides in (1s, cubic-bezier(.21,.83,.27,1.01))
     • project page: sticky 43vw info column + image stack
   The reference has no smooth scroll, no image masks and no parallax; those
   three are additions asked for in the brief and are marked [ADDED] below.
   If GSAP fails to load, every element simply stays visible.
   ========================================================= */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PROJECTS = window.PROJECTS || [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasG = !!(window.gsap && window.ScrollTrigger);
  const pad = n => String(n).padStart(2, '0');

  /* ---------- 1. easings: exact cubic-bezier curves from the reference ---------- */
  function bezier(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const X = t => ((ax * t + bx) * t + cx) * t, Y = t => ((ay * t + by) * t + cy) * t;
    return x => {
      if (x <= 0) return 0; if (x >= 1) return 1;
      let lo = 0, hi = 1, t = x;
      for (let i = 0; i < 24; i++) { const v = X(t); if (Math.abs(v - x) < 1e-5) break; v < x ? lo = t : hi = t; t = (lo + hi) / 2; }
      return Y(t);
    };
  }
  const EASE = {
    text: bezier(.18, .66, .18, 1),   // reference txt-in / border-in
    page: bezier(.76, 0, .47, .95),   // reference page transition
    mask: bezier(.7, 0, .2, 1)        // [ADDED] image mask reveal
  };
  const T = {               // durations (seconds) — change motion speed here
    text: 1.2, stagger: .08, border: 1.7,
    page: 1.0, pageLift: '-7rem',
    mask: 1.3, maskScale: 1.6,
    parallax: 3             // [ADDED] parallax travel in % of the image height
  };

  if (hasG) gsap.registerPlugin(ScrollTrigger);

  /* [ADDED] Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ lerp: .1, wheelMultiplier: 1, smoothWheel: true });
    if (hasG) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const loop = t => { lenis.raf(t); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
  }
  const scrollToY = (y, immediate) => lenis
    ? lenis.scrollTo(y, { immediate, duration: 1.4, easing: t => 1 - Math.pow(1 - t, 4) })
    : window.scrollTo({ top: y, behavior: immediate || reduce ? 'auto' : 'smooth' });

  /* ---------- 2. render ---------- */
  const ARROW = '<svg class="w-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  // a cover/image path ending in .mp4 or .webm becomes a muted looping video (poster = same name .jpg)
  const isVideo = src => /\.(mp4|webm)$/i.test(src);
  const media = (src, attrs = '') => isVideo(src)
    ? `<video src="${src}" poster="${src.replace(/\.(mp4|webm)$/i, '.jpg')}" ${reduce ? '' : 'autoplay'} muted loop playsinline preload="auto" ${attrs}></video>`
    : `<img src="${src}" ${attrs}>`;
  const line = (txt, cls = '') => `<span class="line"><span${cls ? ` class="${cls}"` : ''}>${txt}</span></span>`;

  function renderWork() {
    $('#workCount').textContent = `(${pad(PROJECTS.length)})`;
    const first = $('[data-first-project]');
    if (first && PROJECTS[0]) first.href = `#work-${PROJECTS[0].id}`;
    $('#workGrid').innerHTML = PROJECTS.map((p, i) => {
      const l = p.layout || {};
      const style = [l.col && `--col:${l.col}`, l.ratio && `--ratio:${l.ratio}`, l.offset && `--offset:${l.offset}`, l.fit && `--fit:${l.fit}`, l.bg && `--mbg:${l.bg}`].filter(Boolean).join(';');
      return `
      <a class="w-card" href="#work-${p.id}" style="${style}" aria-label="${p.title} — ${p.category}, ${p.year}">
        <div class="w-media"><div class="w-par">${media(p.cover, `alt="" loading="${i < 2 ? 'eager' : 'lazy'}"`)}${p.hover ? `<img class="w-hover" src="${p.hover}" alt="" loading="lazy">` : ''}</div></div>
        <div class="w-info">
          <i class="w-border"></i>
          ${line(pad(i + 1), 'w-num')}
          <span class="line"><span class="w-name">${p.title}${ARROW}</span></span>
          <span class="line"><span class="w-meta">
            <span class="w-roll"><span>${p.category}</span><span>View project</span></span>
            <span>${p.year}</span>
          </span></span>
        </div>
        ${p.summary ? `<p class="w-sum">${p.summary}</p>` : ''}
      </a>`;
    }).join('');
  }

  /* ---------- case study sections (project.caseStudy) ---------- */
  function caseStudy(p) {
    if (!p.caseStudy) return '';
    const head = (s, k) => `<header class="cs-head"><span class="cs-num">${s.type === 'outro' ? '—' : pad(k + 1)}</span><span class="cs-label">${s.label}</span>${s.title && s.type !== 'concept' ? `<h2 class="cs-title">${s.title}</h2>` : ''}${s.text && s.type !== 'concept' ? `<p class="cs-text">${s.text}</p>` : ''}</header>`;
    const im = (src, cls = '') => `<img class="${cls}" src="${src}" alt="" loading="lazy">`;
    const body = {
      overview: () => '',
      problems: s => `<div class="cs-problems">${s.items.map((it, n) => `<figure class="cs-prob">${im(it.img)}<figcaption><span class="cs-badge">!</span><b>${it.title}</b><span>${it.text}</span></figcaption></figure>`).join('')}</div>`,
      persona: s => `<div class="cs-persona">
          <div class="cs-pp">${im(s.img, 'cs-avatar')}<div class="cs-pp-t"><b>${s.name}</b><span>${s.meta}</span>
            <p class="cs-tags">${s.tags.map(t => `<span>#${t}</span>`).join('')}</p></div></div>
          <p class="cs-quote">“${s.quote}”</p>
          <div class="cs-pn"><div class="pain"><h3>Pain point</h3><ul>${s.pain.map(x => `<li>${x}</li>`).join('')}</ul></div>
            <div class="need"><h3>Need</h3><ul>${s.need.map(x => `<li>${x}</li>`).join('')}</ul></div></div>
        </div>`,
      concept: s => `<div class="cs-concept"><p class="cs-concept-t">${s.title}</p><p class="cs-concept-d">${s.text}</p>
          <ul class="cs-keys">${s.keywords.map(([k, d]) => `<li><b>${k}</b><span>${d}</span></li>`).join('')}</ul></div>`,
      system: s => `<div class="cs-system">
          <div class="cs-fonts">${s.fonts.map(([f, w, d], n) => `<div class="cs-font${n ? ' serif' : ''}"><span class="cs-aa">Aa</span><b>${f}</b><small>${w}</small><span>${d}</span></div>`).join('')}</div>
          <div class="cs-colors">${s.colors.map(([c, n, d]) => `<div class="cs-color"><i style="background:${c}"></i><b>${n}</b><small>${c}</small><span>${d}</span></div>`).join('')}</div>
          ${s.imgs.length ? `<div class="cs-icons">${s.imgs.map(x => im(x)).join('')}</div>` : ''}
        </div>`,
      chapter: s => s.blocks.map(b => `<div class="cs-block${b.dark ? ' dark' : ''}">${b.label ? `<p class="cs-blabel">${b.label}</p>` : ''}<div class="cs-bgrid" style="--cols:${b.cols || 1}">${b.imgs.map(x => im(x)).join('')}</div></div>`).join(''),
      features: s => `<div class="cs-feats">${s.items.map(it => `<div class="cs-feat">
          <div class="cs-feat-t"><span class="cs-tag">${it.tag}</span><b>${it.title}</b><span>${it.text}</span></div>
          <div class="cs-feat-i n${it.imgs.length}">${it.imgs.map(x => isVideo(x) ? media(x) : im(x)).join('')}</div></div>`).join('')}</div>`,
      flow: s => `<ol class="cs-flow">${s.items.map((it, n) => `<li>${im(it.img)}<span class="cs-step">STEP ${n + 1}</span><span>${it.text}</span></li>`).join('')}</ol>`,
      benefits: s => `<div class="cs-bens">${s.items.map((it, n) => `<div class="cs-ben${it.tone ? ' t-' + it.tone : ''}">${im(it.img)}<span class="cs-num">${pad(n + 1)}</span><b>${it.title}</b><span>${it.text}</span></div>`).join('')}</div>`,
      site: s => `<div class="cs-site" data-site><div class="cs-site-tabs" role="tablist">${s.pages.map((pg, n) => `<button type="button" role="tab" data-pg="${n}" aria-selected="${!n}">${pg[0]}</button>`).join('')}</div>
          <div class="cs-site-win"><div class="cs-site-bar"><i></i><i></i><i></i><span>${s.url}</span></div>
          <div class="cs-site-view">${s.pages.map((pg, n) => `<img src="${pg[1]}" alt="${pg[0]}" loading="lazy" class="${n ? '' : 'on'}">`).join('')}</div></div>
          <p class="cs-site-cap">${s.pages[0][2]}</p></div>`,
      outro: s => `<div class="cs-outro"><div><h3>배운 점</h3><p>${s.learned}</p></div><div><h3>다음에는</h3><p>${s.next}</p></div></div>`,
      research: s => `<div class="cs-rs">${s.items.map(it => `<article class="cs-r">
          <header><b>${it.type}</b><span>${it.who}</span></header>
          <p class="cs-r-q">“${it.quote}”</p>
          <div class="cs-r-n"><small>Needs</small><p>${it.need}</p></div>
          <div class="cs-r-i"><small>Insight</small><p>${it.insight}</p></div></article>`).join('')}</div>`,
      gallery: s => `<div class="cs-gallery" style="--cols:${s.cols || 1}">${s.imgs.map(x => isVideo(x) ? media(x, 'class="cs-vid"') : im(x)).join('')}</div>`,
      solutions: s => `${s.note ? `<p class="cs-note">${s.note}</p>` : ''}<div class="cs-sols">${s.items.map(it => `<figure class="cs-sol">
          <div class="cs-scroll" data-lenis-prevent tabindex="0" aria-label="${it.tag} 화면 전체 보기">${im(it.img)}</div>
          <figcaption><span class="cs-tag">${it.tag}</span>${it.points.map(([t, d]) => `<b>${t}</b><span>${d}</span>`).join('')}</figcaption></figure>`).join('')}</div>`
    };
    return `<div class="cs" style="--cs:${p.accent || 'var(--w-blue)'}">${p.caseStudy.map((s, k) => `<section class="cs-sec cs-s-${s.type}">${head(s, k)}${(body[s.type] || (() => ''))(s)}</section>`).join('')}</div>`;
  }

  /* ---------- interactive mini-site (project.lab) ---------- */
  const WEIGHTS = [[100, 'Thin'], [200, 'ExtraLight'], [300, 'Light'], [400, 'Regular'], [500, 'Medium'], [600, 'SemiBold'], [700, 'Bold'], [800, 'ExtraBold'], [900, 'Black']];
  function labView(p) {
    const L = p.lab; if (!L) return '';
    const posters = c => `<div class="tl-posters n${c.posters.length}">${c.posters.map(([src, cap]) => `<button type="button" class="tl-poster" data-zoom="${src}" data-cap="${cap}"><img src="${src}" alt="${cap}" loading="lazy"><span>${cap}</span></button>`).join('')}</div>`;
    const head = c => `<header class="tl-head"><span class="tl-num">${c.num}</span><div><p class="tl-sub">${c.name} · ${c.sub}</p><h3>${c.lead}</h3><p class="tl-text">${c.text}</p></div></header>`;
    const body = {
      type: c => `
        <div class="tl-hero" style="font-family:${c.font}"><span class="tl-display">${c.display}</span>
          <dl class="tl-facts">${c.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
        <p class="tl-label">Weight <small>마우스를 올려 굵기를 확인하세요</small></p>
        <div class="tl-weights" style="font-family:${c.font}">${WEIGHTS.map(([w, n]) => `<span style="font-weight:${w}" data-w="${n} ${w}">${c.glyph}</span>`).join('')}</div>
        <p class="tl-label">Type tester <small>문장을 고치고 슬라이더로 간격을 바꿔 보세요</small></p>
        <div class="tl-tester" style="--ff:${c.font}">
          <div class="tl-presets">${c.presets.map(([n, w, t, lh, s], i) => `<button type="button" data-p="${w},${t},${lh},${s}"${i ? '' : ' aria-pressed="true"'}>${n}</button>`).join('')}</div>
          <p class="tl-sample" contenteditable="true" spellcheck="false">${c.sample}</p>
          <div class="tl-ctrls">
            <label>굵기<input type="range" data-k="w" min="100" max="900" step="100"><output></output></label>
            <label>크기<input type="range" data-k="s" min="16" max="96" step="1"><output></output></label>
            <label>자간<input type="range" data-k="t" min="-10" max="20" step="1"><output></output></label>
            <label>행간<input type="range" data-k="lh" min="90" max="220" step="5"><output></output></label>
          </div>
        </div>
        <p class="tl-label">Poster</p>${posters(c)}`,
      color: c => `
        <div class="tl-img"><img src="${c.hero}" alt="${c.name}" loading="lazy"></div>
        <p class="tl-label">Palette <small>색을 누르면 HEX 코드가 복사돼요</small></p>
        <div class="tl-palette">${c.palette.map(([hex, n]) => `<button type="button" style="--c:${hex}" data-hex="${hex}"><i></i><b>${n}</b><span>${hex}</span></button>`).join('')}</div>
        <div class="tl-shape"><img src="${c.shape}" alt="자연 형태의 기하학적 변환" loading="lazy"><p><b>형태 발견</b>겹쳐지는 파도는 반원으로, 깊어지는 바다는 사각형 레이어로. 복잡한 곡선 대신 반복되는 패턴에 집중했습니다.</p></div>
        <p class="tl-label">Poster</p>${posters(c)}`,
      image: c => `
        <div class="tl-img dark"><img src="${c.hero}" alt="${c.name}" loading="lazy"></div>
        <p class="tl-label">Process <small>단계를 눌러 비교해 보세요</small></p>
        <div class="tl-steps"><div class="tl-steps-nav"><button type="button" data-step="0" aria-pressed="true">1 · 색감 보정</button><button type="button" data-step="1">2 · 도형 추가</button></div>
          <div class="tl-steps-img" data-on="0"><img src="${c.before}" alt="색감 보정" loading="lazy"><img src="${c.after}" alt="도형 추가" loading="lazy"></div></div>
        <p class="tl-label">Poster</p>${posters(c)}`
    };
    return `<section class="tl" style="--cs:${p.accent || 'var(--w-blue)'}">
      <nav class="tl-nav" role="tablist">${L.chapters.map((c, k) => `<button type="button" role="tab" data-ch="${k}" aria-selected="${!k}"><span>${c.num}</span>${c.name}</button>`).join('')}</nav>
      <div class="tl-stage">${L.chapters.map((c, k) => `<article class="tl-ch tl-${c.kind}" data-i="${k}"${k ? ' hidden' : ''}>${head(c)}${body[c.kind](c)}</article>`).join('')}</div>
    </section>`;
  }
  function labSetup() {
    const root = $('.tl'); if (!root) return;
    const chs = $$('.tl-ch', root);
    const go = (k, jump) => {
      $$('.tl-nav button', root).forEach((b, i) => b.setAttribute('aria-selected', i === k));
      chs.forEach((c, i) => { c.hidden = i !== k; });
      const c = chs[k]; c.classList.remove('in'); void c.offsetWidth; c.classList.add('in');
      if (jump) scrollToAnchor('.tl-nav');
      window.ScrollTrigger && ScrollTrigger.refresh();
    };
    root.addEventListener('click', e => {
      const t = e.target.closest('[data-ch]'); if (t) return go(+t.dataset.ch, true);
      const z = e.target.closest('[data-zoom]'); if (z) return zoom(z.dataset.zoom, z.dataset.cap);
      const h = e.target.closest('[data-hex]');
      if (h) { const done = () => { h.classList.add('copied'); setTimeout(() => h.classList.remove('copied'), 1200); };
        try { navigator.clipboard.writeText(h.dataset.hex).then(done, done); } catch (_) { done(); } }
    });
    // type testers
    $$('.tl-tester', root).forEach(t => {
      const s = $('.tl-sample', t), ins = $$('input', t), st = {};
      const fmt = { w: v => WEIGHTS.find(x => x[0] == v)[1], s: v => v + 'px', t: v => (v > 0 ? '+' : '') + v + '%', lh: v => v + '%' };
      const apply = () => { s.style.fontWeight = st.w; s.style.fontSize = `clamp(14px, ${st.s / 19.2}vw, ${st.s}px)`; s.style.letterSpacing = st.t / 100 + 'em'; s.style.lineHeight = st.lh / 100;
        ins.forEach(i => { i.value = st[i.dataset.k]; i.nextElementSibling.textContent = fmt[i.dataset.k](st[i.dataset.k]); }); };
      const preset = b => { const [w, tr, lh, sz] = b.dataset.p.split(',').map(Number); Object.assign(st, { w, t: tr, lh, s: sz });
        $$('.tl-presets button', t).forEach(x => x.setAttribute('aria-pressed', x === b)); apply(); };
      ins.forEach(i => i.addEventListener('input', () => { st[i.dataset.k] = +i.value; $$('.tl-presets button', t).forEach(x => x.setAttribute('aria-pressed', false)); apply(); }));
      $$('.tl-presets button', t).forEach(b => b.addEventListener('click', () => preset(b)));
      preset($('.tl-presets button', t));
    });
    // weight strip readout
    $$('.tl-weights', root).forEach(w => { const out = document.createElement('em'); w.appendChild(out);
      w.addEventListener('mouseover', e => { const sp = e.target.closest('span'); if (sp) out.textContent = sp.dataset.w; });
      w.addEventListener('mouseleave', () => { out.textContent = ''; }); });
    // process steps
    $$('.tl-steps', root).forEach(s => { const box = $('.tl-steps-img', s); let t;
      const set = k => { box.dataset.on = k; $$('[data-step]', s).forEach(b => b.setAttribute('aria-pressed', b.dataset.step == k)); };
      $$('[data-step]', s).forEach(b => b.addEventListener('click', () => { clearInterval(t); set(b.dataset.step); }));
      t = setInterval(() => { if (!s.isConnected) return clearInterval(t); set(box.dataset.on == 0 ? 1 : 0); }, 2600); });
  }
  function zoom(src, cap) {
    let lb = $('#tlZoom');
    if (!lb) { lb = document.createElement('div'); lb.id = 'tlZoom'; lb.className = 'tl-zoom'; lb.hidden = true;
      lb.innerHTML = '<button type="button" aria-label="닫기">×</button><figure><img alt=""><figcaption></figcaption></figure>';
      document.body.appendChild(lb);
      const close = () => { lb.classList.remove('on'); setTimeout(() => { lb.hidden = true; }, 300); lenis && lenis.start && lenis.start(); };
      lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'BUTTON') close(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) close(); }); }
    $('img', lb).src = src; $('img', lb).alt = cap; $('figcaption', lb).textContent = cap;
    lb.hidden = false; requestAnimationFrame(() => lb.classList.add('on')); lenis && lenis.stop && lenis.stop();
  }

  function siteTabs() {
    $$('[data-site]').forEach(w => {
      const btn = $$('[data-pg]', w), img = $$('.cs-site-view img', w), cap = $('.cs-site-cap', w);
      const caps = PROJECTS.flatMap(p => p.caseStudy || []).find(s => s.type === 'site' && s.pages[0][1] === img[0].getAttribute('src')).pages.map(x => x[2]);
      let k = 0, t;
      const set = n => { k = n; btn.forEach((b, i) => b.setAttribute('aria-selected', i === n)); img.forEach((m, i) => m.classList.toggle('on', i === n)); cap.textContent = caps[n]; };
      const auto = () => { clearInterval(t); t = setInterval(() => { if (!w.isConnected) return clearInterval(t); set((k + 1) % img.length); }, 3200); };
      btn.forEach((b, i) => b.addEventListener('click', () => { set(i); auto(); }));
      w.addEventListener('mouseenter', () => clearInterval(t)); w.addEventListener('mouseleave', auto);
      auto();
    });
  }
  function renderProject(id) {
    const i = PROJECTS.findIndex(p => p.id === id), p = PROJECTS[i];
    const next = PROJECTS[(i + 1) % PROJECTS.length], prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
    const img = src => `<figure class="p-img" style="margin:0">${media(src, `alt="${p.title}"`)}</figure>`;
    $('#page-project').innerHTML = `
      <section class="project" data-id="${p.id}">
        <div class="p-info">
          <p class="p-num">${line(`${pad(i + 1)} / ${pad(PROJECTS.length)}`)}</p>
          <div>
            <a class="p-back" href="#work">${line('<span class="link-line">← All works</span>')}</a>
            <h1 class="p-title">${line(p.title)}</h1>
            <div class="p-desc-box">
              <i class="w-border"></i>
              <p class="p-date">${line(`[ ${p.year} ]`)}</p>
              <div class="p-details">
                <p class="p-cat">${(p.roles || [p.category]).map(r => line(r)).join('')}</p>
                <div class="p-desc">${(p.description || []).map(d => line(d)).join('')}</div>
                ${p.live ? `<a class="p-live" href="${p.live}" target="_blank" rel="noopener">${line('<span class="link-line">Visit website</span> ↗')}</a>` : ''}
              </div>
            </div>
          </div>
          <nav class="p-nav" aria-label="다른 작업">
            <a class="p-next p-prev" href="#work-${prev.id}">
              <span class="line"><span style="display:flex;align-items:center;gap:.6em">${ARROW.replace('w-arrow', 'p-arr-l')}<span class="link-line">Previous</span><small>${prev.title}</small></span></span>
            </a>
            <a class="p-next" href="#work-${next.id}">
              <span class="line"><span style="display:flex;align-items:center;gap:.6em">${ARROW.replace('w-arrow', '')}<span class="link-line">Next project</span><small>${next.title}</small></span></span>
            </a>
          </nav>
        </div>
        <div class="p-images">
          ${(p.images || [p.cover]).map(it => Array.isArray(it) ? `<div class="p-row">${it.map(img).join('')}</div>` : img(it)).join('')}
          ${p.screens ? `<section class="p-screens" style="--accent:${p.accent || 'var(--w-blue)'};--panel:${p.panel || '#f6f6f4'}">
            ${p.screensLead ? `<p class="p-screens-lead">${p.screensLead}</p>` : ''}
            <div class="p-screens-row">${p.screens.map((s, k) => `<figure class="p-screen">
              <img src="${s.img}" alt="${p.title} — ${s.title}" loading="lazy">
              <figcaption><span class="p-screen-num">${pad(k + 1)}</span><b>${s.title}</b><span>${s.text}</span></figcaption>
            </figure>`).join('')}</div>
          </section>` : ''}
          ${labView(p)}
          ${caseStudy(p)}
        </div>
      </section>`;
    document.title = `${p.title} — Portfolio`;
    labSetup();
    siteTabs();
  }

  /* ---------- 3. router + page transition ---------- */
  const pages = { home: $('#page-home'), work: $('#page-work'), project: $('#page-project') };
  const overlay = $('#tOverlay'), app = $('#app');
  let currentKey = null, busy = false, queued = null, ctx = null;

  function parse(hash) {
    const h = hash.replace(/^#/, '');
    if (h.startsWith('work-') && PROJECTS.some(p => p.id === h.slice(5))) return { page: 'project', id: h.slice(5) };
    if (h === 'work') return { page: 'work' };
    if (h === 'about') return { page: 'home', open: 'winAbout' };   // About now lives in a window on Home
    return { page: 'home' };
  }
  const keyOf = r => r.page + (r.id ? ':' + r.id : '');

  function scrollToAnchor(sel, immediate) {
    const el = sel && $(sel);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY;
    scrollToY(y, immediate);
  }

  function show(route) {
    ctx && ctx.revert();                     // kill the previous page's tweens and ScrollTriggers
    ctx = null;
    closeAllWindows(true);
    Object.values(pages).forEach(p => p.classList.remove('is-active'));
    if (route.page === 'project') renderProject(route.id);
    else document.title = 'Portfolio';
    pages[route.page].classList.add('is-active');
    currentKey = keyOf(route);
    scrollToY(0, true);
    if (hasG && !reduce) {
      ctx = gsap.context(() => {
        try {                                   // a motion error must never block navigation
          if (route.page === 'home') homeIntro();
          if (route.page === 'work') workIntro();
          if (route.page === 'project') projectIntro();
        } catch (err) { console.error(err); }
      }, pages[route.page]);
      ScrollTrigger.refresh();
    }
    if (route.anchor) requestAnimationFrame(() => scrollToAnchor(route.anchor, true));
    if (route.open) setTimeout(() => openWin(route.open), hasG && !reduce ? 1400 : 0);
  }

  /* reference page transition: lift page 7rem + scrim + white sheet up, then swap */
  function pageTransition() {
    return new Promise(done => {
      lenis && lenis.stop();
      gsap.set(overlay, { visibility: 'visible' });
      gsap.timeline({ onComplete: done })
        .to(app, { y: T.pageLift, duration: T.page, ease: EASE.page }, 0)
        .fromTo('.t-back', { opacity: 0 }, { opacity: 1, duration: T.page, ease: 'sine.inOut' }, 0)
        .fromTo('.t-block', { yPercent: 102 }, { yPercent: 0, duration: T.page, ease: EASE.page }, 0);
    });
  }
  function endTransition() {
    gsap.set(app, { clearProps: 'transform' });
    gsap.set('.t-back', { opacity: 0 });
    gsap.set('.t-block', { yPercent: 102 });
    gsap.set(overlay, { visibility: 'hidden' });
    lenis && lenis.start();
  }

  async function go(route, animate = true) {
    if (keyOf(route) === currentKey) {                 // same page: just scroll
      if (route.anchor) scrollToAnchor(route.anchor);
      else if (route.open) openWin(route.open);
      else if (route.page === 'home' || route.page === 'work') scrollToY(0);
      return;
    }
    if (busy) { queued = route; return; }              // ignore clicks mid-transition (last one wins)
    if (!animate || !hasG || reduce) { show(route); return; }
    busy = true;
    await pageTransition();
    show(route);
    endTransition();
    busy = false;
    if (queued) { const q = queued; queued = null; go(q); }
  }

  addEventListener('hashchange', () => go(parse(location.hash)));
  // a link to the hash we are already on doesn't fire hashchange — handle it here
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); go(parse(location.hash)); }
  });

  /* ---------- 4. motion ---------- */
  // masked text lines rise (reference txt-in)
  const rise = (targets, delay = 0, stagger = T.stagger) =>
    gsap.fromTo(targets, { yPercent: 105 }, { yPercent: 0, duration: T.text, ease: EASE.text, stagger, delay });
  // hairline draws from the left (reference border-in)
  const draw = (targets, delay = 0) =>
    gsap.fromTo(targets, { scaleX: 0 }, { scaleX: 1, duration: T.border, ease: EASE.text, delay });

  // reveal a block (border + its lines) once it scrolls into view
  function revealOnScroll(block, start = 'top 90%') {
    const lines = $$('.line > span', block), border = $('.w-border', block);
    gsap.set(lines, { yPercent: 105 });
    border && gsap.set(border, { scaleX: 0 });
    ScrollTrigger.create({
      trigger: block, start, once: true,
      onEnter: () => { border && draw(border); rise(lines, .05, .1); }
    });
  }

  function workIntro() {
    // hero title: lines rise one after another (reference)
    rise('.work-title .line > span', .05);
    $$('[data-reveal]').forEach(b => revealOnScroll(b));

    $$('.w-card').forEach(card => {
      const media = $('.w-media', card), par = $('.w-par', card);
      const border = $('.w-border', card), lines = $$('.w-info .line > span', card);
      // start states
      gsap.set(media, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(par, { scale: 1.25 });
      gsap.set(border, { scaleX: 0 });
      gsap.set(lines, { yPercent: 105 });
      // [ADDED] image mask opens upward while the image settles from 1.25×;
      // then the line draws and the text follows a beat later (image first → text = depth)
      ScrollTrigger.create({
        trigger: card, start: 'top 88%', once: true,
        onEnter: () => gsap.timeline()
          .to(media, { clipPath: 'inset(0% 0% 0% 0%)', duration: T.mask, ease: EASE.mask }, 0)
          .to(par, { scale: 1, duration: T.maskScale, ease: EASE.text }, 0)
          .add(draw(border), .3)
          .add(rise(lines, 0, .07), .45)
      });
      // [ADDED] parallax: the image drifts inside its frame while the frame scrolls past
      gsap.fromTo(par, { yPercent: -T.parallax }, {
        yPercent: T.parallax, ease: 'none',
        scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
  }

  function screensReveal() {
    const row = $('.p-screens-row'); if (!row) return;
    const shots = $$('.p-screen img', row), caps = $$('.p-screen figcaption', row);
    gsap.set(shots, { y: 70, opacity: 0 }); gsap.set(caps, { y: 20, opacity: 0 });
    ScrollTrigger.create({ trigger: row, start: 'top 85%', once: true, onEnter: () => {
      gsap.to(shots, { y: 0, opacity: 1, duration: 1.2, ease: EASE.text, stagger: .1 });
      gsap.to(caps, { y: 0, opacity: 1, duration: 1, ease: EASE.text, stagger: .1, delay: .3 });
    }});
  }

  function projectIntro() {
    screensReveal();
    const info = $('.p-info');
    rise($$('.line > span', info), .05, .05);           // reference: project page lines, 0.05s apart
    draw($('.w-border', info), .2);
    $$('.p-img').forEach((box, i) => {
      const img = $('img, video', box);
      gsap.set(box, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(img, { scale: 1.18 });
      const open = () => gsap.timeline()
        .to(box, { clipPath: 'inset(0% 0% 0% 0%)', duration: T.mask, ease: EASE.mask }, 0)
        .to(img, { scale: 1, duration: T.maskScale, ease: EASE.text }, 0);   // ends at full size so nothing is cropped
      ScrollTrigger.create({ trigger: box, start: 'top 92%', once: true, onEnter: () => gsap.delayedCall(i < 2 ? .25 + i * .12 : 0, open) });
    });
  }

  /* home sentence: keep "흩어진 조각을" and "하나로." the same distance from the CONNECTS box, centred on it */
  function alignHomeCopy() {
    const sel = $('.desk .select'), l = $('.desk .big.ko.end'), r = $('.desk .big-r.ko'), desk = $('#desk');
    if (!sel || !l || !r) return;
    if (matchMedia('(max-width:768px)').matches) { [l, r].forEach(e => { e.style.left = e.style.top = ''; }); return; }
    if (!sel.offsetWidth || !l.offsetWidth) return;          // home hidden (e.g. mid-transition): try again later
    const sx = sel.offsetLeft, sy = sel.offsetTop, sw = sel.offsetWidth, sh = sel.offsetHeight, gap = sh * .22, cy = sy + sh / 2;
    l.style.left = (sx - gap) + 'px'; l.style.top = (cy - l.offsetHeight / 2) + 'px';   // .end shifts it left by its own width
    r.style.left = (sx + sw + gap) + 'px'; r.style.top = (cy - r.offsetHeight / 2) + 'px';
  }
  addEventListener('resize', alignHomeCopy);
  if (window.ResizeObserver) { const ro = new ResizeObserver(() => alignHomeCopy()); ['.desk .select', '.desk .big.ko.end', '.desk .big-r.ko'].forEach(q => { const e = $(q); e && ro.observe(e); }); }
  (document.fonts && document.fonts.ready || Promise.resolve()).then(alignHomeCopy);
  requestAnimationFrame(alignHomeCopy);

  /* ---------- 5. Main (folder) + About — unchanged ---------- */
  /* ---------- 5. HOME (Main + About on one desktop) ---------- */
  const desk = $('#desk');
  const px = n => n * innerWidth / (innerWidth <= 768 ? 1080 : 1920);   // artboard px → screen px

  // home intro: frame draws, photo settles, text lines rise, the word gets "selected",
  // folders drop in, then the cursor glides over to a folder
  function homeIntro() {
    alignHomeCopy();
    const tl = gsap.timeline({ defaults: { ease: EASE.text } });
    tl.from('.brace', { yPercent: 120, opacity: 0, duration: 1, stagger: .06 }, 0)
      .fromTo('.frame', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.6, ease: EASE.mask }, .1)
      .from('.me', { yPercent: 8, rotate: -2.5, opacity: 0, duration: 1.5 }, .2)
      .add(rise('.big:not(.big-r) .line > span', 0), .45)
      .fromTo('.select-fill', { scaleX: 0 }, { scaleX: 1, duration: .9, ease: EASE.mask }, .95)
      .fromTo('.select-edge', { scaleY: 0 }, { scaleY: 1, duration: .6 }, 1.25)
      .from('.select-dot', { scale: 0, duration: .5, stagger: .08 }, 1.4)
      .add(rise('.select-word .line > span', 0), 1.05)
      .add(rise('.big-r .line > span', 0), 1.2)
      .from('.folder-ic', { y: px(40), opacity: 0, duration: 1.1, stagger: .12 }, 1.3);
    // cursor: starts at the selection's corner handle, glides to the toolkit folder and "selects" it
    const cur = $('#cursor'), dot = $('.select-dot.tr'), kit = $('[data-open="winKit"].folder-ic');
    const c = cur.getBoundingClientRect(), d = dot.getBoundingClientRect();
    tl.from(cur, { x: d.left - c.left, y: d.top - c.top, opacity: 0, duration: 1.4, ease: 'power3.inOut' }, 1.8)
      .add(() => { kit.classList.add('is-sel'); gsap.delayedCall(1.4, () => kit.classList.remove('is-sel')); }, 3.2);
  }

  // windows (About content)
  let zTop = 30, winCount = 0;
  function openWin(id, from) {
    const w = $('#' + id); if (!w) return;
    const was = !w.hidden;
    w.hidden = false; w.style.zIndex = ++zTop;
    if (!w.dataset.placed && innerWidth > 768) {
      const off = (winCount++ % 3) * 36;
      w.style.left = Math.max(16, (innerWidth - w.offsetWidth) / 2 + off) + 'px';
      w.style.top = Math.max(16, innerHeight * .14 + off) + 'px';
      w.dataset.placed = '1';
    }
    if (was || !hasG || reduce) return;
    const r = w.getBoundingClientRect(), o = from ? from.getBoundingClientRect() : null;
    gsap.fromTo(w, o
      ? { x: o.left + o.width / 2 - (r.left + r.width / 2), y: o.top + o.height / 2 - (r.top + r.height / 2), scale: .2, opacity: 0 }
      : { y: 30, scale: .96, opacity: 0 },
      { x: 0, y: 0, scale: 1, opacity: 1, duration: .7, ease: EASE.text, clearProps: 'transform,opacity' });
  }
  function closeWin(w, instant) {
    if (w.hidden) return;
    if (instant || !hasG || reduce) { w.hidden = true; return; }
    gsap.to(w, { scale: .94, opacity: 0, duration: .25, ease: 'power2.in', onComplete: () => { w.hidden = true; gsap.set(w, { clearProps: 'transform,opacity' }); } });
  }
  function closeAllWindows(instant) { $$('.win').forEach(w => closeWin(w, instant)); }
  $$('.win').forEach(w => {
    w.addEventListener('pointerdown', () => { w.style.zIndex = ++zTop; });
    $('.win-x', w).addEventListener('click', () => closeWin(w));
    dragWith($('.win-bar', w), (dx, dy) => {
      w.style.left = (parseFloat(w.style.left) || w.offsetLeft) + dx + 'px';
      w.style.top = Math.max(0, (parseFloat(w.style.top) || w.offsetTop) + dy) + 'px';
    });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { const top = $$('.win:not([hidden])').sort((a, b) => b.style.zIndex - a.style.zIndex)[0]; top && closeWin(top); } });

  // anything with data-open opens that window (folders)
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-open]');
    if (t && !t.dataset.dragged) openWin(t.dataset.open, t);
  });

  // pointer drag helper: calls onMove(dx, dy) per move; marks the element so the click after a drag is ignored
  function dragWith(handle, onMove, target = handle) {
    handle.addEventListener('pointerdown', e => {
      if (e.button !== 0 || e.target.closest('.win-x')) return;
      let lx = e.clientX, ly = e.clientY, moved = 0;
      const move = ev => {
        const dx = ev.clientX - lx, dy = ev.clientY - ly; lx = ev.clientX; ly = ev.clientY;
        moved += Math.abs(dx) + Math.abs(dy);
        if (moved > 6) { target.classList.add('dragging'); target.dataset.dragged = '1'; onMove(dx, dy); }
      };
      const up = () => {
        removeEventListener('pointermove', move); removeEventListener('pointerup', up);
        target.classList.remove('dragging');
        setTimeout(() => delete target.dataset.dragged, 0);
      };
      addEventListener('pointermove', move); addEventListener('pointerup', up);
    });
    target.addEventListener('click', e => { if (target.dataset.dragged) { e.preventDefault(); e.stopPropagation(); } }, true);
  }
  // folders can be moved around the desk
  $$('.folder-ic[data-drag]').forEach(f => {
    f.dataset.tx = 0; f.dataset.ty = 0;
    dragWith(f, (dx, dy) => {
      f.dataset.tx = +f.dataset.tx + dx; f.dataset.ty = +f.dataset.ty + dy;
      f.style.translate = `${f.dataset.tx}px ${f.dataset.ty}px`;
    });
  });

  /* ---------- start ---------- */
  renderWork();
  show(parse(location.hash));
})();

// copy e-mail
document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(!b)return;const tip=b.querySelector('.copy-tip');
  const done=()=>{if(tip){tip.textContent='복사됨';setTimeout(()=>tip.textContent='복사',1400)}};
  try{navigator.clipboard.writeText(b.dataset.copy).then(done,()=>{const r=document.createRange();r.selectNodeContents(b.firstChild);const s=getSelection();s.removeAllRanges();s.addRange(r)})}catch(_){}});
