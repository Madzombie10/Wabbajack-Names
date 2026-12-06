// Batches 5 onward of the new background scenes. Landscapes, skies, weather and light only: nothing here is a creature or a vehicle.
// These scenes are written with a small kit (the sc* helpers below) that styles everything inline and picks its colours for the
// theme the scene is recorded in, so the stylesheet only holds a few shared keyframes (scenes/scenes.css, "Batch 5+").
// (sceneLayer, sceneRidge and sceneLoop come from scenes6.js.)
const scLight = () => document.documentElement.dataset.theme === 'light';
const scPal = (dark, light) => scLight() ? light : dark;
const scAbs = 'position:absolute;';
// A sky: a vertical gradient through the colours given, top to bottom.
const scSky = (box, ...stops) => sceneEl(box, 'sc-sky', '', `${scAbs}inset:0;background:linear-gradient(${stops.join(',')})`);
// A sun, moon or glowing ball, centred at (left, top).
const scOrb = (box, left, top, size, color, glow) => sceneEl(box, 'sc-orb', '', `${scAbs}left:${left};top:${top};width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px;border-radius:50%;background:${color};box-shadow:0 0 ${size}px ${Math.round(size / 3)}px ${glow};animation:s6Breathe 8s ease-in-out infinite alternate`);
// Soft blurred banks of cloud or mist that cross the screen slowly and loop.
const scBanks = (box, n, y0, step, color, o = {}) => { for (let k = 0; k < n; k++) sceneEl(box, 'sc-bank', '', `${scAbs}left:0;top:${y0 + k * step}%;width:${o.w || 46}vw;height:${o.h || 9}vh;border-radius:50%;background:radial-gradient(ellipse,${color},transparent 70%);filter:blur(${o.blur || 8}px);scale:${(.8 + k * .2).toFixed(2)};animation:s7Cross ${(o.d || 80) + k * 28}s linear ${-k * (o.d || 80) * .4}s infinite`); };
// A layer of SVG drawing (viewBox 100 x 100) standing on the bottom of the screen, `vh` tall.
// On a phone the drawing is scaled to cover the layer. On a wide screen (a computer) it keeps the size it has on a phone,
// measured against the height of the screen, and the layer shows more of the drawing to each side instead of blowing it
// up: scSpan(vh) gives the stretch of x that is then on screen (from below 0 to above 100), so that ground, hills and
// rows can be drawn right across it, while a castle or a tree drawn between 0 and 100 stands in the middle at its
// usual size.
const scWide = () => innerWidth > innerHeight;
const scScale = vh => innerHeight * Math.max(390 / 844, vh / 100) / 100; // screen pixels per unit of drawing
const scSpan = vh => { if (!scWide()) return [0, 100]; const w = innerWidth / scScale(vh); return [50 - w / 2, 50 + w / 2]; };
const scLayer = (box, inner, vh, align = 'xMidYMax') => {
  const wide = scWide(), k = scScale(vh), [x0, x1] = scSpan(vh), tall = innerHeight * vh / 100 / k, top = align.includes('YMin');
  const node = sceneEl(box, 'sc-layer', sceneSvg(inner, wide ? `${x0.toFixed(2)} ${top ? 0 : (100 - tall).toFixed(2)} ${(x1 - x0).toFixed(2)} ${tall.toFixed(2)}` : '0 0 100 100'), `${scAbs}${top ? 'inset:0 0 auto 0' : 'inset:auto 0 0 0'};height:${vh}vh`);
  const svg = node.querySelector('svg'); svg.setAttribute('preserveAspectRatio', wide ? 'none' : align + ' slice'); svg.style.cssText = 'display:block;width:100%;height:100%'; return node;
};
// Hills and ridges run right across the layer, however wide the screen.
const scRidge = (vh, lo, hi, step) => { const [x0, x1] = scSpan(vh); return x0 === 0 && x1 === 100 ? sceneRidge(100, 100, lo, hi, step, false) : sceneRidge(x1 - x0, 100, lo, hi, step, false).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => (+x + x0).toFixed(1) + ' ' + y); };
const scShape = (box, d, color, vh) => scLayer(box, `<path fill="${color}" d="${d}"/>`, vh);
const scHills = (box, color, vh, lo, hi, step) => scShape(box, scRidge(vh, lo, hi, step), color, vh);
// Small things that fall, rise, drift or twinkle. `css` styles each one; `y` ([min, max] in %) fixes where twinklers sit.
const scDots = (box, n, motion, css, speed, y) => scenePieces(box, n, motion, p => { p.style.cssText += ';' + css; if (y) p.style.setProperty('--y', sceneRand(y[0], y[1]).toFixed(0) + '%'); }, speed);
const scGlowDot = (c, g, size = 3) => `width:${size}px;height:${size}px;border-radius:50%;background:${c};box-shadow:0 0 ${size * 2}px ${size / 2}px ${g}`;
// Slanted shafts of light that fade up and down.
const scBeams = (box, n, color, x0, step, vh, w) => { for (let k = 0; k < n; k++) sceneEl(box, 'sc-beam', '', `${scAbs}left:${x0 + k * step}%;top:0;width:${w + k % 2 * 4}vw;height:${vh}vh;background:linear-gradient(${color},transparent);transform:skewX(-14deg);transform-origin:50% 0;animation:s9Beam ${(6 + k * 1.7).toFixed(1)}s ease-in-out ${-k * 2.1}s infinite alternate`); };
const scGlow = (box, css) => sceneEl(box, 'sc-glow', '', scAbs + css);
// Grass, reeds or stems swaying: `n` blades along the bottom of a layer.
const scBlades = (x0, x1, step, lo, hi, color, w = 2) => { let s = ''; for (let x = x0; x < x1; x += step) { const h = sceneRand(lo, hi), b = sceneRand(-3, 3); s += `<path style="transform-box:fill-box;transform-origin:50% 100%;animation:s9Sway ${sceneRand(2.6, 4.2).toFixed(1)}s ease-in-out ${-sceneRand(0, 4).toFixed(1)}s infinite alternate" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" vector-effect="non-scaling-stroke" d="M${x.toFixed(1)} 100Q${(x + b / 2).toFixed(1)} ${(100 - h / 2).toFixed(1)} ${(x + b).toFixed(1)} ${(100 - h).toFixed(1)}"/>`; } return s; };

