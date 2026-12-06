// Little scenes that play behind a category. The moon sits behind the title; the rest fill the page behind everything,
// faintly, so names stay easy to read. All of them follow the Additional animations switch, and stand still with Reduce motion.
const sceneRand = (min, max) => min + Math.random() * (max - min);
const scenePick = values => values[Math.floor(Math.random() * values.length)];

// Many small pieces that fall, rise or twinkle. `make` sets each piece's look; positions and timings vary per piece.
function scenePieces(box, count, motion, make, speed) {
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'piece ' + motion;
    const duration = sceneRand(...(speed || {fall: [10, 18], rise: [7, 13], twinkle: [3, 7]}[motion]));
    piece.style.cssText = `--x:${sceneRand(0, 100)}%;--y:${sceneRand(0, 100)}%;--d:${duration}s;--dl:${-sceneRand(0, duration)}s;` +
      `--drift:${sceneRand(-60, 60)}px;--spin:${sceneRand(-540, 540)}deg;--o:${sceneRand(.45, 1)}`;
    make(piece, i);
    box.append(piece);
  }
}
const sceneSvg = (inner, viewBox = '0 0 24 24') => `<svg viewBox="${viewBox}" aria-hidden="true">${inner}</svg>`;

// True when Reduce motion is on: scenes then show one still moment.
const sceneStill = () => document.documentElement.dataset.motion === 'reduce' || matchMedia('(prefers-reduced-motion: reduce)').matches;
// Runs `step` (which returns a promise) again and again, each time with a fresh random set-up, until the scene is closed.
function sceneRepeat(box, step) {
  const again = () => { if (box.isConnected) step().then(again, () => {}); };
  again();
}
const sceneWait = ms => new Promise(done => setTimeout(done, ms));
// Light from above: every flat colour in a scene's drawings becomes a soft gradient, a little lighter at the top of each shape and
// darker at its foot, which gives the shapes roundness and weight. The gradients live in one hidden SVG shared by every scene.
const sceneShades = new Set();
let sceneShadeDefs = null;
function sceneShadeId(hex) {
  hex = hex.toLowerCase();
  if (hex.length === 4) hex = '#' + [...hex.slice(1)].map(c => c + c).join('');
  const id = 'shade-' + hex.slice(1);
  if (!sceneShadeDefs || !sceneShadeDefs.isConnected) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    sceneShadeDefs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    svg.append(sceneShadeDefs);
    document.body.append(svg);
    sceneShades.clear();
  }
  if (!sceneShades.has(id)) {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    const lift = v => Math.min(255, Math.round(v * 1.1 + 12)), sink = v => Math.round(v * .76);
    sceneShadeDefs.insertAdjacentHTML('beforeend', `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(${lift(r)},${lift(g)},${lift(b)})"/>` +
      `<stop offset=".45" stop-color="${hex}"/><stop offset="1" stop-color="rgb(${sink(r)},${sink(g)},${sink(b)})"/></linearGradient>`);
    sceneShades.add(id);
  }
  return id;
}
const sceneShade = html => html.replace(/ fill="(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3})"/g, (m, c) => ` fill="url(#${sceneShadeId(c)})"`);
// Adds one element to a scene.
function sceneEl(parent, className, html = '', css = '') {
  const node = document.createElement('span');
  node.className = className;
  if (html) node.innerHTML = html.includes(' fill="#') ? sceneShade(html) : html;
  if (css) node.style.cssText = css;
  parent.append(node);
  return node;
}
// A random spot (in % of the screen) that the page's cards and text leave uncovered, so something placed there can be seen.
function sceneOpenSpot(xRange, yRange, halfWidth = 0) {
  const open = (x, y) => { const hit = document.elementFromPoint(x, y); return !hit || ['HTML', 'BODY', 'MAIN'].includes(hit.tagName) || hit.id === 'generator'; };
  let x, y;
  for (let tries = 0; tries < 40; tries++) {
    x = sceneRand(...xRange); y = sceneRand(...yRange);
    const px = x / 100 * innerWidth, py = y / 100 * innerHeight;
    if (open(px, py) && open(px - halfWidth, py) && open(px + halfWidth, py)) break;
  }
  return [x, y];
}
// The dragon of the village scene, side on and facing left: body with legs, and one wing (drawn twice, near and far).
const DRAGON_BODY = 'M6 40L20 34L27 31L42 21L35 31Q44 35 58 40Q70 43 80 42Q102 37 128 44Q160 51 186 56L197 50L199 61L188 61Q160 61 130 59Q102 66 80 58Q60 52 42 47L25 47L12 44Z' +
  'M112 58Q120 66 127 70L131 74L124 73Q115 68 107 61ZM82 57Q87 64 93 66L95 70L89 69Q82 66 78 59Z';
const DRAGON_WING = 'M86 42Q92 24 102 13L131 1Q128 13 137 22Q125 21 123 30Q113 27 111 37Q104 35 101 44Z';

