// Four richer scenes: a fishfolk reef, a siren's moonlit sea, the sword in the stone, and a dryad's living frame of vines.
// Each keeps a background layer behind the page and, where something must stay in view, a foreground along the bottom of the screen
// (the page leaves room to scroll every name clear of it). All follow Additional animations and stand still with Reduce motion.
const sceneWidth = () => document.documentElement.clientWidth || innerWidth;
// A layer above the page, for foregrounds that must be seen.
function sceneOver(box, extra = '') {
  const over = document.createElement('div');
  over.className = 'category-scene scene-over ' + extra;
  over.setAttribute('aria-hidden', 'true');
  box.after(over);
  return over;
}
// A smooth wavy line across `width`: baseline y, amplitude a, wavelength p.
const sceneWaveLine = (width, y, a, p) => { let d = `M0 ${y}`; for (let x = 0; x < width; x += p) d += `q${p / 4} ${-a} ${p / 2} 0t${p / 2} 0`; return d; };
// A band of water that scrolls sideways forever: its path is two wavelengths' worth wider than the screen.
function sceneWaveBand(parent, cls, W, h, crest, amp, period, css, up = false) {
  const shift = period * Math.ceil(W / period), wide = W + shift + period;
  const line = sceneWaveLine(wide, crest, amp, period);
  const band = sceneEl(parent, 'wave-band ' + cls, `<svg viewBox="0 0 ${wide} ${h}" preserveAspectRatio="none"><path class="body" d="${line}${up ? 'V0H0Z' : `V${h}H0Z`}"/><path class="foam" d="${line}"/></svg>`, css);
  band.style.width = wide + 'px';
  band.style.height = h + 'px';
  band.style.setProperty('--shift', -shift + 'px');
  return band;
}

// ---------- Fish, for the reef ----------
function sceneFish(kind) {
  const looks = {
    clown: ['#f2852a', '#f6a14a', '#f6a14a'], tang: ['#2f6fd0', '#1d3f8a', '#f2c94c'], yellow: ['#f2c94c', '#e0a830', '#e0a830'],
    silver: ['#b8c8d8', '#8aa0b8', '#8aa0b8'], coral: ['#e8607a', '#c23a5a', '#c23a5a'], angel: ['#e8e0c8', '#2a2a2a', '#2a2a2a']
  }[kind];
  const [body, fin, tail] = looks;
  const tall = kind === 'angel';
  const shape = tall ? 'M9 12C14 -1 30 0 38 12 30 24 14 25 9 12Z' : 'M8 12C14 3 31 3 39 12 31 21 14 21 8 12Z';
  let marks = '';
  if (kind === 'clown') marks = '<path d="M17 4.5Q15 12 17 19.5M28 5Q30 12 28 19" stroke="#fff" stroke-width="2.6" fill="none"/><path d="M17 4.5Q15 12 17 19.5M28 5Q30 12 28 19" stroke="#1a1a1a" stroke-width=".5" fill="none" transform="translate(-1.6 0)"/>';
  if (kind === 'angel') marks = '<path d="M16 3Q14 12 16 21M24 1Q22 12 24 23" stroke="#2a2a2a" stroke-width="2.2" fill="none"/>';
  if (kind === 'tang') marks = '<path d="M14 9Q24 6 34 10" stroke="#111a3a" stroke-width="1.6" fill="none"/>';
  const fins = tall ? '<path d="M20 1C24 -8 30 -6 30 2Z" fill="' + fin + '"/><path d="M20 23C24 32 30 30 30 22Z" fill="' + fin + '"/>' : '<path d="M18 5C22 0 28 1 30 5Z" fill="' + fin + '"/>';
  return `<svg viewBox="0 -8 42 40"><g class="tail"><path d="M10 12 0 3l3 9-3 9Z" fill="${tail}"/></g>${fins}<path d="${shape}" fill="${body}"/>${marks}<circle cx="33" cy="10" r="1.7" fill="#fff"/><circle cx="33.5" cy="10" r=".9" fill="#111"/></svg>`;
}
// A fish, or a little school of them, swims across from one side to the other at height y (px) in the given layer.
function sceneSwim(layer, y, school) {
  const W = sceneWidth(), fromLeft = Math.random() < .5;
  const kind = school ? scenePick(['silver', 'yellow', 'silver']) : scenePick(['clown', 'tang', 'yellow', 'coral', 'angel', 'clown']);
  const size = school ? sceneRand(13, 17) : sceneRand(28, 44);
  const group = sceneEl(layer, 'swimmer', '', `top:${y}px`);
  const count = school ? Math.floor(sceneRand(5, 9)) : 1;
  let span = size;
  for (let i = 0; i < count; i++) {
    const dx = school ? (i % 3) * size * 1.15 + sceneRand(-3, 3) : 0, dy = school ? Math.floor(i / 3) * size * .7 + (i % 3) * size * .25 + sceneRand(-3, 3) : 0;
    span = Math.max(span, dx + size);
    const fish = sceneEl(group, 'fish scene-bob', sceneFish(kind), `left:${dx}px;top:${dy}px;width:${size}px;--bd:${sceneRand(1.4, 2.4).toFixed(2)}s;--b:${sceneRand(-7, -2).toFixed(1)}px`);
    if (!fromLeft) fish.firstChild.style.transform = 'scaleX(-1)';
  }
  const duration = (school ? sceneRand(11, 17) : sceneRand(9, 15)) * 1000 * (W / 390) ** .5;
  return group.animate([{transform: `translateX(${fromLeft ? -span - 30 : W + 30}px)`}, {transform: `translateX(${fromLeft ? W + 30 : -span - 30}px)`}], {duration, easing: 'linear'})
    .finished.then(() => group.remove(), () => group.remove());
}

