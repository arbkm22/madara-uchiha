/* Madara Uchiha showcase: artwork.
   Every figure here is an original design drawn in SVG for this page.
   Madara himself is never drawn. The page shows only what he leaves behind. */
(function () {
  'use strict';

  const INK = '#0b0a0c';
  const INK2 = '#1c1a22';
  const SKIN = '#ebe6dc';
  const WHITE = '#f6f3ec';
  const BLOOD = '#c8102e';
  const EMBER = '#ff5a1f';
  const SPECTRAL = '#5b95ff';

  let uid = 0;
  const uidOf = (p) => p + (++uid);
  const f = (n) => Math.round(n * 10) / 10;
  const TAU = Math.PI * 2;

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

  /* ───────────── Faces: three original witnesses ───────────── */
  function drop(x, y, s = 1) {
    return `<path transform="translate(${x} ${y}) scale(${s})" d="M0,0 C-5,8 -7,12 -7,16 A7,7 0 0 0 7,16 C7,12 5,8 0,0Z" fill="#cfe0ea" stroke="${INK}" stroke-width="2"/>`;
  }

  function face(o = {}) {
    const { hair = 'spiky', mouth = 'scream', scar = false, tears = false, stubble = false, band = true, seed = 1 } = o;
    const r = rng(seed);
    const clip = uidOf('fc');
    const FACE = 'M72,120 C70,84 170,84 168,120 L166,180 C162,222 140,250 120,254 C100,250 78,222 74,180 Z';

    let gloom = '';
    for (let x = 76; x <= 164; x += 4.5) gloom += `M${f(x)},${f(116 + r() * 6)} v${f(12 + r() * 24)} `;

    let dots = '';
    if (stubble) {
      for (let i = 0; i < 70; i++) {
        const a = r() * Math.PI, rr = 10 + r() * 28;
        dots += `<circle cx="${f(120 + Math.cos(a) * rr * 1.1)}" cy="${f(222 + Math.sin(a) * rr * .8)}" r=".9"/>`;
      }
    }

    const back = hair === 'long'
      ? `<path d="M54,272 L50,126 C50,56 190,56 190,126 L186,272 Z" fill="${INK}"/>`
      : '';

    const front = {
      spiky: `<path d="M66,152 L60,112 L34,104 L58,90 L42,56 L80,66 L80,30 L106,52 L122,14 L138,50 L164,26 L162,64 L200,56 L182,90 L206,104 L180,112 L174,152 L170,120 C150,98 90,98 70,120 Z" fill="${INK}"/>
              <path d="M92,42 L104,60 M146,42 L140,62 M70,78 L84,88" stroke="#4a4752" stroke-width="2.5" fill="none"/>`,
      short: `<path d="M68,148 L66,108 C66,64 174,64 174,108 L172,148 L168,118 C150,98 90,98 72,118 Z" fill="${INK}"/>
              <path d="M88,76 l12,-6 M114,68 l12,-2 M140,72 l12,4" stroke="#8a8590" stroke-width="2.5"/>`,
      long: `<path d="M70,130 C64,72 176,72 170,130 L162,108 L152,124 L142,102 L130,120 L120,100 L110,120 L98,102 L88,124 L78,108 Z" fill="${INK}"/>`
    }[hair];

    const mouths = {
      scream: `<path d="M102,206 C106,197 134,197 138,206 C140,226 131,240 120,240 C109,240 100,226 102,206Z" fill="${INK}"/>
               <path d="M106,204 C112,200 128,200 134,204 L132,210 L108,210Z" fill="${WHITE}"/>
               <ellipse cx="120" cy="232" rx="10" ry="4.5" fill="#8a1c2b"/>`,
      clench: `<path d="M98,212 Q120,206 142,212 L140,228 Q120,234 100,228 Z" fill="${WHITE}" stroke="${INK}" stroke-width="3"/>
               <path d="M99,220 Q120,216 141,220 M106,210 v19 M113,209 v21 M120,208 v22 M127,209 v21 M134,210 v19" stroke="${INK}" stroke-width="1.6" fill="none"/>
               <path d="M95,208 l-7,-5 M145,208 l7,-5" stroke="${INK}" stroke-width="2.5"/>`,
      gasp: `<ellipse cx="120" cy="220" rx="9" ry="12" fill="${INK}"/>
             <path d="M114,214 Q120,211 126,214" stroke="${WHITE}" stroke-width="2" fill="none"/>`
    }[mouth];

    const headband = band ? `
      <path class="tail" d="M170,114 C196,104 214,122 238,106 L236,118 C214,134 196,118 170,128 Z" fill="#2b2c36" stroke="${INK}" stroke-width="2"/>
      <path class="tail tail--2" d="M170,120 C192,122 206,140 230,134 L226,144 C204,150 190,134 170,130 Z" fill="#2b2c36" stroke="${INK}" stroke-width="2"/>
      <path d="M68,110 C98,98 142,98 172,110 L172,130 C142,120 98,120 68,130 Z" fill="#2b2c36" stroke="${INK}" stroke-width="2.5"/>
      <rect x="98" y="100" width="44" height="22" rx="3" fill="#a9afb6" stroke="${INK}" stroke-width="2.5"/>
      <path d="M103,105 h34" stroke="#dde1e5" stroke-width="2"/>
      <g fill="${INK}"><circle cx="102" cy="104" r="1.4"/><circle cx="138" cy="104" r="1.4"/><circle cx="102" cy="118" r="1.4"/><circle cx="138" cy="118" r="1.4"/></g>` : '';

    const body = `
      <defs><clipPath id="${clip}"><path d="${FACE}"/></clipPath></defs>
      ${back}
      <path d="M16,300 C26,262 76,246 104,258 L120,288 L136,258 C164,246 214,262 224,300 Z" fill="${INK2}" stroke="${INK}" stroke-width="3"/>
      <path d="M58,292 C68,272 88,264 100,266 M182,292 C172,272 152,264 140,266" stroke="#4a4752" stroke-width="2" fill="none"/>
      <path d="M102,232 L102,276 Q120,284 138,276 L138,232 Z" fill="${SKIN}" stroke="${INK}" stroke-width="3"/>
      <path d="M102,246 Q120,262 138,246 L138,258 Q120,270 102,258Z" fill="${INK}" opacity=".45"/>
      <path d="M73,146 C60,140 60,178 75,182" fill="${SKIN}" stroke="${INK}" stroke-width="3"/>
      <path d="M167,146 C180,140 180,178 165,182" fill="${SKIN}" stroke="${INK}" stroke-width="3"/>
      <path d="${FACE}" fill="${SKIN}" stroke="${INK}" stroke-width="3.5"/>
      <g clip-path="url(#${clip})">
        <path d="M150,96 C178,140 172,212 126,258 L176,258 L184,96Z" fill="${INK}" opacity=".16"/>
        <path d="${gloom}" stroke="${INK}" stroke-width="1.3" opacity=".75"/>
        <g fill="${INK}">${dots}</g>
      </g>
      <path d="M80,190 l9,-6 M83,197 l9,-6 M86,204 l9,-6 M160,190 l-9,-6 M157,197 l-9,-6 M154,204 l-9,-6" stroke="${INK}" stroke-width="1.8"/>
      <path d="M80,147 Q96,135 112,132 M128,132 Q144,135 160,147" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" fill="none"/>
      <ellipse cx="96" cy="160" rx="16" ry="11" fill="${WHITE}" stroke="${INK}" stroke-width="2.5"/>
      <ellipse cx="144" cy="160" rx="16" ry="11" fill="${WHITE}" stroke="${INK}" stroke-width="2.5"/>
      <path d="M79,158 Q96,145 113,155 M127,155 Q144,145 161,158" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <g class="pupils" fill="${INK}"><circle cx="96" cy="161" r="2.8"/><circle cx="144" cy="161" r="2.8"/></g>
      <path d="M84,175 Q96,179 108,175 M132,175 Q144,179 156,175" stroke="${INK}" stroke-width="1.5" fill="none"/>
      ${scar ? `<path d="M84,132 L110,188" stroke="${INK}" stroke-width="3"/><path d="M89,142 l7,-3 M94,153 l7,-3 M99,164 l7,-3 M104,175 l7,-3" stroke="${INK}" stroke-width="1.6"/>` : ''}
      <path d="M120,170 L115,190 Q120,194 125,190" stroke="${INK}" stroke-width="2.5" fill="none" stroke-linejoin="round"/>
      ${mouths}
      ${tears ? `<path d="M86,172 C84,190 90,200 86,216 M154,172 C156,190 150,200 154,216" stroke="#9fc3d6" stroke-width="3.5" fill="none" stroke-linecap="round"/>` : ''}
      ${drop(62, 128, 1.1)}${drop(178, 140, 1)}${drop(170, 196, .8)}
      ${front}
      ${headband}`;
    return svg('0 0 240 300', body, 'xMidYMid meet', 'face');
  }

  /* ───────────── Soldiers (original silhouettes) ───────────── */
  const POSES = {
    stand: `<circle cx="0" cy="-90" r="8"/><path d="M-5,-93 L14,-97 L24,-90 L12,-89Z"/><path d="M-11,-80 Q0,-84 11,-80 L15,-44 L10,-43 L9,-2 L3,-2 L1,-36 L-1,-36 L-3,-2 L-9,-2 L-10,-43 L-15,-44 Z"/>`,
    look: `<circle cx="2" cy="-91" r="8"/><path d="M-4,-95 L14,-101 L24,-95 L12,-92Z"/><path d="M-11,-80 Q0,-84 11,-80 L13,-62 L22,-88 L27,-86 L16,-50 L10,-43 L9,-2 L3,-2 L1,-36 L-1,-36 L-3,-2 L-9,-2 L-10,-43 L-15,-44 Z"/>`,
    cheer: `<circle cx="0" cy="-90" r="8"/><path d="M-5,-93 L14,-97 L24,-90 L12,-89Z"/><path d="M-11,-80 Q0,-84 11,-80 L12,-74 L20,-104 L25,-102 L16,-64 L10,-43 L9,-2 L3,-2 L1,-36 L-1,-36 L-3,-2 L-9,-2 L-10,-43 L-16,-64 L-25,-102 L-20,-104 L-12,-74 Z"/>`,
    sit: `<circle cx="0" cy="-56" r="8"/><path d="M-5,-59 L13,-63 L22,-57 L11,-55Z"/><path d="M-10,-46 Q0,-50 10,-46 L13,-22 L26,-16 L27,-2 L20,-2 L18,-10 L4,-12 L-14,-2 L-16,-20 Z"/>`,
    fallen: `<circle cx="-42" cy="-8" r="7.5"/><path d="M-34,-14 Q-10,-18 20,-12 L42,-8 L44,0 L-34,0 Z"/><path d="M-30,-14 L-20,-22 L-16,-18Z"/>`,
    run: `<circle cx="6" cy="-86" r="8"/><path d="M0,-90 L-18,-96 L-28,-88 L-14,-86Z"/><path d="M-4,-77 Q6,-80 14,-74 L24,-56 L30,-42 L24,-40 L14,-54 L10,-40 L22,-20 L20,-2 L13,-2 L12,-16 L0,-28 L-10,-10 L-22,-12 L-20,-18 L-12,-18 L-6,-40 L-10,-60 L-22,-50 L-26,-54 Z"/>`
  };
  function soldier(x, y, s = 1, { flip = false, pose = 'stand', fill = INK, rot = 0 } = {}) {
    const sx = flip ? -s : s;
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(sx * 100) / 100} ${f(s * 100) / 100})" fill="${fill}">${POSES[pose]}</g>`;
  }

  /* ───────────── Manga devices ───────────── */
  function focus(d) {
    const r = rng(+d.seed || 1), n = +(d.n || 140), col = d.color || INK;
    let p = '';
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + (r() - .5) * .05;
      const inner = 95 + r() * 75, outer = 430, w = .004 + r() * .015;
      p += `M${f(200 + Math.cos(a) * inner)},${f(200 + Math.sin(a) * inner)}` +
        `L${f(200 + Math.cos(a - w) * outer)},${f(200 + Math.sin(a - w) * outer)}` +
        `L${f(200 + Math.cos(a + w) * outer)},${f(200 + Math.sin(a + w) * outer)}Z`;
    }
    return svg('0 0 400 400', `<path d="${p}" fill="${col}"/>`, 'none');
  }

  function speedLines(r, n, x0, x1, y0, y1, col = INK) {
    let p = '';
    for (let i = 0; i < n; i++) {
      const y = y0 + r() * (y1 - y0), xa = x0 + r() * (x1 - x0) * .4, len = 40 + r() * (x1 - x0) * .6;
      p += `M${f(xa)},${f(y)} h${f(len)} `;
    }
    return `<path d="${p}" stroke="${col}" stroke-width="1.4" opacity=".55"/>`;
  }

  function starfield(r, w, h, n, col = '#efe4ff') {
    let s = '';
    for (let i = 0; i < n; i++) {
      s += `<circle cx="${f(r() * w)}" cy="${f(r() * h)}" r="${f(.4 + r() * 1.3)}" fill="${col}" opacity="${f(.15 + r() * .7)}"/>`;
    }
    return s;
  }

  /* ───────────── Eyes (original designs that follow the cursor) ───────────── */
  function eternalMark() {
    const P = (rr, deg) => `${f(100 + Math.cos(deg * Math.PI / 180) * rr)},${f(55 + Math.sin(deg * Math.PI / 180) * rr)}`;
    let d = '';
    for (let k = 0; k < 5; k++) {
      const a = k * 72 - 90;
      d += `M${P(6, a - 14)} Q${P(26, a - 16)} ${P(32, a)} Q${P(27, a + 24)} ${P(19, a + 38)} Q${P(15, a + 16)} ${P(6, a + 14)}Z `;
    }
    return `<path d="${d}" fill="${INK}"/><circle cx="100" cy="55" r="7" fill="${INK}"/><circle cx="100" cy="55" r="30" fill="none" stroke="${INK}" stroke-width="1.5" opacity=".6"/>`;
  }

  function eye(type = 'red') {
    const c = uidOf('ec'), g = uidOf('eg');
    const ALM = 'M8,55 Q100,-12 192,55 Q100,122 8,55Z';
    const grad = {
      red: ['#ff5050', '#b0101f', '#3a0008'],
      eternal: ['#ff3b3b', '#a20c1c', '#2a0006'],
      violet: ['#ded8ff', '#9b8cff', '#4b3fa0']
    }[type];
    let iris = `<circle cx="100" cy="55" r="36" fill="url(#${g})"/>`;
    if (type !== 'violet') {
      let s = '';
      for (let i = 0; i < 40; i++) {
        const a = i / 40 * TAU;
        s += `M${f(100 + Math.cos(a) * 12)},${f(55 + Math.sin(a) * 12)} L${f(100 + Math.cos(a) * 34)},${f(55 + Math.sin(a) * 34)} `;
      }
      iris += `<path d="${s}" stroke="#2a0006" stroke-opacity=".28" stroke-width="1"/>`;
      iris += `<circle cx="100" cy="55" r="24" fill="none" stroke="#2a0006" stroke-width="2" stroke-opacity=".7"/>`;
    }
    if (type === 'red') iris += `<circle cx="100" cy="55" r="7.5" fill="${INK}"/>`;
    if (type === 'eternal') iris += eternalMark();
    if (type === 'violet') {
      iris += [8, 15, 22, 29].map((rr) => `<circle cx="100" cy="55" r="${rr}" fill="none" stroke="#2e2470" stroke-width="2"/>`).join('');
      iris += `<circle cx="100" cy="55" r="3" fill="#2e2470"/>`;
    }
    iris += `<circle cx="88" cy="42" r="5" fill="#fff" opacity=".75"/><circle cx="112" cy="67" r="2" fill="#fff" opacity=".4"/>`;
    const veins = `<path d="M12,56 q14,4 26,-2 q6,-3 10,2 M188,54 q-16,-6 -28,1 q-5,3 -10,-1 M16,62 q12,8 22,6" stroke="${BLOOD}" stroke-width="1" fill="none" opacity=".55"/>`;
    return `<svg viewBox="0 0 200 110" class="eye eye--${type}" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="${c}"><path d="${ALM}"/></clipPath>
        <radialGradient id="${g}" r="50%"><stop offset="0" stop-color="${grad[0]}"/><stop offset=".62" stop-color="${grad[1]}"/><stop offset="1" stop-color="${grad[2]}"/></radialGradient>
      </defs>
      <g class="eye-ball">
        <path d="${ALM}" fill="#efe9de"/>
        <g clip-path="url(#${c})">
          ${veins}
          <g class="iris">${iris}</g>
          <path d="M8,55 Q100,-12 192,55 Q100,8 8,55Z" fill="${INK}" opacity=".38"/>
        </g>
        <path d="${ALM}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M2,50 Q100,-30 198,48" stroke="${INK}" stroke-width="3" fill="none"/>
      </g>
    </svg>`;
  }

  /* ───────────── Meteors ───────────── */
  function rock(cx, cy, R, seed) {
    const r = rng(seed), a = uidOf('rk'), h = uidOf('ht'), fl = uidOf('rf');
    let craters = '';
    for (let i = 0; i < 10; i++) {
      const ang = r() * TAU, dist = r() * R * .72, cr = R * (.06 + r() * .12);
      const x = cx + Math.cos(ang) * dist, y = cy + Math.sin(ang) * dist;
      craters += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(cr)}" ry="${f(cr * .8)}" fill="#120c0c" opacity=".55"/>` +
        `<path d="M${f(x - cr)},${f(y)} a${f(cr)},${f(cr * .8)} 0 0 0 ${f(cr * 2)},0" stroke="#86706a" stroke-width="1.2" fill="none" opacity=".6"/>`;
    }
    return `<defs>
        <radialGradient id="${a}" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="#6a5752"/><stop offset=".5" stop-color="#2a201f"/><stop offset="1" stop-color="#0b0a0c"/></radialGradient>
        <radialGradient id="${h}" cx="22%" cy="88%" r="85%"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".95"/><stop offset=".3" stop-color="${EMBER}" stop-opacity=".75"/><stop offset=".7" stop-color="${BLOOD}" stop-opacity="0"/></radialGradient>
        <filter id="${fl}" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="${f(R * .16)}"/></filter>
      </defs>
      <g filter="url(#${fl})"><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${a})"/>${craters}<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${h})"/></g>`;
  }

  function trail(cx, cy, R, L) {
    const g = uidOf('tr'), dx = .55, dy = -.84, px = .84, py = .55;
    const p = (k, m) => `${f(cx + dx * k + px * m)},${f(cy + dy * k + py * m)}`;
    return `<defs><linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="${cx}" y1="${cy}" x2="${f(cx + dx * L)}" y2="${f(cy + dy * L)}">
        <stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".25" stop-color="${EMBER}" stop-opacity=".75"/>
        <stop offset=".7" stop-color="${BLOOD}" stop-opacity=".25"/><stop offset="1" stop-color="${BLOOD}" stop-opacity="0"/></linearGradient></defs>
      <path d="M${p(0, R * .98)} L${p(L, R * .35)} L${p(L * 1.05, -R * .2)} L${p(0, -R * .98)}Z" fill="url(#${g})"/>
      <path d="M${p(R * .2, R * .62)} L${p(L * .8, R * .5)} M${p(R * .3, -R * .5)} L${p(L * .7, -R * .4)} M${p(R * .4, 0)} L${p(L * .9, R * .05)}" stroke="#ffe3a0" stroke-opacity=".5" stroke-width="2" fill="none"/>`;
  }

  /* ───────────── Branching growth (roots, trees) ───────────── */
  function grow(r, starts, opts = {}) {
    let paths = '', hi = '';
    const tips = [];
    const seg = (x, y, a, len, w, depth) => {
      let d = `M${f(x)},${f(y)}`;
      const n = 7;
      for (let i = 0; i < n; i++) {
        a += (r() - .5) * (opts.wobble || .5);
        x += Math.cos(a) * len / n;
        y += Math.sin(a) * len / n;
        d += ` L${f(x)},${f(y)}`;
      }
      paths += `<path d="${d}" stroke-width="${f(w)}"/>`;
      if (w > 5) hi += `<path d="${d}" stroke-width="${f(w * .18)}" transform="translate(${f(-w * .2)} ${f(-w * .1)})"/>`;
      if (depth > 0) {
        const k = r() < (opts.split || .3) ? 3 : 2;
        for (let j = 0; j < k; j++) seg(x, y, a + (r() - .5) * (opts.spread || 1.3), len * (.55 + r() * .2), w * .62, depth - 1);
      } else {
        tips.push([x, y]);
      }
    };
    starts.forEach((s) => seg(...s));
    return {
      svg: `<g fill="none" stroke="${opts.color || INK}" stroke-linecap="round" stroke-linejoin="round">${paths}</g>` +
        (hi ? `<g fill="none" stroke="${opts.hi || '#8c8478'}" stroke-linecap="round" opacity=".45">${hi}</g>` : ''),
      tips
    };
  }

  function flower(x, y, s, r) {
    const rot = f(r() * 72);
    let p = '';
    for (let i = 0; i < 5; i++) p += `<ellipse cx="0" cy="-6" rx="3.6" ry="6" transform="rotate(${i * 72})"/>`;
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s * 10) / 10})"><g fill="${WHITE}" stroke="${INK}" stroke-width="1.2">${p}</g><circle r="2.6" fill="${INK}"/></g>`;
  }

  function pollen(r, n, w, h, col = '#f4e9b8') {
    let s = '';
    for (let i = 0; i < n; i++) {
      s += `<circle class="pollen" cx="${f(r() * w)}" cy="${f(h * .3 + r() * h * .7)}" r="${f(1 + r() * 2.2)}" fill="${col}" stroke="${INK}" stroke-width=".6" style="--dur:${f(6 + r() * 8)}s;--dl:-${f(r() * 10)}s;--dx:${f((r() - .5) * 80)}px"/>`;
    }
    return s;
  }

  /* ───────────── Scenes ───────────── */
  const ART = {
    scout: () => face({ hair: 'spiky', mouth: 'scream', seed: 3 }),
    veteran: () => face({ hair: 'short', mouth: 'clench', scar: true, stubble: true, seed: 7 }),
    medic: () => face({ hair: 'long', mouth: 'gasp', tears: true, band: false, seed: 11 }),

    focus,

    stars: (d) => svg('0 0 600 300', starfield(rng(+d.seed || 3), 600, 300, 90)),

    introEyes: () => eye('red') + eye('red'),
    eyeRed: () => eye('red'),
    eyeEternal: () => eye('eternal'),
    eyeViolet: () => eye('violet'),
    stare: () => eye('eternal') + eye('eternal'),

    coverSky(d) {
      const r = rng(+d.seed || 7), g = uidOf('moon');
      let rings = '';
      [34, 60, 86, 112].forEach((rr) => { rings += `<circle cx="540" cy="200" r="${rr}"/>`; });
      return svg('0 0 800 600', `
        <defs>
          <radialGradient id="${g}" cx="42%" cy="38%" r="62%"><stop offset="0" stop-color="#ff6a55"/><stop offset=".55" stop-color="#b3122a"/><stop offset="1" stop-color="#4a0010"/></radialGradient>
          <radialGradient id="${g}h" r="50%"><stop offset="0" stop-color="#ff2a3a" stop-opacity=".55"/><stop offset="1" stop-color="#ff2a3a" stop-opacity="0"/></radialGradient>
        </defs>
        ${starfield(r, 800, 360, 80, '#f3d9d9')}
        <circle cx="540" cy="200" r="290" fill="url(#${g}h)"/>
        <circle cx="540" cy="200" r="138" fill="url(#${g})"/>
        <g fill="none" stroke="#2a0006" stroke-opacity=".3" stroke-width="2">${rings}</g>
        <g fill="#0a0507" opacity=".9">
          <ellipse cx="470" cy="292" rx="250" ry="17"/><ellipse cx="650" cy="250" rx="170" ry="10"/>
          <ellipse cx="190" cy="120" rx="240" ry="26"/><ellipse cx="120" cy="160" rx="170" ry="14"/>
        </g>
        <g class="sky-eye" fill="#ff2a3a">
          <path d="M150,118 Q176,104 204,118 Q176,126 150,118Z"/><path d="M236,118 Q262,104 290,118 Q262,126 236,118Z"/>
        </g>
        <g fill="#ffb3bc" opacity=".9"><circle cx="177" cy="117" r="2.4"/><circle cx="263" cy="117" r="2.4"/></g>`);
    },

    battlefield(d) {
      const r = rng(+d.seed || 5);
      let p = 'M0,600 L0,470';
      for (let x = 0; x <= 800; x += 16) p += ` L${x},${f(452 + Math.sin(x / 90) * 14 + r() * 16)}`;
      p += ' L800,600Z';
      let spikes = '';
      for (let i = 0; i < 34; i++) {
        const x = r() * 800, h = 18 + r() * 64, lean = (r() - .5) * 26, y = 466 + r() * 18;
        spikes += `<path d="M${f(x)},${f(y)} L${f(x + lean)},${f(y - h)}" stroke-width="${f(2 + r() * 3)}"/>`;
        if (r() > .45) spikes += `<path d="M${f(x + lean * .72 - 7)},${f(y - h * .72)} l14,0" stroke-width="2.5"/>`;
      }
      let trunks = '';
      [90, 330, 610, 735].forEach((x, i) => {
        const h = 120 + r() * 70;
        trunks += `<path d="M${x - 9},480 L${x - 5},${f(480 - h)} L${x - 14},${f(470 - h - 26)} L${x + 2},${f(478 - h)} L${x + 8},${f(470 - h - 12)} L${x + 7},480Z"/>`;
        if (i % 2) trunks += `<path d="M${x},${f(480 - h * .6)} L${x + 34},${f(470 - h * .8)} L${x + 30},${f(476 - h * .78)} L${x + 2},${f(488 - h * .55)}Z"/>`;
      });
      return svg('0 0 800 600', `<g fill="#12080c">${trunks}<path d="${p}"/></g><g stroke="#12080c" fill="none" stroke-linecap="round">${spikes}</g>`);
    },

    foreground(d) {
      const r = rng(+d.seed || 9);
      let p = 'M0,600 L0,560';
      for (let x = 0; x <= 800; x += 12) p += ` L${x},${f(548 + Math.sin(x / 50) * 6 + r() * 12 - (x < 200 ? 22 : 0))}`;
      p += ' L800,600Z';
      let grass = '';
      for (let i = 0; i < 90; i++) {
        const x = r() * 800, h = 8 + r() * 26;
        grass += `M${f(x)},560 l${f((r() - .5) * 10)},${f(-h)} `;
      }
      return svg('0 0 800 600', `
        <g fill="#060305"><path d="${p}"/><path d="M60,560 L66,360 L70,360 L74,560Z"/></g>
        <path d="M70,364 C110,370 120,392 160,384 L150,420 C118,426 104,404 70,402Z" fill="#3a0812"/>
        <path d="M150,384 l10,-6 l-4,16 l8,4 l-12,6Z" fill="#3a0812"/>
        <path d="${grass}" stroke="#060305" stroke-width="2" fill="none"/>`);
    },

    camp(d) {
      const r = rng(+d.seed || 4), g = uidOf('fire');
      let tents = '';
      [[40, 236, 66], [140, 240, 52], [470, 236, 62], [568, 242, 48], [214, 246, 36], [396, 248, 38]].forEach(([x, y, w]) => {
        tents += `<path d="M${x - w},${y} L${x},${f(y - w * .8)} L${x + w},${y}Z" fill="${INK2}" stroke="${INK}" stroke-width="2"/><path d="M${x},${f(y - w * .8)} L${f(x - w * .14)},${y}" stroke="#3a3640" stroke-width="2"/>`;
      });
      return svg('0 0 600 300', `
        <defs><radialGradient id="${g}" r="50%"><stop offset="0" stop-color="${EMBER}" stop-opacity=".55"/><stop offset=".5" stop-color="${BLOOD}" stop-opacity=".18"/><stop offset="1" stop-color="${BLOOD}" stop-opacity="0"/></radialGradient></defs>
        <path d="M0,204 C80,184 160,198 240,190 C330,178 420,194 600,184 L600,300 L0,300Z" fill="#17121c"/>
        ${tents}
        <rect y="246" width="600" height="60" fill="${INK}"/>
        <circle cx="300" cy="252" r="170" fill="url(#${g})"/>
        <path d="M276,262 L326,250 M280,250 L324,262" stroke="#3a2416" stroke-width="7" stroke-linecap="round"/>
        <g class="flame"><path d="M284,258 C282,236 296,230 292,206 C308,222 320,236 316,258Z" fill="${EMBER}"/><path d="M293,258 C293,242 302,236 300,222 C310,234 312,246 309,258Z" fill="#ffd27a"/></g>
        ${soldier(250, 258, .95, { pose: 'sit' })}${soldier(352, 258, .95, { pose: 'sit', flip: true })}
        ${soldier(206, 262, .8, { pose: 'sit' })}${soldier(396, 262, .8, { pose: 'sit', flip: true })}
        ${soldier(94, 248, .62)}${soldier(520, 248, .62, { flip: true })}
        <g fill="${EMBER}" opacity=".8">${[0, 1, 2, 3, 4].map(() => `<circle cx="${f(290 + r() * 30)}" cy="${f(150 + r() * 60)}" r="${f(.8 + r())}"/>`).join('')}</g>`, 'xMidYMax slice');
    },

    runner() {
      const r = rng(17);
      return svg('0 0 300 200', `
        ${speedLines(r, 26, 0, 170, 30, 190)}
        <path d="M0,0 L60,0 C40,60 46,140 30,200 L0,200Z" fill="${INK2}"/>
        <path d="M300,0 L250,0 C268,70 258,140 274,200 L300,200Z" fill="${INK2}"/>
        ${soldier(176, 196, 1.75, { pose: 'run' })}
        ${drop(212, 30, 1.2)}`, 'xMidYMax slice');
    },

    turners() {
      const r = rng(19);
      return svg('0 0 500 170', `
        ${speedLines(r, 18, 180, 330, 20, 150)}
        ${soldier(150, 270, 1.9)}${soldier(370, 262, 1.75, { flip: true })}
        <path d="M124,52 q-14,-10 -6,-24 M178,52 q14,-10 6,-24 M346,58 q-14,-10 -6,-24 M398,58 q14,-10 6,-24" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
        ${drop(186, 62, 1.3)}${drop(334, 70, 1.1)}`, 'xMidYMax slice');
    },

    meteorSky(d) {
      const seed = +d.seed || 6, sky = uidOf('sk');
      let ridge = '';
      for (let i = 0; i < 13; i++) ridge += soldier(30 + i * 42, 372 - (i % 3) * 3, .34, { pose: i % 3 ? 'look' : 'stand', flip: i % 2 === 0 });
      return svg('0 0 600 400', `
        <defs><linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14070a"/><stop offset=".6" stop-color="#4a1410"/><stop offset="1" stop-color="#a8401c"/></linearGradient></defs>
        <rect width="600" height="400" fill="url(#${sky})"/>
        ${trail(330, 150, 78, 380)}
        ${rock(330, 150, 78, seed)}
        <g fill="#12080a" opacity=".93"><ellipse cx="150" cy="232" rx="200" ry="18"/><ellipse cx="480" cy="212" rx="170" ry="13"/><ellipse cx="320" cy="250" rx="260" ry="11"/></g>
        <path d="M0,400 L0,370 C90,358 180,374 270,364 C370,352 480,372 600,360 L600,400Z" fill="${INK}"/>
        ${ridge}`, 'xMidYMax slice');
    },

    meteorUnder(d) {
      let arcs = '';
      for (let i = 0; i < 6; i++) arcs += `<path d="M${-10 + i * 6},${118 + i * 14} Q150,${150 + i * 18} ${310 - i * 6},${118 + i * 14}" stroke="${INK}" stroke-width="${f(2.4 - i * .3)}" stroke-dasharray="${8 - i} ${6 + i}" fill="none" opacity="${f(.9 - i * .12)}"/>`;
      return svg('0 0 300 200', `${focus({ seed: 13, n: 90 }).replace(/<\/?svg[^>]*>/g, '')}
        <g transform="translate(0 0)">${rock(150, -110, 200, +d.seed || 12)}</g>
        ${arcs}`, 'xMidYMid slice');
    },

    crowd(d) {
      const r = rng(+d.seed || 15);
      let back = '', mid = '', front = '';
      for (let i = 0; i < 11; i++) back += soldier(10 + i * 28 + r() * 8, 118, .42, { pose: r() > .3 ? 'cheer' : 'stand', fill: '#5a5560' });
      for (let i = 0; i < 7; i++) mid += soldier(14 + i * 46 + r() * 10, 160, .62, { pose: r() > .25 ? 'cheer' : 'stand', fill: '#2c2a32', flip: r() > .5 });
      for (let i = 0; i < 4; i++) front += soldier(30 + i * 84, 236, .96, { pose: 'cheer', flip: i % 2 === 1 });
      let burst = '';
      for (let i = 0; i < 26; i++) {
        const a = -Math.PI * (i / 25);
        burst += `M${f(150 + Math.cos(a) * 60)},${f(60 + Math.sin(a) * 30)} L${f(150 + Math.cos(a) * 170)},${f(60 + Math.sin(a) * 90)} `;
      }
      return svg('0 0 300 200', `<path d="${burst}" stroke="${INK}" stroke-width="1.2" opacity=".5"/>${back}${mid}${front}`, 'xMidYMax slice');
    },

    skyWide(d) {
      const r = rng(+d.seed || 21), sky = uidOf('sw'), rift = uidOf('rift');
      let debris = '';
      for (let i = 0; i < 16; i++) {
        const x = 30 + r() * 400, y = 70 + r() * 200, s = 2.5 + r() * 7, L = s * (7 + r() * 5);
        // tapered streak trailing up-right, then a jagged burning rock
        debris += `<path d="M${f(x - s * .5)},${f(y + s * .3)} L${f(x + L * .55)},${f(y - L * .84)} L${f(x + s * .5)},${f(y - s * .3)}Z" fill="${EMBER}" opacity=".45"/>`;
        let rp = '';
        for (let k = 0; k < 6; k++) {
          const a = k / 6 * TAU + r() * .5, rr = s * (.7 + r() * .5);
          rp += `${k ? 'L' : 'M'}${f(x + Math.cos(a) * rr)},${f(y + Math.sin(a) * rr)} `;
        }
        debris += `<path d="${rp}Z" fill="#1e1416" stroke="#ff8a4a" stroke-width="1"/>`;
      }
      let crowd = '';
      for (let i = 0; i < 30; i++) crowd += soldier(10 + i * 27 + r() * 6, 334 + r() * 4, .24 + r() * .05, { pose: r() > .5 ? 'look' : 'stand', flip: r() > .5 });
      return svg('0 0 800 360', `
        <defs>
          <linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0508"/><stop offset=".55" stop-color="#4a120e"/><stop offset="1" stop-color="#b8461c"/></linearGradient>
          <radialGradient id="${rift}" r="50%"><stop offset="0" stop-color="#ffd27a"/><stop offset=".4" stop-color="${EMBER}" stop-opacity=".8"/><stop offset="1" stop-color="${BLOOD}" stop-opacity="0"/></radialGradient>
        </defs>
        <rect width="800" height="360" fill="url(#${sky})"/>
        <ellipse cx="640" cy="40" rx="250" ry="120" fill="url(#${rift})"/>
        <g fill="#140709"><path d="M0,0 L800,0 L800,20 C700,70 620,40 560,90 C500,40 420,80 330,50 C240,90 120,40 0,70Z"/><ellipse cx="300" cy="140" rx="260" ry="14" opacity=".8"/><ellipse cx="620" cy="190" rx="200" ry="10" opacity=".7"/></g>
        ${debris}
        <path d="M0,360 L0,330 C140,320 260,336 400,326 C540,316 660,334 800,322 L800,360Z" fill="${INK}"/>
        ${crowd}`, 'xMidYMax slice');
    },

    meteorPop(d) {
      const seed = +d.seed || 31;
      return svg('0 0 420 420', `${trail(180, 250, 130, 360)}${rock(180, 250, 130, seed)}`, 'xMidYMid meet');
    },

    rootsPanel(d) {
      const r = rng(+d.seed || 41);
      const g = grow(r, [
        [40, 380, -1.3, 210, 20, 3], [150, 390, -1.62, 250, 26, 3],
        [270, 390, -1.85, 230, 22, 3], [370, 380, -2.15, 190, 18, 3]
      ], { wobble: .55, spread: 1.4 });
      let cracks = '';
      for (let i = 0; i < 8; i++) {
        let x = r() * 400, y = 300 + r() * 20, p = `M${f(x)},${f(y)}`;
        for (let k = 0; k < 5; k++) { x += (r() - .5) * 40; y += 6 + r() * 10; p += ` L${f(x)},${f(y)}`; }
        cracks += `<path d="${p}" stroke="${INK}" stroke-width="2.5" fill="none"/>`;
      }
      return svg('0 0 400 360', `
        <path d="M0,300 L400,300 L400,360 L0,360Z" fill="#cfc9be"/>
        ${cracks}
        ${g.svg}
        ${soldier(118, 92, .34, { pose: 'run', rot: -30 })}${soldier(300, 70, .3, { pose: 'fallen', rot: 40 })}${soldier(214, 132, .3, { pose: 'run', rot: 50, flip: true })}
        <g fill="${INK}">${[0, 1, 2, 3, 4, 5, 6].map(() => `<rect x="${f(r() * 400)}" y="${f(120 + r() * 160)}" width="${f(4 + r() * 8)}" height="${f(4 + r() * 8)}" transform="rotate(${f(r() * 90)})"/>`).join('')}</g>`, 'xMidYMax slice');
    },

    rootsPop(d) {
      const r = rng(+d.seed || 44);
      const g = grow(r, [[410, 420, -2.2, 230, 30, 3], [350, 430, -1.9, 200, 22, 3]], { wobble: .5, spread: 1.2 });
      return svg('0 0 420 420', g.svg, 'xMidYMid meet');
    },

    flowerForest(d) {
      const r = rng(+d.seed || 52);
      const g = grow(r, [
        [50, 320, -1.5, 120, 14, 3], [150, 320, -1.65, 140, 16, 3],
        [260, 320, -1.45, 130, 15, 3], [360, 320, -1.75, 120, 13, 3]
      ], { wobble: .45, spread: 1.5, split: .45 });
      const flowers = g.tips.map(([x, y]) => flower(x, y, .9 + r() * .7, r)).join('');
      return svg('0 0 400 300', `
        <rect width="400" height="300" fill="#ebe7de"/>
        <path d="M0,270 C100,262 300,276 400,266 L400,300 L0,300Z" fill="#c9c2b6"/>
        ${g.svg}${flowers}${pollen(r, 40, 400, 300)}`, 'xMidYMax slice');
    },

    sleepers(d) {
      const r = rng(+d.seed || 58);
      const g = grow(r, [[560, 300, -1.6, 120, 13, 3], [700, 300, -1.45, 110, 12, 3], [460, 300, -1.7, 90, 9, 2]], { wobble: .45, spread: 1.4, split: .4, color: '#3a363e', hi: '#9a9286' });
      const flowers = g.tips.map(([x, y]) => flower(x, y, .8 + r() * .5, r)).join('');
      let bodies = '';
      [[330, 284, 1.1], [470, 290, 1.25, true], [610, 282, 1], [736, 292, 1.2, true], [420, 270, .8]].forEach(([x, y, s, fl]) => {
        bodies += soldier(x, y, s, { pose: 'fallen', flip: !!fl, fill: '#24222a' });
      });
      return svg('0 0 800 300', `
        <path d="M0,250 C200,240 500,262 800,246 L800,300 L0,300Z" fill="#bdb6a9"/>
        ${g.svg}${flowers}${bodies}${pollen(r, 60, 800, 300)}`, 'xMidYMax slice');
    },

    slashPop() {
      let splat = '';
      const r = rng(66);
      for (let i = 0; i < 26; i++) {
        const t = r(), x = 30 + t * 760 + (r() - .5) * 40, y = 190 - t * 150 + (r() - .5) * 50;
        splat += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(1 + r() * 4)}"/>`;
      }
      return svg('0 0 800 220', `
        <path d="M14,206 C180,164 420,110 790,10 L796,20 C470,128 220,184 20,214Z" fill="${BLOOD}"/>
        <path d="M60,196 C260,148 500,90 760,24" stroke="#ff6b7d" stroke-width="2" fill="none" opacity=".7"/>
        <g fill="${BLOOD}">${splat}</g>`, 'none');
    },

    clones(d) {
      const r = rng(+d.seed || 71), glow = uidOf('cg'), sky = uidOf('cs');
      const mini = (x, y, s) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * 100) / 100})">
        <path d="M-40,0 C-38,-50 -30,-70 -14,-76 L-16,-96 C-16,-112 16,-112 16,-96 L14,-76 C30,-70 38,-50 40,0Z"/>
        <path d="M-28,-118 C-12,-100 12,-100 28,-118 C20,-94 -20,-94 -28,-118Z"/>
        <path d="M-9,-97 l7,2 M9,-97 l-7,2" stroke="#e8f3ff" stroke-width="2.4"/></g>`;
      let rows = '';
      for (let i = 0; i < 13; i++) rows += mini(30 + i * 60 + r() * 14, 236, .34);
      for (let i = 0; i < 9; i++) rows += mini(50 + i * 88 + r() * 16, 250, .52);
      for (let i = 0; i < 5; i++) rows += mini(80 + i * 160 + r() * 20, 280, .8);
      return svg('0 0 800 300', `
        <defs>
          <linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05060c"/><stop offset="1" stop-color="#18234a"/></linearGradient>
          <filter id="${glow}" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="6"/></filter>
        </defs>
        <rect width="800" height="300" fill="url(#${sky})"/>
        ${starfield(r, 800, 180, 50)}
        <g class="titan-glow" fill="${SPECTRAL}" filter="url(#${glow})" opacity=".9">${rows}</g>
        <g fill="${SPECTRAL}" fill-opacity=".55" stroke="#cfe2ff" stroke-width="1.2">${rows}</g>
        <path d="M0,300 L0,262 C200,252 600,270 800,256 L800,300Z" fill="${INK}"/>
        ${soldier(700, 324, 2.1, { fill: '#050407', flip: true })}`, 'xMidYMax slice');
    },

    titan(d) {
      const r = rng(+d.seed || 81), tg = uidOf('tg'), glow = uidOf('tgl'), flame = uidOf('tfl');
      const shapes = `
        <path d="M222,70 C262,122 338,122 378,70 C362,140 238,140 222,70Z"/>
        <path d="M252,150 C252,96 348,96 348,150 L356,196 L244,196Z"/>
        <path d="M232,182 L368,182 L396,236 L204,236Z"/>
        <path d="M150,300 C180,246 240,236 300,240 C360,236 420,246 450,300 L470,560 L130,560Z"/>
        <path d="M92,300 C118,248 190,248 216,292 L202,384 C160,396 116,384 88,352Z"/>
        <path d="M508,300 C482,248 410,248 384,292 L398,384 C440,396 484,384 512,352Z"/>
        <path d="M470,330 L530,256 L550,268 L494,346Z"/>
        <path d="M130,330 L88,420 L108,428 L150,346Z"/>`;
      return svg('0 0 800 420', `
        <defs>
          <linearGradient id="${tg}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe2ff"/><stop offset=".45" stop-color="${SPECTRAL}"/><stop offset="1" stop-color="#1b3a8f" stop-opacity=".25"/></linearGradient>
          <filter id="${glow}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>
          <filter id="${flame}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".03 .09" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="8"/></filter>
        </defs>
        ${starfield(r, 800, 260, 80, '#cfe2ff')}
        <path d="M0,350 L90,290 L150,320 L240,250 L330,312 L420,262 L510,318 L600,256 L690,304 L800,270 L800,420 L0,420Z" fill="#1a1a2a"/>
        <g transform="translate(160 6) scale(.8)">
          <g class="titan-glow" fill="${SPECTRAL}" filter="url(#${glow})">${shapes}</g>
          <g filter="url(#${flame})" fill="url(#${tg})" stroke="#dbe9ff" stroke-width="2" fill-opacity=".88">${shapes}</g>
          <path d="M262,150 L338,150 L332,196 L300,214 L268,196Z" fill="#0d1d4f" stroke="#cfe2ff" stroke-width="2"/>
          <path d="M272,164 L294,170 L272,176Z M328,164 L306,170 L328,176Z" fill="#f2f8ff"/>
          <path d="M220,320 L380,320 M212,360 L388,360 M206,400 L394,400 M300,250 L300,520" stroke="#e6f0ff" stroke-width="2" opacity=".5"/>
          <g class="titan-glow"><path d="M530,262 L590,16 L600,20 L548,272Z" fill="#eaf3ff"/><path d="M516,250 L566,276" stroke="#eaf3ff" stroke-width="8" stroke-linecap="round"/></g>
        </g>
        <path d="M0,420 L0,384 L110,344 L200,386 L300,352 L420,394 L530,358 L650,392 L800,360 L800,420Z" fill="${INK}"/>`, 'xMidYMid slice');
    },

    slashArc() {
      const g = uidOf('arc'), bl = uidOf('ab');
      return svg('0 0 600 400', `
        <defs>
          <linearGradient id="${g}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#eaf3ff" stop-opacity="0"/><stop offset=".4" stop-color="#cfe2ff"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
          <filter id="${bl}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="8"/></filter>
        </defs>
        <path d="M20,380 Q160,60 580,20 Q230,110 60,390Z" fill="${SPECTRAL}" filter="url(#${bl})" opacity=".85"/>
        <path d="M20,380 Q160,60 580,20 Q230,110 60,390Z" fill="url(#${g})"/>`, 'xMidYMid meet');
    },

    cutMountain(d) {
      const ca = uidOf('ca'), cb = uidOf('cb'), bl = uidOf('cmb');
      const M = 'M-10,260 L40,170 L80,190 L150,70 L200,20 L250,80 L300,60 L360,150 L410,200 L410,260Z';
      return svg('0 0 400 260', `
        <defs>
          <clipPath id="${ca}"><path d="M-20,-20 L420,-20 L420,184 L-20,84Z"/></clipPath>
          <clipPath id="${cb}"><path d="M-20,84 L420,184 L420,280 L-20,280Z"/></clipPath>
          <filter id="${bl}" x="-10%" y="-200%" width="120%" height="500%"><feGaussianBlur stdDeviation="5"/></filter>
        </defs>
        <g clip-path="url(#${cb})"><path d="${M}" fill="#3a363e" stroke="${INK}" stroke-width="3"/><path d="M150,70 L170,260 M250,80 L230,260 M300,60 L320,260" stroke="${INK}" stroke-width="1.5" opacity=".5"/></g>
        <g clip-path="url(#${ca})" transform="translate(22 -16)"><path d="${M}" fill="#4b4752" stroke="${INK}" stroke-width="3"/><path d="M200,20 L190,140 M250,80 L262,160" stroke="${INK}" stroke-width="1.5" opacity=".5"/></g>
        <path d="M-20,84 L420,184" stroke="${SPECTRAL}" stroke-width="12" filter="url(#${bl})"/>
        <path d="M-20,84 L420,184" stroke="#ffffff" stroke-width="2.5"/>
        <g fill="${INK}">${[[120, 100], [180, 112], [260, 132], [320, 150]].map(([x, y]) => `<path d="M${x},${y} l8,-14 l6,10Z"/>`).join('')}</g>`, 'xMidYMax slice');
    },

    watcher(d) {
      const r = rng(+d.seed || 88), g = uidOf('wg');
      let wind = '';
      for (let i = 0; i < 12; i++) { const y = 30 + r() * 140, x = r() * 200; wind += `M${f(x)},${f(y)} q40,-6 ${f(80 + r() * 60)},0 `; }
      return svg('0 0 400 260', `
        <defs><radialGradient id="${g}" cx="20%" cy="80%" r="60%"><stop offset="0" stop-color="${SPECTRAL}" stop-opacity=".7"/><stop offset="1" stop-color="${SPECTRAL}" stop-opacity="0"/></radialGradient></defs>
        <rect width="400" height="260" fill="url(#${g})"/>
        ${starfield(r, 400, 160, 40)}
        <path d="M0,214 C80,204 140,214 200,208 L200,260 L0,260Z" fill="#141626"/>
        <path d="${wind}" stroke="#cfe2ff" stroke-width="1" fill="none" opacity=".35"/>
        <path d="M250,260 L262,170 L300,150 L350,160 L400,150 L400,260Z" fill="${INK}"/>
        ${soldier(318, 156, .55, { flip: true })}`, 'xMidYMax slice');
    },

    moonNight(d) {
      const r = rng(+d.seed || 101), m = uidOf('mn');
      return svg('0 0 400 300', `
        <defs><radialGradient id="${m}" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#f4efe6"/><stop offset=".7" stop-color="#e3c2bb"/><stop offset="1" stop-color="#b3122a"/></radialGradient></defs>
        ${starfield(r, 400, 220, 70)}
        <circle cx="270" cy="110" r="64" fill="url(#${m})"/>
        <circle cx="270" cy="110" r="90" fill="none" stroke="#b3122a" stroke-opacity=".25" stroke-width="18"/>
        <path d="M0,260 C80,246 160,258 240,250 C310,244 360,256 400,248 L400,300 L0,300Z" fill="${INK}"/>
        ${soldier(80, 252, .3)}${soldier(98, 253, .3, { flip: true })}${soldier(320, 250, .28, { pose: 'look' })}`, 'xMidYMax slice');
    },

    moonRings() {
      const m = uidOf('mr');
      let rays = '';
      for (let i = 0; i < 36; i++) {
        const a = i / 36 * TAU;
        rays += `M${f(200 + Math.cos(a) * 140)},${f(150 + Math.sin(a) * 140)} L${f(200 + Math.cos(a) * 320)},${f(150 + Math.sin(a) * 320)} `;
      }
      const rings = [28, 52, 76, 100, 122].map((rr, i) =>
        `<circle class="ring-draw" style="--i:${i}" cx="200" cy="150" r="${rr}" fill="none" stroke="#2a0006" stroke-width="${i === 4 ? 4 : 3}" pathLength="1000" transform="rotate(-90 200 150)"/>`).join('');
      return svg('0 0 400 300', `
        <defs><radialGradient id="${m}" r="55%"><stop offset="0" stop-color="#ff6a55"/><stop offset=".6" stop-color="${BLOOD}"/><stop offset="1" stop-color="#5a0010"/></radialGradient></defs>
        <path d="${rays}" stroke="#ff4a5a" stroke-width="1.4" opacity=".35"/>
        <circle cx="200" cy="150" r="130" fill="url(#${m})"/>
        ${rings}
        <circle cx="200" cy="150" r="8" fill="#2a0006"/>`, 'xMidYMid slice');
    },

    cocoons(d) {
      const r = rng(+d.seed || 107), moon = uidOf('cm');
      const g = grow(r, [
        [400, 196, -2.95, 210, 20, 3], [400, 196, -.2, 210, 20, 3],
        [400, 186, -2.2, 150, 14, 2], [400, 186, -.95, 150, 14, 2]
      ], { wobble: .3, spread: .8, color: '#120709', hi: '#5a2a2e' });
      let pods = '';
      g.tips.forEach(([x, y]) => {
        if (y < 30 || y > 230 || x < 10 || x > 790) return;
        const len = 14 + r() * 36, py = y + len, h = 24 + r() * 14;
        pods += `<path d="M${f(x)},${f(y)} L${f(x)},${f(py)}" stroke="#120709" stroke-width="2"/>` +
          `<ellipse cx="${f(x)}" cy="${f(py + h / 2)}" rx="${f(h * .32)}" ry="${f(h / 2)}" fill="#d9cfc4" stroke="#120709" stroke-width="2"/>` +
          `<path d="M${f(x - h * .3)},${f(py + h * .3)} q${f(h * .3)},6 ${f(h * .6)},-2 M${f(x - h * .3)},${f(py + h * .55)} q${f(h * .3)},6 ${f(h * .6)},-2 M${f(x - h * .28)},${f(py + h * .8)} q${f(h * .3)},4 ${f(h * .56)},-2" stroke="#120709" stroke-width="1.2" fill="none"/>`;
      });
      return svg('0 0 800 340', `
        <defs><radialGradient id="${moon}" r="50%"><stop offset="0" stop-color="#ff5a4a"/><stop offset="1" stop-color="${BLOOD}"/></radialGradient></defs>
        <circle cx="640" cy="80" r="56" fill="url(#${moon})"/>
        <g fill="none" stroke="#2a0006" stroke-opacity=".5" stroke-width="2"><circle cx="640" cy="80" r="20"/><circle cx="640" cy="80" r="38"/></g>
        <path d="M366,340 C378,290 386,240 392,192 L408,192 C414,240 422,290 434,340Z" fill="#120709"/>
        ${g.svg}${pods}
        <path d="M0,340 L0,318 C200,306 600,322 800,312 L800,340Z" fill="#0a0406"/>`, 'xMidYMid slice');
    }
  };

  function render(scope) {
    scope.querySelectorAll('[data-art]').forEach((el) => {
      const fn = ART[el.dataset.art];
      if (fn) el.innerHTML = fn(el.dataset, el);
    });
  }

  window.MadaraArt = { render, eye };
})();
