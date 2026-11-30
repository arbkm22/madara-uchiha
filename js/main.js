/* Madara Uchiha showcase: the engine.
   3D page tilt, entrance choreography, cursor-tracking eyes, ash, heartbeat audio, cold open. */
(function () {
  'use strict';

  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ───────────── Art & depth ───────────── */
  window.MadaraArt.render(document);
  document.querySelectorAll('[data-depth]').forEach((el) => el.style.setProperty('--d', el.dataset.depth));
  document.querySelectorAll('.statement').forEach((el, i) => el.style.setProperty('--i', i));

  const eyes = [];
  function registerEyes(scope) {
    scope.querySelectorAll('svg.eye').forEach((svg) => {
      if (svg.__eye) return;
      svg.__eye = true;
      svg.style.setProperty('--blink', (5 + Math.random() * 7).toFixed(2) + 's');
      eyes.push({ svg, iris: svg.querySelector('.iris'), x: 0, y: 0 });
    });
  }
  registerEyes(document);

  /* ───────────── Sheets: arm, observe, go live ───────────── */
  const stage = document.getElementById('stage');
  const wraps = [...document.querySelectorAll('.sheet-wrap')];
  const cover = document.getElementById('cover');
  const visible = new Set();
  let coverReady = false;

  wraps.forEach((w) => { w.__sheet = w.querySelector('.sheet'); });

  if (!reduce) {
    wraps.forEach((w) => {
      const r = w.getBoundingClientRect();
      if (w === cover || r.top > innerHeight * .8) w.classList.add('armed');
    });
  }

  function goLive(w) {
    if (w.classList.contains('live')) return;
    w.classList.remove('armed');
    w.classList.add('live');
    if (reduce) return;
    const shake = w.dataset.shake;
    if (shake !== undefined) {
      setTimeout(() => {
        stage.animate([
          { transform: 'translate(0,0)' }, { transform: 'translate(-7px,4px)' }, { transform: 'translate(6px,-5px)' },
          { transform: 'translate(-4px,-3px)' }, { transform: 'translate(3px,3px)' }, { transform: 'translate(0,0)' }
        ], { duration: 420, easing: 'ease-out' });
        Sound.impact();
      }, +shake || 600);
    }
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const w = e.target;
      if (e.isIntersecting) visible.add(w); else visible.delete(w);
      if (e.isIntersecting && e.intersectionRatio >= .12) {
        if (w === cover && !coverReady) return;
        goLive(w);
      }
    });
  }, { threshold: [0, .12, .3] });
  wraps.forEach((w) => io.observe(w));

  /* ───────────── Cold open ───────────── */
  const intro = document.getElementById('intro');
  let introSeen = false;
  try { introSeen = sessionStorage.getItem('madara-intro') === '1'; } catch (e) { /* storage blocked */ }

  function releaseCover(delay) {
    setTimeout(() => {
      coverReady = true;
      const r = cover.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) goLive(cover);
    }, delay);
  }

  if (reduce || introSeen || !intro) {
    if (intro) intro.remove();
    releaseCover(reduce ? 0 : 350);
  } else {
    root.classList.add('in-intro');
    let ended = false;
    const timers = [
      setTimeout(() => intro.classList.add('s1'), 250),
      setTimeout(() => intro.classList.add('s2'), 1800),
      setTimeout(() => { intro.classList.add('s3'); Sound.sting(); }, 3200),
      setTimeout(end, 4400)
    ];
    function end() {
      if (ended) return;
      ended = true;
      timers.forEach(clearTimeout);
      intro.classList.add('out');
      root.classList.remove('in-intro');
      try { sessionStorage.setItem('madara-intro', '1'); } catch (e) { /* storage blocked */ }
      setTimeout(() => intro.remove(), 800);
      releaseCover(200);
    }
    intro.addEventListener('click', end);
    addEventListener('keydown', end, { once: true });
  }

  /* ───────────── Sound (only after the viewer turns it on) ───────────── */
  const Sound = (() => {
    let ctx = null, master = null, on = false;
    function build() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);

      // Low drone: three detuned saws through a slowly breathing low-pass.
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 150;
      lp.Q.value = 7;
      lp.connect(master);
      [41.2, 41.7, 61.8].forEach((fq) => {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = fq;
        const g = ctx.createGain();
        g.gain.value = .07;
        o.connect(g).connect(lp);
        o.start();
      });
      const lfo = ctx.createOscillator();
      lfo.frequency.value = .06;
      const lg = ctx.createGain();
      lg.gain.value = 70;
      lfo.connect(lg).connect(lp.frequency);
      lfo.start();

      // Wind: filtered noise.
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      noise.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 420;
      bp.Q.value = .6;
      const ng = ctx.createGain();
      ng.gain.value = .035;
      noise.connect(bp).connect(ng).connect(master);
      noise.start();
      return true;
    }
    function thump(t, amp) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(72, t);
      o.frequency.exponentialRampToValueAtTime(36, t + .2);
      const g = ctx.createGain();
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(amp, t + .012);
      g.gain.exponentialRampToValueAtTime(.0001, t + .32);
      o.connect(g).connect(master);
      o.start(t);
      o.stop(t + .36);
    }
    return {
      get on() { return on; },
      toggle() {
        if (!ctx && !build()) return false;
        on = !on;
        if (on) ctx.resume();
        const t = ctx.currentTime;
        master.gain.cancelScheduledValues(t);
        master.gain.setValueAtTime(master.gain.value, t);
        master.gain.linearRampToValueAtTime(on ? .9 : 0, t + (on ? 1.6 : .4));
        return on;
      },
      beat() {
        if (!on) return;
        const t = ctx.currentTime + .01;
        thump(t, .9);
        thump(t + .23, .55);
      },
      impact() {
        if (!on) return;
        const t = ctx.currentTime + .01;
        thump(t, 1);
        const o = ctx.createOscillator();
        o.type = 'square';
        o.frequency.setValueAtTime(110, t);
        o.frequency.exponentialRampToValueAtTime(28, t + .6);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 300;
        const g = ctx.createGain();
        g.gain.setValueAtTime(.35, t);
        g.gain.exponentialRampToValueAtTime(.0001, t + .7);
        o.connect(lp).connect(g).connect(master);
        o.start(t);
        o.stop(t + .75);
      },
      sting() {
        if (!on) return;
        this.impact();
      }
    };
  })();

  const soundBtn = document.getElementById('sound');
  soundBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const on = Sound.toggle();
    soundBtn.setAttribute('aria-pressed', String(on));
    soundBtn.querySelector('.sound-label').textContent = on ? 'Sound on' : 'Sound off';
  });

  /* ───────────── Heartbeat: quickens the deeper you read ───────────── */
  const vignette = document.getElementById('vignette');
  let depth = 0;
  function heartbeat() {
    const bpm = 54 + depth * 58;
    if (!reduce) {
      vignette.animate([{ opacity: .7 }, { opacity: 1 }, { opacity: .78 }, { opacity: .95 }, { opacity: .7 }],
        { duration: 700, easing: 'ease-out' });
    }
    Sound.beat();
    setTimeout(heartbeat, 60000 / bpm);
  }
  setTimeout(heartbeat, 1200);

  /* ───────────── Ash & embers ───────────── */
  const cv = document.getElementById('ash');
  const cx = cv.getContext('2d');
  let W = 0, H = 0, parts = [];
  function spawn(anywhere) {
    const ember = Math.random() < .26;
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : (ember ? H + 10 : -10),
      r: ember ? .7 + Math.random() * 1.6 : .6 + Math.random() * 2.2,
      vx: (Math.random() - .5) * .25,
      vy: ember ? -(.2 + Math.random() * .55) : (.15 + Math.random() * .4),
      ember,
      a: .25 + Math.random() * .6,
      ph: Math.random() * 6.28,
      rot: Math.random() * 6.28
    };
  }
  function sizeCanvas() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = innerWidth;
    H = innerHeight;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(clamp(W * H / 9000, 40, 150));
    parts = Array.from({ length: n }, () => spawn(true));
  }
  sizeCanvas();
  addEventListener('resize', sizeCanvas);

  let lastScroll = scrollY, scrollVel = 0;
  function drawAsh() {
    cx.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.ph += .012;
      p.x += p.vx + Math.sin(p.ph) * .25;
      p.y += p.vy - scrollVel * (p.ember ? .35 : .2);
      if (p.y < -20 || p.y > H + 20 || p.x < -20 || p.x > W + 20) Object.assign(p, spawn(false), p.ember ? { y: H + 10 } : { y: -10 });
      if (p.ember) {
        cx.globalCompositeOperation = 'lighter';
        const flick = .6 + Math.sin(p.ph * 6) * .4;
        cx.fillStyle = `rgba(255,${90 + (p.r * 30) | 0},40,${(p.a * .18 * flick).toFixed(3)})`;
        cx.beginPath(); cx.arc(p.x, p.y, p.r * 4, 0, 6.283); cx.fill();
        cx.fillStyle = `rgba(255,${150 + (p.r * 30) | 0},90,${(p.a * flick).toFixed(3)})`;
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
      } else {
        cx.globalCompositeOperation = 'source-over';
        cx.fillStyle = `rgba(160,150,162,${(p.a * .45).toFixed(3)})`;
        cx.save();
        cx.translate(p.x, p.y);
        cx.rotate(p.rot + p.ph);
        cx.fillRect(-p.r, -p.r * .5, p.r * 2, p.r);
        cx.restore();
      }
    }
    cx.globalCompositeOperation = 'source-over';
  }

  /* ───────────── Pointer, tilt, eyes, progress ───────────── */
  let tx = 0, ty = 0, px = 0, py = 0;
  let pcx = innerWidth / 2, pcy = innerHeight / 2, lastMove = -1e9;
  addEventListener('pointermove', (e) => {
    pcx = e.clientX;
    pcy = e.clientY;
    lastMove = performance.now();
  }, { passive: true });

  const progress = document.getElementById('progress');

  function frame(t) {
    // Idle or touch: let the pages and eyes drift on their own.
    if (!finePointer || t - lastMove > 5000) {
      pcx = innerWidth * (.5 + Math.sin(t / 2600) * .32);
      pcy = innerHeight * (.5 + Math.cos(t / 3400) * .26);
    }
    tx = (pcx / innerWidth) * 2 - 1;
    ty = (pcy / innerHeight) * 2 - 1;
    px += (tx - px) * .07;
    py += (ty - py) * .07;
    root.style.setProperty('--px', px.toFixed(3));
    root.style.setProperty('--py', py.toFixed(3));

    for (const w of visible) {
      const r = w.getBoundingClientRect();
      const c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      const rx = clamp(c * 11, -15, 15) - py * 5;
      const ry = px * 7;
      w.__sheet.style.setProperty('--rx', rx.toFixed(2));
      w.__sheet.style.setProperty('--ry', ry.toFixed(2));
    }

    for (const e of eyes) {
      if (!e.iris || !e.svg.isConnected) continue;
      const r = e.svg.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight || r.width === 0) continue;
      const ex = clamp((pcx - (r.left + r.width / 2)) / (innerWidth * .3), -1, 1) * 15;
      const ey = clamp((pcy - (r.top + r.height / 2)) / (innerHeight * .3), -1, 1) * 8;
      e.x += (ex - e.x) * .14;
      e.y += (ey - e.y) * .14;
      e.iris.setAttribute('transform', `translate(${e.x.toFixed(2)} ${e.y.toFixed(2)})`);
    }

    const max = document.documentElement.scrollHeight - innerHeight;
    depth = max > 0 ? clamp(scrollY / max, 0, 1) : 0;
    progress.style.transform = `scaleX(${depth.toFixed(4)})`;

    scrollVel = (scrollY - lastScroll) * .5 + scrollVel * .5;
    lastScroll = scrollY;
    drawAsh();

    requestAnimationFrame(frame);
  }

  if (reduce) {
    drawAsh();
    addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? clamp(scrollY / max, 0, 1) : 0})`;
    }, { passive: true });
  } else {
    requestAnimationFrame(frame);
  }

  /* ───────────── The ending: the book won't close ───────────── */
  const closeBtn = document.getElementById('close-book');
  const reply = document.getElementById('end-reply');
  const swarm = document.getElementById('swarm');
  const replies = [
    "You can't.",
    "There's nowhere to look away.",
    'He saw you the moment you opened it.',
    'Keep pressing. It changes nothing.',
    'It ends the same way every time.'
  ];
  let presses = 0;
  closeBtn.addEventListener('click', () => {
    reply.textContent = replies[Math.min(presses, replies.length - 1)];
    presses++;
    const count = Math.min(2 + presses, 6);
    for (let i = 0; i < count && swarm.children.length < 34; i++) {
      const el = document.createElement('div');
      el.className = 'swarm-eye';
      let x, y;
      // Keep the centre clear so the text and button stay readable.
      do { x = 6 + Math.random() * 88; y = 8 + Math.random() * 84; } while (x > 18 && x < 82 && y > 8 && y < 92);
      el.style.left = x + '%';
      el.style.top = y + '%';
      el.style.setProperty('--z', (20 + Math.random() * 90).toFixed(0) + 'px');
      el.style.animationDelay = (i * .07).toFixed(2) + 's';
      el.innerHTML = window.MadaraArt.eye(Math.random() < .7 ? 'eternal' : 'violet');
      swarm.appendChild(el);
      registerEyes(el);
    }
    closeBtn.style.setProperty('--bx', ((Math.random() - .5) * 60).toFixed(0) + 'px');
    closeBtn.style.setProperty('--by', ((Math.random() - .5) * 24).toFixed(0) + 'px');
    Sound.impact();
  });
})();
