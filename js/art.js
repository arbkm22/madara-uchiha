/* Madara Uchiha tribute: artwork.
   Every illustration is an original SVG generated for this page.
   Elements opt in with data-art="name" plus data-* options. */
(function () {
  'use strict';

  let uid = 0;
  const uidOf = (p) => p + (++uid);
  const f = (n) => Math.round(n * 10) / 10;
  const TAU = Math.PI * 2;
  const rad = (deg) => deg * Math.PI / 180;

  function rng(seed) {
    let a = (seed * 2654435761) >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const svg = (vb, body, par = 'xMidYMid slice', cls = '') =>
    `<svg viewBox="${vb}" preserveAspectRatio="${par}"${cls ? ` class="${cls}"` : ''} aria-hidden="true" focusable="false">${body}</svg>`;

  /* ───────────── Mountains ───────────── */
  // Midpoint displacement between control points gives natural, jagged ridgelines.
  function jag(r, ctrl, amp, iters = 6) {
    let pts = ctrl.map((p) => p.slice());
    let disp = amp;
    for (let it = 0; it < iters; it++) {
      const next = [pts[0]];
      for (let i = 1; i < pts.length; i++) {
        const [x1, y1] = pts[i - 1], [x2, y2] = pts[i];
        next.push([(x1 + x2) / 2 + (r() - .5) * (x2 - x1) * .2, (y1 + y2) / 2 + (r() - .5) * disp]);
        next.push(pts[i]);
      }
      pts = next;
      disp *= .52;
    }
    return pts.map(([x, y]) => `${f(x)},${f(y)}`).join(' L');
  }

  function ridge(d) {
    const W = 1600, H = 500, r = rng(+d.seed || 1);
    const top = +d.top || 150, base = +d.base || 320, n = +d.n || 8;
    const ctrl = [];
    for (let i = 0; i <= n; i++) {
      const x = W * i / n + (i && i < n ? (r() - .5) * (W / n) * .5 : 0);
      const y = i % 2 ? top + r() * (base - top) * .55 : base - r() * (base - top) * .3;
      ctrl.push([x, y]);
    }
    const line = jag(r, ctrl, +d.amp || 80);
    const g = uidOf('rg');
    return svg(`0 0 ${W} ${H}`, `
      <defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${d.tone || '#3b1a2d'}"/><stop offset="1" stop-color="${d.deep || '#0e0b10'}"/>
      </linearGradient></defs>
      <path d="M0,${H} L${line} L${W},${H}Z" fill="url(#${g})"/>
      <path d="M${line}" fill="none" stroke="#ffc08a" stroke-opacity="${d.rimo || .3}" stroke-width="1.4"/>`,
    'xMidYMax slice');
  }

  // A planted war fan: a generic gunbai silhouette, catching the last of the light.
  function gunbai(x, y, s, rot) {
    const RIM = '#ffbe85';
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      <rect x="-5" y="-150" width="10" height="190" rx="3" fill="#140c13" stroke="${RIM}" stroke-opacity=".3" stroke-width="1.5"/>
      <path d="M0,-118 C-62,-122 -80,-190 -62,-238 C-46,-278 46,-278 62,-238 C80,-190 62,-122 0,-118Z"
            fill="#170e16" stroke="${RIM}" stroke-opacity=".55" stroke-width="2.2"/>
      <path d="M0,-134 C-46,-138 -60,-190 -46,-228 C-34,-258 34,-258 46,-228 C60,-190 46,-138 0,-134Z"
            fill="none" stroke="${RIM}" stroke-opacity=".2" stroke-width="1.5"/>
      <path d="M0,-120 V-266" stroke="${RIM}" stroke-opacity=".16" stroke-width="1.5"/>
      <circle cx="0" cy="-150" r="6" fill="#140c13" stroke="${RIM}" stroke-opacity=".45" stroke-width="1.5"/>
      <path class="ribbon" d="M5,-104 C26,-92 14,-70 32,-56 C44,-46 38,-30 48,-18" fill="none" stroke="#b02a37" stroke-width="3.5" stroke-linecap="round"/>
    </g>`;
  }

  function cliff(d) {
    const W = 1600, H = 500, r = rng(+d.seed || 21);
    const ctrl = [[0, 410], [260, 392], [560, 410], [860, 380], [1060, 330], [1180, 292], [1320, 282], [1470, 292], [1600, 272]];
    const line = jag(r, ctrl, 46);
    const g = uidOf('cg');
    return svg(`0 0 ${W} ${H}`, `
      <defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1c1018"/><stop offset=".6" stop-color="#120c12"/><stop offset="1" stop-color="#0e0b10"/>
      </linearGradient></defs>
      ${gunbai(1338, 300, .8, -9)}
      <path d="M0,${H} L${line} L${W},${H}Z" fill="url(#${g})"/>
      <path d="M${line}" fill="none" stroke="#ffc08a" stroke-opacity=".24" stroke-width="1.4"/>`,
    'xMaxYMax slice');
  }

  /* ───────────── Eye medallions ───────────── */
  // An original five-hook pattern for the Eternal Mangekyō card.
  function eternalMark(cx, cy, k) {
    const P = (rr, deg) => `${f(cx + Math.cos(rad(deg)) * rr * k)},${f(cy + Math.sin(rad(deg)) * rr * k)}`;
    let d = '';
    for (let i = 0; i < 5; i++) {
      const a = i * 72 - 90;
      d += `M${P(6, a - 14)} Q${P(26, a - 16)} ${P(32, a)} Q${P(27, a + 24)} ${P(19, a + 38)} Q${P(15, a + 16)} ${P(6, a + 14)}Z `;
    }
    return `<path d="${d}" fill="#1a0306"/>
      <circle cx="${cx}" cy="${cy}" r="${f(7 * k)}" fill="#1a0306"/>
      <circle cx="${cx}" cy="${cy}" r="${f(30 * k)}" fill="none" stroke="#1a0306" stroke-width="1.5" opacity=".55"/>`;
  }

  function medal(d) {
    const type = d.type || 'red';
    const pal = {
      red: ['#ff7a68', '#cf2232', '#3d0710'],
      eternal: ['#ff8a5a', '#c42a24', '#2e070b'],
      violet: ['#f0ecff', '#ad9bff', '#4a3c9e']
    }[type];
    const g = uidOf('mg'), sh = uidOf('ms');

    let fibers = '';
    if (type !== 'violet') {
      let s = '';
      for (let i = 0; i < 64; i++) {
        const a = i / 64 * TAU;
        s += `M${f(100 + Math.cos(a) * 20)},${f(100 + Math.sin(a) * 20)} L${f(100 + Math.cos(a) * 71)},${f(100 + Math.sin(a) * 71)} `;
      }
      fibers = `<path d="${s}" stroke="${pal[2]}" stroke-opacity=".28" stroke-width="1"/>`;
    }

    let marks = '';
    if (type === 'red') {
      // Three rotating arcs around the pupil.
      let arcs = '';
      for (let k = 0; k < 3; k++) {
        const R = 46, a0 = rad(k * 120 - 32), a1 = rad(k * 120 + 32);
        arcs += `M${f(100 + Math.cos(a0) * R)},${f(100 + Math.sin(a0) * R)} A${R},${R} 0 0 1 ${f(100 + Math.cos(a1) * R)},${f(100 + Math.sin(a1) * R)} `;
      }
      marks = `<g class="spin">
          <circle cx="100" cy="100" r="46" fill="none" stroke="#1a0508" stroke-opacity=".35" stroke-width="1.5"/>
          <path d="${arcs}" fill="none" stroke="#1a0508" stroke-width="9" stroke-linecap="round"/>
        </g>
        <circle cx="100" cy="100" r="13" fill="#140306"/>`;
    }
    if (type === 'eternal') {
      marks = `<g class="spin spin--slow">${eternalMark(100, 100, 1.6)}</g>`;
    }
    if (type === 'violet') {
      marks = [14, 28, 42, 56].map((rr) => `<circle cx="100" cy="100" r="${rr}" fill="none" stroke="#2e2470" stroke-width="2.2"/>`).join('') +
        `<circle cx="100" cy="100" r="5" fill="#2e2470"/>
         <circle class="ripple" cx="100" cy="100" r="14" fill="none" stroke="#ffffff" stroke-width="1.2"/>
         <circle class="ripple ripple--2" cx="100" cy="100" r="14" fill="none" stroke="#ffffff" stroke-width="1.2"/>`;
    }

    const body = `
      <defs>
        <radialGradient id="${g}" r="50%"><stop offset="0" stop-color="${pal[0]}"/><stop offset=".62" stop-color="${pal[1]}"/><stop offset="1" stop-color="${pal[2]}"/></radialGradient>
        <radialGradient id="${sh}" cx="34%" cy="28%" r="62%"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <clipPath id="${g}c"><circle cx="100" cy="100" r="74"/></clipPath>
      </defs>
      <g class="spin-rev"><circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="1 7" stroke-linecap="round"/></g>
      <circle cx="100" cy="100" r="86" fill="none" stroke="currentColor" stroke-opacity=".28" stroke-width="1"/>
      <circle cx="100" cy="100" r="74" fill="url(#${g})"/>
      <g clip-path="url(#${g}c)">${fibers}${marks}</g>
      <circle cx="100" cy="100" r="74" fill="url(#${sh})"/>
      <circle cx="100" cy="100" r="74" fill="none" stroke="${pal[2]}" stroke-width="3"/>`;
    return svg('0 0 200 200', body, 'xMidYMid meet', 'medal');
  }

  /* ───────────── Night sky and moon ───────────── */
  function stars(d) {
    const r = rng(+d.seed || 4), W = 1600, H = 1000;
    let s = '';
    for (let i = 0; i < 200; i++) {
      const x = r() * W, y = r() * H * .9, size = .5 + r() * r() * 1.9, o = .25 + r() * .6;
      const tw = r() < .35 ? ` class="tw" style="--dur:${f(2.5 + r() * 4)}s;--dl:-${f(r() * 6)}s"` : '';
      s += `<circle${tw} cx="${f(x)}" cy="${f(y)}" r="${f(size)}" fill="#f3ecff" opacity="${f(o)}"/>`;
    }
    return svg(`0 0 ${W} ${H}`, s, 'xMidYMid slice');
  }

  function moon(d) {
    const r = rng(+d.seed || 9), g = uidOf('mn'), gl = uidOf('mgl'), cl = uidOf('mcl');
    let craters = '';
    for (let i = 0; i < 18; i++) {
      const a = r() * TAU, dist = Math.sqrt(r()) * 92, cr = 5 + r() * 17;
      craters += `<circle cx="${f(200 + Math.cos(a) * dist)}" cy="${f(200 + Math.sin(a) * dist)}" r="${f(cr)}" fill="#b8916a" opacity="${f(.1 + r() * .16)}"/>`;
    }
    const rings = [0, 1, 2].map((i) => `<circle class="moon-ring" style="--dl:-${i * 3}s" cx="200" cy="200" r="118" fill="none" stroke="#c4b2ff" stroke-width="1.2"/>`).join('');
    return svg('0 0 400 400', `
      <defs>
        <radialGradient id="${g}" cx="42%" cy="38%" r="66%"><stop offset="0" stop-color="#fff9ec"/><stop offset=".55" stop-color="#f1dcb8"/><stop offset="1" stop-color="#c49d74"/></radialGradient>
        <radialGradient id="${gl}" r="50%"><stop offset=".5" stop-color="#d9c8ff" stop-opacity=".32"/><stop offset="1" stop-color="#d9c8ff" stop-opacity="0"/></radialGradient>
        <clipPath id="${cl}"><circle cx="200" cy="200" r="110"/></clipPath>
      </defs>
      <circle cx="200" cy="200" r="200" fill="url(#${gl})"/>
      ${rings}
      <circle cx="200" cy="200" r="110" fill="url(#${g})"/>
      <g clip-path="url(#${cl})">${craters}</g>`, 'xMidYMid meet');
  }

  const ART = { ridge, cliff, medal, stars, moon };

  function render(scope) {
    (scope || document).querySelectorAll('[data-art]').forEach((el) => {
      const fn = ART[el.dataset.art];
      if (fn) el.innerHTML = fn(el.dataset);
    });
  }

  window.MadaraArt = { render };
})();