Object.assign(categoryScenes, {
  // The reef the fishfolk live on. Light falls in shafts from the rippling surface, kelp sways in segments, jellyfish pulse their way
  // upwards and fish swim by. Along the bottom, the seabed: corals, sea fans and anemones, shell huts with glowing doorways that
  // gurgle bubbles, and a clam that opens now and then on a glowing pearl.
  reef(box) {
    const still = sceneStill(), W = sceneWidth(), H = innerHeight, F = Math.min(H * .19, 160);
    box.style.setProperty('--foot', F + 'px');
    sceneEl(box, 'water');
    const shafts = sceneEl(box, 'shafts');
    for (let i = 0; i < 6; i++) sceneEl(shafts, 'shaft', '', `left:${(8 + i * 16 + sceneRand(-5, 5)).toFixed(1)}%;--a:${sceneRand(-14, 6).toFixed(1)}deg;--w:${sceneRand(26, 70).toFixed(0)}px;--d:${sceneRand(4, 8).toFixed(1)}s;--dl:${-sceneRand(0, 8).toFixed(1)}s;--o:${sceneRand(.35, .75).toFixed(2)}`);
    sceneWaveBand(box, 'surface', W, 26, 14, 5, 70, 'top:0;--d:9s', true);
    // Kelp: each stalk is a chain of segments, each bending a little after the one below, so the whole stalk ripples.
    for (const [x, tall] of [[sceneRand(1, 7), sceneRand(.42, .6)], [sceneRand(9, 16), sceneRand(.28, .4)], [sceneRand(84, 91), sceneRand(.3, .44)], [sceneRand(93, 99), sceneRand(.45, .62)], [sceneRand(35, 60), sceneRand(.3, .45)]]) {
      const segments = 5, height = H * tall, step = 100;
      let inner = '';
      for (let s = segments - 1; s >= 0; s--) {
        const y0 = (s + 1) * step, y1 = s * step, bend = sceneRand(-7, 7);
        const blades = [0, 1].map(k => { const y = y0 - 30 - k * 40, side = (s + k) % 2 ? 1 : -1; return `<path class="blade" d="M20 ${y}C${20 + side * 14} ${y - 6} ${20 + side * 18} ${y - 30} ${20 + side * 8} ${y - 46}C${20 + side * 6} ${y - 30} ${20 + side * 3} ${y - 14} 20 ${y}Z"/>`; }).join('');
        inner = `<g class="kelp-seg" style="--oy:${y0}px;--dl:${-(segments - s) * .45}s"><path class="stalk" d="M20 ${y0}Q${20 + bend} ${(y0 + y1) / 2} 20 ${y1}"/>${blades}${inner}</g>`;
      }
      const kelp = sceneEl(box, 'kelp', `<svg viewBox="0 0 40 ${segments * step}" preserveAspectRatio="none">${inner}</svg>`, `left:${x}%;bottom:${F * .25}px;height:${height}px;width:${height / 9}px`);
      kelp.style.setProperty('--sway', sceneRand(3, 5).toFixed(1) + 's');
    }
    // Jellyfish, pulsing upwards.
    scenePieces(box, 3, 'rise', piece => {
      piece.classList.add('jelly');
      const hue = scenePick(['#ff9ad8', '#c8a0ff', '#9ad8ff']);
      piece.style.setProperty('--jelly', hue);
      piece.style.setProperty('--drift', sceneRand(-30, 30) + 'vw');
      const tentacles = [8, 14, 20, 26, 32].map(x => `<path d="M${x} 22C${x - 3} 36 ${x + 3} 48 ${x} ${sceneRand(62, 78).toFixed(0)}"/>`).join('');
      piece.innerHTML = `<svg viewBox="0 0 40 80"><g class="tentacles">${tentacles}<path class="arm" d="M17 22C14 34 22 42 18 56M23 22C26 34 18 42 22 56"/></g><g class="bell"><path d="M3 22C3 4 37 4 37 22 31 19 26 24 20 21 14 24 9 19 3 22Z"/><path class="rim" d="M8 17C10 9 30 9 32 17"/></g></svg>`;
    }, [28, 40]);
    // Marine snow and bubbles behind the page.
    scenePieces(box, 26, 'fall', piece => { piece.classList.add('marine-snow'); piece.style.setProperty('--spin', '0deg'); piece.style.setProperty('--drift', sceneRand(-6, 6) + 'vw'); }, [16, 28]);
    scenePieces(box, 14, 'rise', piece => { piece.classList.add('sea-bubble'); piece.innerHTML = '<i></i>'; piece.style.setProperty('--drift', sceneRand(-4, 4) + 'vw'); }, [8, 15]);

    // The seabed, in front of the page.
    const over = sceneOver(box, 'scene-footer scene-reefbed');
    over.style.setProperty('--foot', F + 'px');
    const sandTop = F * .58;
    let sand = `M0 ${sandTop}`;
    for (let x = 0; x < W; x += W / 5) sand += `Q${x + W / 10} ${sandTop - sceneRand(4, 14)} ${x + W / 5} ${sandTop + sceneRand(-4, 4)}`;
    sand += `V${F}H0Z`;
    let ripples = '';
    for (let i = 0; i < 9; i++) { const x = sceneRand(0, W), y = sceneRand(sandTop + 10, F - 6); ripples += `<path d="M${x} ${y}q8 -3 16 0t16 0" class="ripple-line"/>`; }
    let rocks = '';
    for (let i = 0; i < 5; i++) { const x = sceneRand(0, W), w = sceneRand(30, 70); rocks += `<path class="rock" d="M${x - w / 2} ${sandTop + 6}C${x - w / 2} ${sandTop - w * .35} ${x + w / 2} ${sandTop - w * .4} ${x + w / 2} ${sandTop + 6}Z"/>`; }
    // Corals and friends, spaced along the seabed with room left for two huts and the clam.
    const hutA = W * .16, hutB = W * .8, clamX = W * .52;
    const spots = [];
    for (let x = 8; x < W - 8; x += sceneRand(16, 28)) if (Math.abs(x - hutA) > 38 && Math.abs(x - hutB) > 34 && Math.abs(x - clamX) > 28) spots.push(x);
    const branch = (x, y, len, angle, depth, colour) => {
      if (depth === 0) return '';
      const x2 = x + Math.cos(angle) * len, y2 = y + Math.sin(angle) * len;
      return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${colour}" stroke-width="${depth * 1.4}" stroke-linecap="round"/>` +
        branch(x2, y2, len * .72, angle - sceneRand(.25, .55), depth - 1, colour) + branch(x2, y2, len * .72, angle + sceneRand(.25, .55), depth - 1, colour);
    };
    let reef = '';
    spots.forEach(x => {
      const y = sandTop + sceneRand(0, 8), kind = scenePick(['branch', 'brain', 'fan', 'tubes', 'anemone', 'grass', 'branch', 'grass']);
      if (kind === 'branch') reef += `<g class="coral">${branch(x, y, sceneRand(12, 18), -Math.PI / 2 + sceneRand(-.2, .2), 4, scenePick(['#e8607a', '#f08a4a', '#c86ad8', '#f2c94c']))}</g>`;
      if (kind === 'brain') { const r = sceneRand(9, 14); reef += `<path d="M${x - r} ${y}a${r} ${r * .8} 0 0 1 ${2 * r} 0Z" fill="#e0904a"/><path d="M${x - r * .7} ${y - 3}q3 -6 6 0t6 0t6 0M${x - r * .5} ${y - r * .45}q3 -4 6 0t6 0" stroke="#b8642a" stroke-width="1.1" fill="none"/>`; }
      if (kind === 'fan') { let lines = ''; for (let a = -1.1; a <= 1.1; a += .22) lines += `<path d="M${x} ${y}Q${x + Math.sin(a) * 10} ${y - 14} ${x + Math.sin(a) * 18} ${y - Math.cos(a) * 26}"/>`; reef += `<g class="fan">${lines}</g>`; }
      if (kind === 'tubes') reef += [0, 1, 2].map(k => { const h = sceneRand(10, 20), c = scenePick(['#8a6ad8', '#d8a03a', '#3ab8a8']); return `<rect x="${x - 7 + k * 5}" y="${y - h}" width="4.5" height="${h}" rx="2.2" fill="${c}"/><ellipse cx="${x - 4.75 + k * 5}" cy="${y - h + 1}" rx="2.2" ry="1" fill="#0004"/>`; }).join('');
      if (kind === 'anemone') { let t = ''; for (let k = 0; k < 9; k++) { const a = -1.3 + k * .32; t += `<path d="M${x} ${y - 4}q${Math.sin(a) * 6} -6 ${Math.sin(a) * 9} ${-12 - Math.cos(a) * 4}"/>`; } reef += `<g class="anemone" style="--ox:${x}px;--oy:${y}px">${t}</g><ellipse cx="${x}" cy="${y - 2}" rx="6" ry="3" fill="#c23a5a"/>`; }
      if (kind === 'grass') { let t = ''; for (let k = 0; k < 5; k++) t += `<path d="M${x + k * 2 - 4} ${y}q${sceneRand(-5, 5)} -10 ${sceneRand(-6, 6)} ${-sceneRand(14, 24)}"/>`; reef += `<g class="seagrass" style="--ox:${x}px;--oy:${y}px;--dl:${-sceneRand(0, 3).toFixed(1)}s">${t}</g>`; }
    });
    // Shell huts: ribbed domes with glowing doorways, a kelp pennant on top, and a vent that bubbles.
    const hut = (x, size) => {
      const y = sandTop + 6, w = size, h = size * .85;
      let ribs = ''; for (let k = -3; k <= 3; k++) ribs += `<path d="M${x + k * w / 8} ${y}Q${x + k * w / 12} ${y - h * .7} ${x} ${y - h}"/>`;
      return `<g class="hut"><path class="shell" d="M${x - w / 2} ${y}C${x - w / 2} ${y - h * 1.1} ${x + w / 2} ${y - h * 1.1} ${x + w / 2} ${y}Z"/><g class="ribs">${ribs}</g>` +
        `<path class="door" d="M${x - w * .14} ${y}v${-h * .32}a${w * .14} ${w * .14} 0 0 1 ${w * .28} 0V${y}Z"/><circle class="window" cx="${x + w * .26}" cy="${y - h * .5}" r="${w * .06}"/>` +
        `<path class="pole" d="M${x - w * .05} ${y - h * .82}V${y - h * 1.25}"/><path class="pennant" style="--ox:${x - w * .05}px;--oy:${y - h * 1.22}px" d="M${x - w * .05} ${y - h * 1.24}q${w * .18} ${-2} ${w * .3} ${w * .06}q${-w * .14} ${w * .02} ${-w * .3} ${w * .1}Z"/>` +
        `<rect class="vent" x="${x + w * .12}" y="${y - h * 1.02}" width="${w * .1}" height="${h * .2}" rx="1"/></g>`;
    };
    // A scallop-edged clam, hinged at the back, that opens on a pearl.
    const clam = (x) => {
      const y = sandTop + 12, r = 21;
      let lower = `M${x - r} ${y - 4}`, upper = `M${x - r} ${y - 4}`, ribs = '';
      for (let k = 0; k < 6; k++) { const a = x - r + k * r / 3, b = a + r / 3; lower += `Q${(a + b) / 2} ${y + 9 + (k % 2)} ${b} ${y - 4}`; upper += `Q${(a + b) / 2} ${y - 4 - r * .95 + Math.abs(2.5 - k) * 3} ${b} ${y - 4}`; }
      for (let k = 1; k < 6; k++) ribs += `M${x + r} ${y - 4}L${x - r + k * r / 3} ${y - 4 - r * .55 + Math.abs(3 - k) * 2}`;
      return `<g class="clam"><ellipse class="pearl-glow" cx="${x}" cy="${y - 6}" rx="22" ry="14"/><path class="shell-low" d="${lower}Z"/><circle class="pearl" cx="${x - 2}" cy="${y - 7}" r="4.2"/>` +
        `<g class="lid" style="--ox:${x + r}px;--oy:${y - 4}px"><path class="shell-top" d="${upper}Z"/><path class="ribs" d="${ribs}"/></g></g>`;
    };
    const starfish = (x, y, r, c) => `<path transform="translate(${x} ${y}) rotate(${sceneRand(0, 72).toFixed(0)})" fill="${c}" d="${[0, 1, 2, 3, 4].map(k => { const a = -Math.PI / 2 + k * Math.PI * 2 / 5, b = a + Math.PI / 5; return `${k ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}L${(Math.cos(b) * r * .42).toFixed(1)} ${(Math.sin(b) * r * .42).toFixed(1)}`; }).join('')}Z"/>`;
    sceneEl(over, 'footer reefbed', `<svg viewBox="0 0 ${W} ${F}" preserveAspectRatio="none"><defs>
      <linearGradient id="reefFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--reef-floor)" stop-opacity="0"/><stop offset=".45" style="stop-color:var(--reef-floor)" stop-opacity=".92"/><stop offset="1" style="stop-color:var(--reef-floor)"/></linearGradient>
      <linearGradient id="reefSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sand-hi)"/><stop offset="1" style="stop-color:var(--sand)"/></linearGradient>
      <radialGradient id="reefGlow"><stop offset="0" stop-color="#7ff0ff" stop-opacity=".9"/><stop offset="1" stop-color="#7ff0ff" stop-opacity="0"/></radialGradient></defs>
      <rect width="${W}" height="${F}" fill="url(#reefFade)"/>${rocks}<path d="${sand}" fill="url(#reefSand)"/>${ripples}${reef}${hut(hutA, Math.min(64, W * .16))}${hut(hutB, Math.min(52, W * .13))}${clam(clamX)}
      ${starfish(W * .34, sandTop + 14, 6, '#f08a4a')}${starfish(W * .66, sandTop + 18, 5, '#e8607a')}</svg>`);
    // Bubbles gurgling up from the hut vents and the clam, within the seabed.
    for (const [x, from] of [[hutA + Math.min(64, W * .16) * .17, F - sandTop + Math.min(64, W * .16) * .9], [hutB + Math.min(52, W * .13) * .17, F - sandTop + Math.min(52, W * .13) * .9], [clamX, F - sandTop + 4]]) {
      for (let k = 0; k < 5; k++) sceneEl(over, 'vent-bubble', '<i></i>', `left:${x}px;bottom:${from}px;--rise:${-(F * .9).toFixed(0)}px;--d:${sceneRand(2.6, 4).toFixed(2)}s;--dl:${-k * .7}s;--s:${sceneRand(4, 8).toFixed(1)}px`);
    }
    if (still) return;
    // Fish swim by: some up around the title, some through the water above the seabed.
    for (const zone of ['top', 'bed']) {
      let wait = sceneRand(200, 2500);
      sceneRepeat(box, async () => {
        await sceneWait(wait);
        if (!box.isConnected) return;
        const school = Math.random() < .35;
        if (zone === 'top') await sceneSwim(box, sceneRand(H * .02, H * .2), school);
        else await sceneSwim(over, H - F + sceneRand(F * .05, F * .3), school);
        wait = sceneRand(1500, 5000);
      });
    }
  }
});

