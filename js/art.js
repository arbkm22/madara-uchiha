/* Madara Uchiha tribute: artwork and infographics.
   Every illustration and chart is an original SVG generated for this page.
   Elements opt in with data-art="name" plus data-* options. */
(function () {
  'use strict';

  let uid = 0;
  const uidOf = (p) => p + (++uid);
  const f = (n) => Math.round(n * 10) / 10;
  const TAU = Math.PI * 2;
  const rad = (deg) => deg * Math.PI / 180;

  // Text and chart tokens (mirror css/style.css)
  const GOLD = '#e9bd6b', GOLD2 = '#ffdca0', CRIM = '#e23b45', MUTED = '#b8ab9f', LINE = 'rgba(240,222,200,.14)', SURF = '#151118';
  const WOOD = '#199e70';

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

  // SVG text with a surface-colored halo so lines can pass behind it cleanly.
  const label = (x, y, text, { size = 13, anchor = 'middle', fill = MUTED, cls = 'svg-label' } = {}) =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" font-size="${size}" fill="${fill}" class="${cls} halo">${text}</text>`;

  /* ───────────── Mountains (hero) ───────────── */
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
  // An original five-hook pattern for the Eternal Mangekyō.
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

  // Inner content of a medallion, drawn in a 200×200 box.
  function medalBody(type) {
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
    if (type === 'eternal') marks = `<g class="spin spin--slow">${eternalMark(100, 100, 1.6)}</g>`;
    if (type === 'violet') {
      marks = [14, 28, 42, 56].map((rr) => `<circle cx="100" cy="100" r="${rr}" fill="none" stroke="#2e2470" stroke-width="2.2"/>`).join('') +
        `<circle cx="100" cy="100" r="5" fill="#2e2470"/>
         <circle class="ripple" cx="100" cy="100" r="14" fill="none" stroke="#ffffff" stroke-width="1.2"/>
         <circle class="ripple ripple--2" cx="100" cy="100" r="14" fill="none" stroke="#ffffff" stroke-width="1.2"/>`;
    }

    return `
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
  }

  const medal = (d) => svg('0 0 200 200', medalBody(d.type || 'red'), 'xMidYMid meet', 'medal');
  const nestedMedal = (type, x, y, size, color) =>
    `<svg x="${f(x)}" y="${f(y)}" width="${size}" height="${size}" viewBox="0 0 200 200" class="medal" style="color:${color}">${medalBody(type)}</svg>`;

  /* ───────────── Pictograms for the number tiles ───────────── */
  function meteorGlyph(cx, cy, r, op = 1) {
    const tg = uidOf('mt'), bg = uidOf('mb');
    const dx = .74, dy = -.67, px = .67, py = .74, L = r * 4.2;
    const P = (k, m) => `${f(cx + dx * k + px * m)},${f(cy + dy * k + py * m)}`;
    return `<g opacity="${op}">
      <defs>
        <linearGradient id="${tg}" gradientUnits="userSpaceOnUse" x1="${cx}" y1="${cy}" x2="${f(cx + dx * L)}" y2="${f(cy + dy * L)}">
          <stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset=".45" stop-color="#ff8a3d" stop-opacity=".45"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="${bg}" cx="40%" cy="62%" r="70%"><stop offset="0" stop-color="#ffe7b8"/><stop offset=".45" stop-color="#ff9a50"/><stop offset="1" stop-color="#8a2a22"/></radialGradient>
      </defs>
      <path d="M${P(0, r)} L${P(L, r * .18)} L${P(L, -r * .18)} L${P(0, -r)}Z" fill="url(#${tg})"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${bg})"/>
    </g>`;
  }

  const pMeteors = () => svg('0 0 200 100', meteorGlyph(64, 74, 15) + meteorGlyph(132, 52, 22), 'xMidYMid meet');

  function pKage() {
    // Three over two, so the plates stay legible in narrow tiles.
    const k = ['火', '水', '風', '雷', '土'], rot = [-8, 5, -4, 7, -6];
    const at = [[35, 28], [95, 28], [155, 28], [65, 78], [125, 78]];
    return svg('0 0 190 106', k.map((ch, i) => `
      <g transform="translate(${at[i][0]} ${at[i][1]}) rotate(${rot[i]})">
        <rect x="-22" y="-22" width="44" height="44" rx="8" fill="rgba(233,189,107,.08)" stroke="${GOLD}" stroke-opacity=".6" stroke-width="1.5"/>
        <text y="8" text-anchor="middle" font-size="22" fill="${GOLD2}" class="svg-kanji">${ch}</text>
      </g>`).join(''), 'xMidYMid meet');
  }

  const pEyes = () => svg('0 0 210 70',
    nestedMedal('red', 4, 2, 66, CRIM) + nestedMedal('eternal', 72, 2, 66, '#ff8a3d') + nestedMedal('violet', 140, 2, 66, '#b8a2ff'),
    'xMidYMid meet');

  function pTails() {
    const g = uidOf('tg');
    let s = '';
    for (let i = 0; i < 10; i++) {
      const a = rad(-78 + i * (156 / 9));
      const ex = 100 + Math.sin(a) * 84, ey = 94 - Math.cos(a) * 80;
      const cx = 100 + Math.sin(a * .45) * 46, cy = 94 - Math.cos(a * .45) * 70;
      s += `<path d="M100,94 Q${f(cx)},${f(cy)} ${f(ex)},${f(ey)}"/>`;
    }
    return svg('0 0 200 100', `
      <defs><linearGradient id="${g}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${CRIM}"/><stop offset="1" stop-color="${GOLD2}"/></linearGradient></defs>
      <g fill="none" stroke="url(#${g})" stroke-width="4" stroke-linecap="round">${s}</g>
      <circle cx="100" cy="94" r="5" fill="${GOLD2}"/>`, 'xMidYMid meet');
  }

  /* ───────────── Spotlight: one versus five ───────────── */
  function kage() {
    const W = 440, cx = 220, cy = 196;
    const plates = [['火', 'Hokage'], ['水', 'Mizukage'], ['風', 'Kazekage'], ['雷', 'Raikage'], ['土', 'Tsuchikage']];
    const glow = uidOf('kg');
    let lines = '', ps = '', names = '';
    plates.forEach(([ch, name], i) => {
      const deg = 200 + i * 35, a = rad(deg);
      const x = cx + Math.cos(a) * 150, y = cy + Math.sin(a) * 128;
      const rot = (deg - 270) * .3;
      lines += `<path d="M${cx},${cy} L${f(x)},${f(y)}" stroke="${CRIM}" stroke-opacity=".45" stroke-width="1.5"/>`;
      ps += `<g class="kage-plate" style="--i:${i}" transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">
          <rect x="-24" y="-24" width="48" height="48" rx="9" fill="${SURF}" stroke="${MUTED}" stroke-opacity=".55" stroke-width="1.5"/>
          <text y="8" text-anchor="middle" font-size="22" fill="${MUTED}" class="svg-kanji">${ch}</text>
          <path d="M-17,17 L17,-17" stroke="${CRIM}" stroke-width="3" stroke-linecap="round"/>
        </g>`;
      names += label(x, y + 44, name, { size: 12 });
    });
    return svg(`0 0 ${W} 300`, `
      <defs><radialGradient id="${glow}" r="50%"><stop offset="0" stop-color="${CRIM}" stop-opacity=".45"/><stop offset="1" stop-color="${CRIM}" stop-opacity="0"/></radialGradient></defs>
      <circle cx="${cx}" cy="${cy}" r="96" fill="url(#${glow})"/>
      ${lines}${ps}${names}
      ${nestedMedal('red', cx - 40, cy - 40, 80, CRIM)}
      ${label(cx, cy + 66, 'MADARA', { size: 13, fill: GOLD2, cls: 'svg-label svg-label--caps' })}`,
    'xMidYMid meet');
  }

  /* ───────────── Spotlight: two meteors ───────────── */
  function meteors() {
    const r = rng(13);
    let crowd = '';
    for (let x = 34; x <= 406; x += 10) {
      const h = 7 + r() * 3;
      crowd += `<circle cx="${x}" cy="${f(253 - h)}" r="2.6"/><path d="M${x},${f(256 - h)} v${f(h)}" stroke-width="2.6" stroke-linecap="round"/>`;
    }
    return svg('0 0 440 300', `
      <path d="M20,262 H420" stroke="${LINE}" stroke-width="1"/>
      <g fill="${MUTED}" stroke="${MUTED}" opacity=".75">${crowd}</g>
      ${label(220, 288, 'Allied Forces', { size: 12 })}
      <path d="M118,250 Q205,140 292,250" fill="rgba(201,162,106,.1)" stroke="#c9a26a" stroke-width="2"/>
      ${meteorGlyph(205, 170, 26, .5)}
      <path d="M150,148 H176" stroke="${MUTED}" stroke-width="1"/>
      ${label(146, 152, '1st · stopped', { size: 12, anchor: 'end' })}
      ${meteorGlyph(338, 70, 40)}
      <path d="M300,108 L262,144" stroke="${GOLD2}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M262,144 l2,-9 M262,144 l9,-2" stroke="${GOLD2}" stroke-width="1.6" stroke-linecap="round"/>
      ${label(424, 138, '2nd · still falling', { size: 12, anchor: 'end', fill: GOLD2 })}`,
    'xMidYMid meet');
  }

  /* ───────────── Radar: eight stats, all past the limit ───────────── */
  function radar() {
    const C = 220, R = 120;
    const axes = ['Ninjutsu', 'Taijutsu', 'Genjutsu', 'Intelligence', 'Strength', 'Speed', 'Stamina', 'Hand Seals'];
    const over = [1.07, 1.05, 1.08, 1.05, 1.06, 1.05, 1.09, 1.06];
    const pt = (i, k) => { const a = rad(-90 + i * 45); return [C + Math.cos(a) * R * k, C + Math.sin(a) * R * k]; };
    const poly = (k) => axes.map((_, i) => pt(i, typeof k === 'number' ? k : k[i]).map(f).join(',')).join(' ');
    const fillG = uidOf('rf');

    const rings = [.25, .5, .75].map((k) => `<polygon points="${poly(k)}" fill="none" stroke="${LINE}" stroke-width="1"/>`).join('') +
      `<polygon points="${poly(1)}" fill="none" stroke="${GOLD}" stroke-opacity=".55" stroke-width="1.4"/>`;
    const spokes = axes.map((_, i) => { const [x, y] = pt(i, 1); return `<path d="M${C},${C} L${f(x)},${f(y)}" stroke="${LINE}" stroke-width="1"/>`; }).join('');

    const labels = axes.map((name, i) => {
      const a = rad(-90 + i * 45), cos = Math.cos(a), sin = Math.sin(a);
      const [x, y] = pt(i, 1.25);
      const anchor = Math.abs(cos) < .3 ? 'middle' : cos > 0 ? 'start' : 'end';
      const dy = sin > .3 ? 12 : sin < -.3 ? -2 : 5;
      return label(x, y + dy, name, { size: 15 });
    }).join('');

    const verts = axes.map((name, i) => {
      const [x, y] = pt(i, over[i]);
      return `<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="${GOLD2}" stroke="${SURF}" stroke-width="2"/>`;
    }).join('');
    const hits = axes.map((name, i) => {
      const [x, y] = pt(i, over[i]);
      return `<circle class="hit" cx="${f(x)}" cy="${f(y)}" r="18" fill="transparent" tabindex="0" data-tip="${name}: past the maximum"/>`;
    }).join('');

    return svg('0 0 440 440', `
      <defs><radialGradient id="${fillG}" r="55%"><stop offset="0" stop-color="${GOLD}" stop-opacity=".38"/><stop offset="1" stop-color="${CRIM}" stop-opacity=".18"/></radialGradient></defs>
      ${rings}${spokes}
      ${label(C + 8, C - R + 16, 'MAX', { size: 11, anchor: 'start', fill: GOLD, cls: 'svg-label svg-label--caps' })}
      <g class="radar-shape">
        <polygon points="${poly(over)}" fill="url(#${fillG})" stroke="${GOLD2}" stroke-width="2" stroke-linejoin="round"/>
        ${verts}
      </g>
      ${labels}${hits}`, 'xMidYMid meet');
  }

  /* ───────────── Chakra natures ring ───────────── */
  function natures() {
    const C = 220, R = 128;
    const N = [['火', 'Fire'], ['風', 'Wind'], ['雷', 'Lightning'], ['土', 'Earth'], ['水', 'Water'], ['陰', 'Yin'], ['陽', 'Yang'], ['木', 'Wood']];
    const pos = (i, r) => { const a = rad(-90 + i * 45); return [C + Math.cos(a) * r, C + Math.sin(a) * r]; };
    const ring = N.map((_, i) => pos(i, R).map(f).join(',')).join(' ');
    const nodes = N.map(([ch, name], i) => {
      const [x, y] = pos(i, R), [lx, ly] = pos(i, R + 56);
      const wood = name === 'Wood';
      const col = wood ? WOOD : GOLD;
      return `<g class="nat" style="--i:${i}" tabindex="0" data-tip="${name} · ${ch}${wood ? ' (bloodline, from Hashirama\'s cells)' : ''}">
          <circle cx="${f(x)}" cy="${f(y)}" r="31" fill="${SURF}" stroke="${col}" stroke-width="2"/>
          <circle cx="${f(x)}" cy="${f(y)}" r="31" fill="${col}" fill-opacity=".1"/>
          <text x="${f(x)}" y="${f(y + 8)}" text-anchor="middle" font-size="24" fill="${wood ? '#7fd6b0' : GOLD2}" class="svg-kanji">${ch}</text>
          ${label(lx, ly + 5, name, { size: 13 })}
        </g>`;
    }).join('');
    return svg('0 0 440 440', `
      <polygon points="${ring}" fill="none" stroke="${GOLD}" stroke-opacity=".25" stroke-width="1.2"/>
      <circle cx="${C}" cy="${C}" r="64" fill="rgba(233,189,107,.06)" stroke="${GOLD}" stroke-opacity=".35"/>
      <text x="${C}" y="${C + 14}" text-anchor="middle" font-size="56" fill="${GOLD2}" class="svg-num">8</text>
      ${label(C, C + 38, 'of 8', { size: 13 })}
      ${nodes}`, 'xMidYMid meet');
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

  const ART = { ridge, cliff, medal, pMeteors, pKage, pEyes, pTails, kage, meteors, radar, natures, stars, moon };

  function render(scope) {
    (scope || document).querySelectorAll('[data-art]').forEach((el) => {
      const fn = ART[el.dataset.art];
      if (fn) el.innerHTML = fn(el.dataset);
    });
  }

  window.MadaraArt = { render };
})();
