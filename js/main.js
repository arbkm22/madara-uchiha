/* Madara Uchiha tribute: page behaviour.
   Scroll reveals that start each infographic's animation, number counters,
   hover/focus/tap tooltips, the technique highlight filter, hero parallax and embers. */
(function () {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  if (window.MadaraArt) window.MadaraArt.render(document);

  /* ───────────── Reveal on scroll ───────────── */
  $$('[data-stagger]').forEach((parent) => {
    Array.from(parent.children).forEach((el, i) => el.style.setProperty('--d', (i * 0.08).toFixed(2) + 's'));
  });

  const counters = $$('[data-count]');
  if (!reduce) counters.forEach((el) => { el.textContent = '0'; });

  function countUp(el) {
    const target = +el.dataset.count;
    if (reduce) { el.textContent = String(target); return; }
    const t0 = performance.now(), dur = 1400;
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add('in');
      revealIO.unobserve(el);
      const num = el.querySelector('[data-count]');
      if (num) setTimeout(() => countUp(num), 200);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  $$('.reveal').forEach((el) => revealIO.observe(el));

  /* ───────────── Nav state ───────────── */
  const nav = $('#nav');
  const links = $$('.nav .link');
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const sectionIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.remove('is-active'));
      const a = byId.get(e.target.dataset.navFor || e.target.id);
      if (!a) return;
      a.classList.add('is-active');
      // Keep the active link visible in the scrollable mobile nav.
      const bar = a.closest('nav');
      if (bar && bar.scrollWidth > bar.clientWidth) {
        const ar = a.getBoundingClientRect(), br = bar.getBoundingClientRect();
        const left = bar.scrollLeft + (ar.left - br.left) - bar.clientWidth / 2 + ar.width / 2;
        bar.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) sectionIO.observe(s); });
  $$('[data-nav-for]').forEach((s) => sectionIO.observe(s));
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && e.intersectionRatio > 0.5) links.forEach((a) => a.classList.remove('is-active'));
  }, { threshold: [0.5] }).observe($('#top'));

  /* ───────────── Technique highlight (legend doubles as filter) ───────────── */
  const chips = $$('.chip');
  const reach = $('#reach');
  const rchips = $$('.r-chip');
  rchips.forEach((c, i) => c.style.setProperty('--k', i));
  chips.forEach((chip) => chip.addEventListener('click', () => {
    const filter = chip.dataset.filter;
    chips.forEach((c) => {
      const on = c === chip;
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', String(on));
    });
    reach.classList.toggle('is-filtered', filter !== 'all');
    rchips.forEach((c) => c.classList.toggle('is-match', filter === 'all' || c.dataset.cat === filter));
  }));

  /* ───────────── Tooltips: hover, keyboard focus and tap ───────────── */
  const tip = $('#tip');
  let tipFor = null;

  function placeTip(x, y) {
    const w = tip.offsetWidth, h = tip.offsetHeight;
    const left = clamp(x, w / 2 + 10, innerWidth - w / 2 - 10);
    const top = y - h - 16 < 8 ? y + h + 34 : y; // flip below when there's no room above
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }
  function showTip(el, x, y) {
    const raw = el.getAttribute('data-tip') || '';
    const cut = raw.indexOf(' — ');
    tip.textContent = '';
    if (cut > 0) {
      const head = document.createElement('strong');
      head.textContent = raw.slice(0, cut);
      tip.append(head, document.createTextNode(raw.slice(cut + 3)));
    } else {
      tip.textContent = raw;
    }
    tip.hidden = false;
    tipFor = el;
    placeTip(x, y);
  }
  function showTipAt(el) {
    const r = el.getBoundingClientRect();
    showTip(el, r.left + r.width / 2, r.top);
  }
  function hideTip() { tip.hidden = true; tipFor = null; }

  document.addEventListener('pointerover', (e) => {
    const el = e.target.closest && e.target.closest('[data-tip]');
    if (!el || el === tipFor) return;
    if (e.pointerType === 'mouse') showTip(el, e.clientX, e.clientY);
    else showTipAt(el);
  });
  document.addEventListener('pointermove', (e) => {
    if (tipFor && e.pointerType === 'mouse') placeTip(e.clientX, e.clientY);
  }, { passive: true });
  document.addEventListener('pointerout', (e) => {
    if (e.pointerType !== 'mouse') return; // touch: keep it until the next tap elsewhere
    const el = e.target.closest && e.target.closest('[data-tip]');
    if (el && el === tipFor && !el.contains(e.relatedTarget)) hideTip();
  });
  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    const el = e.target.closest && e.target.closest('[data-tip]');
    if (!el) hideTip();
    else showTipAt(el);
  });
  document.addEventListener('focusin', (e) => {
    const el = e.target.closest && e.target.closest('[data-tip]');
    if (el && el.matches(':focus-visible')) showTipAt(el);
  });
  document.addEventListener('focusout', () => { if (tipFor) hideTip(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideTip(); });
  addEventListener('scroll', () => { if (tipFor) hideTip(); }, { passive: true });

  /* ───────────── Embers (hero) ───────────── */
  const canvas = $('#embers');
  const ctx = canvas.getContext('2d');
  let cw = 0, ch = 0;
  const embers = [];

  function sizeCanvas() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cw = canvas.clientWidth; ch = canvas.clientHeight;
    canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const want = cw < 760 ? 34 : 70;
    while (embers.length < want) embers.push(spawn(true));
    embers.length = want;
  }

  function spawn(anywhere) {
    return {
      x: Math.random() * cw,
      y: anywhere ? Math.random() * ch : ch + 10,
      r: 0.6 + Math.random() * 1.8,
      vy: 0.25 + Math.random() * 0.7,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.006 + Math.random() * 0.012,
      hue: 18 + Math.random() * 26,
      life: 0.4 + Math.random() * 0.6
    };
  }

  function drawEmbers(dt) {
    ctx.clearRect(0, 0, cw, ch);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < embers.length; i++) {
      const p = embers[i];
      p.y -= p.vy * dt;
      p.sway += p.swaySpeed * dt;
      p.x += Math.sin(p.sway) * 0.35 * dt;
      if (p.y < -10 || p.x < -10 || p.x > cw + 10) { embers[i] = spawn(false); continue; }
      const fade = clamp(p.y / ch, 0, 1);
      const a = p.life * (0.25 + fade * 0.75) * (0.75 + Math.sin(p.sway * 3) * 0.25);
      ctx.fillStyle = `hsla(${p.hue}, 100%, 62%, ${(a * 0.22).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `hsla(${p.hue + 12}, 100%, 78%, ${a.toFixed(3)})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  /* ───────────── Frame loop: parallax, progress ───────────── */
  const hero = $('.hero');
  const heroCopy = $('.hero-copy');
  const layers = $$('.hero [data-depth]');
  const progress = $('#progress');
  let heroH = hero.offsetHeight;
  let mx = 0.5, my = 0.5, cmx = 0.5, cmy = 0.5;
  let last = performance.now();
  let scrolled = null;

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX / innerWidth; my = e.clientY / innerHeight;
  }, { passive: true });

  addEventListener('resize', () => { heroH = hero.offsetHeight; sizeCanvas(); });
  sizeCanvas();

  function frame(now) {
    const dt = Math.min(3, (now - last) / 16.67);
    last = now;
    const sy = scrollY;

    const isScrolled = sy > 40;
    if (isScrolled !== scrolled) { nav.classList.toggle('scrolled', isScrolled); scrolled = isScrolled; }

    const max = root.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? (sy / max).toFixed(4) : 0})`;

    if (sy < heroH * 1.05) {
      cmx += (mx - cmx) * 0.05; cmy += (my - cmy) * 0.05;
      if (!reduce) {
        layers.forEach((el) => {
          const d = +el.dataset.depth;
          const x = (0.5 - cmx) * d * 70;
          const y = sy * d + (0.5 - cmy) * d * 26;
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        });
        heroCopy.style.transform = `translate3d(0, ${(sy * -0.12).toFixed(1)}px, 0)`;
        drawEmbers(dt);
      }
      heroCopy.style.opacity = clamp(1 - sy / (heroH * 0.65), 0, 1).toFixed(3);
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