// ---------- The siren ----------
// Seated on her rock and facing out to sea, drawn in the scene's own 110 x 100 box.
const SIREN_ROCK = '<path class="rock" d="M0 100L8 78L16 68L28 62L42 60L54 55L66 57L78 63L90 72L100 84L106 100Z"/><path class="rock-edge" d="M16 68L28 62L42 60L54 55L66 57L78 63"/><path class="rock-crack" d="M40 62l4 12-3 10M70 62l-2 10 5 9"/>';
const SIREN_FIGURE = '<g transform="translate(32 21) scale(.62)">' +
  '<g class="hair"><path d="M37 10C44 4 54 6 57 16C60 27 66 34 74 41C67 42 60 38 56 33C57 41 62 48 67 53C58 52 51 45 48 36C47 30 46 24 44 20Z"/></g>' +
  '<path class="tail" d="M36 50L48 49C53 54 54 61 52 67C50 73 56 78 64 79C70 80 74 83 76 88C70 86 64 86 58 86C48 85 40 79 37 71C34 64 33 57 36 50Z"/>' +
  '<path class="scales" d="M40 56q3 2 6 0M39 62q3 2 6 0M41 68q3 2 6 0M45 74q3 2 6 0M52 79q3 2 6 0M60 82q3 2 6 0"/>' +
  '<g class="fin"><path class="tail" d="M74 86C79 81 85 79 90 80C86 83 84 86 83 90C86 92 88 95 88 99C83 96 78 93 74 91Z"/></g>' +
  '<path class="figure" d="M33 8C37 4 43 5 44 11C45 15 43 18 41 19L42 22C46 24 48 30 47 37C46 42 46 46 48 50L36 51C35 45 34 40 33 36C31 40 27 44 23 47L21 45C25 41 28 37 30 31C31 26 33 23 36 21L35 18C32 17 30 12 33 8Z"/></g>';