// A planet as an SVG: a lit sphere with its own surface (bands, continents, cracks, craters...) turning slowly, an atmosphere glow,
// a shadowed night side and, for ringed worlds, rings passing behind and in front.
let scenePlanetCount = 0;
function scenePlanet(kind) {
  const id = 'planet' + (++scenePlanetCount), R = 40;
  const [base, deep, hi, dark, accent] = {
    gas: scenePick([['#e8c08a', '#c98a4e', '#f6e2bc', '#a8643a', '#e8a96a'], ['#9fd3e6', '#5a9fc4', '#e0f4fa', '#3d7aa8', '#7fc0dc']]),
    ringed: scenePick([['#e9d6a2', '#c9a86a', '#f8eed0', '#a5844e', '#dcc08a'], ['#d7b8e8', '#a57cc4', '#f2e6fa', '#7d5aa0', '#c4a0dc']]),
    ice: ['#d8efff', '#a8d4f0', '#ffffff', '#7fb3d9', '#c0e4fa'],
    lava: ['#4a1a12', '#2a0c08', '#7a2a18', '#1a0604', '#ff8a3c'],
    ocean: ['#3a86d0', '#1d4f8a', '#9fd0ff', '#163e6e', '#4f9a48'],
    desert: ['#e8b070', '#c47a3a', '#f6d29a', '#9a5a2a', '#d8925a'],
    rock: ['#b0aaa1', '#7d776f', '#d6d0c7', '#5a554f', '#958f86'],
    alien: scenePick([['#c070e0', '#6a2a8a', '#f4c8ff', '#4a1a6a', '#6ad6a8'], ['#8ad66a', '#2a7a4a', '#e0ffc8', '#1d4a2a', '#e0d040']])
  }[kind];
  const glow = {gas: hi, ringed: hi, ice: '#cfeaff', lava: '#ff6a1f', ocean: '#8ec8ff', desert: '#f6d29a', rock: 'transparent', alien: accent}[kind];
  const r = (a, b) => sceneRand(a, b).toFixed(1);
  let surface = '', clouds = '';
  if (kind === 'gas' || kind === 'ringed') {
    for (let y = -R; y < R; y += sceneRand(4, 9)) surface += `<rect x="${-R}" y="${y.toFixed(1)}" width="${2 * R}" height="${r(2, 6)}" fill="${scenePick([deep, hi, accent, dark])}" opacity="${r(.3, .7)}"/>`;
    if (kind === 'gas') surface += `<ellipse cx="${r(-25, 25)}" cy="${r(-15, 22)}" rx="8" ry="4.5" fill="${dark}" opacity=".7"/><ellipse cx="${r(-25, 25)}" cy="${r(-25, 10)}" rx="4" ry="2.4" fill="${hi}" opacity=".8"/>`;
  } else if (kind === 'ocean') {
    for (let c = 0; c < 4; c++) {
      const cx = sceneRand(-R, R), cy = sceneRand(-28, 28);
      for (let b = 0; b < 5; b++) surface += `<circle cx="${(cx + sceneRand(-9, 9)).toFixed(1)}" cy="${(cy + sceneRand(-7, 7)).toFixed(1)}" r="${r(4, 9)}" fill="${b % 3 ? accent : '#8a7a4a'}"/>`;
    }
    surface += `<ellipse cx="0" cy="${-R + 3}" rx="${R}" ry="6" fill="#f4faff"/><ellipse cx="0" cy="${R - 3}" rx="${R}" ry="5" fill="#f4faff"/>`;
    for (let w = 0; w < 7; w++) clouds += `<ellipse cx="${r(-R, R)}" cy="${r(-30, 30)}" rx="${r(6, 14)}" ry="${r(1.5, 3)}" fill="#fff" opacity=".75"/>`;
  } else if (kind === 'ice') {
    surface += `<ellipse cx="0" cy="${-R + 6}" rx="${R}" ry="12" fill="#fff" opacity=".9"/>`;
    for (let c = 0; c < 9; c++) { let x = sceneRand(-R, R), y = sceneRand(-30, 30), d = `M${x.toFixed(1)} ${y.toFixed(1)}`; for (let s = 0; s < 4; s++) { x += sceneRand(-8, 8); y += sceneRand(-6, 6); d += `L${x.toFixed(1)} ${y.toFixed(1)}`; } surface += `<path d="${d}" fill="none" stroke="${scenePick([deep, dark])}" stroke-width=".8" opacity=".7"/>`; }
  } else if (kind === 'lava') {
    for (let c = 0; c < 10; c++) {
      let x = sceneRand(-R, R), y = sceneRand(-34, 34), d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
      for (let s = 0; s < 4; s++) { x += sceneRand(-9, 9); y += sceneRand(-7, 7); d += `L${x.toFixed(1)} ${y.toFixed(1)}`; }
      surface += `<path d="${d}" fill="none" stroke="${accent}" stroke-width="3.5" opacity=".35"/><path d="${d}" fill="none" stroke="#ffd36b" stroke-width="1.1"/>`;
    }
  } else if (kind === 'desert') {
    for (let p = 0; p < 9; p++) surface += `<ellipse cx="${r(-R, R)}" cy="${r(-32, 32)}" rx="${r(5, 14)}" ry="${r(2, 5)}" fill="${scenePick([deep, dark, hi])}" opacity="${r(.25, .5)}"/>`;
  } else if (kind === 'rock') {
    for (let p = 0; p < 11; p++) { const rr = r(2, 7); surface += `<circle cx="${r(-R, R)}" cy="${r(-32, 32)}" r="${rr}" fill="${dark}" opacity=".35" stroke="${hi}" stroke-width=".8" stroke-opacity=".4"/>`; }
  } else if (kind === 'alien') {
    for (let p = 0; p < 6; p++) surface += `<path d="M${-R} ${r(-30, 30)}C${r(-20, 0)} ${r(-35, 35)} ${r(0, 20)} ${r(-35, 35)} ${R} ${r(-30, 30)}" fill="none" stroke="${scenePick([accent, hi, dark])}" stroke-width="${r(2, 5)}" opacity=".55"/>`;
  }
  const twice = svg => svg ? svg + `<g transform="translate(${2 * R} 0)">${svg}</g>` : '';
  const rings = kind === 'ringed' ? `<ellipse rx="64" ry="14.5" fill="none" stroke="${deep}" stroke-width="2" opacity=".6"/><ellipse rx="58" ry="13" fill="none" stroke="${hi}" stroke-width="3.2" opacity=".85"/><ellipse rx="51" ry="11.4" fill="none" stroke="${base}" stroke-width="4" opacity=".6"/>` : '';
  const ring = half => rings && `<g transform="rotate(-16)"><g clip-path="url(#${id}${half})">${rings}</g></g>`;
  return `<svg viewBox="-70 -70 140 140" aria-hidden="true"><defs>
    <clipPath id="${id}c"><circle r="${R}"/></clipPath><clipPath id="${id}back"><rect x="-70" y="-30" width="140" height="30"/></clipPath><clipPath id="${id}front"><rect x="-70" y="0" width="140" height="30"/></clipPath>
    <radialGradient id="${id}b" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="${hi}"/><stop offset=".55" stop-color="${base}"/><stop offset="1" stop-color="${deep}"/></radialGradient>
    <radialGradient id="${id}s" cx=".3" cy=".28" r=".9"><stop offset=".42" stop-color="#000" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity=".9"/></radialGradient>
    <radialGradient id="${id}a"><stop offset=".8" stop-color="${glow}" stop-opacity="0"/><stop offset=".88" stop-color="${glow}" stop-opacity=".45"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient></defs>
    ${ring('back')}<circle r="${R * 1.16}" fill="url(#${id}a)"/>
    <g clip-path="url(#${id}c)"><circle r="${R}" fill="url(#${id}b)"/><g class="turn" style="--t:${r(40, 80)}s">${twice(surface)}</g><g class="turn" style="--t:${r(22, 36)}s">${twice(clouds)}</g><circle r="${R}" fill="url(#${id}s)"/></g>
    ${ring('front')}</svg>`;
}
// A black hole: a dark core ringed with light, its glowing disk turning, the far side of the disk bent up over the top.
function sceneBlackHole() {
  return '<span class="bh"><span class="bh-glow"></span><span class="bh-disk"><i></i></span><span class="bh-lens"></span><span class="bh-core"></span><span class="bh-disk front"><i></i></span></span>';
}