Object.assign(categoryScenes, {
  // Ancient Greece, ancient civilisations, demigods, pegasi: golden marble ruins above the clouds.
  sunmarble(box) {
    const L = scLight();
    scSky(box, L ? '#6ab4ea' : '#1a1844', L ? '#ffe0a8' : '#a0507a', L ? '#fff0cc' : '#f0a060');
    if (!L) scDots(box, 40, 'twinkle', scGlowDot('#fff', '#fff6', 2), [3, 8], [0, 40]);
    scOrb(box, '50%', '42vh', 100, L ? '#fff4c0' : '#ffe0a0', L ? '#ffe08a99' : '#ff9a5a88');
    scBanks(box, 3, 10, 12, L ? '#ffffffaa' : '#ffd8c055');
    scHills(box, L ? '#d8c8a0' : '#4a3040', 46, 40, 52, 14);
    const c = scPal('#2a1c2c', '#f4ecd8');
    let cols = `<path fill="${c}" d="M0 100L0 90L100 90L100 100Z"/><path fill="${c}" d="M6 90L8 86L92 86L94 90Z"/>`;
    [14, 26, 38, 62, 74, 86].forEach((x, k) => { const h = k === 3 ? sceneRand(8, 12) : sceneRand(18, 26); cols += `<rect fill="${c}" x="${x}" y="${86 - h}" width="4.4" height="${h}"/>` + (k === 3 ? '' : `<rect fill="${c}" x="${x - 1}" y="${84 - h}" width="6.4" height="2"/>`); });
    cols += `<rect fill="${c}" x="10" y="60" width="80" height="2.4" opacity="0"/>`;
    scLayer(box, cols, 52);
    scBanks(box, 2, 78, 8, L ? '#ffffffcc' : '#ffd8c044', {h: 10, blur: 10, d: 50});
    scDots(box, 26, 'rise', scGlowDot('#ffe08a', '#ffc23a99', 3), [8, 15]);
  },

  // Gods, healers, healing: radiant light from above. Rays turn slowly, banks of cloud roll underneath, sparks of light rise.
  godrays(box) {
    const L = scLight();
    scSky(box, L ? '#a8d4ff' : '#10143a', L ? '#fff6dc' : '#6a5aa0');
    const rays = sceneEl(box, 'sc-rays', '', `${scAbs}left:50%;top:-20vh;width:180vh;height:180vh;margin-left:-90vh;background:repeating-conic-gradient(from 0deg,${L ? '#fff3b055' : '#ffe8a044'} 0 6deg,transparent 6deg 16deg);-webkit-mask:radial-gradient(circle,#000 10%,transparent 70%);mask:radial-gradient(circle,#000 10%,transparent 70%);animation:s9Spin 140s linear infinite`);
    scGlow(box, `left:50%;top:-10vh;width:80vw;height:60vh;margin-left:-40vw;border-radius:50%;background:radial-gradient(${L ? '#fff8d0' : '#ffe8a099'},transparent 70%);animation:s6Breathe 7s ease-in-out infinite alternate`);
    scBanks(box, 4, 52, 9, L ? '#ffffffcc' : '#c8c0ff55', {h: 14, blur: 14, d: 60});
    scHills(box, L ? '#f4f0ff' : '#2a2650', 16, 40, 60, 16);
    scDots(box, 34, 'rise', scGlowDot('#fff6c0', '#ffe08a99', 3), [8, 15]);
  },

  // Japanese towns, kitsune, yokai: a misty dusk with a torii gate, lanterns glowing along the path, blossom falling.
  toriimist(box) {
    const L = scLight();
    scSky(box, L ? '#f4b8c8' : '#1a1030', L ? '#ffe8d8' : '#8a4a6a');
    scOrb(box, '70%', '24vh', 70, L ? '#fff6e0' : '#ffe8c8', L ? '#ffd0a088' : '#ffb08a66');
    scHills(box, L ? '#c8a8c0' : '#3a2a4a', 62, 36, 50, 12);
    scBanks(box, 2, 40, 8, L ? '#ffffffbb' : '#d8b8e044', {w: 70, h: 10, blur: 12, d: 55});
    scHills(box, L ? '#a07898' : '#241a38', 52, 52, 66, 10);
    const t = scPal('#12081a', '#7a1a1a');
    scLayer(box, `<path fill="${t}" d="M30 100L33 40L37 40L40 100Z"/><path fill="${t}" d="M60 100L63 40L67 40L70 100Z"/><path fill="${t}" d="M24 36Q50 46 76 36L78 42Q50 52 22 42Z"/><rect fill="${t}" x="29" y="50" width="42" height="3"/>`, 46);
    scBanks(box, 2, 66, 8, L ? '#ffffffcc' : '#d8b8e044', {w: 80, h: 9, blur: 12, d: 45});
    for (let k = 0; k < 6; k++) sceneEl(box, 'sc-lantern', '', `${scAbs}left:${8 + k * 17}%;top:${72 + (k % 2) * 4}vh;width:10px;height:14px;border-radius:3px;background:#ffb04a;box-shadow:0 0 16px 6px #ff8a2a99;animation:s7Flick ${(.8 + k * .13).toFixed(2)}s ease-in-out ${-k * .3}s infinite alternate`);
    scDots(box, 22, 'fall', 'width:8px;height:6px;border-radius:50% 0;background:#ffc4d4', [10, 17]);
  },

  // Nagas and lotus ponds: a still pond. Ripples spread, lotus bob, reeds sway, fireflies glow over the water.
  lotuspond(box) {
    const L = scLight();
    scSky(box, L ? '#bfe6e0' : '#06141c', L ? '#f2fbe8' : '#1a4a4a', L ? '#8ad0c0' : '#0a2a30');
    scOrb(box, '24%', '16vh', 56, L ? '#fffbe0' : '#e8f4ff', L ? '#fff6a088' : '#9ac8ff55');
    scHills(box, L ? '#6aa890' : '#0c2a2a', 56, 40, 52, 12);
    sceneEl(box, 'sc-water', '', `${scAbs}inset:auto 0 0 0;height:44vh;background:linear-gradient(${L ? '#7ac8c0,#3a9a98' : '#103a40,#06181e'})`);
    for (let k = 0; k < 7; k++) sceneEl(box, 'sc-ripple', '', `${scAbs}left:${10 + k * 13}%;top:${64 + (k * 37 % 24)}vh;width:60px;height:14px;margin:-7px 0 0 -30px;border-radius:50%;border:1.5px solid ${L ? '#ffffffaa' : '#9ad4d466'};animation:s10Ripple ${(4 + k % 3).toFixed(1)}s ease-out ${-k * .9}s infinite`);
    let pads = '';
    for (let k = 0; k < 8; k++) { const x = sceneRand(6, 94), y = sceneRand(40, 90); pads += `<ellipse fill="${L ? '#3a9a58' : '#1a5a3a'}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${sceneRand(4, 7).toFixed(1)}" ry="1.6"/>` + (k % 2 ? `<circle fill="${k % 4 === 1 ? '#ff9ac8' : '#ffffff'}" cx="${x.toFixed(1)}" cy="${(y - 1.6).toFixed(1)}" r="1.6"/>` : ''); }
    scLayer(box, pads, 44);
    scLayer(box, scBlades(0, 100, 3.4, 12, 30, scPal('#0a3a2a', '#2a7a4a'), 2.2), 36);
    scDots(box, 22, 'twinkle', scGlowDot('#d6ff7a', '#b8ff4a99', 4), [3, 7], [40, 90]);
  },

  // Sirens: a moonlit lagoon. A great moon lays a path of light on the water, sea stacks stand in the mist, sparkles dance.
  moonlagoon(box) {
    const L = scLight();
    scSky(box, L ? '#7a90d8' : '#04061a', L ? '#d8e0f8' : '#1a2a5a');
    if (!L) scDots(box, 50, 'twinkle', scGlowDot('#fff', '#fff6', 2), [3, 8], [0, 38]);
    scOrb(box, '50%', '24vh', 120, L ? '#fffdf0' : '#f4f6ff', L ? '#ffffff99' : '#aab8ff77');
    sceneEl(box, 'sc-sea', '', `${scAbs}inset:auto 0 0 0;height:56vh;background:linear-gradient(${L ? '#5a78c0,#2a4a90' : '#10204a,#050a1c'})`);
    sceneEl(box, 'sc-path', '', `${scAbs}left:50%;top:44vh;width:34vw;height:56vh;margin-left:-17vw;background:linear-gradient(${L ? '#ffffffbb' : '#d8e0ff66'},transparent);clip-path:polygon(40% 0,60% 0,100% 100%,0 100%);animation:s6Breathe 5s ease-in-out infinite alternate`);
    scDots(box, 40, 'twinkle', 'width:12px;height:2px;border-radius:2px;background:#fff;box-shadow:0 0 6px #fff', [1.5, 4], [46, 92]);
    for (let k = 0; k < 4; k++) sceneEl(box, 'sc-wave', '', `${scAbs}left:-10%;top:${54 + k * 10}vh;width:120%;height:3px;background:linear-gradient(90deg,transparent,${L ? '#ffffffaa' : '#9ab0ff66'},transparent);animation:s8Wave ${5 + k}s ease-in-out ${-k * 1.5}s infinite alternate`);
    const r = scPal('#04060e', '#2a3a6a');
    scLayer(box, `<path fill="${r}" d="M-2 100L4 52Q8 40 14 52L20 100Z"/><path fill="${r}" d="M78 100L84 60Q89 44 94 58L100 100Z"/><path fill="${r}" d="M60 100L64 76Q67 68 70 76L74 100Z"/>`, 50);
    scBanks(box, 2, 60, 12, L ? '#ffffffaa' : '#b8c4ff33', {w: 70, h: 10, blur: 12, d: 50});
  },

  // Unicorns and lakes: a still glade at dawn. Mist lifts off a mirror lake, light slants through, seeds drift.
  stillglade(box) {
    const L = scLight();
    scSky(box, L ? '#b8dcff' : '#101c3a', L ? '#ffeccc' : '#6a5a7a');
    scOrb(box, '36%', '30vh', 80, L ? '#fff6c8' : '#ffe0b0', L ? '#ffe49a88' : '#ffb07a66');
    scHills(box, L ? '#8ab8a0' : '#1c3a40', 56, 40, 52, 12);
    scHills(box, L ? '#5a9a70' : '#12302c', 46, 56, 66, 9);
    sceneEl(box, 'sc-lake', '', `${scAbs}inset:auto 0 0 0;height:30vh;background:linear-gradient(${L ? '#9ad4e8,#5aa8c8' : '#3a5a8a,#0c1c34'})`);
    scBanks(box, 3, 62, 6, L ? '#ffffffcc' : '#d0d8ff44', {w: 70, h: 8, blur: 12, d: 48});
    scBeams(box, 3, L ? '#fff3b077' : '#ffd8a044', 14, 28, 70, 10);
    for (let k = 0; k < 5; k++) sceneEl(box, 'sc-ripple', '', `${scAbs}left:${15 + k * 17}%;top:${78 + (k * 29 % 16)}vh;width:70px;height:12px;margin:-6px 0 0 -35px;border-radius:50%;border:1.5px solid ${L ? '#ffffffaa' : '#9ab4e466'};animation:s10Ripple ${4 + k % 3}s ease-out ${-k}s infinite`);
    scLayer(box, `<path fill="${scPal('#08181a', '#2a6a44')}" d="${sceneRidge(100, 100, 88, 96, 8, false)}"/>${scBlades(0, 100, 2.6, 6, 16, scPal('#0c2a24', '#3a8a58'), 2)}`, 24);
    scDots(box, 20, 'fall', 'width:4px;height:4px;border-radius:50%;background:#fff;box-shadow:0 0 6px #fff', [14, 22]);
  },

  // Elves and ents: an elven wood. Pale trunks hold up a glowing canopy, golden leaves fall and light rises.
  elvenwood(box) {
    const L = scLight();
    scSky(box, L ? '#e8f8d0' : '#08141a', L ? '#fffbe0' : '#1a3a3a');
    scGlow(box, `left:0;top:0;width:100%;height:50vh;background:radial-gradient(ellipse 70% 60% at 50% 0,${L ? '#fff6a099' : '#bfffe055'},transparent 70%);animation:s6Breathe 8s ease-in-out infinite alternate`);
    for (let layer = 0; layer < 3; layer++) {
      let trunks = '';
      for (let x = -4; x < 108; x += sceneRand(10, 17) - layer * 2) { const w = sceneRand(2.4, 4.4) + layer * 1.4; trunks += `<rect fill="${[scPal('#2a5a4a', '#b8d8a0'), scPal('#1a4034', '#8ab878'), scPal('#0e281e', '#5a8a56')][layer]}" x="${x.toFixed(1)}" y="0" width="${w.toFixed(1)}" height="216"/>`; }
      sceneEl(box, 'sc-trunks', sceneSvg(trunks, '0 0 100 216'), `${scAbs}inset:0;opacity:${.6 + layer * .2}`).querySelector('svg').style.cssText = 'display:block;width:100%;height:100%';
    }
    scBeams(box, 4, L ? '#fff6a077' : '#d8ffe055', 8, 24, 74, 8);
    let canopy = '';
    for (let x = -4; x < 106; x += 7) canopy += `<circle fill="${scPal('#3a8a6a', '#9ad87a')}" cx="${x}" cy="${sceneRand(0, 6).toFixed(1)}" r="${sceneRand(7, 11).toFixed(1)}"/>`;
    scLayer(box, canopy, 36, 'xMidYMin');
    scLayer(box, `<path fill="${scPal('#06140e', '#3a7a40')}" d="${sceneRidge(100, 100, 90, 96, 8, false)}"/>`, 20);
    scDots(box, 22, 'fall', `width:9px;height:12px;border-radius:0 100%;background:${scPal('#ffe08a', '#e8b83a')}`, [10, 18]);
    scDots(box, 28, 'rise', scGlowDot('#e8fff0', '#9affd099', 3), [8, 14]);
  },

  // Illusion magic: a moonlit meadow with a ring of glowing toadstools. Mist curls, fireflies drift, the moon breathes.
  mooncircle(box) {
    const L = scLight();
    scSky(box, L ? '#c4b8f0' : '#0a0820', L ? '#f4e4f8' : '#3a2a6a');
    if (!L) scDots(box, 40, 'twinkle', scGlowDot('#fff', '#fff6', 2), [3, 8], [0, 40]);
    scOrb(box, '70%', '18vh', 76, L ? '#fffbe8' : '#f4f0ff', L ? '#ffe8ff88' : '#c8b0ff77');
    scHills(box, L ? '#7a6ab0' : '#1a1440', 50, 44, 56, 12);
    scHills(box, L ? '#5a8a70' : '#10281f', 36, 52, 62, 10);
    let ring = '';
    for (let k = 0; k < 11; k++) { const a = k / 11 * Math.PI * 2, x = 50 + Math.cos(a) * 34, y = 66 + Math.sin(a) * 9, s = 1.4 + (Math.sin(a) + 1) * .5; ring += `<g style="animation:s6Breathe ${(2.4 + k % 3).toFixed(1)}s ease-in-out ${-k * .4}s infinite alternate"><rect fill="${scPal('#e8d8ff', '#fff')}" x="${(x - s * .25).toFixed(1)}" y="${y.toFixed(1)}" width="${(s * .5).toFixed(1)}" height="${(s * 1.4).toFixed(1)}"/><ellipse fill="${k % 2 ? '#ff7ad8' : '#7affd8'}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${s.toFixed(1)}" ry="${(s * .6).toFixed(1)}"/></g>`; }
    scLayer(box, ring, 40);
    scGlow(box, `left:50%;top:76vh;width:80vw;height:12vh;margin-left:-40vw;border-radius:50%;background:radial-gradient(${L ? '#ffffff88' : '#b8a8ff44'},transparent 70%);animation:s6Breathe 5s ease-in-out infinite alternate`);
    scBanks(box, 2, 70, 8, L ? '#ffffffaa' : '#c8b8ff33', {w: 70, h: 9, blur: 12, d: 50});
    scLayer(box, scBlades(0, 100, 2.2, 6, 14, scPal('#143828', '#3a7a58'), 2), 22);
    scDots(box, 24, 'twinkle', scGlowDot('#d6ff7a', '#b8ff4a99', 4), [3, 7], [55, 92]);
  },

  // ---- Batch 6: settlements and worlds ----

  // Vikings and coastal towns: a fishing village at dawn. Fog rolls over the water, waves lap, windows glow, spray lifts off the rocks.
  fogvillage(box) {
    const L = scLight();
    scSky(box, L ? '#8ab8e0' : '#141c3a', L ? '#ffe4cc' : '#8a6a7a');
    scOrb(box, '30%', '40vh', 90, L ? '#fff6d8' : '#ffd8b0', L ? '#ffd8a099' : '#ff9a7a66');
    scBanks(box, 2, 14, 10, L ? '#ffffffaa' : '#ffd8c044');
    sceneEl(box, 'sc-sea', '', `${scAbs}inset:auto 0 0 0;height:56vh;background:linear-gradient(${L ? '#6ab0d0,#3a7a9a' : '#2a3a5a,#0c1424'})`);
    for (let k = 0; k < 5; k++) sceneEl(box, 'sc-wave', '', `${scAbs}left:-10%;top:${46 + k * 9}vh;width:120%;height:3px;background:linear-gradient(90deg,transparent,${L ? '#ffffffaa' : '#c8d8ff55'},transparent);animation:s8Wave ${5 + k}s ease-in-out ${-k * 1.4}s infinite alternate`);
    scBanks(box, 2, 40, 12, L ? '#ffffffcc' : '#c8d0e844', {w: 80, h: 10, blur: 12, d: 45});
    const rock = scPal('#0c0a12', '#5a5a6a'), roof = scPal('#161018', '#8a5a4a'), wall = scPal('#241a20', '#e8d8c0');
    let town = `<path fill="${rock}" d="M30 100L38 70Q55 58 72 64Q90 60 100 66L100 100Z"/>`;
    [[48, 66], [58, 62], [68, 62], [78, 60], [88, 62]].forEach(([x, y], k) => { town += `<rect fill="${wall}" x="${x}" y="${y}" width="7" height="5"/><path fill="${roof}" d="M${x - 1} ${y}L${x + 3.5} ${y - 4}L${x + 8} ${y}Z"/><rect fill="#ffc23a" x="${x + 2.5}" y="${y + 1.5}" width="1.6" height="1.8" style="animation:s7Flick ${(.8 + k * .2).toFixed(1)}s ease-in-out ${-k * .3}s infinite alternate"/>`; });
    scLayer(box, town, 50);
    scDots(box, 22, 'twinkle', 'width:3px;height:3px;border-radius:50%;background:#fff;opacity:.7', [2, 5], [70, 92]);
  },

  // Inland cities: a river town in afternoon light. The river glints, smoke curls from chimneys, clouds drift.
  riverbend(box) {
    const L = scLight();
    scSky(box, L ? '#7ec0f0' : '#141a3c', L ? '#fff0d8' : '#7a5a7a');
    scOrb(box, '78%', '14vh', 60, L ? '#fff8d0' : '#ffe0b8', L ? '#ffe49a88' : '#ffa87a55');
    scBanks(box, 3, 8, 10, L ? '#ffffffbb' : '#ffd8c033');
    scHills(box, L ? '#9ac090' : '#223040', 52, 40, 52, 12);
    const wall = scPal('#241c2a', '#e8d4b8'), roof = scPal('#140c18', '#b0583e');
    let town = '';
    [4, 13, 22, 31, 66, 75, 84, 93].forEach((x, k) => { const h = 6 + (k * 7 % 5), y = 100 - h - 8 + (k % 2) * 2; town += `<rect fill="${wall}" x="${x}" y="${y}" width="8" height="${h}"/><path fill="${roof}" d="M${x - 1} ${y}L${x + 4} ${y - 5}L${x + 9} ${y}Z"/><rect fill="#ffc23a" x="${x + 2.5}" y="${y + 2}" width="1.6" height="1.8" opacity="${L ? 0 : 1}"/>`; });
    town += `<rect fill="${wall}" x="44" y="50" width="5" height="26"/><path fill="${roof}" d="M43 50L46.5 36L50 50Z"/>`;
    scLayer(box, town, 46);
    scLayer(box, `<path fill="${L ? '#5ab0e0' : '#2a4a7a'}" d="M38 60Q46 70 40 80Q34 90 44 100L66 100Q56 90 62 80Q68 70 60 60Z"/>`, 40);
    scDots(box, 20, 'twinkle', 'width:12px;height:2px;border-radius:2px;background:#fff;box-shadow:0 0 6px #fff', [1.5, 4], [80, 98]);
    for (let k = 0; k < 4; k++) sceneEl(box, 'sc-smoke', '', `${scAbs}left:${[10, 31, 75, 93][k]}%;top:82vh;width:50px;height:50px;border-radius:50%;background:radial-gradient(${L ? '#ffffffaa' : '#b8b0c866'},transparent 70%);filter:blur(8px);animation:s8Up ${9 + k * 2}s ease-out ${-k * 3}s infinite`);
  },

  // Medieval towns and kingdoms, realms, alliances, knights: a castle on its hill. Banners snap, torches flicker, clouds roll by.
  castlehill(box) {
    const L = scLight();
    scSky(box, L ? '#7ab8ee' : '#10142e', L ? '#fff0d0' : '#8a5a6a');
    if (!L) scDots(box, 36, 'twinkle', scGlowDot('#fff', '#fff6', 2), [3, 8], [0, 40]);
    scOrb(box, '24%', '26vh', 60, L ? '#fff8d0' : '#ffe8d0', L ? '#ffe49a88' : '#ffb08a55');
    scBanks(box, 3, 12, 11, L ? '#ffffffbb' : '#ffd8c033');
    scHills(box, L ? '#a8c8a0' : '#26343a', 46, 38, 50, 14);
    const c = scPal('#120e18', '#7a7488'), flag = ['#c82a2a', '#2a5ac8', '#e8b02a'];
    const [h0, h1] = scSpan(66);
    let castle = `<path fill="${c}" d="M${Math.min(0, h0).toFixed(1)} 100L${Math.min(0, h0).toFixed(1)} 72Q30 58 50 60Q75 58 ${Math.max(100, h1).toFixed(1)} 70L${Math.max(100, h1).toFixed(1)} 100Z"/><rect fill="${c}" x="30" y="46" width="40" height="22"/>`;
    for (let x = 30; x < 70; x += 5) castle += `<rect fill="${c}" x="${x}" y="43" width="3" height="4"/>`;
    [[26, 32, 8], [66, 28, 8], [46, 22, 8]].forEach(([x, y, w], k) => { castle += `<rect fill="${c}" x="${x}" y="${y}" width="${w}" height="${72 - y}"/><path fill="${c}" d="M${x - 1} ${y}L${x + w / 2} ${y - 9}L${x + w + 1} ${y}Z"/><rect fill="#ffc23a" x="${x + w / 2 - .7}" y="${y + 6}" width="1.4" height="3" style="animation:s7Flick ${(.7 + k * .2).toFixed(1)}s ease-in-out infinite alternate"/><path d="M${x + w / 2} ${y - 9}L${x + w / 2} ${y - 17}" stroke="${c}" stroke-width="1" fill="none"/><path fill="${flag[k]}" style="transform-box:fill-box;transform-origin:0 50%;animation:s10Flag ${(1.2 + k * .3).toFixed(1)}s ease-in-out infinite alternate" d="M${x + w / 2} ${y - 17}L${x + w / 2 + 8} ${y - 15}L${x + w / 2} ${y - 12}Z"/>`; });
    scLayer(box, castle, 66);
    scBanks(box, 2, 66, 10, L ? '#ffffffbb' : '#c8d0e033', {w: 70, h: 9, blur: 12, d: 50});
    const [g0, g1] = scSpan(22);
    scLayer(box, `<path fill="${scPal('#0a1210', '#4a7a4e')}" d="${scRidge(22, 88, 94, 8)}"/>${scBlades(g0, g1, 2.4, 5, 12, scPal('#122a1c', '#3a8a50'), 2)}`, 22);
  },

  // Fantasy towns and restaurants: a village at night strung with lanterns. They sway, lanterns float up, windows glow.
  lanternnight(box) {
    const L = scLight();
    scSky(box, L ? '#a89ae0' : '#0a0a24', L ? '#ffd8c8' : '#4a2a5a');
    if (!L) scDots(box, 44, 'twinkle', scGlowDot('#fff', '#fff6', 2), [3, 8], [0, 40]);
    scHills(box, L ? '#8a7ab8' : '#1a1438', 56, 40, 52, 12);
    let roofs = '';
    const roof = scPal('#0e0a1c', '#6a4a6a');
    for (let x = -2; x < 100; x += 14) { const h = sceneRand(10, 22); roofs += `<rect fill="${roof}" x="${x}" y="${100 - h}" width="12" height="${h}"/><path fill="${roof}" d="M${x - 1} ${100 - h}L${x + 6} ${100 - h - 7}L${x + 13} ${100 - h}Z"/><rect fill="#ffc23a" x="${x + 4}" y="${100 - h + 4}" width="2.4" height="3" style="animation:s7Flick ${sceneRand(.6, 1.6).toFixed(1)}s ease-in-out ${-sceneRand(0, 2).toFixed(1)}s infinite alternate"/>`; }
    scLayer(box, roofs, 40);
    for (let k = 0; k < 2; k++) { let str = `<path fill="none" stroke="${scPal('#2a1a3a', '#6a4a6a')}" stroke-width=".4" d="M0 ${12 + k * 14}Q25 ${24 + k * 14} 50 ${12 + k * 14}Q75 ${24 + k * 14} 100 ${12 + k * 14}"/>`; for (let j = 0; j < 8; j++) { const t = j / 7, x = 6 + t * 88, y = 12 + k * 14 + 12 * Math.sin(t * Math.PI) * (j % 2 ? .95 : .9); str += `<circle fill="${['#ff6a4a', '#ffc23a', '#ff9a3a'][j % 3]}" cx="${x.toFixed(1)}" cy="${(y + 1.5).toFixed(1)}" r="1.6" style="animation:s6Breathe ${(1.5 + j * .3).toFixed(1)}s ease-in-out ${-j * .4}s infinite alternate"/>`; } sceneLayer(box, 'sc-string', str, '0 0 100 100', 'xMidYMin').style.cssText += `;${scAbs}inset:20vh 0 auto 0;height:40vh`; }
    scDots(box, 12, 'rise', 'width:10px;height:14px;border-radius:3px;background:#ffb04a;box-shadow:0 0 14px 5px #ff8a2a99', [14, 24]);
  },

  // Sci-fi towns: a colony on a red world. Two moons hang over lit domes, dust blows low, beacons blink.
  redplanet(box) {
    const L = scLight();
    scSky(box, L ? '#e89a6a' : '#1a0a1a', L ? '#ffd8a8' : '#8a3a3a');
    if (!L) scDots(box, 40, 'twinkle', scGlowDot('#fff', '#fff6', 2), [3, 8], [0, 34]);
    scOrb(box, '24%', '16vh', 70, L ? '#fff0d8' : '#e8d8c8', L ? '#ffe0b888' : '#ffb08a55');
    scOrb(box, '62%', '10vh', 34, L ? '#e8d0c0' : '#a8c8e8', L ? '#ffd0a066' : '#8ab8ff44');
    scHills(box, L ? '#c8704a' : '#4a1a22', 44, 44, 58, 12);
    scBanks(box, 2, 52, 12, L ? '#ffe0b8aa' : '#d88a6a33', {w: 70, h: 9, blur: 12, d: 40});
    const dome = scPal('#2a1a24', '#a8583a');
    let colony = `<path fill="${dome}" d="M0 100L0 82Q30 76 60 80Q85 76 100 82L100 100Z"/>`;
    [[18, 9], [42, 13], [70, 8]].forEach(([x, r], k) => { colony += `<path fill="${scPal('#4a3a4e', '#d8a888')}" d="M${x - r} 84A${r} ${r} 0 0 1 ${x + r} 84Z"/><rect fill="#7affd8" x="${x - 2}" y="${84 - r * .55}" width="4" height="2.4" opacity="${L ? .5 : .95}" style="animation:s7Flick ${(1 + k * .3).toFixed(1)}s ease-in-out infinite alternate"/><path d="M${x + r * .5} ${84 - r * .8}L${x + r * .5} ${84 - r * 1.6}" stroke="${dome}" stroke-width=".6"/><circle fill="#ff4a4a" cx="${x + r * .5}" cy="${84 - r * 1.6}" r=".9" style="animation:s6Breathe ${(1.2 + k * .5).toFixed(1)}s linear infinite alternate"/>`; });
    scLayer(box, colony, 36);
    scBanks(box, 2, 84, 6, L ? '#ffe0b8cc' : '#d88a6a44', {w: 60, h: 6, blur: 8, d: 25});
    scDots(box, 22, 'twinkle', 'width:3px;height:2px;background:#e8a888;opacity:.7', [1.5, 4], [70, 98]);
  },

  // Continents: a world seen from orbit. The globe turns, clouds slide over it, the atmosphere glows, stars glint.
  worldglobe(box) {
    const L = scLight();
    scSky(box, L ? '#b8c8e8' : '#02030a', L ? '#e8eefc' : '#0a1030');
    scDots(box, 70, 'twinkle', scGlowDot(L ? '#8a9ac8' : '#fff', '#fff4', 2), [3, 8]);
    const size = 300;
    scGlow(box, `left:50%;top:44vh;width:${size + 60}px;height:${size + 60}px;margin:${-(size + 60) / 2}px 0 0 ${-(size + 60) / 2}px;border-radius:50%;background:radial-gradient(${L ? '#7ab4ff99' : '#4a90ff66'},transparent 68%);animation:s6Breathe 6s ease-in-out infinite alternate`);
    const land = scPal('#3a8a4a', '#5aaa5a'), desert = scPal('#b89a5a', '#d8c07a');
    let lands = '';
    for (let k = 0; k < 14; k++) { const x = sceneRand(0, 100), y = sceneRand(10, 90), r = sceneRand(6, 16); lands += `<ellipse fill="${k % 4 ? land : desert}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${r.toFixed(1)}" ry="${(r * .6).toFixed(1)}"/><ellipse fill="${k % 4 ? land : desert}" cx="${(x + 100).toFixed(1)}" cy="${y.toFixed(1)}" rx="${r.toFixed(1)}" ry="${(r * .6).toFixed(1)}"/>`; }
    let clouds = '';
    for (let k = 0; k < 10; k++) { const x = sceneRand(0, 100), y = sceneRand(8, 92); clouds += `<ellipse fill="#ffffff" opacity=".75" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${sceneRand(8, 16).toFixed(1)}" ry="2"/><ellipse fill="#ffffff" opacity=".75" cx="${(x + 100).toFixed(1)}" cy="${y.toFixed(1)}" rx="${sceneRand(8, 16).toFixed(1)}" ry="2"/>`; }
    const globe = sceneEl(box, 'sc-globe', '', `${scAbs}left:50%;top:44vh;width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px;border-radius:50%;overflow:hidden;background:${L ? '#3a7ad8' : '#1a4a9a'};box-shadow:inset -50px -30px 70px #000a`);
    for (const [inner, d] of [[lands, 90], [clouds, 55]]) { const strip = sceneEl(globe, 'sc-strip', sceneSvg(inner, '0 0 200 100'), `${scAbs}left:0;top:0;width:200%;height:100%;animation:s10Slide ${d}s linear infinite`); const svg = strip.querySelector('svg'); svg.setAttribute('preserveAspectRatio', 'none'); svg.style.cssText = 'display:block;width:100%;height:100%'; }
    sceneEl(globe, 'sc-shade', '', `${scAbs}inset:0;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff3,transparent 45%,#0008 100%)`);
  },

  // Goblins, industry, inventions: a smoky industrial dusk. Chimneys pour smoke, furnace windows burn, great gears turn behind.
  smokestacks(box) {
    const L = scLight();
    scSky(box, L ? '#b8a898' : '#14100e', L ? '#f0d8b8' : '#6a3a2a');
    const gear = (x, y, r, d) => sceneEl(box, 'sc-gear', sceneSvg(`<circle fill="none" stroke="${scPal('#2a2020', '#8a7a6a')}" stroke-width="10" stroke-dasharray="${(2 * Math.PI * r / 18).toFixed(1)} ${(2 * Math.PI * r / 18).toFixed(1)}" cx="50" cy="50" r="${r}"/><circle fill="none" stroke="${scPal('#2a2020', '#8a7a6a')}" stroke-width="5" cx="50" cy="50" r="${r - 6}"/><circle fill="${scPal('#2a2020', '#8a7a6a')}" cx="50" cy="50" r="6"/>`, '0 0 100 100'), `${scAbs}left:${x}%;top:${y}vh;width:${r * 7}px;height:${r * 7}px;margin:${-r * 3.5}px 0 0 ${-r * 3.5}px;opacity:.7;animation:s9Spin ${d}s linear infinite`);
    gear(22, 30, 40, 60); gear(60, 44, 30, -45); gear(90, 24, 34, 70);
    const s = scPal('#0c0808', '#4a3e38');
    let mills = '';
    [4, 24, 44, 66, 84].forEach((x, k) => { const h = sceneRand(20, 40); mills += `<rect fill="${s}" x="${x}" y="${100 - h}" width="${k % 2 ? 14 : 10}" height="${h}"/>` + (k % 2 ? '' : `<rect fill="${s}" x="${x + 2}" y="${100 - h - 14}" width="4" height="14"/>`) + `<rect fill="#ff8a2a" x="${x + 2}" y="${100 - h + 6}" width="3" height="3" style="animation:s7Flick ${(.6 + k * .2).toFixed(1)}s ease-in-out infinite alternate"/>`; });
    scLayer(box, mills, 56);
    for (let k = 0; k < 4; k++) sceneEl(box, 'sc-smoke', '', `${scAbs}left:${[10, 30, 72, 90][k]}%;top:${[52, 50, 54, 48][k]}vh;width:90px;height:90px;border-radius:50%;background:radial-gradient(${L ? '#6a5e58bb' : '#6a5a5877'},transparent 70%);filter:blur(10px);animation:s8Up ${10 + k * 2}s ease-out ${-k * 3}s infinite`);
    scDots(box, 18, 'rise', scGlowDot('#ffb04a', '#ff6a1a99', 3), [5, 10]);
  },

  // Basilisks and minotaurs: a stone labyrinth. A corridor of arches runs back into the dark, torches flicker, mist creeps along the floor.
  stonemaze(box) {
    const L = scLight();
    scSky(box, L ? '#e8e0d0' : '#050408', L ? '#b8aea0' : '#1a1620');
    let arches = '';
    for (let k = 0; k < 7; k++) { const t = k / 7, w = 100 - t * 82, h = 100 - t * 78, x = (100 - w) / 2, y = 100 - h; arches += `<path fill="${scPal(['#241e2a', '#1e1824', '#18121e', '#120e18', '#0e0a14', '#0a0810', '#060408'][k], ['#a89c8c', '#988c7c', '#8a7e70', '#7c7064', '#706458', '#64584c', '#584c42'][k])}" d="M${x.toFixed(1)} 100L${x.toFixed(1)} ${(y + w / 2).toFixed(1)}A${(w / 2).toFixed(1)} ${(w / 2).toFixed(1)} 0 0 1 ${(x + w).toFixed(1)} ${(y + w / 2).toFixed(1)}L${(x + w).toFixed(1)} 100L${(x + w - w * .12).toFixed(1)} 100L${(x + w - w * .12).toFixed(1)} ${(y + w / 2).toFixed(1)}A${(w * .38).toFixed(1)} ${(w * .38).toFixed(1)} 0 0 0 ${(x + w * .12).toFixed(1)} ${(y + w / 2).toFixed(1)}L${(x + w * .12).toFixed(1)} 100Z"/>`; }
    scLayer(box, arches, 100);
    scGlow(box, `left:50%;top:30vh;width:30vw;height:50vh;margin-left:-15vw;border-radius:50%;background:radial-gradient(${L ? '#fff8e0aa' : '#ffd08a33'},transparent 70%);animation:s6Breathe 4s ease-in-out infinite alternate`);
    for (const x of [8, 92, 22, 78]) sceneEl(box, 'sc-torch', '', `${scAbs}left:${x}%;top:${x > 15 && x < 85 ? 40 : 52}vh;width:${x > 15 && x < 85 ? 8 : 12}px;height:${x > 15 && x < 85 ? 12 : 18}px;margin-left:-5px;border-radius:50% 50% 30% 30%;background:linear-gradient(#ffe08a,#ff6a1a);box-shadow:0 0 24px 10px #ff8a2a88;animation:s7Flick .6s ease-in-out ${-x / 30}s infinite alternate`);
    scBanks(box, 3, 76, 6, L ? '#ffffffbb' : '#a8a0c033', {w: 80, h: 8, blur: 12, d: 35});
    scDots(box, 24, 'twinkle', scGlowDot('#ffe0a0', '#ffc27a88', 2), [3, 7], [20, 90]);
  },

  // ---- Batch 7: dark, devout and cosy places ----

  // Banshees and necromancy: a graveyard under a pale moon. Ground fog crawls between the stones, wisps rise, bare trees stand black.
  gravemist(box) {
    const L = scLight();
    scSky(box, L ? '#a8b4d0' : '#04060e', L ? '#e0e4f0' : '#1a2438');
    scOrb(box, '70%', '20vh', 80, L ? '#fffff4' : '#e8f0ff', L ? '#ffffff88' : '#9ab4ff66');
    scBanks(box, 3, 12, 10, L ? '#ffffffaa' : '#8a9ac033');
    scHills(box, L ? '#7a869a' : '#0c1220', 40, 40, 54, 12);
    const k = scPal('#04060a', '#3a4254');
    let yard = `<path fill="${k}" d="M0 100L0 82Q30 78 60 82Q85 78 100 82L100 100Z"/>`;
    [[10, 12], [24, 16], [40, 11], [58, 15], [76, 12], [90, 16]].forEach(([x, h]) => { yard += `<path fill="${k}" d="M${x} 90L${x} ${90 - h}Q${x + 3} ${90 - h - 4} ${x + 6} ${90 - h}L${x + 6} 90Z"/>`; });
    yard += `<path fill="none" stroke="${k}" stroke-width="1.6" d="M52 82Q50 60 54 46M54 46Q44 38 38 40M54 46Q62 36 70 34M52 62Q42 58 36 60"/>`;
    scLayer(box, yard, 50);
    scBanks(box, 3, 66, 7, L ? '#ffffffcc' : '#9aa8d044', {w: 80, h: 8, blur: 12, d: 38});
    scDots(box, 16, 'rise', scGlowDot('#b8f0ff', '#7ad8ff99', 5), [9, 16]);
  },

  // Cathedrals, chapels, sanctums, monasteries: a spired church against the moon, a rose window glowing, clouds drifting by.
  spirecloud(box) {
    const L = scLight();
    scSky(box, L ? '#98b4e8' : '#08081c', L ? '#fff0e0' : '#3a3058');
    if (!L) scDots(box, 40, 'twinkle', scGlowDot('#fff', '#fff6', 2), [3, 8], [0, 36]);
    scOrb(box, '30%', '24vh', 90, L ? '#fff8e8' : '#f0eaff', L ? '#ffe8c888' : '#b8a8ff66');
    scBanks(box, 3, 10, 11, L ? '#ffffffbb' : '#a8a0d033');
    const c = scPal('#08060e', '#5a5470');
    let ch = `<path fill="${c}" d="M0 100L0 80L100 80L100 100Z"/><rect fill="${c}" x="26" y="50" width="48" height="32"/><path fill="${c}" d="M24 50L50 34L76 50Z"/>`;
    [[20, 10, 6], [74, 10, 6]].forEach(([x, w, k]) => { ch += `<rect fill="${c}" x="${x}" y="30" width="${w}" height="52"/><path fill="${c}" d="M${x - 1} 30L${x + w / 2} 6L${x + w + 1} 30Z"/>`; });
    ch += `<rect fill="${c}" x="47" y="26" width="6" height="26"/><path fill="${c}" d="M46 26L50 8L54 26Z"/>`;
    ch += `<circle fill="#ffc87a" cx="50" cy="56" r="6" style="animation:s7Flick 2.4s ease-in-out infinite alternate"/>`;
    [[30, 62], [38, 62], [62, 62], [70, 62]].forEach(([x, y], i) => { ch += `<rect fill="#ffc87a" x="${x}" y="${y}" width="2.6" height="7" opacity="${L ? .5 : .95}" style="animation:s7Flick ${(1.4 + i * .4).toFixed(1)}s ease-in-out infinite alternate"/>`; });
    scLayer(box, ch, 62);
    scBanks(box, 2, 68, 8, L ? '#ffffffcc' : '#a8a0d044', {w: 80, h: 9, blur: 12, d: 42});
  },

  // Thorny forests and vines: a wall of briars. Black thorny stems writhe slowly, pale roses glow, petals fall.
  thornwall(box) {
    const L = scLight();
    scSky(box, L ? '#c8d8b8' : '#0a1210', L ? '#f0f0d0' : '#2a3a2a');
    scBeams(box, 2, L ? '#fff6a066' : '#c8ffb033', 20, 40, 60, 10);
    for (let layer = 0; layer < 3; layer++) {
      let vines = '';
      for (let k = 0; k < 5; k++) { const x = sceneRand(0, 100), y1 = sceneRand(10, 40), y2 = sceneRand(50, 90), dx = sceneRand(-30, 30); vines += `<path fill="none" stroke="${[scPal('#1a2a1a', '#6a8a5a'), scPal('#101e12', '#4a6a40'), scPal('#08120a', '#2e4a2c')][layer]}" stroke-width="${2.6 + layer * 1.4}" stroke-linecap="round" vector-effect="non-scaling-stroke" d="M${x.toFixed(1)} 100Q${(x + dx).toFixed(1)} ${y2.toFixed(1)} ${(x - dx / 2).toFixed(1)} ${y1.toFixed(1)}"/>`; for (let t = 0; t < 4; t++) { const ty = sceneRand(20, 90), tx = x + dx * (1 - ty / 100) * .6; vines += `<path fill="${[scPal('#1a2a1a', '#6a8a5a'), scPal('#101e12', '#4a6a40'), scPal('#08120a', '#2e4a2c')][layer]}" d="M${tx.toFixed(1)} ${ty.toFixed(1)}l-1.2 -2.4l2.4 0.6Z"/>`; } if (k % 2 === layer % 2) vines += `<circle fill="${scPal('#ff7a9a', '#ff5a7a')}" cx="${(x - dx / 2).toFixed(1)}" cy="${y1.toFixed(1)}" r="2.2" style="animation:s6Breathe ${(2 + k).toFixed(1)}s ease-in-out infinite alternate"/>`; }
      const n = scLayer(box, vines, 100, 'xMidYMax'); n.style.animation = `s9Sway ${6 + layer * 2}s ease-in-out ${-layer * 2}s infinite alternate`; n.style.transformOrigin = '50% 100%';
    }
    scBanks(box, 2, 70, 10, L ? '#ffffffaa' : '#a8c8a033', {w: 80, h: 9, blur: 12, d: 40});
    scDots(box, 16, 'fall', `width:7px;height:5px;border-radius:50% 0;background:${scPal('#ff8aaa', '#ff6a8a')}`, [10, 17]);
  },

  // Hearths, inns and companions: a firelit room. The fire dances, embers rise, warm light pulses on the walls.
  firelight(box) {
    const L = scLight();
    scSky(box, L ? '#d8b898' : '#0c0706', L ? '#f0d0a8' : '#2a1410');
    let bricks = '';
    for (let r = 0; r < 14; r++) for (let c = 0; c < 8; c++) bricks += `<rect fill="${scPal(r % 2 ? '#241410' : '#2a1812', r % 2 ? '#b89070' : '#c49c7c')}" x="${(c * 13 + (r % 2) * 6.5 - 4).toFixed(1)}" y="${(r * 7.2).toFixed(1)}" width="12.4" height="6.6" opacity=".85"/>`;
    scLayer(box, bricks, 100, 'xMidYMin');
    scGlow(box, `left:50%;top:50vh;width:120vw;height:90vh;margin:-45vh 0 0 -60vw;border-radius:50%;background:radial-gradient(${L ? '#ffb04a55' : '#ff8a2a66'},transparent 65%);animation:s6Breathe 2.8s ease-in-out infinite alternate`);
    scLayer(box, `<path fill="${scPal('#0a0605', '#4a2e22')}" d="M12 100L12 64L88 64L88 100Z"/><path fill="${scPal('#050302', '#2a1810')}" d="M20 100L20 70Q50 56 80 70L80 100Z"/><rect fill="${scPal('#1a0e0a', '#6a4632')}" x="8" y="58" width="84" height="6"/>`, 66);
    for (let k = 0; k < 5; k++) sceneEl(box, 'sc-flame', '', `${scAbs}left:${40 + k * 5}%;bottom:7vh;width:${80 - Math.abs(k - 2) * 12}px;height:${190 - Math.abs(k - 2) * 34}px;margin-left:-36px;border-radius:50% 50% 30% 30%;background:linear-gradient(${['#ffe08a', '#ffc23a', '#ff8a2a'][k % 3]},#ff4a1a 70%,transparent);filter:blur(1.5px);transform-origin:50% 100%;animation:s10Flame ${(.7 + k * .13).toFixed(2)}s ease-in-out ${-k * .2}s infinite`);
    scDots(box, 30, 'rise', scGlowDot('#ffc23a', '#ff6a1a99', 3), [3, 7]);
  },

  // Cyclopes and dwarven alehouses: a roaring forge. The furnace glows, sparks fly, heat shimmers over the anvil.
  emberforge(box) {
    const L = scLight();
    scSky(box, L ? '#c8a888' : '#0a0606', L ? '#e8c098' : '#2a1208');
    scGlow(box, `left:50%;top:56vh;width:130vw;height:80vh;margin:-40vh 0 0 -65vw;border-radius:50%;background:radial-gradient(${L ? '#ff9a3a66' : '#ff6a1a77'},transparent 65%);animation:s6Breathe 2.2s ease-in-out infinite alternate`);
    scLayer(box, `<path fill="${scPal('#120a08', '#5a3a28')}" d="M20 100L20 56Q50 38 80 56L80 100Z"/><path fill="#ff8a2a" d="M30 100L30 62Q50 50 70 62L70 100Z" style="animation:s7Flick .9s ease-in-out infinite alternate"/><path fill="#ffd23a" d="M38 100L38 70Q50 62 62 70L62 100Z" style="animation:s7Flick .6s ease-in-out infinite alternate"/>`, 60);
    scLayer(box, `<path fill="${scPal('#050303', '#2a1a12')}" d="M0 100L0 88L100 88L100 100Z"/><path fill="${scPal('#050303', '#2a1a12')}" d="M34 88L36 80L64 80L66 88Z"/><rect fill="${scPal('#050303', '#2a1a12')}" x="46" y="86" width="8" height="6"/>`, 30);
    scDots(box, 44, 'rise', scGlowDot('#ffd23a', '#ff6a1a', 3), [2.5, 6]);
    scBanks(box, 2, 30, 14, L ? '#6a5a5a55' : '#5a4a4a44', {w: 70, h: 12, blur: 14, d: 30});
  },

  // Rock and metal: a stage in smoke and light. Coloured beams sweep, haze rolls, the floor glows.
  stagelights(box) {
    const L = scLight();
    scSky(box, L ? '#2a2038' : '#04030a', L ? '#5a4070' : '#1a1030');
    const cols = ['#ff2a8a', '#2ae6ff', '#ffe02a', '#8a4aff', '#ff6a2a', '#2aff8a'];
    for (let k = 0; k < 6; k++) { const b = sceneEl(box, 'sc-spot', '', `${scAbs}left:${8 + k * 16}%;top:-4vh;width:90px;height:90vh;margin-left:-45px;background:linear-gradient(${cols[k]}aa,transparent 85%);clip-path:polygon(44% 0,56% 0,100% 100%,0 100%);transform-origin:50% 0;animation:s10Sweep ${(3 + k * .7).toFixed(1)}s ease-in-out ${-k * 1.1}s infinite alternate;opacity:.7`); }
    scBanks(box, 3, 50, 10, '#c8b8ff33', {w: 90, h: 14, blur: 16, d: 30});
    scLayer(box, `<path fill="#0a0810" d="M0 100L0 84L100 84L100 100Z"/><rect fill="#1a1428" x="0" y="82" width="100" height="2"/>`, 22);
    scGlow(box, `inset:auto 0 0 0;height:20vh;background:linear-gradient(transparent,#ff2a8a44);animation:s6Breathe 1.6s ease-in-out infinite alternate`);
    scDots(box, 24, 'twinkle', scGlowDot('#fff', '#fff8', 2), [1.5, 4]);
  },

  // Pop: a mirror ball in a dark room. Spots of coloured light wheel over the walls, colours pulse.
  mirrorlight(box) {
    const L = scLight();
    scSky(box, L ? '#40285a' : '#08040e', L ? '#7a4a8a' : '#2a1040');
    const cols = ['#ff2a8a', '#2ae6ff', '#ffe02a', '#8a4aff'];
    cols.forEach((c, k) => scGlow(box, `left:${15 + k * 24}%;top:${30 + (k % 2) * 30}vh;width:70vw;height:50vh;margin:-25vh 0 0 -35vw;border-radius:50%;background:radial-gradient(${c}55,transparent 65%);animation:s6Breathe ${(2.4 + k * .6).toFixed(1)}s ease-in-out ${-k * .8}s infinite alternate`));
    scDots(box, 70, 'twinkle', `width:6px;height:6px;background:#fff;box-shadow:0 0 10px 3px #fffc;transform:rotate(45deg)`, [.8, 2.4]);
    sceneEl(box, 'sc-string', '', `${scAbs}left:50%;top:0;width:2px;height:12vh;background:#aaa`);
    const ball = sceneEl(box, 'sc-ball', '', `${scAbs}left:50%;top:12vh;width:96px;height:96px;margin-left:-48px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff,#aab 40%,#556);box-shadow:0 0 50px 14px #ffffff55;overflow:hidden`);
    sceneEl(ball, 'sc-tiles', '', `${scAbs}inset:0;background:repeating-linear-gradient(0deg,#0004 0 3px,transparent 3px 8px),repeating-linear-gradient(90deg,#0004 0 3px,transparent 3px 8px);animation:s10Slide 3s linear infinite;width:200%`);
  },

  // Alleys, bars, guilds, rebels, orders: a back street at night. A lamp flickers, steam curls from a grate, the wet ground gleams.
  backstreet(box) {
    const L = scLight();
    scSky(box, L ? '#a8a0c0' : '#06060e', L ? '#d8d0e0' : '#1c1830');
    const w = scPal('#14101a', '#6a5e78'), b = scPal('#0c0a12', '#54486a');
    let st = `<path fill="${w}" d="M0 0L0 100L26 100L34 70L34 12Z"/><path fill="${w}" d="M100 0L100 100L74 100L66 70L66 12Z"/><rect fill="${b}" x="34" y="12" width="32" height="58"/>`;
    for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) st += `<rect fill="#ffc23a" x="${4 + c * 8}" y="${8 + r * 14}" width="4" height="5" opacity="${(r * 3 + c) % 4 === 0 ? 1 : .08}" style="animation:s7Flick ${sceneRand(.8, 2).toFixed(1)}s ease-in-out infinite alternate"/>`;
    scLayer(box, st, 100, 'xMidYMin');
    scGlow(box, `left:50%;top:44vh;width:60vw;height:40vh;margin:-20vh 0 0 -30vw;border-radius:50%;background:radial-gradient(${L ? '#ffd88a88' : '#ffb04a55'},transparent 65%);animation:s7Flick 1.3s ease-in-out infinite alternate`);
    sceneEl(box, 'sc-lamp', '', `${scAbs}left:50%;top:44vh;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:#ffe08a;box-shadow:0 0 20px 8px #ffb04a;animation:s7Flick 1.3s ease-in-out infinite alternate`);
    sceneEl(box, 'sc-wet', '', `${scAbs}inset:auto 0 0 0;height:22vh;background:linear-gradient(transparent,${L ? '#ffd88a44' : '#ffb04a33'} 40%,${L ? '#0002' : '#0008'})`);
    for (let k = 0; k < 3; k++) sceneEl(box, 'sc-steam', '', `${scAbs}left:${44 + k * 6}%;top:84vh;width:70px;height:70px;border-radius:50%;background:radial-gradient(${L ? '#ffffffaa' : '#b8b0c866'},transparent 70%);filter:blur(8px);animation:s8Up ${7 + k}s ease-out ${-k * 2.4}s infinite`);
    scDots(box, 40, 'fall', `width:1.5px;height:14px;background:linear-gradient(transparent,${L ? '#6a7a9a88' : '#9ab4e077'})`, [.7, 1.3]);
  },

  // Cats and moody bedrooms: a rainy window at dusk. City lights blur behind the glass, raindrops run down, the sill glows warm.
  rainwindow(box) {
    const L = scLight();
    scSky(box, L ? '#98a8c8' : '#0a0e1e', L ? '#e0d4d8' : '#3a2a4a');
    for (let k = 0; k < 22; k++) sceneEl(box, 'sc-bokeh', '', `${scAbs}left:${sceneRand(2, 98).toFixed(0)}%;top:${sceneRand(52, 86).toFixed(0)}vh;width:${sceneRand(14, 34).toFixed(0)}px;height:${sceneRand(14, 34).toFixed(0)}px;border-radius:50%;background:${['#ffc23a', '#ff8a5a', '#8ad0ff', '#ffe8a0', '#ff9ac8'][k % 5]};opacity:.55;filter:blur(3px);animation:s6Breathe ${sceneRand(2, 6).toFixed(1)}s ease-in-out ${-sceneRand(0, 4).toFixed(1)}s infinite alternate`);
    scDots(box, 50, 'twinkle', `width:5px;height:8px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:${L ? '#ffffffbb' : '#c8dcff77'};box-shadow:inset -1px -1px 2px #0004`, [3, 8]);
    scDots(box, 18, 'fall', `width:3px;height:10px;border-radius:50%;background:${L ? '#ffffffcc' : '#c8dcff99'}`, [4, 9]);
    const f = scPal('#06060a', '#4a4040');
    sceneEl(box, 'sc-frame', sceneSvg(`<rect fill="${f}" x="0" y="0" width="100" height="5"/><rect fill="${f}" x="0" y="0" width="4" height="100"/><rect fill="${f}" x="96" y="0" width="4" height="100"/><rect fill="${f}" x="48" y="0" width="4" height="100"/><rect fill="${f}" x="0" y="92" width="100" height="8"/>`, '0 0 100 100'), `${scAbs}inset:0`).querySelector('svg').setAttribute('preserveAspectRatio', 'none');
    scGlow(box, `inset:auto 0 0 0;height:16vh;background:linear-gradient(transparent,${L ? '#ffd8a066' : '#ffb04a44'});animation:s6Breathe 4s ease-in-out infinite alternate`);
  },

  // ---- Batch 8: pets, parks and small places ----

  // Dogs and ball games: a park. Trees sway, clouds drift, pollen floats; lamps glow at dusk.
  greenpark(box) {
    const L = scLight();
    scSky(box, L ? '#78c0f0' : '#141a3c', L ? '#e8f6ff' : '#8a5a7a');
    scOrb(box, '80%', '12vh', 60, L ? '#fff8d0' : '#ffe0b8', L ? '#ffe49a88' : '#ffa87a55');
    scBanks(box, 3, 8, 10, L ? '#ffffffbb' : '#ffd8c033');
    scHills(box, L ? '#8cc880' : '#1e3a30', 46, 44, 56, 12);
    let trees = '';
    [10, 30, 70, 90].forEach((x, k) => { const h = sceneRand(22, 32); trees += `<g style="transform-box:fill-box;transform-origin:50% 100%;animation:s9Sway ${4 + k}s ease-in-out ${-k}s infinite alternate"><rect fill="${scPal('#2a1a14', '#6a4a30')}" x="${x - 1}" y="${100 - h}" width="2" height="${h}"/><circle fill="${scPal('#1e4a30', '#4aaa50')}" cx="${x}" cy="${100 - h - 4}" r="${sceneRand(8, 11).toFixed(1)}"/></g>`; });
    scLayer(box, trees, 52);
    scLayer(box, `<path fill="${scPal('#143a2a', '#5ab058')}" d="M0 100L0 70Q50 60 100 70L100 100Z"/><path fill="${scPal('#2a3a30', '#e8d8b0')}" d="M40 100Q46 80 52 70L56 70Q54 84 66 100Z"/>${scBlades(0, 100, 2, 5, 12, scPal('#1a5a3a', '#3a9a48'), 2)}`, 34);
    scDots(box, 22, 'twinkle', scGlowDot('#fff8c0', '#ffe68088', 3), [3, 7], [50, 90]);
    scDots(box, 10, 'fall', `width:8px;height:11px;border-radius:0 100%;background:${scPal('#8aaa4a', '#6aaa3a')}`, [10, 17]);
  },

  // Birds: the tops of the trees at dawn. The canopy rolls in the breeze, mist lies in the hollows, leaves tumble past.
  treetop(box) {
    const L = scLight();
    scSky(box, L ? '#88c4f0' : '#141a40', L ? '#ffe8c8' : '#a86a7a');
    scOrb(box, '50%', '36vh', 90, L ? '#fff6d0' : '#ffd8b0', L ? '#ffd8a099' : '#ff9a7a66');
    scBanks(box, 2, 14, 10, L ? '#ffffffbb' : '#ffd8c044');
    [[56, scPal('#2a4a5a', '#98c8b8'), 40], [66, scPal('#1e4040', '#6aaa88'), 32], [78, scPal('#10302a', '#3a8a58'), 26]].forEach(([top, c, vh], k) => {
      const [t0, t1] = scSpan(vh); let tops = ''; for (let x = t0 - 4; x < t1 + 8; x += 7) tops += `<circle fill="${c}" cx="${x}" cy="${sceneRand(10, 30).toFixed(1)}" r="${sceneRand(8, 13).toFixed(1)}"/>`;
      const n = scLayer(box, tops + `<rect fill="${c}" x="${(t0 - 5).toFixed(1)}" y="30" width="${(t1 - t0 + 15).toFixed(1)}" height="80"/>`, vh); n.style.animation = `s10Drift ${6 + k * 2}s ease-in-out ${-k}s infinite alternate`; });
    scBanks(box, 2, 70, 8, L ? '#ffffffcc' : '#c8c0e044', {w: 70, h: 9, blur: 12, d: 45});
    scDots(box, 16, 'fall', `width:9px;height:12px;border-radius:0 100%;background:${scPal('#8aaa4a', '#6aaa3a')}`, [10, 17]);
    scDots(box, 16, 'twinkle', scGlowDot('#fff6c0', '#ffe68088', 3), [3, 7], [40, 90]);
  },

  // Rats and mice: a cellar. A shaft of light from a small high window, dust turning in it, damp stone in the shadows.
  dustbeams(box) {
    const L = scLight();
    scSky(box, L ? '#a89888' : '#08070a', L ? '#c8b8a8' : '#1c1814');
    let stones = '';
    for (let r = 0; r < 16; r++) for (let c = 0; c < 6; c++) stones += `<rect fill="${scPal(r % 3 ? '#201a18' : '#1a1614', r % 3 ? '#a49484' : '#988878')}" x="${(c * 18 + (r % 2) * 9 - 6).toFixed(1)}" y="${(r * 6.4).toFixed(1)}" width="17" height="5.8" rx="1"/>`;
    scLayer(box, stones, 100, 'xMidYMin');
    sceneEl(box, 'sc-beam', '', `${scAbs}left:56%;top:6vh;width:30vw;height:92vh;background:linear-gradient(${L ? '#fff6c8aa' : '#ffe8a055'},transparent 90%);clip-path:polygon(20% 0,60% 0,100% 100%,0 100%);animation:s6Breathe 6s ease-in-out infinite alternate`);
    sceneEl(box, 'sc-window', '', `${scAbs}left:58%;top:3vh;width:22vw;height:10vh;background:${L ? '#fffbe0' : '#ffeebb'};box-shadow:0 0 40px 10px #ffe8a077;border-radius:2px 2px 0 0`);
    scDots(box, 60, 'twinkle', scGlowDot('#fff3c0', '#ffe08a88', 2), [3, 8], [10, 95]);
    sceneEl(box, 'sc-vig', '', `${scAbs}inset:0;background:radial-gradient(ellipse at 70% 30%,transparent 30%,${L ? '#00000033' : '#000000aa'})`);
    scBanks(box, 2, 80, 6, L ? '#ffffff88' : '#8a807033', {w: 70, h: 8, blur: 12, d: 40});
  },

  // Trees: a lone tree on a hill through all four seasons, leaf, gold, snow and blossom turning round and round.
  fourseasons(box) {
    scSky(box, scPal('#243a6a', '#88c4f0'), scPal('#6a7aa0', '#e8f4ff'));
    sceneEl(box, 'sc-tint', '', `${scAbs}inset:0;background:#fff;opacity:.0;mix-blend-mode:soft-light;animation:s10Sky 48s linear infinite`);
    scOrb(box, '76%', '14vh', 60, scPal('#e8eaff', '#fff8d0'), scPal('#aab4ff66', '#ffe49a88'));
    scBanks(box, 2, 10, 10, scPal('#ffffff22', '#ffffffbb'));
    const [f0, f1] = scSpan(40), fl = Math.min(-5, f0 - 5).toFixed(1), fr = Math.max(105, f1 + 5).toFixed(1);
    scLayer(box, `<path fill="#3a8a3a" style="animation:s10Ground 48s linear infinite" d="M${fl} 100L${fl} 72Q30 60 55 66Q85 60 ${fr} 70L${fr} 100Z"/>`, 40);
    let tree = `<path fill="${scPal('#2a1c14', '#6a4a30')}" d="M48 90L49 56L46 44L49 50L50 36L51 50L54 44L51 56L52 90Z"/>`;
    for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2; tree += `<circle style="animation:s10Season 48s linear ${-k * .3}s infinite" cx="${(50 + Math.cos(a) * 11 * (k % 2 ? .6 : 1)).toFixed(1)}" cy="${(36 + Math.sin(a) * 9).toFixed(1)}" r="${sceneRand(7, 9).toFixed(1)}"/>`; }
    tree += `<circle style="animation:s10Season 48s linear infinite" cx="50" cy="34" r="10"/>`;
    scLayer(box, tree, 62);
    scDots(box, 22, 'fall', 'width:7px;height:7px;border-radius:50%;background:#fff;opacity:.7', [10, 18]);
  },

  // Herbs: a dewy herb garden at sunrise. Rows sway, dew sparkles, mist lifts, the sun climbs.
  herbgarden(box) {
    const L = scLight();
    scSky(box, L ? '#a8d8f0' : '#1a2448', L ? '#fff0d0' : '#a87a6a');
    scOrb(box, '30%', '30vh', 80, L ? '#fff6d0' : '#ffd8b0', L ? '#ffe49a99' : '#ff9a7a66');
    scBanks(box, 2, 10, 10, L ? '#ffffffbb' : '#ffd8c044');
    scHills(box, L ? '#98c890' : '#26403a', 46, 44, 54, 12);
    let rows = '';
    const [r0, r1] = scSpan(40), [b0, b1] = scSpan(30);
    [[8, 60], [20, 74], [34, 88]].forEach(([y, w], r) => { rows += `<rect fill="${scPal('#2a1c14', '#7a5a3a')}" x="${(r0 + 2).toFixed(1)}" y="${52 + r * 14}" width="${(r1 - r0 - 4).toFixed(1)}" height="9"/>`; });
    scLayer(box, `<path fill="${scPal('#143a2a', '#6ab058')}" d="M${r0.toFixed(1)} 100L${r0.toFixed(1)} 50L${r1.toFixed(1)} 50L${r1.toFixed(1)} 100Z"/>${rows}`, 40);
    scLayer(box, [0, 1, 2].map(r => scBlades(b0 + 3, b1 - 3, 3 - r * .6, 4 + r * 3, 9 + r * 5, [scPal('#2a7a4a', '#4aaa58'), scPal('#3a8a4a', '#5ab868'), scPal('#4a9a52', '#7ac878')][r], 2 + r)).join(''), 30);
    scBanks(box, 2, 62, 8, L ? '#ffffffaa' : '#d8c8d044', {w: 70, h: 8, blur: 12, d: 40});
    scDots(box, 40, 'twinkle', scGlowDot('#fff', '#fffc', 3), [1.5, 4], [60, 98]);
  },

  // Incubi and succubi: a boudoir by moonlight. Sheer curtains billow at an open window, candles gutter, petals drift down.
  velvetmoon(box) {
    const L = scLight();
    scSky(box, L ? '#c8a0b8' : '#1a0612', L ? '#f0d0d8' : '#4a1428');
    sceneEl(box, 'sc-win', '', `${scAbs}left:50%;top:10vh;width:56vw;height:60vh;margin-left:-28vw;border-radius:28vw 28vw 0 0;background:linear-gradient(${L ? '#b8c8f0,#e8e0f4' : '#0a1030,#2a2a60'});box-shadow:0 0 40px #0008 inset`);
    scOrb(box, '54%', '28vh', 90, L ? '#fffbe8' : '#f4f0ff', L ? '#ffe8f088' : '#c8b0ff66');
    for (const [x, d] of [[16, 5], [84, 6.5]]) sceneEl(box, 'sc-curtain', '', `${scAbs}left:${x}%;top:6vh;width:30vw;height:72vh;margin-left:-15vw;background:linear-gradient(90deg,${L ? '#ffffff99' : '#e8c8d855'},${L ? '#ffffff44' : '#e8c8d822'});transform-origin:50% 0;animation:s10Billow ${d}s ease-in-out infinite alternate`);
    scLayer(box, `<rect fill="${scPal('#2a0a1a', '#8a3a4a')}" x="0" y="86" width="100" height="14"/><rect fill="${scPal('#3a0e22', '#a04a5c')}" x="6" y="78" width="88" height="10" rx="3"/>`, 30);
    for (const x of [10, 90]) { sceneEl(box, 'sc-cdl', '', `${scAbs}left:${x}%;bottom:12vh;width:10px;height:44px;margin-left:-5px;background:${scPal('#e8d8c8', '#f4ece0')};border-radius:2px`); sceneEl(box, 'sc-cfl', '', `${scAbs}left:${x}%;bottom:calc(12vh + 44px);width:12px;height:20px;margin-left:-6px;border-radius:50% 50% 30% 30%;background:linear-gradient(#ffe08a,#ff6a1a);box-shadow:0 0 22px 9px #ff8a2a88;transform-origin:50% 100%;animation:s10Flame .7s ease-in-out ${x / 40}s infinite`); }
    scDots(box, 16, 'fall', `width:8px;height:6px;border-radius:50% 0;background:${scPal('#a01a3a', '#d03a5a')}`, [10, 17]);
  },

  // Banks and relics: a treasury. Heaps of gold glitter in the dark, light slides across them, coins wink.
  goldvault(box) {
    const L = scLight();
    scSky(box, L ? '#c8b898' : '#0a0806', L ? '#e8d8b0' : '#2a2010');
    scGlow(box, `left:50%;top:70vh;width:120vw;height:70vh;margin:-35vh 0 0 -60vw;border-radius:50%;background:radial-gradient(${L ? '#ffd23a77' : '#ffc23a55'},transparent 65%);animation:s6Breathe 4s ease-in-out infinite alternate`);
    scBeams(box, 3, L ? '#fff2a077' : '#ffe08a33', 12, 30, 80, 10);
    let heap = `<path fill="${scPal('#8a6a1a', '#d8aa3a')}" d="M-5 100L-5 70Q20 50 45 62Q60 40 80 58Q95 52 105 66L105 100Z"/><path fill="${scPal('#b8902a', '#f0c850')}" d="M10 100L10 80Q30 66 50 76Q70 62 90 78L90 100Z"/>`;
    for (let k = 0; k < 24; k++) heap += `<ellipse fill="${scPal('#e8c040', '#fff0a0')}" cx="${sceneRand(5, 95).toFixed(1)}" cy="${sceneRand(66, 98).toFixed(1)}" rx="2" ry=".9" style="animation:s6Breathe ${sceneRand(1.5, 4).toFixed(1)}s ease-in-out ${-sceneRand(0, 3).toFixed(1)}s infinite alternate"/>`;
    scLayer(box, heap, 56);
    scDots(box, 40, 'twinkle', 'width:10px;height:10px;background:radial-gradient(#fff,transparent 70%)', [1, 3], [45, 98]);
    scDots(box, 14, 'rise', scGlowDot('#ffe08a', '#ffc23a99', 3), [8, 14]);
  },

  // Burrows and goblin clans: earth cut away. Roots sway in the dark soil, glowing fungi pulse, soil dust drifts down.
  underroot(box) {
    const L = scLight();
    scSky(box, L ? '#a8d4f0' : '#10182c', L ? '#e0f0e0' : '#2a3a3a');
    scLayer(box, `<path fill="${scPal('#1a3a24', '#5aaa48')}" d="M0 100L0 14Q50 8 100 14L100 100Z"/>`, 100, 'xMidYMax').style.top = '14vh';
    sceneEl(box, 'sc-soil', '', `${scAbs}left:0;right:0;top:20vh;bottom:0;background:linear-gradient(${L ? '#7a5a3a,#3a2a1a' : '#2a1c14,#0a0604'})`);
    let roots = '';
    for (let k = 0; k < 7; k++) { const x = sceneRand(4, 96), len = sceneRand(30, 60); roots += `<g style="transform-box:fill-box;transform-origin:50% 0;animation:s9Sway ${sceneRand(4, 8).toFixed(1)}s ease-in-out ${-sceneRand(0, 4).toFixed(1)}s infinite alternate"><path fill="none" stroke="${scPal('#4a3424', '#a88a62')}" stroke-width="1.8" stroke-linecap="round" vector-effect="non-scaling-stroke" d="M${x.toFixed(1)} 0Q${(x + sceneRand(-8, 8)).toFixed(1)} ${(len / 2).toFixed(1)} ${(x + sceneRand(-10, 10)).toFixed(1)} ${len.toFixed(1)}"/></g>`; }
    const r = scLayer(box, roots, 80, 'xMidYMin'); r.style.top = '20vh'; r.style.bottom = 'auto';
    scLayer(box, `<ellipse fill="${scPal('#050302', '#2a1a10')}" cx="50" cy="86" rx="46" ry="10"/><ellipse fill="${scPal('#0a0604', '#3a2414')}" cx="50" cy="66" rx="30" ry="6"/>`, 50);
    for (let k = 0; k < 8; k++) sceneEl(box, 'sc-fungus', '', `${scAbs}left:${sceneRand(6, 94).toFixed(0)}%;top:${sceneRand(40, 92).toFixed(0)}vh;width:8px;height:8px;border-radius:50%;background:#7affd8;box-shadow:0 0 14px 5px #5affc888;animation:s6Breathe ${sceneRand(2, 5).toFixed(1)}s ease-in-out ${-sceneRand(0, 3).toFixed(1)}s infinite alternate`);
    scDots(box, 20, 'fall', 'width:2px;height:2px;border-radius:50%;background:#a8885a', [12, 20]);
  },

  // Countries and open land: a steady blue sky with big clouds high up. Their shadows slide over the fields below, in step with them.
  cloudshade(box) {
    const L = scLight();
    scSky(box, L ? '#4f9fe6' : '#101c44', L ? '#b8dcf6' : '#33507e');
    const cloud = L ? '#ffffffee' : '#c4d4f066', shade = L ? '#0a3a1a55' : '#00000066', opt = {w: 78, h: 12, blur: 12, d: 90};
    scBanks(box, 3, 3, 10, cloud, opt);
    scHills(box, L ? '#8cc46a' : '#1e4030', 60, 40, 52, 14);
    scHills(box, L ? '#6aa850' : '#163424', 44, 34, 46, 12);
    scBanks(box, 3, 52, 14, shade, {...opt, h: 16, blur: 18});
    let trees = ''; const [c0, c1] = scSpan(30), xs = [10, 34, 58, 86];
    if (scWide()) for (let x = c0 + 6; x < c1 - 4; x += sceneRand(18, 30)) if (x < 0 || x > 100) xs.push(+x.toFixed(1));
    xs.forEach(x => { const r = sceneRand(2.4, 4); trees += `<circle fill="${scPal('#0c2418', '#3f7a38')}" cx="${x}" cy="${88 - r}" r="${r}"/><rect fill="${scPal('#0c1a12', '#4a3a2a')}" x="${x - .4}" y="${88 - r}" width=".8" height="${r}"/>`; });
    scLayer(box, trees, 30);
  }
});
Object.assign(categoryScenes, {
  // Ports and sailors: a harbour at night (or early morning). A lighthouse on the point, ships at anchor rocking on the
  // swell, and the quay with its mooring posts and lamps along the bottom, running the whole width of the screen.
  dockside(box) {
    const L = scLight();
    scSky(box, L ? '#7ab8e0' : '#0a1226', L ? '#cfe6f2' : '#1c2c4a', L ? '#f6e2c0' : '#3a4468');
    if (!L) scDots(box, 46, 'twinkle', scGlowDot('#fff', '#fff6', 2), [3, 8], [0, 42]);
    scOrb(box, '74%', '16vh', 56, L ? '#fff6d8' : '#f2eedc', L ? '#ffe9a866' : '#cfd8ff55');
    scBanks(box, 3, 8, 9, L ? '#ffffffaa' : '#8a96c044', {w: 60, h: 9, blur: 10, d: 70});
    // The sea, from the horizon down, with the moon's road on it.
    sceneEl(box, 'sc-sea', '', `${scAbs}inset:54vh 0 0 0;background:linear-gradient(${L ? '#5a9cc0,#2f6f98' : '#16284a,#0a1428'})`);
    scGlow(box, `left:74%;top:54vh;width:14vh;height:36vh;margin-left:-7vh;border-radius:50%;background:radial-gradient(ellipse,${L ? '#fff6d899' : '#dfe6ff55'},transparent 70%);filter:blur(8px);animation:s6Breathe 5s ease-in-out infinite alternate`);
    // Far headlands either side of the bay, and the lighthouse on the nearer one.
    scHills(box, L ? '#6f93a8' : '#101c34', 54, 76, 90, 14);
    const rock = scPal('#0a1222', '#3f5668'), tower = scPal('#d8dce6', '#f6f2e8');
    scLayer(box, `<g transform="translate(18.5 100) scale(1.9) translate(-18.5 -100)"><path fill="${rock}" d="M2 100Q10 84 22 86Q30 88 36 100Z"/><path fill="${tower}" d="M15.6 86L16.6 62L20.4 62L21.4 86Z"/><rect fill="#b03a2e" x="16.3" y="70" width="4.4" height="4"/><rect fill="${rock}" x="15.8" y="59" width="5.4" height="3"/><path fill="${rock}" d="M16.2 59L18.5 54L20.8 59Z"/><circle fill="#ffe9a0" cx="18.5" cy="60.5" r="1.2"/></g>`, 56);
    const [x0, x1] = scSpan(56), lampX = ((18.5 - x0) / (x1 - x0) * 100).toFixed(2);
    scGlow(box, `left:${lampX}%;bottom:${(56 * .75).toFixed(1)}vh;width:70vh;height:10vh;margin-bottom:-5vh;transform-origin:0 50%;background:linear-gradient(90deg,#ffe9a0aa,transparent);clip-path:polygon(0 46%,100% 0,100% 100%,0 54%);animation:s7Beam 7s ease-in-out infinite alternate`);
    scGlow(box, `left:${lampX}%;bottom:${(56 * .75).toFixed(1)}vh;width:5vh;height:5vh;margin:0 0 -2.5vh -2.5vh;border-radius:50%;background:radial-gradient(#fff6c8,#ffe9a000 70%);animation:s6Breathe 3.5s ease-in-out infinite alternate`);
    // Ships at anchor: bare masts and furled sails, each rocking in its own time. A wide screen has room for more.
    const hull = scPal('#232c44', '#2c3a48'), sail = scPal('#c8ccd8', '#fbf6ea'), [s0, s1] = scSpan(50), ships = [];
    for (let x = scWide() ? 50 - Math.ceil((50 - s0) / 34) * 34 : 58; x < s1 - 4; x += 34) if (x > s0 + 2 && Math.abs(x - 18) > 20) ships.push(x);
    scLayer(box, ships.map((x, k) => { const z = 1.7 + (k * 37 % 5) * .2, y = 64 + (k % 3) * 7;
      return `<g style="transform-box:fill-box;transform-origin:50% 100%;animation:s6Sway ${(3.4 + k % 3 * .8).toFixed(1)}s ease-in-out ${(-k * 1.3).toFixed(1)}s infinite alternate"><g transform="translate(${x} ${y}) scale(${z.toFixed(2)})"><path fill="${hull}" d="M-9 0Q0 5 10 0L8 4Q0 7 -7 4Z"/><path stroke="${hull}" stroke-width=".7" fill="none" d="M-2 0V-17M4 0V-13"/><path fill="${sail}" opacity=".85" d="M-1.4 -16L5 -9L-1.4 -3Z"/><path fill="${sail}" opacity=".7" d="M4.6 -12L9 -7L4.6 -2Z"/><circle fill="#ffcf7a" cx="-6" cy="-1.4" r=".7"/></g></g>`; }).join(''), 50);
    // Swell crossing the water.
    scBanks(box, 3, 64, 7, L ? '#ffffff66' : '#9ab4e02a', {w: 50, h: 3, blur: 3, d: 34});
    // The quay: stone edge, planks and mooring posts across the whole width.
    const stone = scPal('#0c0e16', '#5a4a3c'), wood = scPal('#1c1612', '#7a5c40');
    const [q0, q1] = scSpan(22); let quay = `<path fill="${stone}" d="M${q0.toFixed(1)} 100V78H${q1.toFixed(1)}V100Z"/><path fill="${wood}" d="M${q0.toFixed(1)} 78V74H${q1.toFixed(1)}V78Z"/>`;
    for (let x = Math.floor(q0 / 12) * 12 + 6; x < q1; x += 12) quay += `<rect fill="${wood}" x="${x - 1}" y="60" width="2" height="16" rx=".6"/><rect fill="${stone}" x="${x - 1.3}" y="59" width="2.6" height="2" rx=".6"/>`;
    const quayLayer = scLayer(box, quay, 22);
    // Lamps on the quay, their light lying on the stones.
    for (let x = Math.floor(q0 / 24) * 24 + 12, k = 0; x < q1; x += 24, k++) sceneEl(box, 'sc-lantern', '', `${scAbs}left:${((x - q0) / (q1 - q0) * 100).toFixed(2)}%;bottom:${(22 * .42).toFixed(1)}vh;width:8px;height:10px;margin-left:-4px;border-radius:3px;background:#ffcf7a;box-shadow:0 0 18px 7px #ffb04a88;animation:s7Flick ${(1.1 + k % 4 * .17).toFixed(2)}s ease-in-out ${(-k * .4).toFixed(1)}s infinite alternate`);
  }
});