Object.assign(categoryScenes, {
  // A siren's moonlit sea. Stars over a deep sky and a great moon; along the bottom the sea rolls in layered waves, moonlight
  // glitters on the water, a ship drifts nearer on the horizon, waves break in spray against her rock, and she sings,
  // notes drifting up and away over the water.
  siren(box) {
    const still = sceneStill(), W = sceneWidth(), H = innerHeight, F = Math.min(H * .19, 160);
    sceneEl(box, 'night');
    scenePieces(box, 46, 'twinkle', piece => { piece.classList.add('star'); piece.style.setProperty('--y', sceneRand(0, 48) + '%'); }, [2, 6]);
    const moonX = W * .52, moonY = H * .1;
    sceneEl(box, 'moon-disc', '<svg viewBox="0 0 100 100"><defs><radialGradient id="sirenMoon" cx=".42" cy=".38"><stop offset="0" stop-color="#fffaf0"/><stop offset=".75" stop-color="#eee4cc"/><stop offset="1" stop-color="#d8c8a4"/></radialGradient></defs>' +
      '<circle cx="50" cy="50" r="46" fill="url(#sirenMoon)"/><g fill="#c8b48a" opacity=".45"><circle cx="36" cy="34" r="9"/><circle cx="64" cy="58" r="12"/><circle cx="44" cy="70" r="5"/><circle cx="68" cy="30" r="4"/></g></svg>', `left:${moonX}px;top:${moonY}px`);
    // The song, as faint ribbons of light drifting across behind the page.
    sceneEl(box, 'song-ribbons', `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="M${W * .9} ${H * .86}C${W * .6} ${H * .7} ${W * .9} ${H * .5} ${W * .5} ${H * .4}S${W * .1} ${H * .2} ${-W * .1} ${H * .26}"/>` +
      `<path class="second" d="M${W * .86} ${H * .88}C${W * .4} ${H * .78} ${W * .7} ${H * .6} ${W * .3} ${H * .55}S${-W * .1} ${H * .45} ${-W * .2} ${H * .5}"/></svg>`);

    // The sea, in front of the page.
    const over = sceneOver(box, 'scene-footer scene-sea');
    const horizon = F * .3;
    sceneEl(over, 'footer sea-sky', `<svg viewBox="0 0 ${W} ${F}" preserveAspectRatio="none"><defs><linearGradient id="seaFade" x1="0" y1="0" x2="0" y2="1">` +
      `<stop offset="0" style="stop-color:var(--page-bg)" stop-opacity="0"/><stop offset=".3" style="stop-color:var(--sea-sky)" stop-opacity=".95"/><stop offset="1" style="stop-color:var(--sea-sky)"/></linearGradient></defs>` +
      `<rect width="${W}" height="${F}" fill="url(#seaFade)"/><ellipse cx="${moonX}" cy="${horizon}" rx="${W * .35}" ry="${F * .12}" class="horizon-glow"/></svg>`);
    // A ship on the horizon, drifting nearer.
    const ship = sceneEl(over, 'ship scene-bob', sceneSvg('<path class="hull" d="M2 15h34l-5 6H7Z"/><path class="mast" d="M14 15V2M25 15V5"/><path class="sail" d="M14 3c5 2 6 7 5 11h-5ZM25 6c4 2 5 5 4 8h-4Z"/><circle class="lamp" cx="33" cy="14" r="1.2"/>', '0 0 40 24'),
      `left:${W * .12}px;bottom:${F - horizon - 4}px;width:${Math.min(W * .12, 56)}px;--b:-2px;--bd:2.6s`);
    if (!still) ship.animate([{translate: '0 0'}, {translate: `${W * .3}px 6px`}], {duration: 70000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out'});
    sceneWaveBand(over, 'sea far', W, F - horizon, 4, 1.6, 46, `bottom:0;--d:34s`);
    sceneWaveBand(over, 'sea mid', W, F * .56, 6, 3, 84, `bottom:0;--d:24s`);
    // Her rock, and the siren on it.
    const rockW = Math.min(W * .4, 190), rockH = rockW * 100 / 110, rockRight = W * .02, rockBottom = F * .15;
    sceneEl(over, 'siren-rock', `<svg viewBox="0 0 110 100">${SIREN_ROCK}${SIREN_FIGURE}</svg>`, `right:${rockRight}px;bottom:${rockBottom}px;width:${rockW}px`);
    sceneWaveBand(over, 'sea near', W, F * .3, 6, 4, 120, `bottom:0;--d:17s`);
    sceneWaveBand(over, 'sea front', W, F * .17, 5, 5, 160, `bottom:-2px;--d:12s`);
    // Moonlight glittering on the water, widening towards the shore.
    for (let i = 0; i < 26; i++) {
      const t = Math.random(), y = horizon + 6 + t * (F - horizon - 10), spread = 6 + t * W * .14, gx = Math.min(moonX + sceneRand(-spread, spread), W - rockRight - rockW * .85);
      sceneEl(over, 'glitter', '', `left:${gx}px;bottom:${F - y}px;width:${sceneRand(6, 12 + t * 18).toFixed(0)}px;--d:${sceneRand(1.2, 3).toFixed(2)}s;--dl:${-sceneRand(0, 3).toFixed(2)}s`);
    }
    // Where her voice comes from: her head, in screen pixels from the bottom right.
    const headX = W - rockRight - rockW + (32 + 37 * .62) / 110 * rockW, headUp = rockBottom + rockH * (1 - (21 + 9 * .62) / 100);
    const note = () => scenePick(['<path d="M9 18a3 3 0 1 1-2-2.8V3h2Z"/><path d="M9 3c3 1 5 3 5 6-1-2-3-3-5-3Z"/>', '<path d="M8 18a3 3 0 1 1-2-2.8V5l11-2v12.2a3 3 0 1 1-2-2.8V6.6L8 8.2Z"/>']);
    if (still) {
      for (let i = 0; i < 4; i++) sceneEl(over, 'song-note', sceneSvg(note()), `left:${headX - 18 - i * 22}px;bottom:${headUp + 14 + i * 16}px;opacity:${1 - i * .2}`);
      return;
    }
    sceneRepeat(box, async () => {
      const n = sceneEl(over, 'song-note', sceneSvg(note()), `left:${headX - 6}px;bottom:${headUp + 4}px`);
      const rise = sceneRand(H * .16, H * .3), drift = sceneRand(W * .3, W * .6), sway = sceneRand(10, 22);
      n.animate([
        {transform: 'translate(0, 0) scale(.5) rotate(0)', opacity: 0},
        {transform: `translate(${-drift * .15}px, ${-rise * .2}px) scale(1) rotate(-8deg)`, opacity: 1, offset: .15},
        {transform: `translate(${-drift * .4 + sway}px, ${-rise * .5}px) scale(1) rotate(6deg)`, opacity: .95, offset: .45},
        {transform: `translate(${-drift * .7 - sway}px, ${-rise * .78}px) scale(.95) rotate(-6deg)`, opacity: .7, offset: .75},
        {transform: `translate(${-drift}px, ${-rise}px) scale(.85) rotate(4deg)`, opacity: 0}],
        {duration: sceneRand(5000, 7500), easing: 'ease-in-out'}).finished.then(() => n.remove(), () => n.remove());
      await sceneWait(sceneRand(700, 1500));
    });
    // Waves break in spray against the foot of her rock.
    const sprayX = W - rockRight - rockW * .82;
    sceneRepeat(box, async () => {
      await sceneWait(sceneRand(2500, 5500));
      const drops = [];
      for (let k = 0; k < 10; k++) {
        const d = sceneEl(over, 'spray', '', `left:${sprayX + sceneRand(-14, 14)}px;bottom:${F * .16}px`);
        const dx = sceneRand(-40, 20), up = sceneRand(18, 50);
        drops.push(d.animate([{transform: 'translate(0,0)', opacity: .9, easing: 'cubic-bezier(.2,.7,.4,1)'}, {transform: `translate(${dx * .6}px,${-up}px)`, opacity: .9, offset: .5, easing: 'cubic-bezier(.5,0,.8,.5)'}, {transform: `translate(${dx}px,${-up * .2}px)`, opacity: 0}],
          {duration: sceneRand(900, 1400)}).finished.then(() => d.remove(), () => d.remove()));
      }
      await Promise.all(drops);
    });
  }
});

// ---------- The sword in the stone ----------
Object.assign(categoryScenes, {
  // Dawn over Logres. A shaft of light falls on the sword in the stone, a glint running up its blade; Camelot stands on the far hills
  // with pennants flying, mist drifts across, doves pass overhead, and now and then an arm clad in white samite rises from the lake
  // holding Excalibur aloft, then sinks again.
  camelot(box) {
    const still = sceneStill(), W = sceneWidth(), H = innerHeight, F = Math.min(H * .19, 160), k = F / 160;
    const stoneX = W * .73;
    sceneEl(box, 'dawn');
    // The light from above, falling on the stone.
    sceneEl(box, 'grail-beam', '', `left:${stoneX}px`);
    scenePieces(box, 18, 'twinkle', piece => { piece.classList.add('beam-mote'); piece.style.setProperty('--x', stoneX / W * 100 + sceneRand(-7, 7) + '%'); piece.style.setProperty('--y', sceneRand(10, 92) + '%'); }, [2.5, 5]);
    for (let i = 0; i < 4; i++) sceneEl(box, 'mist', '', `top:${sceneRand(35, 85).toFixed(0)}%;--d:${sceneRand(28, 44).toFixed(0)}s;--dl:${-sceneRand(0, 40).toFixed(0)}s;--h:${sceneRand(50, 90).toFixed(0)}px`);

    const over = sceneOver(box, 'scene-footer scene-logres');
    const hillTop = F * .4, lakeY = F * .66, lakeX = W * .22, lakeRx = W * .22;
    let farHill = `M0 ${hillTop + 6 * k}`;
    for (let x = 0; x < W; x += W / 4) farHill += `Q${x + W / 8} ${hillTop - sceneRand(2, 12) * k} ${x + W / 4} ${hillTop + sceneRand(-2, 6) * k}`;
    // Camelot: walls, towers with conical roofs and pennants, lit windows.
    const cx = W * .38, base = hillTop + 2 * k;
    let castle = `<rect x="${cx - 36 * k}" y="${base - 14 * k}" width="${72 * k}" height="${16 * k}"/>`;
    for (let x = -36; x < 36; x += 6) castle += `<rect x="${cx + x * k}" y="${base - 17 * k}" width="${3.5 * k}" height="${3.5 * k}"/>`;
    const pennants = [];
    for (const [dx, h, w] of [[-34, 24, 8], [-16, 38, 10], [10, 46, 11], [30, 28, 8]]) {
      const tx = cx + dx * k, top = base - h * k;
      castle += `<rect x="${tx - w * k / 2}" y="${top}" width="${w * k}" height="${h * k}"/><path d="M${tx - w * k * .65} ${top}L${tx} ${top - w * 1.2 * k}L${tx + w * k * .65} ${top}Z" class="roof"/>`;
      castle += `<rect class="lit" x="${tx - 1 * k}" y="${top + h * k * .3}" width="${2 * k}" height="${3 * k}"/>`;
      if (h > 30) pennants.push(`<path class="flagpole" d="M${tx} ${top - w * 1.2 * k}v${-8 * k}"/><path class="pennant" style="--ox:${tx}px;--oy:${top - w * 1.2 * k - 8 * k}px" d="M${tx} ${top - w * 1.2 * k - 8 * k}l${9 * k} ${2 * k}l${-9 * k} ${2.5 * k}Z"/>`);
    }
    castle += `<path class="gate" d="M${cx - 5 * k} ${base + 2}v${-8 * k}a${5 * k} ${5 * k} 0 0 1 ${10 * k} 0v${8 * k}Z"/>`;
    // The lake, with reeds, and the arm that rises from it.
    let reeds = '';
    for (let i = 0; i < 14; i++) { const x = lakeX + scenePick([-1, 1]) * sceneRand(lakeRx * .75, lakeRx * 1.05), h = sceneRand(8, 18) * k; reeds += `<path d="M${x} ${lakeY + sceneRand(-2, 6)}q${sceneRand(-2, 2)} ${-h / 2} ${sceneRand(-3, 3)} ${-h}"/>`; }
    const armH = 74 * k, armX = lakeX + lakeRx * .1, a = 1.28 * k;
    const arm = `<g class="lady" clip-path="url(#lakeClip)"><g class="arm" data-sprite style="transform:translateY(${still ? 0 : armH + 6}px)">` +
      `<path class="samite" d="M${armX - 4 * a} ${lakeY + 2}C${armX - 5 * a} ${lakeY - 14 * a} ${armX - 3 * a} ${lakeY - 22 * a} ${armX - 2 * a} ${lakeY - 26 * a}L${armX + 3 * a} ${lakeY - 26 * a}C${armX + 4 * a} ${lakeY - 18 * a} ${armX + 5 * a} ${lakeY - 10 * a} ${armX + 5 * a} ${lakeY + 2}Z"/>` +
      `<path class="hand" d="M${armX - 2.5 * a} ${lakeY - 25 * a}c0 -3 ${1 * a} -5 ${3 * a} -5s${3 * a} 2 ${2.5 * a} 5Z"/>` +
      `<rect class="blade" x="${armX - 1.1 * a}" y="${lakeY - 58 * a}" width="${2.4 * a}" height="${27 * a}"/><rect class="guard" x="${armX - 6 * a}" y="${lakeY - 31 * a}" width="${12.5 * a}" height="${2 * a}" rx="${1 * a}"/>` +
      `<circle class="gem" cx="${armX + .1 * a}" cy="${lakeY - 26.5 * a}" r="${1.3 * a}"/><path class="excal-glint" d="M${armX} ${lakeY - 64 * a}l${1.5 * a} ${5 * a}l${5 * a} ${1.5 * a}l${-5 * a} ${1.5 * a}l${-1.5 * a} ${5 * a}l${-1.5 * a} ${-5 * a}l${-5 * a} ${-1.5 * a}l${5 * a} ${-1.5 * a}Z"/></g></g>`;
    // The stone and the sword: a mossy boulder on a green mound, the blade set in it at a slight lean.
    const stoneTop = F * .5, sw = 30 * k;
    const mound = `M${W * .44} ${F}C${W * .52} ${F * .62} ${W * .62} ${F * .52} ${stoneX} ${F * .55}S${W * .95} ${F * .6} ${W} ${F * .62}V${F}Z`;
    const stone = `<path class="stone" d="M${stoneX - sw} ${stoneTop + 18 * k}C${stoneX - sw} ${stoneTop - 2 * k} ${stoneX - sw * .4} ${stoneTop - 10 * k} ${stoneX + 2 * k} ${stoneTop - 9 * k}C${stoneX + sw * .6} ${stoneTop - 8 * k} ${stoneX + sw} ${stoneTop} ${stoneX + sw} ${stoneTop + 18 * k}Z"/>` +
      `<path class="moss" d="M${stoneX - sw} ${stoneTop + 12 * k}q${8 * k} ${-6 * k} ${14 * k} ${-2 * k}q${-6 * k} ${6 * k} ${-14 * k} ${6 * k}ZM${stoneX + sw * .5} ${stoneTop - 4 * k}q${6 * k} 0 ${10 * k} ${5 * k}q${-6 * k} ${-1 * k} ${-10 * k} ${-5 * k}Z"/>` +
      `<path class="crack" d="M${stoneX - 10 * k} ${stoneTop - 4 * k}l${3 * k} ${8 * k}l${-4 * k} ${8 * k}M${stoneX + 14 * k} ${stoneTop + 2 * k}l${-2 * k} ${7 * k}"/>`;
    const bladeTop = stoneTop - 56 * k, bladeBottom = stoneTop - 6 * k;
    const sword = `<g class="sword" style="--ox:${stoneX}px;--oy:${bladeBottom}px"><defs><clipPath id="bladeClip"><path d="M${stoneX - 2.6 * k} ${bladeBottom}V${bladeTop + 6 * k}L${stoneX} ${bladeTop}L${stoneX + 2.6 * k} ${bladeTop + 6 * k}V${bladeBottom}Z"/></clipPath>` +
      `<linearGradient id="glintGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>` +
      `<path class="blade" d="M${stoneX - 2.6 * k} ${bladeBottom}V${bladeTop + 6 * k}L${stoneX} ${bladeTop}L${stoneX + 2.6 * k} ${bladeTop + 6 * k}V${bladeBottom}Z"/><path class="fuller" d="M${stoneX} ${bladeBottom}V${bladeTop + 8 * k}"/>` +
      `<g clip-path="url(#bladeClip)"><rect class="glint-band" x="${stoneX - 4 * k}" y="${bladeBottom - 10 * k}" width="${8 * k}" height="${14 * k}" fill="url(#glintGrad)"/></g>` +
      `<path class="guard" d="M${stoneX - 12 * k} ${bladeTop + 3 * k}q${12 * k} ${4 * k} ${24 * k} 0l${-1 * k} ${3 * k}q${-11 * k} ${-3 * k} ${-22 * k} 0Z"/>` +
      `<rect class="grip" x="${stoneX - 1.8 * k}" y="${bladeTop - 11 * k}" width="${3.6 * k}" height="${14 * k}" rx="${1 * k}"/><path class="wrap" d="M${stoneX - 1.8 * k} ${bladeTop - 8 * k}l${3.6 * k} ${-2 * k}M${stoneX - 1.8 * k} ${bladeTop - 4 * k}l${3.6 * k} ${-2 * k}M${stoneX - 1.8 * k} ${bladeTop}l${3.6 * k} ${-2 * k}"/>` +
      `<circle class="pommel" cx="${stoneX}" cy="${bladeTop - 13 * k}" r="${3.4 * k}"/><circle class="gem" cx="${stoneX}" cy="${bladeTop - 13 * k}" r="${1.5 * k}"/></g>`;
    // There is a sword hidden here in the stone shape's bottom 6px; it is drawn before the stone so the stone hides the rest of the blade.
    let tufts = '';
    for (let i = 0; i < 16; i++) { const x = sceneRand(W * .46, W), y = F - sceneRand(2, F * .4); if (y < F * .56) continue; tufts += `<g class="tuft" style="--ox:${x}px;--oy:${y}px;--dl:${-sceneRand(0, 3).toFixed(1)}s"><path d="M${x} ${y}q-2 -5 -4 -9M${x} ${y}q0 -6 1 -11M${x} ${y}q2 -5 5 -8"/></g>`; }
    let flowers = '';
    for (let i = 0; i < 9; i++) flowers += `<circle class="flower" cx="${sceneRand(W * .5, W)}" cy="${sceneRand(F * .72, F - 4)}" r="${sceneRand(1.2, 2).toFixed(1)}" fill="${scenePick(['#f2e6ff', '#ffd56a', '#ff9ac8', '#ffffff'])}"/>`;
    sceneEl(over, 'footer logres', `<svg viewBox="0 0 ${W} ${F}" preserveAspectRatio="none"><defs>
      <linearGradient id="logresFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--page-bg)" stop-opacity="0"/><stop offset=".4" style="stop-color:var(--dawn-low)" stop-opacity=".95"/><stop offset="1" style="stop-color:var(--dawn-low)"/></linearGradient>
      <linearGradient id="lakeGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--lake-hi)"/><stop offset="1" style="stop-color:var(--lake)"/></linearGradient>
      <radialGradient id="stoneGlow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".75"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
      <clipPath id="lakeClip"><rect x="0" y="0" width="${W}" height="${lakeY + 1}"/></clipPath></defs>
      <rect width="${W}" height="${F}" fill="url(#logresFade)"/>
      <g class="castle">${castle}${pennants.join('')}</g><path class="far-hill" d="${farHill}V${F}H0Z"/>
      <ellipse class="haze" cx="${W * .35}" cy="${hillTop + 4}" rx="${W * .4}" ry="${8 * k}"/>
      <path class="near-hill" d="M0 ${F * .6}C${W * .15} ${F * .52} ${W * .35} ${F * .58} ${W * .5} ${F * .7}S${W * .6} ${F * .96} ${W * .64} ${F}H0Z"/>
      <ellipse class="lake" cx="${lakeX}" cy="${lakeY + 6 * k}" rx="${lakeRx}" ry="${12 * k}"/><ellipse class="lake-shine" cx="${lakeX - lakeRx * .3}" cy="${lakeY + 4 * k}" rx="${lakeRx * .35}" ry="${2 * k}"/>
      ${arm}<g class="reeds">${reeds}</g>
      <path class="mound" d="${mound}"/><ellipse class="stone-glow" cx="${stoneX}" cy="${stoneTop - 14 * k}" rx="${46 * k}" ry="${40 * k}" fill="url(#stoneGlow)"/>
      ${sword}${stone}<g class="tufts">${tufts}</g>${flowers}</svg>`);
    const ripple = () => { const r = sceneEl(over, 'lake-ripple', '', `left:${armX}px;bottom:${F - lakeY - 6 * k}px`); return r.animate([{transform: 'translate(-50%,50%) scale(.2)', opacity: .9}, {transform: 'translate(-50%,50%) scale(1.6)', opacity: 0}], {duration: 2200, easing: 'ease-out'}).finished.then(() => r.remove(), () => r.remove()); };
    if (still) return;
    // Doves cross the sky now and then.
    sceneRepeat(box, async () => {
      await sceneWait(sceneRand(4000, 9000));
      if (!box.isConnected) return;
      const fromLeft = Math.random() < .5, y = sceneRand(H * .03, H * .18);
      const pair = sceneEl(box, 'doves', [0, 1].map(i => `<span class="dove" style="left:${i * 22}px;top:${i * 10}px;--dl:${-i * .2}s">${sceneSvg('<path d="M2 12c4-5 8-5 10 0 2-5 6-5 10 0-3-1-7 1-10 4-3-3-7-5-10-4Z"/>')}</span>`).join(''), `top:${y}px`);
      if (!fromLeft) pair.style.scale = '-1 1';
      await pair.animate([{transform: `translateX(${fromLeft ? -60 : W + 60}px)`}, {transform: `translateX(${fromLeft ? W + 60 : -60}px)`}], {duration: sceneRand(7000, 10000)}).finished;
      pair.remove();
    });
    // The Lady of the Lake: the arm rises with Excalibur, holds it aloft, and sinks again.
    const armEl = over.querySelector('.arm');
    sceneRepeat(box, async () => {
      await sceneWait(sceneRand(6000, 12000));
      if (!box.isConnected) return;
      ripple();
      await armEl.animate([{transform: `translateY(${armH + 6}px)`}, {transform: 'translateY(0)'}], {duration: 3000, easing: 'cubic-bezier(.3,0,.3,1)', fill: 'forwards'}).finished;
      await sceneWait(3500);
      ripple();
      await armEl.animate([{transform: 'translateY(0)'}, {transform: `translateY(${armH + 6}px)`}], {duration: 2600, easing: 'cubic-bezier(.6,0,.8,1)', fill: 'forwards'}).finished;
      ripple();
    });
  }
});

// ---------- The dryad's grove ----------
// A smooth path through points (Catmull-Rom turned into Bezier curves).
function sceneSmooth(points) {
  let d = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [points[i - 1] || points[i], points[i], points[i + 1], points[i + 2] || points[i + 1]];
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}
Object.assign(categoryScenes, {
  // A dryad's grove. When the page opens, vines grow up both edges of the screen and along the top, putting out leaves as they go;
  // buds swell and open into flowers, petals drift down, and the leaves stir. Behind the page, sunlight dapples through the
  // canopy, pollen hangs in the air and butterflies wander past.
  grove(box) {
    const still = sceneStill(), W = sceneWidth(), H = innerHeight;
    sceneEl(box, 'canopy-light');
    for (let i = 0; i < 8; i++) sceneEl(box, 'dapple', '', `left:${sceneRand(-5, 95).toFixed(0)}%;top:${sceneRand(-5, 90).toFixed(0)}%;--s:${sceneRand(90, 190).toFixed(0)}px;--d:${sceneRand(9, 16).toFixed(1)}s;--dl:${-sceneRand(0, 12).toFixed(1)}s;--wx:${sceneRand(-30, 30).toFixed(0)}px;--wy:${sceneRand(-24, 24).toFixed(0)}px`);
    for (let i = 0; i < 18; i++) {
      const p = sceneEl(box, 'pollen', '', `left:${sceneRand(2, 98).toFixed(1)}%;top:${sceneRand(4, 96).toFixed(1)}%;--d:${sceneRand(2, 4).toFixed(1)}s;--dl:${-sceneRand(0, 4).toFixed(1)}s`);
      if (!still) { const path = [{transform: 'translate(0,0)'}]; for (let k = 0; k < 4; k++) path.push({transform: `translate(${sceneRand(-40, 40).toFixed(0)}px, ${sceneRand(-50, 30).toFixed(0)}px)`}); path.push({transform: 'translate(0,0)'}); p.animate(path, {duration: sceneRand(16000, 26000), iterations: Infinity, easing: 'ease-in-out', delay: -sceneRand(0, 16000)}); }
    }
    scenePieces(box, 7, 'fall', piece => {
      piece.classList.add('leaf', scenePick(['l1', 'l2']));
      piece.innerHTML = `<i class="flutter" style="--sw:${sceneRand(2.2, 3.8).toFixed(2)}s">${sceneSvg('<path d="M12 3C6 7 6 15 12 21 18 15 18 7 12 3z"/><path d="M12 20V6" class="vein"/>')}</i>`;
    }, [14, 22]);

    // The living frame, in front of the page but only in the margins beside it.
    const over = sceneOver(box, 'scene-vines');
    const pad = Math.min(40, Math.max(18, W * .05)), gap = Math.max(pad, (W - 704) / 2 + pad);
    const leaf = Math.max(14, Math.min(gap * .8, 26)), grow = 4.2;
    const top = 11, reach = Math.min(W * .3, 260);
    // Each side has a main vine and a thinner one twining round it.
    const side = (flip, phase, wobble) => {
      const points = [];
      for (let y = H + 12; y > top + 26; y -= 34) points.push([gap * .48 + Math.sin(y / 48 + phase) * gap * wobble, y]);
      points.push([gap * .5, top + 6], [gap + 16, top - 1]);
      for (let x = gap + 50; x < reach; x += 34) points.push([x, top + Math.sin(x / 30 + phase) * 4]);
      return flip ? points.map(([x, y]) => [W - x, y]) : points;
    };
    const leafPath = size => `M0 0C${size * .3} ${-size * .34} ${size * .8} ${-size * .28} ${size} 0C${size * .8} ${size * .28} ${size * .3} ${size * .34} 0 0Z`;
    let art = '', petalSpots = [];
    for (const flip of [false, true]) {
      const phase = sceneRand(0, 6);
      for (const [thin, wobble] of [[true, .34], [false, .24]]) {
        const points = side(flip, thin ? phase + 2.4 : phase, wobble);
        const d = sceneSmooth(points);
        art += thin ? `<path class="vine thin" pathLength="1" d="${d}"/>` : `<path class="vine" pathLength="1" d="${d}"/><path class="vine-hi" pathLength="1" d="${d}"/>`;
        points.forEach((pt, i) => {
          if (i === 0 || i === points.length - 1 || (thin && i % 2)) return;
          const [x, y] = pt, [nx, ny] = points[i + 1], [px, py] = points[i - 1];
          const along = Math.atan2(ny - py, nx - px) * 180 / Math.PI, delay = (i / points.length * grow + (thin ? .3 : 0)).toFixed(2);
          const outward = (i + (thin ? 1 : 0)) % 2 ? 1 : -1, size = leaf * (thin ? .7 : sceneRand(.85, 1.1));
          art += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(along + outward * sceneRand(45, 70)).toFixed(0)})"><path class="vleaf ${i % 3 ? 'a' : 'b'}" style="--delay:${delay}s;--sd:${sceneRand(2.4, 4).toFixed(1)}s" d="${leafPath(size)}"/><path class="vein" style="--delay:${delay}s" d="M${size * .1} 0H${size * .8}"/></g>`;
          if (thin) { if (i % 6 === 0) art += `<g class="berries" style="--delay:${(+delay + .5).toFixed(2)}s"><circle cx="${x + 3}" cy="${y + 4}" r="2.2"/><circle cx="${x - 1}" cy="${y + 6}" r="2"/><circle cx="${x + 1}" cy="${y + 1}" r="1.8"/></g>`; return; }
          if (i % 4 === 2) {
            const r = leaf * sceneRand(.55, .72), colour = scenePick(['#ff9ac8', '#ffffff', '#c8a8ff', '#ffd0e0', '#ffe08a']);
            const petals = [0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="${-r * .55}" rx="${r * .42}" ry="${r * .62}" transform="rotate(${a})" fill="${colour}"/>`).join('');
            art += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="bloom" style="--delay:${(+delay + .8).toFixed(2)}s;--bd:${sceneRand(3, 5).toFixed(1)}s">${petals}<circle r="${r * .3}" fill="#f2c94c"/></g></g>`;
            petalSpots.push([x, y, colour]);
          } else if (i % 5 === 0) {
            art += `<path class="tendril" style="--delay:${delay}s" pathLength="1" d="M${x} ${y}c${outward * 6} -2 ${outward * 9} -8 ${outward * 5} -11c-3 -2 -6 1 -4 4"/>`;
          }
        });
      }
    }
    // Moss, ferns and toadstools where the vines take root.
    const roots = flip => { const x = flip ? W : 0, s = flip ? -1 : 1; return `<path class="moss" d="M${x} ${H}V${H - 18}C${x + s * 20} ${H - 26} ${x + s * 44} ${H - 16} ${x + s * 58} ${H}Z"/>` +
      [0, 1, 2].map(k => `<path class="fern" d="M${x + s * (8 + k * 10)} ${H - 12}q${s * 6} -16 ${s * 18} -24"/>`).join('') +
      `<path class="toad" d="M${x + s * 30} ${H - 14}a7 5 0 0 1 ${s * 14} 0Z"/><rect class="toad-stem" x="${x + s * 37 - 1.5}" y="${H - 14}" width="3" height="6"/><circle cx="${x + s * 34}" cy="${H - 17}" r="1" fill="#fff"/>`; };
    sceneEl(over, 'vine-frame', `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${art}${roots(false)}${roots(true)}</svg>`);
    if (still) return;
    // Butterflies wander across now and then.
    sceneRepeat(box, async () => {
      await sceneWait(sceneRand(3000, 8000));
      if (!box.isConnected) return;
      const fromLeft = Math.random() < .5, colour = scenePick(['#4aa8ff', '#ff9a3c', '#f2c94c', '#ff8ad8']);
      const fly = sceneEl(box, 'butterfly', `<svg viewBox="0 0 24 20"><g class="wing l"><path d="M12 10C8 2 1 1 2 7s7 5 10 3ZM12 11c-3 4-7 8-8 5s4-6 8-5Z" fill="${colour}"/></g><g class="wing r"><path d="M12 10C16 2 23 1 22 7s-7 5-10 3ZM12 11c3 4 7 8 8 5s-4-6-8-5Z" fill="${colour}"/></g><path d="M12 6v9" stroke="#2a2a2a" stroke-width="1.2"/></svg>`, `top:${sceneRand(H * .05, H * .7)}px`);
      const frames = [];
      for (let k = 0; k <= 6; k++) frames.push({transform: `translate(${fromLeft ? -40 + k * (W + 80) / 6 : W + 40 - k * (W + 80) / 6}px, ${sceneRand(-60, 60).toFixed(0)}px)`});
      await fly.animate(frames, {duration: sceneRand(9000, 14000), easing: 'ease-in-out'}).finished;
      fly.remove();
    });
    // Petals come loose from the flowers and drift down.
    sceneRepeat(box, async () => {
      await sceneWait(sceneRand(1500, 3500));
      if (!box.isConnected || !petalSpots.length) return;
      const [x, y, colour] = scenePick(petalSpots);
      const petal = sceneEl(over, 'loose-petal', '', `left:${x}px;top:${y}px;background:${colour}`);
      const toward = x < W / 2 ? 1 : -1;
      await petal.animate([{transform: 'translate(0,0) rotate(0)', opacity: 0}, {opacity: 1, offset: .1},
        {transform: `translate(${toward * 26}px, ${H * .15}px) rotate(160deg)`, offset: .4}, {transform: `translate(${toward * 6}px, ${H * .3}px) rotate(300deg)`, opacity: .9, offset: .7},
        {transform: `translate(${toward * 30}px, ${H * .45}px) rotate(420deg)`, opacity: 0}], {duration: sceneRand(6000, 9000), easing: 'ease-in-out'}).finished;
      petal.remove();
    });
  }
});