const categoryScenes = {
  // A full moon behind the title, hidden by cloud until the cloud parts, leaving one cloud across its lower edge.
  moon(box) {
    box.classList.add('scene-corner');
    box.innerHTML = `<svg viewBox="0 0 200 170" aria-hidden="true">
      <defs>
        <radialGradient id="moonGlow"><stop offset=".45" stop-color="var(--moon-glow)" stop-opacity=".6"/><stop offset="1" stop-color="var(--moon-glow)" stop-opacity="0"/></radialGradient>
        <radialGradient id="moonFace" cx=".42" cy=".38"><stop offset="0" stop-color="#fffaf0"/><stop offset=".7" stop-color="#efe2c4"/><stop offset="1" stop-color="#d4c29a"/></radialGradient>
      </defs>
      <circle class="glow" cx="100" cy="76" r="74" fill="url(#moonGlow)"/>
      <g class="moon">
        <circle cx="100" cy="76" r="46" fill="url(#moonFace)" stroke="var(--moon-rim)" stroke-width="2"/>
        <g fill="#bfa97c" opacity=".5"><circle cx="84" cy="62" r="9"/><circle cx="116" cy="84" r="12"/><circle cx="96" cy="98" r="5"/><circle cx="118" cy="58" r="4"/><circle cx="78" cy="88" r="6"/></g>
      </g>
      <g class="cloud cloud-left"><path d="M10 82c0-12 10-20 22-18 4-12 18-18 30-12 6-10 22-12 32-2 12-4 26 4 26 18 10 2 16 10 14 20H12c-4-2-4-4-2-6z"/></g>
      <g class="cloud cloud-right"><path d="M84 66c2-12 16-18 28-12 6-10 22-10 30 0 12-2 24 6 24 18 10 2 16 12 12 20H86c-6-2-8-6-6-10-4-6-2-14 4-16z"/></g>
      <g class="cloud cloud-top"><path d="M46 46c0-12 12-20 24-16 6-12 22-16 34-8 8-8 24-8 32 2 12-2 24 6 22 18 8 2 12 10 8 16H48c-6-2-6-8-2-12z"/></g>
      <g class="cloud cloud-front"><path d="M40 120c0-10 10-16 20-14 4-10 18-14 28-6 6-8 22-8 30 0 10-4 22 2 24 12 10 0 16 8 14 16H42c-4-2-4-6-2-8z"/></g>
    </svg>`;
    const reduce = document.documentElement.dataset.motion === 'reduce' || matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [left, right, top, front] = ['left', 'right', 'top', 'front'].map(name => box.querySelector('.cloud-' + name));
    const glow = box.querySelector('.glow');
    if (reduce) {
      left.style.opacity = right.style.opacity = top.style.opacity = '0';
      front.style.cssText = 'transform:translate(0,4px)';
      return;
    }
    const timing = {duration: 3200, delay: 500, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'both'};
    glow.animate([{opacity: .25}, {opacity: .25, offset: .3}, {opacity: 1}], timing);
    left.animate([{transform: 'translate(22px,0)', opacity: .95}, {transform: 'translate(-120px,-6px)', opacity: 0}], timing);
    right.animate([{transform: 'translate(-20px,10px)', opacity: .95}, {transform: 'translate(120px,-8px)', opacity: 0}], timing);
    top.animate([{transform: 'translate(0,6px)', opacity: .95}, {transform: 'translate(10px,-70px)', opacity: 0}], timing);
    front.animate([{transform: 'translate(0,-40px)', opacity: .95}, {transform: 'translate(0,4px)', opacity: .95}], {...timing, duration: 3600});
    setTimeout(() => {
      if (!box.isConnected) return;
      front.animate([{transform: 'translate(0,4px)'}, {transform: 'translate(8px,4px)'}, {transform: 'translate(0,4px)'}], {duration: 9000, iterations: Infinity, easing: 'ease-in-out'});
    }, 4200);
  },

  // Blood seeps along the top edge. Here and there a bead of it gathers, swells and lets go as a single droplet, then another forms elsewhere.
  blood(box) {
    let edge = 'M0 0H400V10';
    for (let x = 400; x > 0; x -= 20) edge += `Q${x - 10} ${sceneRand(12, 22)} ${x - 20} ${sceneRand(8, 14)}`;
    box.insertAdjacentHTML('beforeend', `<svg class="blood-edge" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true"><path d="${edge}Z"/></svg>`);
    const still = sceneStill();
    for (let i = 0; i < 12; i++) {
      const drip = sceneEl(box, 'drip', `<i class="stem"></i><i class="drop">${sceneSvg('<path d="M5 0C5 0 0 7.5 0 10a5 5 0 0 0 10 0C10 7.5 5 0 5 0Z"/><ellipse class="shine" cx="3.4" cy="10" rx="1" ry="1.8"/>', '0 0 10 15')}</i>`);
      const [stem, drop] = drip.children;
      const place = () => { drip.style.left = sceneRand(2, 98) + '%'; drip.style.setProperty('--w', sceneRand(4, 7.5) + 'px'); };
      place();
      if (still) { stem.style.height = sceneRand(4, 20) + 'px'; if (Math.random() < .5) drop.style.transform = `translateY(${sceneRand(10, 75).toFixed(0)}vh)`; continue; }
      let wait = sceneRand(0, 5000);
      sceneRepeat(box, async () => {
        [stem, drop].forEach(node => node.getAnimations().forEach(a => a.cancel()));
        place();
        const hang = sceneRand(4, 22), form = sceneRand(700, 1500);
        stem.animate([{height: '0px'}, {height: hang + 'px'}], {duration: form, delay: wait, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both'});
        await drop.animate([{transform: 'scale(.25)'}, {transform: 'scale(1)'}], {duration: form, delay: wait, easing: 'cubic-bezier(.3,.6,.4,1)', fill: 'both'}).finished;
        // It lets go: the droplet falls on its own, stretching a little, and the drip draws back to the edge.
        stem.animate([{transform: 'scaleY(1)'}, {transform: 'scaleY(0)'}], {duration: 450, easing: 'ease-in', fill: 'forwards'});
        await drop.animate([{transform: 'translateY(0) scale(1)'}, {transform: 'translateY(5px) scale(.94, 1.12)', offset: .08}, {transform: 'translateY(110vh) scale(.85, 1.3)'}],
          {duration: sceneRand(1100, 1800), easing: 'cubic-bezier(.5,0,.9,.55)', fill: 'forwards'}).finished;
        wait = sceneRand(300, 3000);
      });
    }
  },

  // A great dwarven door carved into the rock behind the page. Its frame runs up both sides and peaks above the title, and the
  // runes carved along it light up in a wave from the floor to the keystone. Gems glint in the pillars, and light shows at the seam.
  runes(box) {
    const still = sceneStill();
    const glyphs = ['M12 3v18M12 8l5-4M12 13l5-4', 'M8 3v18M8 6l8 6-8 6', 'M12 3v18M7 8l10 8M17 8 7 16', 'M8 3v18M16 3v18M8 9l8 6',
      'M12 3l6 9-6 9-6-9z', 'M6 3v18M18 3v18M6 3l12 18M18 3 6 21', 'M12 21V3M7 8l5-5 5 5', 'M8 3v18M8 3l8 5-8 5', 'M16 3 8 12l8 9', 'M7 3v18M7 12l10-9M7 12l10 9'];
    const W = document.documentElement.clientWidth || innerWidth, H = innerHeight;
    // The clear space beside the page's cards, where the frame and its runes can be seen.
    const pad = Math.min(40, Math.max(18, W * .05)), gap = Math.max(pad, (W - 704) / 2 + pad);
    const outer = Math.max(2, gap * .15), inner = gap - 2, band = inner - outer, c = (outer + inner) / 2;
    const size = Math.max(9, Math.min(band * .72, 24)), mid = W / 2, spring = H * .2, peak = Math.max(band / 2 + 2, H * .012);
    const frame = `M${c} ${H + 10}V${spring}L${mid} ${peak}L${W - c} ${spring}V${H + 10}`;
    // Runes every so often along the frame, counted from the floor up so the light can climb both sides together.
    const step = size * 1.45, diagonal = Math.hypot(mid - c, spring - peak), tilt = Math.atan2(peak - spring, mid - c) * 180 / Math.PI;
    const runes = [];
    for (let along = size; along < (H - spring) + diagonal - size * 1.6; along += step) {
      const onSide = along < H - spring, d = along - (H - spring);
      const x = onSide ? c : c + (mid - c) * d / diagonal, y = onSide ? H - along : spring + (peak - spring) * d / diagonal;
      runes.push([x, y, onSide ? 0 : tilt + 90]);
    }
    const wave = .16, cycle = runes.length * wave + 2.4;
    const glyph = (x, y, turn, scale, i, extra = '') => `<g class="door-rune${extra}" style="--dl:${(i * wave).toFixed(2)}s;--cycle:${cycle.toFixed(2)}s" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn.toFixed(1)}) scale(${scale.toFixed(3)}) translate(-12 -12)"><path d="${scenePick(glyphs)}"/></g>`;
    let carved = '';
    runes.forEach(([x, y, turn], i) => { carved += glyph(x, y, turn, size / 24, i) + glyph(W - x, y, -turn, size / 24, i); });
    carved += glyph(mid, peak + band * 1.1, 0, size * 1.5 / 24, runes.length, ' keystone');
    // Iron straps across the door, studded with rivets, and a carved emblem at its heart.
    let straps = '';
    for (const share of [.42, .66, .88]) {
      const y = H * share;
      straps += `<rect class="strap" x="${inner + 4}" y="${y - 5}" width="${W - 2 * inner - 8}" height="10"/>`;
      for (let rx = inner + 14; rx < W - inner - 10; rx += 26) straps += `<circle class="rivet" cx="${rx}" cy="${y}" r="1.8"/>`;
    }
    const em = Math.min(W * .28, 150), ey = H * .54;
    const diamond = r => `M${mid} ${ey - r}L${mid + r * .8} ${ey}L${mid} ${ey + r}L${mid - r * .8} ${ey}Z`;
    const capital = side => { const x0 = side ? W - inner - 3 : outer - 3, w = band + 6; return `<rect class="capital" x="${x0}" y="${spring - size * .4}" width="${w}" height="${size * .8}"/><rect class="capital" x="${x0 - 2}" y="${H - size * 1.2}" width="${w + 4}" height="${size * 1.4}"/>`; };
    sceneEl(box, 'door', `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><defs>
      <filter id="runeGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6" result="soft"/><feMerge><feMergeNode in="soft"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <path class="door-face" d="M${inner} ${H + 10}V${spring + band * .3}L${mid} ${peak + band * 1.2}L${W - inner} ${spring + band * .3}V${H + 10}Z"/>
      ${straps}<path class="emblem" d="${diamond(em)}${diamond(em * .72)}${diamond(em * .44)}M${mid} ${ey - em}V${ey + em}M${mid - em * .8} ${ey}H${mid + em * .8}"/>
      <path class="seam" d="M${mid} ${peak + band * 1.9}V${H + 10}"/>
      <path class="frame-edge" d="${frame}" stroke-width="${band + 3}"/><path class="frame-band" d="${frame}" stroke-width="${Math.max(1, band - 3)}"/>
      ${capital(0)}${capital(1)}<g class="carved" filter="url(#runeGlow)">${carved}</g></svg>`);
    // Gems set in the capitals and the bases of the pillars, and either side of the keystone.
    const gems = [[c, spring], [W - c, spring], [c, H - size * .5], [W - c, H - size * .5], [mid - size * 1.6, peak + band * 1.1], [mid + size * 1.6, peak + band * 1.1]];
    for (const [gx, gy] of gems) {
      const gem = sceneEl(box, 'piece twinkle glint ' + scenePick(['gold', 'sapphire', 'ruby']), sceneSvg('<path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"/>'));
      gem.style.cssText = `--x:${gx}px;--y:${gy}px;--d:${sceneRand(2.5, 5).toFixed(1)}s;--dl:${-sceneRand(0, 4).toFixed(1)}s;--o:1`;
    }
    if (still) box.classList.add('lit');
  },

  // Hell: flames licking up from below, a summoning circle smouldering behind the names, eyes opening in the dark,
  // embers and ash rising, and the edges of the screen throbbing like a heartbeat.
  hellfire(box) {
    const still = sceneStill();
    sceneEl(box, 'heartbeat');
    const star = [0, 1, 2, 3, 4].map(k => { const a = -Math.PI / 2 + k * 4 * Math.PI / 5; return `${(50 + Math.cos(a) * 40).toFixed(2)} ${(50 + Math.sin(a) * 40).toFixed(2)}`; });
    let ring = '';
    for (let k = 0; k < 24; k++) {
      const a = k / 24 * Math.PI * 2, at = r => `${(50 + Math.cos(a) * r).toFixed(2)} ${(50 + Math.sin(a) * r).toFixed(2)}`;
      ring += k % 2 ? `<circle cx="${at(44.5).split(' ')[0]}" cy="${at(44.5).split(' ')[1]}" r=".8"/>` : `<path d="M${at(42.5)}L${at(46.5)}"/>`;
    }
    sceneEl(box, 'summoning', sceneSvg(`<circle cx="50" cy="50" r="48"/><circle cx="50" cy="50" r="41"/><path d="M${star.join('L')}Z"/>${ring}`, '0 0 100 100'));
    scenePieces(box, 22, 'rise', piece => piece.classList.add('ember', scenePick(['h1', 'h2', 'h3'])), [6, 11]);
    scenePieces(box, 10, 'rise', piece => piece.classList.add('ash'), [9, 15]);
    const flame = (x, w, tip) => `<path style="--d:${sceneRand(.7, 1.6).toFixed(2)}s;--dl:${-sceneRand(0, 2).toFixed(2)}s" d="M${x - w / 2} 100C${x - w / 2} ${tip + (100 - tip) * .45} ${x - w * .3} ${tip + 10} ${x + w * .1} ${tip}C${x + w * .05} ${tip + 18} ${x + w / 2} ${tip + (100 - tip) * .5} ${x + w / 2} 100Z"/>`;
    let back = '', front = '';
    for (let x = -4; x < 106; x += sceneRand(5, 8)) back += flame(x, sceneRand(9, 14), sceneRand(5, 40));
    for (let x = -2; x < 104; x += sceneRand(6, 10)) front += flame(x, sceneRand(6, 10), sceneRand(40, 72));
    sceneEl(box, 'flames', sceneSvg(`<defs>
      <linearGradient id="hellBack" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8b0a14"/><stop offset=".55" stop-color="#d0202c" stop-opacity=".85"/><stop offset="1" stop-color="#ff3b30" stop-opacity="0"/></linearGradient>
      <linearGradient id="hellFront" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd36b"/><stop offset=".4" stop-color="#ff6a1f"/><stop offset="1" stop-color="#ff2a1a" stop-opacity="0"/></linearGradient>
      </defs><g fill="url(#hellBack)">${back}</g><g fill="url(#hellFront)">${front}</g>`, '0 0 100 100'));
    box.querySelector('.flames svg').setAttribute('preserveAspectRatio', 'none');
    // Pairs of eyes open somewhere in the dark, blink, close, and open again somewhere else.
    for (let i = 0; i < 3; i++) {
      const eyes = sceneEl(box, 'eyes', sceneSvg('<path class="eye" d="M2 9Q9 3 16 11Q8 15 2 9Z"/><path class="eye" d="M36 9Q29 3 22 11Q30 15 36 9Z"/>' +
        '<ellipse class="pupil" cx="9.6" cy="10" rx=".9" ry="2.7"/><ellipse class="pupil" cx="28.4" cy="10" rx=".9" ry="2.7"/>', '0 0 38 18'));
      const place = () => {
        const width = sceneRand(46, 80), [x, y] = sceneOpenSpot([4, 96], [8, 94], width / 2);
        eyes.style.cssText += `;left:${x}%;top:${y}%;width:${width}px`;
      };
      if (still) { requestAnimationFrame(place); eyes.style.opacity = i ? 0 : 1; continue; }
      let wait = sceneRand(400, 4000);
      sceneRepeat(box, async () => {
        await sceneWait(wait);
        place();
        const open = {opacity: 1, transform: 'scaleY(1)'}, shut = {opacity: 1, transform: 'scaleY(.08)'};
        await eyes.animate([{opacity: 0, transform: 'scaleY(0)'}, {...open, offset: .07}, {...open, offset: .42}, {...shut, offset: .46}, {...open, offset: .5},
          {...open, offset: .93}, {opacity: 0, transform: 'scaleY(0)'}], {duration: sceneRand(3500, 6500), fill: 'both'}).finished;
        wait = sceneRand(800, 4500);
      });
    }
  },

  // A village along the bottom of the screen. Now and then a dragon swoops down over it, sets the roofs alight with its breath
  // and flies off; the fires burn out, and the village is rebuilt before the dragon comes back.
  dragonfire(box) {
    const still = sceneStill();
    // The village and the dragon sit above the page, on their own layer; the page leaves room at the bottom so every name can be scrolled clear of the village.
    const over = document.createElement('div');
    over.className = 'category-scene scene-over scene-village';
    over.setAttribute('aria-hidden', 'true');
    box.after(over);
    const W = document.documentElement.clientWidth || innerWidth, H = Math.min(innerHeight * .16, 130), k = H / 130, ground = H * .8;
    const flame = (x, base, w, h) => `<path style="--d:${sceneRand(.5, 1.1).toFixed(2)}s;--dl:${-sceneRand(0, 1).toFixed(2)}s" d="M${x - w / 2} ${base}C${x - w / 2} ${base - h * .55} ${x - w * .3} ${base - h * .8} ${x + w * .1} ${base - h}C${x + w * .05} ${base - h * .75} ${x + w / 2} ${base - h * .5} ${x + w / 2} ${base}Z"/>`;
    const houses = [];
    let trees = '', buildings = '', x = sceneRand(-8, 4), tower = false;
    while (x < W + 10) {
      if (Math.random() < .18) { const r = sceneRand(7, 11) * k; trees += `<rect x="${x + 7 * k}" y="${ground - 10 * k}" width="${2.4 * k}" height="${10 * k}"/><circle cx="${x + 8 * k}" cy="${ground - 10 * k - r * .8}" r="${r}"/>`; x += 18 * k; continue; }
      const isTower = !tower && x > W * .3 && Math.random() < .25;
      tower ||= isTower;
      const w = (isTower ? 18 : sceneRand(24, 36)) * k, wall = (isTower ? sceneRand(40, 48) : sceneRand(13, 21)) * k, roof = (isTower ? 24 : sceneRand(9, 15)) * k;
      const top = ground - wall, cx = x + w / 2;
      let parts = `<rect class="wall" x="${x}" y="${top}" width="${w}" height="${wall + 2}"/>`;
      if (!isTower && Math.random() < .6) parts += `<rect class="roof" x="${x + w * .66}" y="${top - roof * .9}" width="${4 * k}" height="${roof * .8}"/>`;
      parts += `<path class="roof" d="M${x - 2 * k} ${top + 1}L${cx} ${top - roof}L${x + w + 2 * k} ${top + 1}Z"/>`;
      parts += isTower ? `<rect class="window" x="${cx - 2 * k}" y="${top + 8 * k}" width="${4 * k}" height="${7 * k}" rx="${2 * k}"/>`
        : `<rect class="window" x="${x + w * .18}" y="${top + wall * .3}" width="${4.5 * k}" height="${4.5 * k}"/><rect class="door" x="${x + w * .58}" y="${ground - 9 * k}" width="${5.5 * k}" height="${9 * k}"/>`;
      const fire = flame(cx - w * .28, top - roof * .25, w * .45, roof * 1.6) + flame(cx, top - roof * .7, w * .5, roof * 2.2) + flame(cx + w * .3, top - roof * .2, w * .42, roof * 1.5);
      buildings += `<g class="house"><g class="body" data-sprite>${parts}</g><g class="fire" data-sprite><ellipse class="burn-glow" cx="${cx}" cy="${top - roof * .4}" rx="${w * .9}" ry="${roof * 1.6}"/>${fire}</g></g>`;
      houses.push({cx, top: top - roof});
      x += w + sceneRand(4, 14) * k;
    }
    let hill = `M0 ${ground}`;
    for (let gx = 0; gx < W; gx += 60) hill += `Q${gx + 30} ${ground - sceneRand(-3, 5) * k} ${gx + 60} ${ground + sceneRand(-2, 2) * k}`;
    const village = sceneEl(over, 'village', `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><defs>
      <linearGradient id="villageFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--page-bg)" stop-opacity="0"/><stop offset=".5" style="stop-color:var(--page-bg)" stop-opacity=".92"/><stop offset="1" style="stop-color:var(--page-bg)"/></linearGradient>
      <linearGradient id="villageFlame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd36b"/><stop offset=".45" stop-color="#ff6a1f"/><stop offset="1" stop-color="#d0202c" stop-opacity="0"/></linearGradient>
      <radialGradient id="villageGlow"><stop offset="0" stop-color="#ff8a3c" stop-opacity=".55"/><stop offset="1" stop-color="#ff8a3c" stop-opacity="0"/></radialGradient>
      </defs><rect width="${W}" height="${H}" fill="url(#villageFade)"/><g class="trees">${trees}</g><path class="ground" d="${hill}V${H}H0Z"/>${buildings}</svg>`);
    const houseEls = [...village.querySelectorAll('.house')], bodies = houseEls.map(house => house.querySelector('.body'));
    if (still) {
      // One still moment: a few roofs burning.
      for (const house of houseEls) if (Math.random() < .35) house.classList.add('burning');
      return;
    }
    const D = sceneRand(6000, 7000), dw = Math.min(W * .34, 150), dh = dw * .4;
    const dragon = sceneEl(over, 'dragon', sceneSvg(`<path class="far-wing" d="${DRAGON_WING}"/><path d="${DRAGON_BODY}"/><g class="near-wing"><path d="${DRAGON_WING}"/></g>
      <g class="breath" data-sprite><path d="M8 44Q-22 62 -62 112Q-44 122 -24 116Q-10 84 12 47Z" fill="url(#breathFire)"/><path d="M8 45Q-12 62 -36 98Q-28 102 -20 99Q-8 76 11 47Z" fill="#ffe08a"/></g>
      <defs><linearGradient id="breathFire" x1="0" y1="0" x2="-.6" y2="1"><stop offset="0" stop-color="#ffd36b"/><stop offset=".5" stop-color="#ff5a1f"/><stop offset="1" stop-color="#c21d2e" stop-opacity="0"/></linearGradient></defs>`, '0 0 200 80'));
    dragon.style.width = dw + 'px';
    const away = `translate(${W + 400}px, 0)`;
    dragon.style.transform = away;   // out of sight until it flies
    const breath = dragon.querySelector('.breath');
    const roofs = innerHeight - H + Math.min(...houses.map(h => h.top));
    const lowY = Math.max(innerHeight * .3, roofs - dh * .55 - 60 * k);
    const at = (fx, fy, turn) => `translate(${fx}px, ${fy}px) rotate(${turn}deg)`;
    const puff = (cx, top, delay) => {
      const smoke = sceneEl(over, 'village-smoke', '', `left:${cx}px;bottom:${H - top}px`);
      return smoke.animate([{transform: 'translate(-50%,0) scale(.4)', opacity: 0}, {opacity: .55, offset: .2}, {transform: `translate(calc(-50% + ${sceneRand(-20, 30)}px), -${sceneRand(14, 26)}vh) scale(2.6)`, opacity: 0}],
        {duration: sceneRand(3000, 4500), delay, easing: 'ease-out', fill: 'both'}).finished.then(() => smoke.remove());
    };
    let wait = sceneRand(800, 2000);
    sceneRepeat(box, async () => {
      await sceneWait(wait);
      if (!over.isConnected) return;
      // The dragon swoops in from off the right, skims the roofs breathing fire, then rises gently out of its dive and flies off to the left.
      dragon.animate([
        {transform: at(W + 40, innerHeight * .08, -24), easing: 'cubic-bezier(.35,0,.6,1)'},
        {transform: at(W * .62, lowY, -6), offset: .3},
        {transform: at(W * .12, lowY + 6, -2), offset: .62, easing: 'cubic-bezier(.35,0,.65,1)'},
        {transform: at(-W * .2, lowY - innerHeight * .07, 9), offset: .84},
        {transform: at(-dw - 60, lowY - innerHeight * .15, 14)}], {duration: D, fill: 'both'});
      breath.animate([{transform: 'scale(0)', opacity: 0}, {transform: 'scale(1)', opacity: 1, offset: .08}, {transform: 'scale(1.05)', opacity: 1, offset: .9}, {transform: 'scale(0)', opacity: 0}],
        {duration: D * .38, delay: D * .24, fill: 'both'});
      // Each roof catches as the breath reaches it, burns for a while and goes out, leaving the house charred.
      const burns = houses.map(({cx, top}, i) => {
        const reach = Math.min(.64, Math.max(.26, .3 + (W * .62 - (cx + 35 * k)) / (W * .5) * .32));
        const lit = D * reach, burn = sceneRand(6000, 9000), house = houseEls[i], body = bodies[i];
        const smoke = [0, 1, 2, 3, 4].map(n => puff(cx, top, lit + 400 + n * 1100));
        body.animate([{filter: 'brightness(1)'}, {filter: 'brightness(.3)'}], {duration: burn * .5, delay: lit, fill: 'both'});
        return Promise.all([...smoke, house.querySelector('.fire').animate([{opacity: 0}, {opacity: 1, offset: .04}, {opacity: 1, offset: .75}, {opacity: 0}], {duration: burn, delay: lit, fill: 'both'}).finished]);
      });
      await Promise.all(burns);
      // Rebuilt.
      await Promise.all(bodies.map(body => body.animate([{filter: 'brightness(.3)', opacity: 1}, {filter: 'brightness(.3)', opacity: 0, offset: .4}, {filter: 'brightness(1)', opacity: 0, offset: .5}, {filter: 'brightness(1)', opacity: 1}], {duration: 2400, fill: 'forwards'}).finished));
      bodies.forEach(body => body.getAnimations().forEach(a => a.cancel()));
      houseEls.forEach(house => house.querySelector('.fire').getAnimations().forEach(a => a.cancel()));
      dragon.getAnimations().concat(breath.getAnimations()).forEach(a => a.cancel());
      dragon.style.transform = away;
      wait = sceneRand(2500, 5000);
    });
  },

  // A great elven tree at the left edge, only partly in view: dark, gnarled limbs spreading wide across the top of the screen through a
  // canopy of thousands of small leaves. Back leaves, limbs and front leaves are separate layers that sway a little differently in the wind,
  // and leaves come away and drift off to the right. High elves get a golden tree; elves get a green one.
  elftree(box, colours = 'gold') {
    const still = sceneStill(), dark = document.documentElement.dataset.theme !== 'light';
    box.classList.add('scene-elftree');
    const W = document.documentElement.clientWidth || innerWidth, H = innerHeight, k = Math.min(W, H * .6) / 390;
    const palettes = {
      gold: {back: ['#4a3410', '#5e4214', '#6e4d16', '#7d5a1a', '#57401a'], front: ['#a87a22', '#c9962b', '#b8952e', '#8f6d20', '#d9aa3a', '#7a6a28'], light: ['#e0b545', '#f2d06b', '#ffe08a', '#e8c35a'], fall: ['#d9aa3a', '#f2d06b', '#b8862a']},
      green: {back: ['#1c3319', '#24401f', '#2c4a24', '#1f3a1c', '#33502a'], front: ['#3f7a32', '#4f8a3a', '#5c9a40', '#356b2c', '#6aa848', '#4a7030'], light: ['#8cc152', '#a5cf6a', '#c8e68a', '#7fb550'], fall: ['#6aa848', '#a5cf6a', '#c9b44a']}
    }[colours];
    const wood = dark ? {bark: '#2b1e15', rim: '#4d3726'} : {bark: '#33241a', rim: '#5a4231'};
    const pick = list => list[Math.floor(Math.random() * list.length)];
    // The tree's limbs: a trunk up the left edge, then limbs that fork again and again, spreading wide and mostly sideways.
    const fork = [W * .06, H * .44], limbs = [], tips = [];
    const grow = (x, y, angle, length, width, depth) => {
      const points = [[x, y]];
      for (let s = 0; s < 4; s++) {
        angle += sceneRand(-.3, .3);
        // Keep the crown across the top of the screen: level off below the top edge, climb when too low, turn back in from the sides.
        const toward = (target, most) => { const d = Math.atan2(Math.sin(target - angle), Math.cos(target - angle)); angle += Math.max(-most, Math.min(most, d)); };
        if (y < H * .06) toward(Math.cos(angle) >= 0 ? .3 : Math.PI - .3, .4);
        if (y > H * .38) toward(-Math.PI / 2, .45);
        if (x > W * .97) toward(-2.3, .45);
        if (x < -W * .02) toward(-.8, .45);
        x += Math.cos(angle) * length / 4; y += Math.sin(angle) * length / 4;
        points.push([x, y]);
      }
      limbs.push({points, w0: width, w1: width * .66});
      if (depth <= 1) tips.push(points[2], [x, y]);
      if (depth === 0 || width < 1.2) return;
      const kids = 2 + (depth >= 3 && Math.random() < .3);
      for (let c = 0; c < kids; c++) grow(x, y, angle + sceneRand(-.8, .8), length * sceneRand(.62, .8), width * .66, depth - 1);
    };
    for (const [angle, length, width] of [[.02, .34, 16], [-.3, .32, 15], [-.7, .26, 14], [-1.15, .2, 13], [-1.6, .16, 11], [-2.3, .14, 10]])
      grow(fork[0], fork[1], angle, length * W * Math.min(1.3, Math.max(W > H ? .8 : 0, H / W * .5 + .25)), width * k, 5); // (on a wide screen the crown still reaches most of the way across)
    const layer = (cls, height, sway) => {
      const canvas = document.createElement('canvas'), ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * ratio); canvas.height = Math.round(height * ratio);
      canvas.className = 'tree-layer ' + cls;
      canvas.style.cssText = `width:${W}px;height:${height}px;transform-origin:${fork[0]}px ${fork[1]}px;${sway}`;
      box.append(canvas);
      const g = canvas.getContext('2d');
      g.scale(ratio, ratio);
      return g;
    };
    // Leaves gather in clusters around the twig ends: small flat ovals, brighter on top where the light falls.
    const foliage = (g, count, spread, shades, lit) => {
      for (const [tx, ty] of tips) {
        const r = sceneRand(16, 28) * k * spread;
        for (let i = 0; i < count; i++) {
          const dx = (Math.random() + Math.random() + Math.random() - 1.5) * r * 1.3, dy = (Math.random() + Math.random() + Math.random() - 1.5) * r;
          g.fillStyle = lit && dy < -r * .15 && Math.random() < .55 ? pick(palettes.light) : pick(shades);
          g.beginPath();
          g.ellipse(tx + dx, ty + dy, sceneRand(2, 3.6) * k, sceneRand(1.5, 2.6) * k, sceneRand(0, Math.PI), 0, Math.PI * 2);
          g.fill();
        }
      }
    };
    sceneEl(box, 'tree-glow', '', `left:${W * .35}px;top:${H * .18}px;--tree-glow:${{gold: dark ? '#f5c54230' : '#f6cf6a50', green: dark ? '#a5cf6a22' : '#b5dc7238'}[colours]}`);
    const top = H * .66;
    foliage(layer('canopy-back', top, '--sw:.8deg;--d:7s;--dl:-1s'), 48, 1.3, palettes.back, false);
    // The wood: trunk with flared roots, then every limb as a tapering curve, dark with a faint lit edge.
    const g = layer('wood', H, '--sw:.3deg;--d:8s;--dl:-3s');
    const trunk = [[-W * .03, H + 10], [W * .1, H * .82], [-W * .02, H * .62], [fork[0], fork[1]]];
    const along = (t) => { const p = trunk; return [0, 1].map(a => (1 - t) ** 3 * p[0][a] + 3 * (1 - t) ** 2 * t * p[1][a] + 3 * (1 - t) * t * t * p[2][a] + t ** 3 * p[3][a]); };
    g.fillStyle = wood.bark;
    g.beginPath();
    for (let s = 0; s <= 30; s++) { const [x, y] = along(s / 30), w = (28 - 14 * s / 30) * k; s ? g.lineTo(x + w, y) : g.moveTo(x + w, y); }
    for (let s = 30; s >= 0; s--) { const [x, y] = along(s / 30), w = (28 - 14 * s / 30) * k; g.lineTo(x - w, y); }
    g.fill();
    for (const [x0, x1] of [[W * .04, W * .22], [W * .01, -W * .1], [W * .05, W * .12]]) {
      g.beginPath(); g.moveTo(x0 - 10 * k, H * .88); g.quadraticCurveTo(x0 + (x1 - x0) * .3, H * .97, x1, H + 4); g.lineTo(x0 + 12 * k, H + 4); g.fill();
    }
    g.lineCap = 'round'; g.lineJoin = 'round';
    for (const {points, w0, w1} of limbs) {
      for (let s = 1; s < points.length; s++) {
        g.strokeStyle = wood.bark;
        g.lineWidth = w0 + (w1 - w0) * s / (points.length - 1);
        g.beginPath(); g.moveTo(...points[s - 1]); g.lineTo(...points[s]); g.stroke();
      }
    }
    g.strokeStyle = wood.rim; g.globalAlpha = .55;
    for (const {points, w0} of limbs) if (w0 > 5 * k) { g.lineWidth = Math.max(1, w0 * .18); g.beginPath(); g.moveTo(points[0][0] + w0 * .25, points[0][1] - w0 * .25); for (const [x, y] of points.slice(1)) g.lineTo(x + w0 * .2, y - w0 * .2); g.stroke(); }
    g.globalAlpha = 1;
    // Bark: the wood is covered in small marks like the leaves are, dark in the cracks and lit along the upper side of each limb.
    const barkCols = dark ? ['#1e140e', '#2b1e15', '#3a2a1e', '#4d3726', '#5e4430'] : ['#2a1c12', '#33241a', '#4a3424', '#5a4231', '#6e5240'];
    const barkDab = (x, y, ang, lit) => {
      g.fillStyle = barkCols[Math.min(4, Math.max(0, Math.floor(lit * 2.2 + Math.random() * 2.6)))];
      g.beginPath(); g.ellipse(x, y, sceneRand(1.6, 3.4) * k, sceneRand(.7, 1.4) * k, ang + sceneRand(-.25, .25), 0, Math.PI * 2); g.fill();
    };
    for (let i = 0; i < 2600; i++) {
      const t = Math.random(), [x, y] = along(t), w = (28 - 14 * t) * k, off = (Math.random() * 2 - 1) * w * .95;
      barkDab(x + off, y, Math.PI / 2 + sceneRand(-.3, .3), off < 0 ? .9 : .1);
    }
    for (const {points, w0, w1} of limbs) for (let s = 1; s < points.length; s++) {
      const [ax, ay] = points[s - 1], [bx, by] = points[s], len = Math.hypot(bx - ax, by - ay), ang = Math.atan2(by - ay, bx - ax), w = w0 + (w1 - w0) * s / (points.length - 1);
      for (let i = 0; i < len * w / 4; i++) {
        const t = Math.random(), off = (Math.random() * 2 - 1) * w * .48;
        barkDab(ax + (bx - ax) * t - Math.sin(ang) * off, ay + (by - ay) * t + Math.cos(ang) * off, ang, off < 0 ? .85 : .15);
      }
    }
    foliage(layer('canopy-front', top, '--sw:1.4deg;--d:5.4s;--dl:-4s'), 28, 1, palettes.front, true);
    // Leaves let go of the canopy and drift off to the right.
    scenePieces(box, 22, 'drop', piece => {
      const [sx, sy] = pick(tips);
      if (!still) { piece.style.setProperty('--x', sx + 'px'); piece.style.setProperty('--y', sy + 'px'); }
      piece.classList.add('leaf');
      piece.style.color = pick(palettes.fall);
      piece.style.setProperty('--drift', sceneRand(15, 60) + 'vw');
      piece.style.setProperty('--spin', sceneRand(-120, 120) + 'deg');
      piece.innerHTML = `<i class="flutter" style="--sw:${sceneRand(2, 3.6).toFixed(2)}s">${sceneSvg('<path d="M12 4C7 7 6 15 12 20 18 15 17 7 12 4z"/>')}</i>`;
    }, [8, 14]);
    scenePieces(box, 14, 'twinkle', piece => { piece.classList.add('gold-mote'); piece.style.setProperty('--mote', pick(palettes.light)); }, [2.5, 5]);
  },
  greentree(box) { categoryScenes.elftree(box, 'green'); },

  // An orc warcamp at night: smoke rising, sparks flung up from the fires in bursts, and a glow that pounds like a war drum.
  warcamp(box) {
    const still = sceneStill();
    sceneEl(box, 'war-glow');
    scenePieces(box, 9, 'rise', piece => piece.classList.add('smoke'), [12, 20]);
    const colours = ['e1', 'e2', 'e3'];
    if (still) {
      scenePieces(box, 24, 'rise', piece => { piece.classList.add('ember', scenePick(colours)); piece.style.setProperty('--y', sceneRand(55, 98) + '%'); });
      return;
    }
    for (const fire of [sceneRand(8, 30), sceneRand(38, 62), sceneRand(70, 92)]) {
      let wait = sceneRand(0, 2500);
      sceneRepeat(box, async () => {
        await sceneWait(wait);
        const sparks = [];
        for (let k = 0; k < 14; k++) {
          const spark = sceneEl(box, 'burst ember ' + scenePick(colours), '', `left:${fire + sceneRand(-3, 3)}%`);
          const dx = sceneRand(-90, 90), up = sceneRand(25, 70);
          sparks.push(spark.animate([
            {transform: 'translate(0,0)', opacity: 1, easing: 'cubic-bezier(.2,.7,.4,1)'},
            {transform: `translate(${dx * .6}px,-${up}vh)`, opacity: 1, offset: .55, easing: 'cubic-bezier(.5,0,.8,.5)'},
            {transform: `translate(${dx}px,-${up * .7}vh)`, opacity: 0}],
            {duration: sceneRand(1600, 2800)}).finished.then(() => spark.remove()));
        }
        await Promise.all(sparks);
        wait = sceneRand(400, 2600);
      });
    }
  },

  // A witch's cauldron: bubbles rise, wobble and pop, green fumes curl upwards, and sparks of magic flicker.
  cauldron(box) {
    const still = sceneStill();
    sceneEl(box, 'brew-glow');
    scenePieces(box, 6, 'rise', piece => { piece.classList.add('fume'); piece.style.setProperty('--o', sceneRand(.18, .32).toFixed(2)); }, [14, 22]);
    scenePieces(box, 14, 'twinkle', piece => piece.classList.add('hex-spark', scenePick(['b1', 'b2'])), [2, 4]);
    for (let i = 0; i < 16; i++) {
      const bubble = sceneEl(box, 'bubble ' + scenePick(['b1', 'b1', 'b2']));
      const place = () => { bubble.style.left = sceneRand(3, 97) + '%'; bubble.style.setProperty('--size', sceneRand(8, 26) + 'px'); };
      place();
      if (still) { bubble.style.top = sceneRand(40, 96) + '%'; continue; }
      let wait = sceneRand(0, 6000);
      sceneRepeat(box, async () => {
        place();
        const height = sceneRand(25, 90), sway = sceneRand(8, 20);
        const wobble = [0, 1, 2, 3, 4, 5].map(k => ({transform: `translate(${k % 2 ? sway : -sway}px, -${height * k / 5}vh)`}));
        await bubble.animate(wobble, {duration: sceneRand(3500, 7000), delay: wait, easing: 'ease-in-out', fill: 'both'}).finished;
        await bubble.animate([{transform: `translate(${-sway}px, -${height}vh) scale(1)`, opacity: 1}, {transform: `translate(${-sway}px, -${height}vh) scale(1.7)`, opacity: 0}],
          {duration: 220, fill: 'forwards'}).finished;
        bubble.getAnimations().forEach(a => a.cancel());
        wait = sceneRand(200, 2500);
      });
    }
  },

  // Leaves fluttering down, swinging and flipping as they fall.
  leaves(box) {
    const shapes = ['M12 2C6 6 4 12 6 20c8 0 13-5 14-12C17 6 15 4 12 2z',
      'M12 1C8 7 8 15 12 23 16 15 16 7 12 1z',
      'M12 2c2 2 4 2 4 4s3 1 3 4-3 2-2 4 1 4-2 4-3 2-3 4c0-2-1-4-3-4s-3-1-2-4-2-2-2-4 3-2 3-4 2-2 4-4z'];
    scenePieces(box, 16, 'fall', piece => {
      piece.classList.add('leaf', scenePick(['l1', 'l2', 'l3']));
      piece.style.setProperty('--spin', sceneRand(-60, 60) + 'deg');
      piece.innerHTML = `<i class="flutter" style="--sw:${sceneRand(2.2, 4).toFixed(2)}s">${sceneSvg(`<path d="${scenePick(shapes)}"/><path d="M12 22V5" class="vein"/>`)}</i>`;
    }, [12, 20]);
  },

  // Will-o'-the-wisps: soft lights that wander about and pulse.
  motes(box) {
    const still = sceneStill();
    for (let i = 0; i < 18; i++) {
      const wisp = sceneEl(box, 'wisp ' + scenePick(['w1', 'w1', 'w2']), '', `left:${sceneRand(2, 98)}%;top:${sceneRand(4, 96)}%;--d:${sceneRand(2, 4).toFixed(2)}s;--dl:${-sceneRand(0, 4).toFixed(2)}s`);
      if (still) continue;
      const path = [{transform: 'translate(0,0)'}];
      for (let k = 0; k < 5; k++) path.push({transform: `translate(${sceneRand(-16, 16)}vw, ${sceneRand(-10, 10)}vh)`});
      path.push({transform: 'translate(0,0)'});
      wisp.animate(path, {duration: sceneRand(14000, 24000), iterations: Infinity, easing: 'ease-in-out', delay: -sceneRand(0, 14000)});
    }
  },

  // A divine sunburst turning slowly above the title, with golden light rising.
  radiance(box) {
    let rays = '';
    for (let k = 0; k < 48; k++) {
      const a = k / 48 * Math.PI * 2, long = k % 2 === 0, r1 = 30, r2 = long ? 98 : 70;
      rays += `<path d="M${(100 + Math.cos(a) * r1).toFixed(1)} ${(100 + Math.sin(a) * r1).toFixed(1)}L${(100 + Math.cos(a) * r2).toFixed(1)} ${(100 + Math.sin(a) * r2).toFixed(1)}"${long ? '' : ' class="short"'}/>`;
    }
    sceneEl(box, 'sunburst', sceneSvg(`<circle cx="100" cy="100" r="24"/><circle cx="100" cy="100" r="18" class="inner"/>${rays}`, '0 0 200 200'));
    scenePieces(box, 22, 'rise', piece => piece.classList.add('mote'));
  },

  // Shafts of sunlight that wander across the screen while feathers drift down through them.
  feathers(box) {
    const still = sceneStill();
    const rays = sceneEl(box, 'rays');
    for (let i = 0; i < 7; i++) sceneEl(rays, 'ray', '', `--a:${-36 + i * 12 + sceneRand(-4, 4)}deg;--rw:${sceneRand(40, 110).toFixed(0)}px;--d:${sceneRand(3, 7).toFixed(2)}s;--dl:${-sceneRand(0, 7).toFixed(2)}s;--ro:${sceneRand(.35, .8).toFixed(2)}`);
    let x = sceneRand(25, 75), tilt = 0;
    rays.style.left = x + '%';
    if (!still) sceneRepeat(box, async () => {
      const to = Math.min(88, Math.max(12, x + scenePick([-1, 1]) * sceneRand(20, 45))), turn = sceneRand(-14, 14);
      const move = rays.animate([{left: x + '%', rotate: tilt + 'deg'}, {left: to + '%', rotate: turn + 'deg'}], {duration: sceneRand(7000, 11000), easing: 'ease-in-out', fill: 'forwards'});
      await move.finished;
      x = to; tilt = turn;
      rays.style.left = to + '%'; rays.style.rotate = turn + 'deg';
      move.cancel();
    });
    scenePieces(box, 12, 'twinkle', piece => {
      piece.classList.add('glimmer');
      piece.innerHTML = sceneSvg('<path d="M12 2l1.6 8.4L22 12l-8.4 1.6L12 22l-1.6-8.4L2 12l8.4-1.6z"/>');
    }, [2.5, 5]);
    scenePieces(box, 11, 'fall', piece => {
      piece.classList.add('feather');
      piece.style.setProperty('--spin', sceneRand(-30, 30) + 'deg');
      piece.style.setProperty('--drift', sceneRand(-40, 40) + 'px');
      piece.innerHTML = `<i class="sway" style="--sw:${sceneRand(2.6, 4.2).toFixed(2)}s">${sceneSvg('<path d="M18 2C10 4 6 10 5 18l-2 4 3-2c8-1 14-6 15-14l-4 1 3-4z"/><path d="M4 21 15 8" class="vein"/>')}</i>`;
    }, [14, 24]);
  },

  // Northern lights rippling across the top of the sky, with snowflakes blown slantwise by the wind.
  snow(box) {
    for (const band of ['a1', 'a2', 'a3']) {
      let wave = 'M0 70';
      for (let x = 0; x <= 400; x += 50) wave += `Q${x + 25} ${sceneRand(20, 80).toFixed(0)} ${x + 50} ${sceneRand(40, 70).toFixed(0)}`;
      sceneEl(box, 'aurora ' + band, sceneSvg(`<path d="${wave}V0H0Z"/>`, '0 0 450 100'), `--d:${sceneRand(9, 15).toFixed(1)}s;--dl:${-sceneRand(0, 9).toFixed(1)}s`)
        .querySelector('svg').setAttribute('preserveAspectRatio', 'none');
    }
    const flake = 'M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M12 2l-2 2M12 2l2 2M12 22l-2-2M12 22l2-2M3.3 7l.6 2.7M3.3 7l2.6-.8M20.7 17l-.6-2.7M20.7 17l-2.6.8M3.3 17l2.6.8M3.3 17l.6-2.7M20.7 7l-2.6-.8M20.7 7l-.6 2.7';
    scenePieces(box, 34, 'fall', piece => {
      piece.classList.add('flake');
      piece.style.setProperty('--drift', sceneRand(12, 30) + 'vw');
      piece.style.setProperty('--spin', sceneRand(-200, 200) + 'deg');
      if (Math.random() < .45) piece.innerHTML = sceneSvg(`<path d="${flake}"/>`);
      else piece.classList.add('dot');
    }, [9, 17]);
  },

  // The night sky turning slowly about the pole star, with the odd shooting star.
  stars(box) {
    const radius = Math.hypot(innerWidth, innerHeight) * 1.05;
    let dots = '';
    for (let i = 0; i < 220; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * radius;
      dots += `<circle cx="${(Math.cos(a) * r).toFixed(1)}" cy="${(Math.sin(a) * r).toFixed(1)}" r="${(Math.random() < .15 ? sceneRand(2, 3) : sceneRand(1, 1.8)).toFixed(2)}"${i % 6 ? '' : ` class="twinkling" style="--d:${sceneRand(2, 5).toFixed(1)}s"`}/>`;
    }
    const sky = sceneEl(box, 'sky', `<svg viewBox="${-radius} ${-radius} ${radius * 2} ${radius * 2}" aria-hidden="true"><circle class="pole" cx="0" cy="0" r="2.6"/>${dots}</svg>`);
    sky.style.cssText = `width:${radius * 2}px;height:${radius * 2}px;left:${innerWidth * .12 - radius}px;top:${innerHeight * .06 - radius}px`;
    for (let i = 0; i < 2; i++) sceneEl(box, 'shooting', '', `--x:${sceneRand(30, 95)}%;--y:${sceneRand(5, 45)}%;--dl:${-sceneRand(0, 9)}s`);
  },

  // Travelling through space: stars stream past, and now and then a planet drifts into view and fades away behind the ship:
  // gas giants, ringed worlds, ice, lava, oceans, deserts, bare rock and stranger places. Very rarely, a black hole.
  warp(box) {
    const still = sceneStill();
    for (let i = 0; i < 50; i++) {
      const streak = sceneEl(box, 'streak');
      const angle = sceneRand(-10, 190), far = Math.hypot(innerWidth, innerHeight) * .9;
      if (still) { streak.style.transform = `rotate(${angle}deg) translateX(${sceneRand(20, far * .8)}px) scaleX(${sceneRand(.5, 2)})`; continue; }
      const time = sceneRand(2600, 5200);
      streak.animate([{transform: `rotate(${angle}deg) translateX(6px) scaleX(.2)`, opacity: 0}, {opacity: .8, offset: .3}, {transform: `rotate(${angle}deg) translateX(${far}px) scaleX(4)`, opacity: .8}],
        {duration: time, delay: -sceneRand(0, time), iterations: Infinity, easing: 'cubic-bezier(.55,0,1,.6)'});
    }
    const visit = (kind, size) => {
      const body = sceneEl(box, 'planet', kind === 'blackhole' ? sceneBlackHole() : scenePlanet(kind));
      const [x, y] = sceneOpenSpot([10, 90], [6, 94], size / 2);
      body.style.cssText = `left:${x}%;top:${y}%;width:${size}px;transform:translate(-50%, -50%)${still ? ';opacity:1' : ''}`;
      return body;
    };
    const kinds = ['gas', 'ringed', 'ice', 'lava', 'ocean', 'desert', 'rock', 'alien', 'ringed', 'gas'];
    if (still) { requestAnimationFrame(() => visit('ringed', 110)); return; }
    // Two paths through space, so sometimes two worlds are in view at once.
    for (const start of [sceneRand(400, 1500), sceneRand(6000, 9000)]) {
      let wait = start;
      sceneRepeat(box, async () => {
        await sceneWait(wait);
        if (!box.isConnected) return;
        const hole = Math.random() < .1;
        const size = hole ? sceneRand(130, 180) : sceneRand(55, 135);
        const body = visit(hole ? 'blackhole' : scenePick(kinds), size);
        const dx = sceneRand(-40, 40), dy = sceneRand(-20, 30);
        await body.animate([
          {transform: 'translate(-50%, -50%) scale(.5)', opacity: 0},
          {opacity: 1, offset: .18},
          {opacity: 1, offset: .78},
          {transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.08)`, opacity: 0}],
          {duration: hole ? sceneRand(14000, 18000) : sceneRand(10000, 15000), easing: 'ease-in-out', fill: 'both'}).finished;
        body.remove();
        wait = sceneRand(1500, 5000);
      });
    }
  },

  // A rain-soaked skyline: neon signs flickering on the towers and rain slanting down.
  neon(box) {
    let towers = '', windows = '';
    for (let x = -2; x < 102;) {
      const w = sceneRand(7, 15), h = sceneRand(12, 40);
      towers += `<rect x="${x.toFixed(1)}" y="${(100 - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"/>`;
      for (let wy = 100 - h + 2.5; wy < 98; wy += 3.2) for (let wx = x + 1.2; wx < x + w - 1.5; wx += 2.4) {
        if (Math.random() < .3) windows += `<rect x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="1" height="1.4" class="${scenePick(['c', 'p', 'y'])}${Math.random() < .12 ? ' flick' : ''}" style="--dl:${-sceneRand(0, 6).toFixed(1)}s"/>`;
      }
      x += w + sceneRand(0, 2);
    }
    const city = sceneEl(box, 'skyline', sceneSvg(`<g class="towers">${towers}</g><g class="windows">${windows}</g>`, '0 0 100 100'));
    city.querySelector('svg').setAttribute('preserveAspectRatio', 'none');
    for (let i = 0; i < 4; i++) sceneEl(box, 'sign ' + scenePick(['cyan', 'pink']), '', `left:${sceneRand(4, 86)}%;top:${sceneRand(48, 80)}%;--d:${sceneRand(3, 7).toFixed(1)}s;--dl:${-sceneRand(0, 5).toFixed(1)}s`);
    scenePieces(box, 34, 'fall', piece => {
      piece.classList.add('raindrop', scenePick(['cyan', 'cyan', 'pink']));
      piece.style.setProperty('--drift', '-12vh');
      piece.style.setProperty('--spin', '0deg');
    }, [1.1, 2]);
  },

  // Streams of code that keep rewriting themselves as they fall, a scan line sweeping down, and the odd glitch.
  data(box) {
    const still = sceneStill();
    const glyph = () => scenePick('01ABCDEF<>/{}#$%=+*'.split(''));
    const streams = [];
    scenePieces(box, 14, 'fall', piece => {
      piece.classList.add('datastream');
      piece.style.setProperty('--drift', '0px');
      piece.style.setProperty('--spin', '0deg');
      const text = Array.from({length: 12}, glyph);
      piece.innerHTML = `<span>${text.slice(0, -1).join('')}</span><b>${text.at(-1)}</b>`;
      streams.push([piece, text]);
    }, [7, 13]);
    sceneEl(box, 'scanline');
    for (let i = 0; i < 4; i++) sceneEl(box, 'glitch', '', `left:${sceneRand(0, 85)}%;top:${sceneRand(5, 95)}%;width:${sceneRand(30, 120).toFixed(0)}px;--d:${sceneRand(3, 8).toFixed(1)}s;--dl:${-sceneRand(0, 6).toFixed(1)}s`);
    if (still) return;
    const timer = setInterval(() => {
      if (!box.isConnected) return clearInterval(timer);
      for (const [piece, text] of streams) {
        text.shift(); text.push(glyph());
        piece.firstChild.textContent = text.slice(0, -1).join('');
        piece.lastChild.textContent = text.at(-1);
      }
    }, 160);
  },

  // Gears turning in the corners, the small ones faster.
  gears(box) {
    let outline = '';
    for (let i = 0; i < 40; i++) {
      const a = i / 40 * Math.PI * 2, r = [11, 11, 8.6, 8.6][i % 4];
      outline += (i ? 'L' : 'M') + (12 + Math.cos(a) * r).toFixed(2) + ' ' + (12 + Math.sin(a) * r).toFixed(2);
    }
    for (const [x, y, size, way] of [[-2, 4, 46, 1], [24, 13, 22, -1], [100, 90, 52, -1], [76, 98, 24, 1]]) {
      const gear = document.createElement('span');
      gear.className = 'gear';
      gear.style.cssText = `--x:${x}%;--y:${y}%;--size:${size}vw;--d:${size * 1.1}s;--way:${way > 0 ? 'normal' : 'reverse'}`;
      gear.innerHTML = sceneSvg(`<path d="${outline}Z"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.6"/>`);
      box.append(gear);
    }
  },
  // Arcane sigils fading in and out among faint stars.
  arcane(box) {
    scenePieces(box, 24, 'twinkle', piece => piece.classList.add('star'));
    scenePieces(box, 5, 'twinkle', piece => {
      piece.classList.add('sigil');
      piece.innerHTML = sceneSvg('<circle cx="12" cy="12" r="10.5"/><circle cx="12" cy="12" r="7.5"/><path d="M12 4.5l6.5 11.25h-13zM12 19.5 5.5 8.25h13z"/>');
    }, [7, 12]);
  }
};

let sceneEntry = null;
// Show the open category's scene, unless Additional animations is switched off.
function showCategoryScene(entry) {
  sceneEntry = entry;
  document.querySelectorAll('.category-scene').forEach(node => node.remove());
  if (document.documentElement.dataset.extras === 'off') return;
  const play = entry && categoryScenes[entry.scene];
  if (!play) return;
  const box = document.createElement('div');
  box.className = 'category-scene scene-' + entry.scene;
  box.setAttribute('aria-hidden', 'true');
  document.getElementById('generator').prepend(box);
  play(box);
}
function refreshCategoryScene() {
  if (!document.getElementById('generator').hidden) showCategoryScene(sceneEntry);
}
