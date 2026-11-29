// Scenes for every remaining category. Each has something behind the page and a foreground along the bottom (or a frame in the
// margins), built from the small toolkit below. Colours follow the theme (the scene is redrawn when the theme changes), and
// everything stands still with Reduce motion.
const sceneDark = () => document.documentElement.dataset.theme !== 'light';
const scenePage = () => sceneDark() ? '#141012' : '#f7f3e9';
const tone = (dark, light) => sceneDark() ? dark : light;
// A foreground along the bottom of the screen, above the page. `draw(W, F, k)` returns its SVG; a fade blends it into the page.
function sceneFoot(box, cls, draw, floor) {
  const W = sceneWidth(), F = Math.min(innerHeight * .19, 160), k = F / 160;
  const over = sceneOver(box, 'scene-footer ' + cls);
  const fill = floor || scenePage();
  sceneEl(over, 'footer', `<svg viewBox="0 0 ${W} ${F}" preserveAspectRatio="none"><defs><linearGradient id="fade-${cls}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${scenePage()}" stop-opacity="0"/>` +
    `<stop offset=".42" stop-color="${fill}" stop-opacity=".94"/><stop offset="1" stop-color="${fill}"/></linearGradient>` +
    `<linearGradient id="depth-${cls}" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="${tone('#000', '#3a2a1a')}" stop-opacity="0"/><stop offset="1" stop-color="${tone('#000', '#3a2a1a')}" stop-opacity="${tone(.34, .14)}"/></linearGradient></defs>` +
    `<rect data-flat width="${W}" height="${F}" fill="url(#fade-${cls})"/>${draw(W, F, k)}<rect data-flat width="${W}" height="${F}" fill="url(#depth-${cls})"/></svg>`);
  return {over, W, F, k, H: innerHeight};
}
// A sky behind the page: a gradient from the top that fades out partway down.
const sceneSky = (box, top, mid, stop = 75) => sceneEl(box, 'u-fill', '', `background:linear-gradient(${top},${mid} 40%,transparent ${stop}%)`);
// Rolling hills along a baseline, as a closed path down to the bottom.
function sceneHills(W, y, amp, n, bottom) { let d = `M0 ${y}`; for (let i = 0; i < n; i++) d += `Q${(i + .5) * W / n} ${y - sceneRand(amp * .4, amp)} ${(i + 1) * W / n} ${y + sceneRand(-amp * .3, amp * .3)}`; return d + `V${bottom}H0Z`; }
// Mountains: peaks as [x, height] pairs over a baseline.
function scenePeaks(W, base, peaks, bottom) { let d = `M0 ${base}`; for (const [x, h] of peaks) d += `L${x - h * .7} ${base}L${x} ${base - h}L${x + h * .7} ${base}`; return d + `L${W} ${base}V${bottom}H0Z`; }
// Something that crosses the screen once, then is gone. It moves with `translate`, so flipping it with `scale` turns it round in place.
function sceneCross(parent, html, {y, w, dur, fromLeft = Math.random() < .5, cls = '', flip = true, dy = 0}) {
  const W = sceneWidth(), el = sceneEl(parent, 'u-crosser ' + cls, html, `top:${y}px;width:${w}px`);
  if (!fromLeft && flip) el.style.scale = '-1 1';
  return el.animate([{translate: `${fromLeft ? -w - 20 : W + 20}px 0`}, {translate: `${fromLeft ? W + 20 : -w - 20}px ${dy}px`}], {duration: dur, easing: 'linear'})
    .finished.then(() => el.remove(), () => el.remove());
}
// Runs `act` every so often (a random wait in [min, max] ms first), until the scene closes. Nothing happens with Reduce motion.
function sceneEvery(box, [min, max], act) {
  if (sceneStill()) return;
  sceneRepeat(box, async () => { await sceneWait(sceneRand(min, max)); if (box.isConnected) await act(); });
}
// Little lights that wander about on their own paths and pulse.
function sceneWander(parent, n, colours, {size = [3, 6], x = [2, 98], y = [4, 96], reach = 40, cls = ''} = {}) {
  for (let i = 0; i < n; i++) {
    const c = scenePick(colours), s = sceneRand(...size);
    const el = sceneEl(parent, 'u-light ' + cls, '', `left:${sceneRand(...x).toFixed(1)}%;top:${sceneRand(...y).toFixed(1)}%;width:${s}px;height:${s}px;color:${c};--d:${sceneRand(1.6, 3.6).toFixed(1)}s;--dl:${-sceneRand(0, 3).toFixed(1)}s`);
    if (!sceneStill()) { const path = [{transform: 'translate(0,0)'}]; for (let k = 0; k < 4; k++) path.push({transform: `translate(${sceneRand(-reach, reach).toFixed(0)}px, ${sceneRand(-reach, reach).toFixed(0)}px)`}); path.push({transform: 'translate(0,0)'}); el.animate(path, {duration: sceneRand(9000, 18000), iterations: Infinity, easing: 'ease-in-out', delay: -sceneRand(0, 9000)}); }
  }
}
// A burst of little drops or sparks thrown up from a point (x, bottom in px) in a layer, falling back as they fade.
function sceneBurst(parent, x, bottom, n, cls, {spread = 40, up = [20, 50], dur = [900, 1500]} = {}) {
  return Promise.all(Array.from({length: n}, () => {
    const d = sceneEl(parent, 'u-burst ' + cls, '', `left:${x + sceneRand(-6, 6)}px;bottom:${bottom}px`);
    const dx = sceneRand(-spread, spread), h = sceneRand(...up);
    return d.animate([{transform: 'translate(0,0)', opacity: 1, easing: 'cubic-bezier(.2,.7,.4,1)'}, {transform: `translate(${dx * .6}px,${-h}px)`, offset: .5, easing: 'cubic-bezier(.5,0,.8,.5)'}, {transform: `translate(${dx}px,${-h * .2}px)`, opacity: 0}],
      {duration: sceneRand(...dur)}).finished.then(() => d.remove(), () => d.remove());
  }));
}
// Bands of mist that drift slowly across.
function sceneMist(parent, n, colour, top = [30, 90], opacity = .18) {
  for (let i = 0; i < n; i++) sceneEl(parent, 'u-mist', '', `top:${sceneRand(...top).toFixed(0)}%;--d:${sceneRand(28, 46).toFixed(0)}s;--dl:${-sceneRand(0, 40).toFixed(0)}s;--h:${sceneRand(50, 100).toFixed(0)}px;--c:${colour};--o:${opacity}`);
}
// Inline style for an SVG part that sways, bobs or spins about a point.
const pivot = (x, y, extra = '') => `style="--ox:${x.toFixed(1)}px;--oy:${y.toFixed(1)}px;${extra}"`;
const flameD = (x, base, w, h) => `M${x - w / 2} ${base}C${x - w / 2} ${base - h * .55} ${x - w * .2} ${base - h * .75} ${x} ${base - h}C${x + w * .2} ${base - h * .75} ${x + w / 2} ${base - h * .55} ${x + w / 2} ${base}Z`;
const SHAPES = {
  bird: '<path d="M1 11c4-4 8-4 11 1 3-5 7-5 11-1-4-1-8 1-11 5-3-4-7-6-11-5Z"/>',
  petal: '<path d="M4 12C4 6 10 3 14 5 20 8 20 16 12 20 7 19 4 16 4 12Z"/>',
  heart: '<path d="M12 21C5 15 2 11 2 7.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 10 1.5C22 11 19 15 12 21Z"/>',
  spark: '<path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"/>',
  leaf: '<path d="M12 2C6 7 5 15 12 22 19 15 18 7 12 2Z"/>',
  maple: '<path d="M12 1l2 5 4-2-1 5 5 1-4 3 2 4-5-1-1 6h-2l-1-6-5 1 2-4-4-3 5-1-1-5 4 2z"/>',
  note: '<path d="M9 18a3 3 0 1 1-2-2.8V3h2Z"/><path d="M9 3c3 1 5 3 5 6-1-2-3-3-5-3Z"/>',
  bat: '<path d="M12 9c-1-2-2-2-3-1-3-3-7-3-9 0 3 0 5 2 5 5 2-1 4 0 5 2 1-1 1-2 2-2s1 1 2 2c1-2 3-3 5-2 0-3 2-5 5-5-2-3-6-3-9 0-1-1-2-1-3 1Z"/>',
  coin: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#0005" stroke-width="1.6"/>',
  paw: '<ellipse cx="12" cy="17" rx="5.5" ry="4.5"/><ellipse cx="4.5" cy="10" rx="2.2" ry="2.8"/><ellipse cx="19.5" cy="10" rx="2.2" ry="2.8"/><ellipse cx="9" cy="5" rx="2.2" ry="2.8"/><ellipse cx="15" cy="5" rx="2.2" ry="2.8"/>'
};
// Falling or rising pieces with one of the shapes above, in a colour of their own.
function sceneShapes(box, n, motion, shape, colours, speed, extra = () => {}) {
  scenePieces(box, n, motion, piece => {
    piece.classList.add('u-shape');
    piece.style.color = scenePick(colours);
    piece.innerHTML = sceneSvg(SHAPES[shape] || shape);
    extra(piece);
  }, speed);
}

Object.assign(categoryScenes, {
  // ---------------- Fantasy ----------------
  // Lizardmen: a steaming swamp. A stepped temple sinks into the mire behind cattails and mangrove roots, fireflies drift, bubbles
  // break the surface, and now and then a pair of eyes rises out of the water, looks about, and sinks again.
  swamp(box) {
    sceneSky(box, tone('#0f1f14', '#cfe3c0aa'), tone('#14261866', '#e2eed655'));
    sceneMist(box, 4, tone('#9ac8a0', '#ffffff'), [45, 90], .16);
    sceneWander(box, 16, ['#d8f070', '#f0e070', '#b8ff8a'], {cls: 'u-glow', size: [3, 4.5]});
    const {over, W, F, k} = sceneFoot(box, 'f-swamp', (W, F, k) => {
      const tx = W * .66, tb = F * .5;
      let temple = '';
      for (let i = 0; i < 5; i++) { const w = (90 - i * 16) * k, h = 9 * k; temple += `<rect x="${tx - w / 2}" y="${tb - (i + 1) * h}" width="${w}" height="${h}"/>`; }
      temple += `<rect x="${tx - 7 * k}" y="${tb - 52 * k}" width="${14 * k}" height="${8 * k}"/><path d="M${tx - 5 * k} ${tb}v${-12 * k}a${5 * k} ${5 * k} 0 0 1 ${10 * k} 0v${12 * k}Z" fill="#0008"/>`;
      let vines = ''; for (let i = 0; i < 6; i++) { const x = tx + sceneRand(-40, 40) * k; vines += `<path d="M${x} ${tb - sceneRand(20, 44) * k}q${sceneRand(-4, 4) * k} ${10 * k} 0 ${sceneRand(14, 26) * k}" stroke="${tone('#2f5a2a', '#5a8a48')}" stroke-width="1.4" fill="none"/>`; }
      let cattails = '';
      for (let i = 0; i < 26; i++) { const x = sceneRand(0, W), h = sceneRand(22, 48) * k, y = F * sceneRand(.62, .7); cattails += `<g class="u-sway" ${pivot(x, y, `--a:${sceneRand(2, 5).toFixed(1)}deg;--d:${sceneRand(2.5, 4.5).toFixed(1)}s;--dl:${-sceneRand(0, 4).toFixed(1)}s`)}><path d="M${x} ${y}q${sceneRand(-3, 3)} ${-h / 2} ${sceneRand(-4, 4)} ${-h}" stroke="${tone('#2c4a24', '#4f7a3a')}" stroke-width="1.6" fill="none"/>${Math.random() < .5 ? `<rect x="${x - 1.8}" y="${y - h - 2}" width="3.6" height="${9 * k}" rx="1.8" fill="${tone('#5a3a22', '#7a5030')}"/>` : ''}</g>`; }
      let roots = '';
      for (const [x, flip] of [[W * .06, 1], [W * .94, -1]]) {
        const c = tone('#1c2a1c', '#4a6a40');
        roots += `<ellipse cx="${x + flip * 6 * k}" cy="${F * .2}" rx="${36 * k}" ry="${14 * k}" fill="${c}"/><ellipse cx="${x + flip * 24 * k}" cy="${F * .27}" rx="${22 * k}" ry="${9 * k}" fill="${c}"/>`;
        for (let i = 0; i < 5; i++) roots += `<path d="M${x + flip * 4 * k} ${F * .3}C${x + flip * (i * 7 - 6) * k} ${F * .4} ${x + flip * (i * 10 - 8) * k} ${F * .5} ${x + flip * (i * 12 - 10) * k} ${F * .7}" stroke="${tone('#2a2a1e', '#5a5040')}" stroke-width="${2.2 * k}" fill="none"/>`;
      }
      let pads = ''; for (let i = 0; i < 7; i++) { const x = sceneRand(0, W), y = F * sceneRand(.74, .92), r = sceneRand(6, 11) * k; pads += `<path d="M${x} ${y}m${-r} 0a${r} ${r * .35} 0 1 0 ${2 * r} 0l${-r} 0Z" fill="${tone('#2f6a32', '#5a9a48')}"/>${Math.random() < .4 ? `<circle cx="${x + r * .3}" cy="${y - 2}" r="${2.4 * k}" fill="#f6b8d0"/>` : ''}`; }
      return `<g fill="${tone('#2a2e26', '#a8a89a')}" opacity=".9">${temple}</g>${vines}${roots}<rect x="0" y="${F * .66}" width="${W}" height="${F * .34}" fill="${tone('#16241a', '#7a9a78')}"/>` +
        `<path d="M0 ${F * .68}H${W}" stroke="${tone('#4a6a4a', '#c8dcc0')}" stroke-width="1" opacity=".6"/>${pads}${cattails}`;
    }, tone('#16241a', '#b8ccb0'));
    const eyes = sceneEl(over, 'u-abs swamp-eyes', `<svg viewBox="0 0 40 16"><ellipse cx="20" cy="12" rx="18" ry="5" fill="${tone('#1f3a22', '#4a6a3a')}"/><circle cx="12" cy="8" r="4" fill="${tone('#2a4a2a', '#5a7a44')}"/><circle cx="28" cy="8" r="4" fill="${tone('#2a4a2a', '#5a7a44')}"/><ellipse cx="12" cy="7.5" rx="2.2" ry="2.6" fill="#f2d14a"/><ellipse cx="28" cy="7.5" rx="2.2" ry="2.6" fill="#f2d14a"/><rect x="11.5" y="5.5" width="1" height="4" fill="#111"/><rect x="27.5" y="5.5" width="1" height="4" fill="#111"/></svg>`, `left:${W * .3}px;bottom:${F * .27}px;width:${46 * k}px;opacity:0`);
    for (let i = 0; i < 8; i++) sceneEl(over, 'vent-bubble', '<i></i>', `left:${sceneRand(0, W)}px;bottom:${F * .2}px;--rise:${-(F * .14).toFixed(0)}px;--d:${sceneRand(2, 3.5).toFixed(1)}s;--dl:${-sceneRand(0, 3).toFixed(1)}s;--s:${sceneRand(3, 6).toFixed(1)}px`);
    sceneEvery(box, [5000, 11000], async () => {
      eyes.style.left = sceneRand(W * .08, W * .5) + 'px';
      await eyes.animate([{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'translateY(0)', offset: .2}, {opacity: 1, transform: 'translateX(14px)', offset: .8}, {opacity: 0, transform: 'translate(14px, 8px)'}], {duration: 6000, easing: 'ease-in-out'}).finished;
    });
  },

  // Gnoll: a war camp on the savanna at sunset. A huge red sun sinks behind an acacia, vultures circle, dust blows across, and in
  // the camp hide tents stand round a crackling fire beneath a bone totem whose banner snaps in the wind.
  savanna(box) {
    sceneSky(box, tone('#2a120c', '#f6c79a'), tone('#3a1a1066', '#f8dcc066'), 85);
    const ring = sceneEl(box, 'u-abs u-spin vultures', '', `left:${sceneWidth() * .35}px;top:${innerHeight * .04}px;width:150px;height:150px;--d:26s`);
    for (let i = 0; i < 3; i++) sceneEl(ring, 'u-abs u-flapper', sceneSvg(SHAPES.bird), `left:${[0, 70, 40][i]}%;top:${[30, 10, 80][i]}%;width:${[18, 14, 16][i]}px;color:${tone('#0a0606', '#3a2418')};rotate:${i * 120 + 90}deg`);
    for (let i = 0; i < 26; i++) sceneEl(box, 'u-dust', '', `top:${sceneRand(50, 98).toFixed(0)}%;--d:${sceneRand(4, 9).toFixed(1)}s;--dl:${-sceneRand(0, 9).toFixed(1)}s;--s:${sceneRand(1.5, 3).toFixed(1)}px;--c:${scenePick(['#c9925a', '#a8744a', '#e0b080'])}`);
    const {over, W, F} = sceneFoot(box, 'f-savanna', (W, F, k) => {
      const ground = tone('#1f120c', '#6a4028');
      let grass = ''; for (let i = 0; i < 40; i++) { const x = sceneRand(0, W), y = F * sceneRand(.7, .98); grass += `<g class="u-sway" ${pivot(x, y, `--a:3deg;--d:${sceneRand(2, 3.5).toFixed(1)}s;--dl:${-sceneRand(0, 3).toFixed(1)}s`)}><path d="M${x} ${y}q-2 -6 -5 -10M${x} ${y}q0 -8 1 -13M${x} ${y}q2 -6 5 -9" stroke="${tone('#4a3018', '#a87a40')}" stroke-width="1.2" fill="none"/></g>`; }
      const tent = (x, w) => `<path d="M${x - w / 2} ${F * .72}L${x} ${F * .72 - w * .8}L${x + w / 2} ${F * .72}Z" fill="${tone('#5a3a22', '#a8784a')}"/><path d="M${x} ${F * .72 - w * .8}l${-w * .08} ${-w * .2}M${x} ${F * .72 - w * .8}l${w * .1} ${-w * .18}" stroke="${tone('#2a1a10', '#5a3a22')}" stroke-width="1.4"/><path d="M${x - w * .1} ${F * .72}L${x} ${F * .72 - w * .35}L${x + w * .1} ${F * .72}Z" fill="#0006"/>`;
      const fx = W * .5, fy = F * .76;
      const fire = [0, 1, 2].map(i => `<path class="u-flame" style="--d:${(.4 + i * .15).toFixed(2)}s;--dl:${-i * .2}s" d="${flameD(fx + (i - 1) * 5 * k, fy, 10 * k, (22 - Math.abs(i - 1) * 7) * k)}" fill="${['#ff6a1f', '#ffd36b', '#ff3b1f'][i]}"/>`).join('');
      const tx = W * .78, ty = F * .74;
      const totem = `<path d="M${tx} ${ty}V${ty - 56 * k}" stroke="${tone('#6a5040', '#8a6a50')}" stroke-width="${3 * k}"/><path d="M${tx - 9 * k} ${ty - 58 * k}c0 -8 18 -8 18 0c0 5 -4 9 -9 9s-9 -4 -9 -9Z" fill="#e8dcc8"/><circle cx="${tx - 3.5 * k}" cy="${ty - 58 * k}" r="${2 * k}" fill="#111"/><circle cx="${tx + 3.5 * k}" cy="${ty - 58 * k}" r="${2 * k}" fill="#111"/>` +
        `<path d="M${tx - 9 * k} ${ty - 62 * k}q-8 -6 -10 -16M${tx + 9 * k} ${ty - 62 * k}q8 -6 10 -16" stroke="#e8dcc8" stroke-width="${2.4 * k}" fill="none"/><g class="u-flag" ${pivot(tx, ty - 44 * k)}><path d="M${tx} ${ty - 46 * k}l${20 * k} ${3 * k}l${-4 * k} ${5 * k}l${4 * k} ${5 * k}l${-20 * k} ${-1 * k}Z" fill="#a81a1a"/></g>`;
      const acacia = `<path d="M${W * .14} ${F * .72}V${F * .38}M${W * .14} ${F * .44}l${-14 * k} ${-10 * k}M${W * .14} ${F * .4}l${16 * k} ${-12 * k}" stroke="${ground}" stroke-width="${3 * k}"/><ellipse cx="${W * .12}" cy="${F * .3}" rx="${36 * k}" ry="${7 * k}" fill="${ground}"/><ellipse cx="${W * .2}" cy="${F * .26}" rx="${24 * k}" ry="${6 * k}" fill="${ground}"/>`;
      return `<circle cx="${W * .72}" cy="${F * .5}" r="${46 * k}" fill="${tone('#c2361a', '#f08a3a')}" opacity=".85"/><path d="${sceneHills(W, F * .62, 10 * k, 3, F)}" fill="${tone('#2a1810', '#8a5434')}"/>${acacia}` +
        `<path d="${sceneHills(W, F * .74, 6 * k, 4, F)}" fill="${ground}"/>${tent(W * .3, 40 * k)}${tent(W * .62, 32 * k)}${totem}${fire}${grass}`;
    }, tone('#1f120c', '#d8a070'));
    for (let i = 0; i < 6; i++) sceneEl(over, 'u-smoke', '', `left:${W * .5}px;bottom:${F * .3}px;--d:${sceneRand(4, 6).toFixed(1)}s;--dl:${-i * .9}s;--c:${tone('#6a5a50', '#b8a898')}`);
    sceneEvery(box, [1200, 2600], () => sceneBurst(over, W * .5, F * .26, 5, 'u-spark', {spread: 20, up: [16, 40]}));
  },

  // Unicorn: an enchanted glade. Under a soft rainbow, a unicorn stands among the flowers, its mane and tail stirring and its horn
  // shimmering; sparkles drift from the horn, glitter falls and butterflies wander.
  glade(box) {
    sceneSky(box, tone('#1a1438', '#f6d8ec'), tone('#2a1e4a66', '#e8e0f866'));
    sceneEl(box, 'u-abs rainbow u-pulse', `<svg viewBox="0 0 100 50">${['#ff9aa2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea', '#e0c8ff'].map((c, i) => `<path d="M${4 + i * 3.6} 50A${46 - i * 3.6} ${46 - i * 3.6} 0 0 1 ${96 - i * 3.6} 50" stroke="${c}" stroke-width="3.4" fill="none"/>`).join('')}</svg>`, `left:-10%;top:${innerHeight * .05}px;width:120%;--lo:.18;--hi:.42;--d:6s`);
    sceneShapes(box, 18, 'twinkle', 'spark', ['#ffd1f0', '#c8f0ff', '#fff2b8', '#e0d0ff'], [2, 4]);
    scenePieces(box, 22, 'fall', p => { p.classList.add('u-glitter'); p.style.color = scenePick(['#ffe0f8', '#e0f0ff', '#fffbe0']); }, [9, 15]);
    const {over, W, F, k} = sceneFoot(box, 'f-glade', (W, F, k) => {
      let flowers = ''; for (let i = 0; i < 30; i++) { const x = sceneRand(0, W), y = F * sceneRand(.66, .98), c = scenePick(['#ff9ac8', '#ffffff', '#c8a8ff', '#ffe08a', '#9ad8ff']); flowers += `<g class="u-sway" ${pivot(x, y, `--a:4deg;--d:${sceneRand(2, 4).toFixed(1)}s`)}><path d="M${x} ${y}v${-8 * k}" stroke="#5c9a40" stroke-width="1"/><circle cx="${x}" cy="${y - 8 * k}" r="${2.4 * k}" fill="${c}"/></g>`; }
      // The unicorn, facing left, drawn in a 100 x 80 box.
      const s = Math.min(1.3, W / 330) * k, ux = W * .62 - 50 * s, uy = F * .78 - 76 * s;
      const body = tone('#ece8fa', '#ffffff'), mane = tone('url(#maneGrad)', 'url(#maneGrad)');
      const uni = `<g transform="translate(${ux} ${uy}) scale(${s})"><defs><linearGradient id="maneGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb8e0"/><stop offset=".5" stop-color="#c8b8ff"/><stop offset="1" stop-color="#9ad8ff"/></linearGradient></defs>` +
        `<g class="u-sway" ${pivot(80, 36, '--a:7deg;--d:2.6s')}><path d="M80 34C94 32 98 46 93 62C91 52 87 45 81 41Z" fill="${mane}"/></g>` +
        `<path d="M66 46l-2 28h4l3-26ZM74 46l1 28h4l-1-28Z" fill="${body}" stroke="#c8c0e0" stroke-width=".6"/><ellipse cx="56" cy="40" rx="27" ry="13" fill="${body}" stroke="#c8c0e0" stroke-width=".6"/>` +
        `<path d="M40 46l-2 28h4l3-26ZM48 48l1 26h4l-1-26Z" fill="${body}" stroke="#c8c0e0" stroke-width=".6"/><path d="M37 73h6v3h-6ZM63 73h6v3h-6ZM47 73h6v3h-6ZM73 73h6v3h-6Z" fill="#c9a2e8"/>` +
        `<g class="u-sway" ${pivot(42, 34, '--a:3deg;--d:4s')}><path d="M34 34C30 22 28 16 30 10L40 12C40 20 42 28 46 32Z" fill="${body}"/><path d="M30 10C24 8 16 12 12 18C14 21 18 21 22 19C26 20 30 18 32 16Z" fill="${body}" stroke="#c8c0e0" stroke-width=".5"/>` +
        `<circle cx="25" cy="13" r="1.3" fill="#3a2a5a"/><path d="M33 9l2-6 2 6Z" fill="${body}"/><path class="horn" d="M28 9L21 -7L31 7Z" fill="#f6d36a"/><path d="M24 0l4 1M23 -3l4 1M26 4l3 1" stroke="#c9962b" stroke-width=".7"/>` +
        `<g class="u-sway" ${pivot(36, 10, '--a:5deg;--d:3s')}><path d="M33 8C40 10 44 20 46 30C42 26 40 20 36 16C38 22 40 28 42 34C36 28 34 18 33 8Z" fill="${mane}"/></g></g></g>`;
      return `<path d="${sceneHills(W, F * .6, 12 * k, 3, F)}" fill="${tone('#2a3a2a', '#b8dca0')}"/><path d="${sceneHills(W, F * .72, 6 * k, 4, F)}" fill="${tone('#22301f', '#9ccc84')}"/>${uni}${flowers}`;
    }, tone('#22301f', '#cfe8bc'));
    const s = Math.min(1.3, W / 330) * k, hornX = W * .62 - 50 * s + 22 * s, hornY = F * .78 - 76 * s - 6 * s;
    for (let i = 0; i < 6; i++) sceneEl(over, 'u-abs horn-spark', sceneSvg(SHAPES.spark), `left:${hornX + sceneRand(-14, 14)}px;bottom:${F - hornY + sceneRand(-4, 18)}px;--d:${sceneRand(1.2, 2.4).toFixed(1)}s;--dl:${-sceneRand(0, 2).toFixed(1)}s`);
    sceneEvery(box, [3000, 7000], () => sceneCross(box, `<svg viewBox="0 0 24 20" class="u-wings"><path d="M12 10C8 2 1 1 2 7s7 5 10 3ZM12 11c-3 4-7 8-8 5s4-6 8-5ZM12 10C16 2 23 1 22 7s-7 5-10 3ZM12 11c3 4 7 8 8 5s-4-6-8-5Z" fill="${scenePick(['#ff9ac8', '#9ad8ff', '#ffe08a'])}"/></svg>`, {y: sceneRand(innerHeight * .1, innerHeight * .6), w: 20, dur: sceneRand(9000, 14000), dy: sceneRand(-80, 80)}));
  },

  // Devil: the contract. A parchment lies along the bottom of the screen, its edges smouldering; a signature writes itself in red
  // ink, the wax seal glows, scraps of burning paper and embers rise through red smoke behind the page.
  contract(box) {
    sceneEl(box, 'u-fill', '', `background:linear-gradient(transparent 40%,${tone('#5a0a14aa', '#e8a0a066')})`);
    for (let i = 0; i < 8; i++) sceneEl(box, 'u-smoke big', '', `left:${sceneRand(0, 100).toFixed(0)}%;bottom:0;--d:${sceneRand(9, 14).toFixed(1)}s;--dl:${-sceneRand(0, 12).toFixed(1)}s;--c:${tone('#6a1a2a', '#c87a7a')}`);
    sceneShapes(box, 9, 'rise', '<path d="M3 5l16-2 2 14-15 3Z"/><path d="M3 5l16-2 2 14-15 3Z" fill="none" stroke="#ff8a3c" stroke-width="1.8"/>', ['#e8d8b8', '#d8c098'], [8, 13], p => p.style.setProperty('--drift', sceneRand(-15, 15) + 'vw'));
    scenePieces(box, 18, 'rise', p => p.classList.add('ember', scenePick(['h1', 'h2', 'h3'])), [5, 9]);
    const {over, W, F, k} = sceneFoot(box, 'f-contract', (W, F, k) => {
      const top = F * .3, paper = tone('#d8c49a', '#efe0bc');
      let lines = ''; for (let y = top + 16 * k; y < F - 30 * k; y += 9 * k) { let d = `M${W * .12} ${y}`; for (let x = W * .12; x < W * .86; x += sceneRand(10, 22)) d += `q4 -2 ${sceneRand(6, 12)} 0`; lines += `<path d="${d}" stroke="${tone('#6a5a40', '#a8987a')}" stroke-width="1" fill="none" opacity=".6"/>`; }
      const sig = `M${W * .5} ${F - 18 * k}c6 -14 10 -14 8 -2s4 -10 10 -8 -2 10 4 8 8 -12 12 -10 0 10 6 8 10 -6 16 -6`;
      const sx = W * .24, sy = F - 22 * k;
      return `<path d="M${W * .06} ${top}H${W * .94}V${F}H${W * .06}Z" fill="${paper}"/><path d="M${W * .06} ${top}c-${10 * k} 0 -${10 * k} ${14 * k} 0 ${14 * k}M${W * .94} ${top}c${10 * k} 0 ${10 * k} ${14 * k} 0 ${14 * k}" fill="${tone('#c0a878', '#dcc89c')}" stroke="${tone('#8a6a40', '#b89a6a')}"/>` +
        `<path d="M${W * .06} ${top}V${F}M${W * .94} ${top}V${F}" stroke="#ff6a1f" stroke-width="2" class="u-pulse" style="--d:.6s;--lo:.4"/>${lines}` +
        `<path d="M${W * .5} ${F - 14 * k}H${W * .86}" stroke="${tone('#6a5a40', '#8a7a5a')}" stroke-width="1"/><path class="u-sign" pathLength="1" d="${sig}" stroke="#a8101c" stroke-width="2" fill="none" stroke-linecap="round"/>` +
        `<g class="u-pulse" style="--d:2.2s;--lo:.65"><circle cx="${sx}" cy="${sy}" r="${14 * k}" fill="#a8101c"/><circle cx="${sx}" cy="${sy}" r="${10 * k}" fill="none" stroke="#e85a4a" stroke-width="1.2"/><path d="M${sx} ${sy - 8 * k}l${4.7 * k} ${14.5 * k}l${-12.3 * k} ${-9 * k}h${15.2 * k}l${-12.3 * k} ${9 * k}Z" fill="none" stroke="#ffb0a0" stroke-width="1"/></g>`;
    }, tone('#2a1210', '#e8d8c0'));
    for (const x of [W * .06, W * .94]) for (let i = 0; i < 2; i++) sceneEl(over, 'u-abs u-flicker-flame', `<svg viewBox="0 0 20 30"><path d="${flameD(10, 30, 14, 28)}" fill="#ff6a1f"/><path d="${flameD(10, 30, 8, 18)}" fill="#ffd36b"/></svg>`, `left:${x - 10}px;bottom:${F * .62 - i * 30 * k}px;width:${18 * k}px;--d:${sceneRand(.4, .7).toFixed(2)}s`);
  },

  // Fairy and Fae: a fairy ring at twilight. Toadstools glow in a circle, fairy lights dance round above it, a tiny door in a tree
  // stump glows, dew sparkles on the ferns and more fairy lights flit about behind the page.
  fairyring(box) {
    sceneSky(box, tone('#1a1638', '#e8dcf4'), tone('#2a1e4a66', '#f0e8f866'));
    sceneWander(box, 18, ['#fff6b0', '#c8ffe8', '#ffd0f8', '#d0e0ff'], {cls: 'u-glow', size: [3, 5], reach: 60});
    const {over, W, F, k} = sceneFoot(box, 'f-fairyring', (W, F, k) => {
      const cx = W * .46, cy = F * .74, rx = Math.min(W * .3, 130), ry = 12 * k;
      let ring = ''; for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry, s = (Math.sin(a) > 0 ? 1.15 : .85) * sceneRand(6, 9) * k, glow = i % 3 === 0;
        ring += `<g opacity="${Math.sin(a) > 0 ? 1 : .8}"><rect x="${x - 1.4 * k}" y="${y - s * .5}" width="${2.8 * k}" height="${s * .7}" fill="#e8dcc8"/><path d="M${x - s} ${y - s * .4}a${s} ${s * .75} 0 0 1 ${2 * s} 0Z" fill="${glow ? '#7fd8ff' : '#c2361a'}" ${glow ? 'class="u-pulse u-glowing" style="--d:2s"' : ''}/><circle cx="${x - s * .35}" cy="${y - s * .75}" r="${1 * k}" fill="#fff"/></g>`; }
      let ferns = ''; for (let i = 0; i < 12; i++) { const x = scenePick([sceneRand(0, W * .2), sceneRand(W * .75, W)]), y = F * sceneRand(.8, 1); ferns += `<g class="u-sway" ${pivot(x, y, `--a:3deg;--d:${sceneRand(3, 5).toFixed(1)}s`)}><path d="M${x} ${y}q${sceneRand(-10, 10) * k} ${-14 * k} ${sceneRand(-16, 16) * k} ${-26 * k}" stroke="${tone('#3f7a32', '#5c9a40')}" stroke-width="2" fill="none"/></g>`; }
      const sx = W * .86, sy = F * .78;
      const stump = `<path d="M${sx - 18 * k} ${sy}l${2 * k} ${-34 * k}c${10 * k} ${-4 * k} ${22 * k} ${-4 * k} ${32 * k} 0l${2 * k} ${34 * k}Z" fill="${tone('#4a3426', '#8a6a4a')}"/><ellipse cx="${sx}" cy="${sy - 34 * k}" rx="${16 * k}" ry="${3.5 * k}" fill="${tone('#6a5040', '#b89a74')}"/>` +
        `<path d="M${sx - 5 * k} ${sy}v${-11 * k}a${5 * k} ${5 * k} 0 0 1 ${10 * k} 0v${11 * k}Z" fill="#ffd56a" class="u-pulse u-glowing" style="--d:2.6s;--lo:.6"/><circle cx="${sx + 9 * k}" cy="${sy - 20 * k}" r="${2.4 * k}" fill="#ffd56a" class="u-pulse" style="--d:3s"/>`;
      return `<path d="${sceneHills(W, F * .62, 8 * k, 3, F)}" fill="${tone('#1c2a1a', '#a8c890')}"/><ellipse cx="${cx}" cy="${cy}" rx="${rx * 1.1}" ry="${ry * 1.6}" fill="${tone('#2a4a2a', '#c8e0b0')}" opacity=".6"/>${ring}${stump}${ferns}`;
    }, tone('#1c2a1a', '#cfe2bc'));
    const dance = sceneEl(over, 'u-abs fairy-dance', '', `left:${W * .46}px;bottom:${F * .45}px`);
    for (let i = 0; i < 7; i++) sceneEl(dance, 'u-light u-glow orbiter', '', `width:5px;height:5px;color:${scenePick(['#fff6b0', '#c8ffe8', '#ffd0f8'])};--d:1.8s;--dl:${-i * .4}s;--start:${i / 7 * 360}deg;--rx:${Math.min(W * .26, 110)}px`);
    for (let i = 0; i < 10; i++) sceneEl(over, 'u-abs dew', sceneSvg(SHAPES.spark), `left:${sceneRand(0, W)}px;bottom:${sceneRand(4, F * .3)}px;--d:${sceneRand(1.5, 3.5).toFixed(1)}s;--dl:${-sceneRand(0, 3).toFixed(1)}s`);
  },

  // Wraith: a haunted moor. Cold mist rolls in layers, pale wisps rise, will-o'-the-wisps glow among the standing stones of a barrow,
  // crows sit in a dead tree, and now and then a hooded wraith drifts across, its tattered robe trailing, and fades away.
  moor(box) {
    sceneSky(box, tone('#141a20', '#dfe4e8'), tone('#1a222a66', '#e8ecef66'));
    sceneMist(box, 5, tone('#c8d0d8', '#ffffff'), [20, 90], .2);
    sceneShapes(box, 8, 'rise', '<path d="M12 2C16 8 19 11 19 15a7 7 0 0 1-14 0c0-4 3-7 7-13Z" opacity=".8"/>', [tone('#d8e4f0', '#8a9aa8')], [9, 14], p => p.style.setProperty('--o', .4));
    const {over, W, F, k} = sceneFoot(box, 'f-moor', (W, F, k) => {
      const stone = tone('#3a3e44', '#8a8e94');
      let stones = ''; for (const [x, w, h] of [[.2, 9, 30], [.28, 11, 38], [.36, 9, 26], [.24, 30, 6]]) stones += x === .24 ? `<rect x="${W * .2 - 4 * k}" y="${F * .72 - 40 * k}" width="${36 * k}" height="${6 * k}" fill="${stone}"/>` : `<rect x="${W * x}" y="${F * .72 - h * k}" width="${w * k}" height="${h * k}" rx="${2 * k}" fill="${stone}"/>`;
      const tx = W * .78, ty = F * .72;
      const tree = `<path d="M${tx} ${ty}V${ty - 50 * k}M${tx} ${ty - 30 * k}l${-18 * k} ${-16 * k}l${-6 * k} ${-12 * k}M${tx} ${ty - 40 * k}l${16 * k} ${-14 * k}l${10 * k} ${-4 * k}M${tx - 14 * k} ${ty - 42 * k}l${-12 * k} ${2 * k}" stroke="${tone('#1a1a1e', '#4a4448')}" stroke-width="${2.4 * k}" fill="none" stroke-linecap="round"/>`;
      const crow = (x, y) => `<g class="u-sway" ${pivot(x, y, '--a:6deg;--d:3s')}><path d="M${x - 5 * k} ${y}c0 -6 ${4 * k} -8 ${8 * k} -6l${4 * k} -1l-2 ${3 * k}c0 4 -4 6 -10 4Z" fill="#0a0a0c"/></g>`;
      return `<path d="${sceneHills(W, F * .6, 10 * k, 3, F)}" fill="${tone('#1f2426', '#a8aeb0')}"/><path d="${sceneHills(W, F * .74, 5 * k, 4, F)}" fill="${tone('#171c1e', '#8e9698')}"/>${stones}${tree}${crow(tx - 22 * k, ty - 46 * k)}${crow(tx + 24 * k, ty - 54 * k)}`;
    }, tone('#171c1e', '#c8ced0'));
    for (let i = 0; i < 4; i++) sceneEl(over, 'u-light u-glow wisp-light', '', `left:${W * (.2 + i * .05)}px;bottom:${F * .38 + sceneRand(-6, 14)}px;width:6px;height:6px;color:#9ff0d8;--d:${sceneRand(1.5, 3).toFixed(1)}s`);
    sceneMist(over, 2, tone('#c8d0d8', '#ffffff'), [86, 94], .22);
    const robe = `<svg viewBox="0 0 60 90"><defs><linearGradient id="wraithFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${tone('#c8d4e0', '#4a5460')}"/><stop offset="1" stop-color="${tone('#c8d4e0', '#4a5460')}" stop-opacity="0"/></linearGradient></defs>` +
      `<path d="M30 4C18 4 14 18 14 30C10 40 6 60 4 86C12 80 16 88 22 82C26 88 32 80 36 86C42 80 48 88 56 84C52 60 48 40 46 30C46 18 42 4 30 4Z" fill="url(#wraithFade)"/><ellipse cx="30" cy="22" rx="8" ry="10" fill="#0a0c10"/><circle cx="27" cy="21" r="1.3" fill="#9ff0ff"/><circle cx="33" cy="21" r="1.3" fill="#9ff0ff"/></svg>`;
    sceneEvery(box, [6000, 12000], () => sceneCross(box, robe, {y: sceneRand(innerHeight * .03, innerHeight * .2), w: 70, dur: sceneRand(12000, 16000), cls: 'wraith', flip: false, dy: sceneRand(-20, 30)}));
  },

  // Incubus and Succubus: a velvet boudoir by candlelight. Crimson drapes hang at the top corners, rose petals fall, and along the
  // bottom candles of every height flicker beside roses and a perfume bottle trailing a curl of scented smoke.
  boudoir(box) {
    sceneEl(box, 'u-fill', '', `background:radial-gradient(ellipse at 50% 20%,${tone('#5a1a4a66', '#f0c0d866')},transparent 70%)`);
    sceneShapes(box, 18, 'fall', 'petal', ['#b0103a', '#d8306a', '#8a0a2a', '#ff6a9a'], [9, 15], p => p.style.setProperty('--drift', sceneRand(-20, 20) + 'vw'));
    for (const right of [false, true]) sceneEl(box, 'u-abs drape u-sway', `<svg viewBox="0 0 120 200"><path d="M0 0H120C100 30 60 40 40 70C30 100 34 150 20 200H0Z" fill="${tone('#5a0a1e', '#b0304a')}"/><path d="M0 0H120C100 30 60 40 40 70" fill="none" stroke="${tone('#8a2a3a', '#d86a7a')}" stroke-width="3"/><path d="M14 0C20 60 10 130 8 200" stroke="#0003" stroke-width="5" fill="none"/></svg>`, `${right ? 'right:0;scale:-1 1' : 'left:0'};top:0;width:min(34vw,180px);transform-origin:0 0;--a:1.5deg;--d:5s`);
    const {over, W, F, k} = sceneFoot(box, 'f-boudoir', (W, F, k) => {
      const ledge = F * .72;
      let candles = ''; for (const [x, h] of [[.08, 40], [.15, 26], [.22, 52], [.72, 34], [.8, 58], [.9, 30]]) { const cx = W * x, top = ledge - h * k;
        candles += `<rect x="${cx - 5 * k}" y="${top}" width="${10 * k}" height="${h * k}" fill="${tone('#e8dcc8', '#fffaf0')}"/><path d="M${cx - 5 * k} ${top + 4 * k}q2 6 0 ${8 * k}M${cx + 4 * k} ${top + 2 * k}q-1 5 1 ${6 * k}" stroke="${tone('#d8ccb8', '#efe6d4')}" stroke-width="2" fill="none"/><path d="M${cx} ${top}v${-3 * k}" stroke="#222"/>` +
          `<ellipse cx="${cx}" cy="${top - 8 * k}" rx="${14 * k}" ry="${16 * k}" fill="url(#candleGlow)"/><path class="u-flame" style="--d:${sceneRand(.4, .8).toFixed(2)}s" d="${flameD(cx, top - 3 * k, 6 * k, 14 * k)}" fill="#ffb347"/>`; }
      const rose = (x, y) => `<path d="M${x} ${y}v${16 * k}" stroke="#2f5a2a" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="${6 * k}" fill="#b0103a"/><path d="M${x - 3 * k} ${y}a${3 * k} ${3 * k} 0 1 1 ${6 * k} 0" stroke="#7a0a24" fill="none"/>`;
      const bx = W * .5;
      return `<defs><radialGradient id="candleGlow"><stop offset="0" stop-color="#ffd36b" stop-opacity=".5"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient></defs>` +
        `<rect x="0" y="${ledge}" width="${W}" height="${F - ledge}" fill="${tone('#3a1424', '#c88a98')}"/><rect x="0" y="${ledge}" width="${W}" height="${3 * k}" fill="${tone('#5a2a3a', '#e0b0bc')}"/>${candles}` +
        `<path d="M${W * .34} ${ledge}l${4 * k} ${-24 * k}h${10 * k}l${4 * k} ${24 * k}Z" fill="${tone('#4a3a5a', '#c8b8e0')}" opacity=".85"/>${rose(W * .36, ledge - 36 * k)}${rose(W * .4, ledge - 30 * k)}${rose(W * .33, ledge - 28 * k)}` +
        `<path d="M${bx - 8 * k} ${ledge}v${-14 * k}q0 -8 8 -8t8 8v${14 * k}Z" fill="#d8306a" opacity=".75"/><rect x="${bx - 3 * k}" y="${ledge - 30 * k}" width="${6 * k}" height="${8 * k}" fill="#c9962b"/>`;
    }, tone('#3a1424', '#e8c4cc'));
    for (let i = 0; i < 5; i++) sceneEl(over, 'u-smoke thin', '', `left:${W * .5}px;bottom:${F * .5}px;--d:${sceneRand(5, 7).toFixed(1)}s;--dl:${-i * 1.2}s;--c:#ff9ac8`);
  },

  // Elemental: the altar of the four elements. On a stone altar four crystals hold fire, water, earth and air: a flame dances, a
  // fountain arcs and falls, stones float and circle, and wind spins in rings. Sparks of each element drift behind the page.
  elements(box) {
    for (const [x, y, c] of [[0, 0, '#ff6a1f'], [100, 0, '#3fb0ff'], [0, 100, '#8aa04a'], [100, 100, '#e8f0ff']]) sceneEl(box, 'u-abs u-pulse', '', `left:${x - 40}%;top:${y - 30}%;width:80%;height:60%;border-radius:50%;background:radial-gradient(${c}33,transparent 65%);--d:${sceneRand(3, 5).toFixed(1)}s`);
    scenePieces(box, 24, 'rise', p => { p.classList.add('u-glitter'); p.style.color = scenePick(['#ff6a1f', '#3fb0ff', '#a8c860', '#e8f0ff']); }, [6, 11]);
    const {over, W, F, k} = sceneFoot(box, 'f-elements', (W, F, k) => {
      const top = F * .55, stone = tone('#3a3640', '#a8a2b0');
      const xs = [.2, .4, .6, .8].map(f => W * f);
      let pillars = xs.map(x => `<rect x="${x - 7 * k}" y="${top - 18 * k}" width="${14 * k}" height="${18 * k}" fill="${stone}"/><path d="M${x - 5 * k} ${top - 18 * k}l${5 * k} ${-14 * k}l${5 * k} ${14 * k}Z" fill="#fff" opacity=".2"/>`).join('');
      const fire = `<path class="u-flame" style="--d:.5s" d="${flameD(xs[0], top - 22 * k, 14 * k, 30 * k)}" fill="#ff6a1f"/><path class="u-flame" style="--d:.38s" d="${flameD(xs[0], top - 22 * k, 8 * k, 20 * k)}" fill="#ffd36b"/>`;
      const water = [0, 1, 2, 3].map(i => `<path class="u-stream" style="--dl:${-i * .3}s" d="M${xs[1]} ${top - 24 * k}q${(i - 1.5) * 8 * k} ${-26 * k} ${(i - 1.5) * 16 * k} ${-4 * k}" stroke="#7fd0ff" stroke-width="2.2" fill="none" pathLength="1"/>`).join('');
      const earth = `<g class="u-spin" ${pivot(xs[2], top - 34 * k, '--d:8s')}>${[0, 1, 2].map(i => { const a = i * 2.1; return `<path d="M${xs[2] + Math.cos(a) * 12 * k - 4 * k} ${top - 34 * k + Math.sin(a) * 6 * k}l${4 * k} ${-4 * k}l${5 * k} ${2 * k}l${-1 * k} ${5 * k}Z" fill="#8a7a5a"/>`; }).join('')}</g>`;
      const air = [0, 1, 2].map(i => `<ellipse class="u-spin" ${pivot(xs[3], top - 32 * k, `--d:${2 + i}s`)} cx="${xs[3]}" cy="${top - 32 * k}" rx="${(8 + i * 5) * k}" ry="${(4 + i * 2) * k}" stroke="#e8f0ff" stroke-width="1.4" fill="none" stroke-dasharray="6 5"/>`).join('');
      let runes = ''; for (let i = 0; i < 8; i++) runes += `<circle class="u-pulse" style="--d:2s;--dl:${-i * .25}s" cx="${W * .12 + i * W * .108}" cy="${top + 10 * k}" r="${2 * k}" fill="${['#ff6a1f', '#3fb0ff', '#a8c860', '#e8f0ff'][i % 4]}"/>`;
      return `<rect x="${W * .06}" y="${top}" width="${W * .88}" height="${F - top}" fill="${stone}"/><rect x="${W * .04}" y="${top}" width="${W * .92}" height="${5 * k}" fill="${tone('#4a4650', '#bcb6c4')}"/>${runes}${pillars}${fire}${water}${earth}${air}`;
    }, tone('#2a2630', '#d8d4dc'));
  },

  // Gargoyle: a cathedral roof in the rain. Storm clouds, slanting rain and flashes of lightning; along the bottom the roofline,
  // spires and a glowing rose window, and on the corner a gargoyle spouting a stream of rainwater. Bats flit from the spires.
  cathedral(box) {
    sceneSky(box, tone('#10121a', '#b8bcc8'), tone('#181c2666', '#d0d4dc66'), 80);
    sceneEl(box, 'u-fill flash', '', '--d:7s');
    scenePieces(box, 40, 'fall', p => { p.classList.add('raindrop', 'cyan'); p.style.setProperty('--drift', '-8vh'); p.style.setProperty('--spin', '0deg'); p.style.color = tone('#8fa0b8', '#6a7a90'); }, [.9, 1.5]);
    const {over, W, F, k} = sceneFoot(box, 'f-cathedral', (W, F, k) => {
      const roof = tone('#24242c', '#6a6870'), base = F * .62;
      let spires = ''; for (const [x, h] of [[.12, 60], [.38, 90], [.62, 90], [.88, 60]]) spires += `<path d="M${W * x - 8 * k} ${base}V${base - h * .5 * k}L${W * x} ${base - h * k}L${W * x + 8 * k} ${base - h * .5 * k}V${base}Z" fill="${roof}"/><path d="M${W * x} ${base - h * k}v${-8 * k}M${W * x - 3 * k} ${base - h * k - 5 * k}h${6 * k}" stroke="${roof}" stroke-width="1.4"/>`;
      const rx = W * .5, ry = base - 28 * k, r = 18 * k;
      const panes = ['#c2361a', '#2a6ab0', '#e8b830', '#3a9a5a', '#8a3ab0', '#2a6ab0'].map((c, i) => `<path d="M${rx} ${ry}L${rx + Math.cos(i * Math.PI / 3) * r} ${ry + Math.sin(i * Math.PI / 3) * r}A${r} ${r} 0 0 1 ${rx + Math.cos((i + 1) * Math.PI / 3) * r} ${ry + Math.sin((i + 1) * Math.PI / 3) * r}Z" fill="${c}"/>`).join('');
      // The gargoyle, crouched on the corner ledge and facing out, drawn in a 60 x 50 box.
      const gs = 1.05 * k, gx = W * .12, gy = base - 50 * gs;
      const gc = tone('#55525c', '#8a8890'), gd = tone('#403e46', '#76747c');
      const gargoyle = `<g transform="translate(${gx} ${gy}) scale(${gs})"><rect x="6" y="48" width="48" height="5" fill="${gd}"/>` +
        `<path d="M22 24C14 10 8 6 1 3C6 12 6 18 10 24C6 22 3 24 1 27C10 29 16 29 22 31Z" fill="${gd}"/>` +
        `<path d="M14 47C11 37 16 26 26 22C34 20 40 24 42 30L46 34L44 40L38 40L36 47Z" fill="${gc}"/>` +
        `<path d="M40 25C43 18 52 17 55 23L59 26L55 30L47 31Z" fill="${gc}"/><path d="M44 20L41 10L47 18ZM50 18L54 9L53 19Z" fill="${gd}"/>` +
        `<path d="M18 46L15 50H24L22 46ZM33 46L31 50H40L38 46Z" fill="${gd}"/><circle cx="51" cy="23" r="1.3" fill="#ff8a3c"/></g>`;
      const mouthX = gx + 59 * gs, mouthY = gy + 27 * gs;
      return `<path d="M0 ${base}L${W * .25} ${base - 34 * k}L${W * .5} ${base - 8 * k}L${W * .75} ${base - 34 * k}L${W} ${base}V${F}H0Z" fill="${roof}"/>${spires}<rect x="0" y="${base}" width="${W}" height="${F - base}" fill="${tone('#1c1c22', '#5a5860')}"/>` +
        `<circle cx="${rx}" cy="${ry}" r="${r + 3 * k}" fill="${roof}"/><g class="u-pulse" style="--d:3s;--lo:.55">${panes}</g><circle cx="${rx}" cy="${ry}" r="${4 * k}" fill="#e8b830"/>${gargoyle}` +
        `<path class="u-spout" d="M${mouthX} ${mouthY}q${18 * k} ${-2 * k} ${24 * k} ${F - mouthY}" stroke="#9fc8f0" stroke-width="2.2" fill="none" stroke-dasharray="4 4"/>`;
    }, tone('#1c1c22', '#9a9aa2'));
    sceneEvery(box, [2500, 6000], () => sceneCross(box, sceneSvg(SHAPES.bat), {y: sceneRand(innerHeight * .05, innerHeight * .35), w: 18, dur: sceneRand(4000, 7000), cls: 'u-flapper bat', dy: sceneRand(-60, 60)}));
  },

  // Giant: where giants walk. Behind a ridge of mountains a giant strides slowly by, club on shoulder; each step shakes the ground,
  // puffs of dust rise and birds burst from the pines. A little village at the foot of the hills shows how big it is.
  giantpass(box) {
    sceneSky(box, tone('#141a26', '#cfe0ee'), tone('#1a222e66', '#e0ecf466'));
    for (let i = 0; i < 4; i++) sceneEl(box, 'u-cloud', '', `top:${sceneRand(4, 40).toFixed(0)}%;--d:${sceneRand(50, 80).toFixed(0)}s;--dl:${-sceneRand(0, 60).toFixed(0)}s;--c:${tone('#3a4250', '#ffffff')}`);
    const {over, W, F, k} = sceneFoot(box, 'f-giant', (W, F, k) => {
      let pines = ''; for (let i = 0; i < 14; i++) { const x = sceneRand(0, W), y = F * sceneRand(.74, .86), h = sceneRand(12, 20) * k; pines += `<path d="M${x} ${y - h}l${h * .35} ${h}h${-h * .7}Z" fill="${tone('#1a2a20', '#4a7a50')}"/>`; }
      let village = ''; for (let i = 0; i < 6; i++) { const x = W * .55 + i * 10 * k, y = F * .9; village += `<rect x="${x}" y="${y - 6 * k}" width="${7 * k}" height="${6 * k}" fill="${tone('#3a3030', '#c8b8a0')}"/><path d="M${x - 1} ${y - 6 * k}l${4.5 * k} ${-4 * k}l${4.5 * k} ${4 * k}Z" fill="${tone('#5a2a20', '#a8503a')}"/><rect x="${x + 2.5 * k}" y="${y - 4 * k}" width="${2 * k}" height="${2 * k}" fill="#ffd36b"/>`; }
      return `<path d="${scenePeaks(W, F * .74, [[W * .15, 50 * k], [W * .4, 70 * k], [W * .7, 56 * k], [W * .95, 64 * k]], F)}" fill="${tone('#232832', '#8a9ab0')}"/>` +
        `<path d="M${W * .4 - 14 * k} ${F * .74 - 54 * k}l${14 * k} ${-16 * k}l${14 * k} ${16 * k}Z" fill="${tone('#c8d0dc', '#ffffff')}" opacity=".8"/><path d="${sceneHills(W, F * .82, 6 * k, 4, F)}" fill="${tone('#1a2018', '#6a8a5a')}"/>${pines}${village}`;
    }, tone('#1a2018', '#a8c098'));
    const gh = F * 1.05, gw = gh * .6;
    const giant = sceneEl(over, 'u-abs giant-body', `<svg viewBox="0 -4 56 94"><g fill="${tone('#3e3a4c', '#5a5670')}">` +
      `<g class="u-sway leg" ${pivot(15, 54, '--a:14deg;--d:.9s')}><path d="M12 54L10 88h8l1-32Z"/></g><g class="u-sway leg" ${pivot(26, 54, '--a:14deg;--d:.9s;--dl:-.9s')}><path d="M22 56l2 32h8l-3-34Z"/></g>` +
      `<path d="M10 24C4 30 3 40 6 46l3-1C8 38 10 30 13 26Z"/><path d="M10 20C6 26 6 38 9 48h22c3-10 2-22-3-28Z"/><path d="M9 46h22l-2 10H11Z" fill="#0004"/>` +
      `<path d="M16 4c6-4 12 0 11 6 3 4 1 10-5 11-6 1-10-3-9-9-1-4 0-6 3-8Z"/><path d="M16 14c-1 6 2 10 7 10 4-1 5-5 4-9Z" opacity=".7"/>` +
      `<g class="u-sway" ${pivot(28, 26, '--a:5deg;--d:.9s')}><path d="M28 24c6 2 10-2 12-8l3 2c-2 8-7 13-14 12Z"/><path d="M38 18l8-16c2-4 8-2 6 3l-8 15Z"/><circle cx="49" cy="3" r="2" opacity=".6"/></g></g></svg>`, `bottom:${F * .12}px;width:${gw}px;height:${gh}px;left:0`);
    over.prepend(giant);
    if (sceneStill()) { giant.style.transform = `translateX(${W * .3}px)`; return; }
    giant.animate([{transform: `translateX(${-gw - 10}px)`}, {transform: `translateX(${W + 10}px)`}], {duration: 46000, iterations: Infinity, delay: -sceneRand(0, 30000)});
    const footer = over.querySelector('.footer');
    sceneEvery(box, [1800, 1800], async () => {
      footer.animate([{translate: '0 0'}, {translate: '0 1.5px'}, {translate: '0 -1px'}, {translate: '0 0'}], {duration: 260});
      const box2 = giant.getBoundingClientRect();
      sceneBurst(over, box2.left + box2.width / 2, F * .24, 5, 'u-dust-puff', {spread: 24, up: [8, 18], dur: [900, 1300]});
    });
    sceneEvery(box, [7000, 13000], () => sceneCross(box, `<svg viewBox="0 0 60 20">${[0, 1, 2, 3].map(i => `<g transform="translate(${i * 14} ${(i % 2) * 6})">${SHAPES.bird}</g>`).join('')}</svg>`, {y: innerHeight * .6, w: 60, dur: 6000, cls: 'u-flapper flock', dy: -innerHeight * .4}));
  }
});

// Which categories get which of these scenes.
for (const [scene, places] of Object.entries({
  swamp: [['Fantasy', 'Lizardmen']], savanna: [['Fantasy', 'Gnoll']], glade: [['Fantasy', 'Unicorn']], contract: [['Fantasy', 'Devil']],
  fairyring: [['Fantasy', 'Fae']], moor: [['Fantasy', 'Wraith']], boudoir: [['Fantasy', 'Incubus and Succubus']], elements: [['Fantasy', 'Elemental']],
  cathedral: [['Fantasy', 'Gargoyle']], giantpass: [['Fantasy', 'Giant']]
})) for (const [section, key] of places) if (catalog[section]?.[key]) catalog[section][key].scene = scene;

Object.assign(categoryScenes, {
  // ---------------- Mythology ----------------
  // Greek-Inspired (and Ancient Greek names): a marble temple on its hill in the golden afternoon. Braziers burn either side of the
  // steps, olive trees stir, Athena's owl blinks on the pediment, laurel leaves drift down and doves pass over.
  temple(box) {
    sceneSky(box, tone('#1e1a30', '#f6e3b0'), tone('#2a223a66', '#f9ecc888'));
    sceneShapes(box, 12, 'fall', 'leaf', ['#a8b860', '#c9a05a', '#8a9a4a'], [10, 16], p => p.style.setProperty('--drift', sceneRand(-15, 15) + 'vw'));
    sceneEvery(box, [5000, 10000], () => sceneCross(box, sceneSvg(SHAPES.bird), {y: sceneRand(innerHeight * .04, innerHeight * .25), w: 18, dur: 9000, cls: 'u-flapper dove-white', dy: sceneRand(-30, 30)}));
    const {over, W, F, k} = sceneFoot(box, 'f-temple', (W, F, k) => {
      const marble = tone('#cfc6b4', '#fffaf0'), shade = tone('#a89e8a', '#e0d6c0'), cx = W * .5, base = F * .82, tw = Math.min(W * .56, 260), cols = 6;
      let t = `<rect x="${cx - tw / 2 - 10 * k}" y="${base}" width="${tw + 20 * k}" height="${6 * k}" fill="${shade}"/><rect x="${cx - tw / 2 - 5 * k}" y="${base - 5 * k}" width="${tw + 10 * k}" height="${5 * k}" fill="${marble}"/>`;
      const ch = 40 * k, top = base - 5 * k - ch;
      for (let i = 0; i < cols; i++) { const x = cx - tw / 2 + 8 * k + i * (tw - 16 * k) / (cols - 1); t += `<rect x="${x - 4 * k}" y="${top}" width="${8 * k}" height="${ch}" fill="${marble}"/><path d="M${x - 1.6 * k} ${top}v${ch}M${x + 1.6 * k} ${top}v${ch}" stroke="${shade}" stroke-width=".8"/><rect x="${x - 5.5 * k}" y="${top - 3 * k}" width="${11 * k}" height="${3 * k}" fill="${shade}"/>`; }
      let key = ''; for (let x = cx - tw / 2; x < cx + tw / 2 - 6 * k; x += 7 * k) key += `<path d="M${x} ${top - 6 * k}h${5 * k}v${-3 * k}h${-3 * k}v${1.5 * k}" stroke="#c9a05a" stroke-width=".9" fill="none"/>`;
      t += `<rect x="${cx - tw / 2 - 4 * k}" y="${top - 12 * k}" width="${tw + 8 * k}" height="${9 * k}" fill="${marble}"/>${key}<path d="M${cx - tw / 2 - 6 * k} ${top - 12 * k}L${cx} ${top - 34 * k}L${cx + tw / 2 + 6 * k} ${top - 12 * k}Z" fill="${marble}" stroke="${shade}"/>`;
      const ox = cx, oy = top - 36 * k;
      t += `<g transform="translate(${ox} ${oy})"><ellipse cx="0" cy="0" rx="${5 * k}" ry="${7 * k}" fill="${tone('#5a4a3a', '#8a7058')}"/><g class="u-blinker"><circle cx="${-2 * k}" cy="${-2.5 * k}" r="${1.8 * k}" fill="#f2c94c"/><circle cx="${2 * k}" cy="${-2.5 * k}" r="${1.8 * k}" fill="#f2c94c"/></g><path d="M${-4 * k} ${-6 * k}l${-1 * k} ${-3 * k}l${2.5 * k} ${1.5 * k}M${4 * k} ${-6 * k}l${1 * k} ${-3 * k}l${-2.5 * k} ${1.5 * k}" fill="${tone('#5a4a3a', '#8a7058')}"/></g>`;
      const brazier = x => `<path d="M${x - 7 * k} ${base - 14 * k}h${14 * k}l${-3 * k} ${8 * k}h${-8 * k}Z" fill="#a8762a"/><rect x="${x - 1.5 * k}" y="${base - 6 * k}" width="${3 * k}" height="${6 * k}" fill="#a8762a"/><path class="u-flame" style="--d:.5s" d="${flameD(x, base - 14 * k, 12 * k, 20 * k)}" fill="#ff8a3c"/><path class="u-flame" style="--d:.37s" d="${flameD(x, base - 14 * k, 7 * k, 12 * k)}" fill="#ffd36b"/>`;
      const olive = (x, s) => `<path d="M${x} ${base}c${2 * s} ${-10 * k} ${-4 * s} ${-16 * k} ${2 * s} ${-26 * k}" stroke="${tone('#4a3a2a', '#7a6048')}" stroke-width="${3 * k}" fill="none"/><g class="u-sway" ${pivot(x, base - 26 * k, '--a:2deg;--d:4s')}><ellipse cx="${x + 2 * s}" cy="${base - 32 * k}" rx="${22 * k}" ry="${11 * k}" fill="${tone('#5a6a4a', '#9aaa80')}"/><ellipse cx="${x - 8 * s}" cy="${base - 28 * k}" rx="${12 * k}" ry="${7 * k}" fill="${tone('#4a5a3c', '#8a9a70')}"/></g>`;
      return `<path d="${sceneHills(W, F * .74, 8 * k, 3, F)}" fill="${tone('#2a2620', '#d8c89c')}"/>${olive(W * .1, 1)}${olive(W * .9, -1)}${t}${brazier(cx - tw / 2 - 18 * k)}${brazier(cx + tw / 2 + 18 * k)}`;
    }, tone('#2a2620', '#efe2bc'));
  },

  // Demigod: Mount Olympus in a storm. Golden light breaks through the clouds, lightning strikes now and then, sparks of ichor rise;
  // a temple crowns the peak above a sea of cloud, and on a crag a hero stands with spear raised and cape blowing.
  olympus(box) {
    sceneSky(box, tone('#141626', '#c8c8d8'), tone('#22263866', '#dcdce866'), 80);
    for (let i = 0; i < 5; i++) sceneEl(box, 'u-abs u-pulse sunray', '', `left:${30 + i * 9}%;top:-5%;--r:${(i - 2) * 8}deg;--d:${sceneRand(3, 5).toFixed(1)}s;--dl:${-sceneRand(0, 3).toFixed(1)}s`);
    sceneEl(box, 'u-fill flash', '', '--d:6s');
    scenePieces(box, 18, 'rise', p => { p.classList.add('u-glitter'); p.style.color = '#ffd56a'; }, [6, 11]);
    sceneEvery(box, [3000, 7000], async () => {
      const x = sceneRand(10, 90); let d = 'M0 0', y = 0, xx = 0; while (y < 40) { y += sceneRand(4, 8); xx += sceneRand(-6, 6); d += `L${xx} ${y}`; }
      const bolt = sceneEl(box, 'u-abs bolt', `<svg viewBox="-20 0 40 42"><path d="${d}" stroke="#fff6c8" stroke-width="1.6" fill="none"/></svg>`, `left:${x}%;top:0;width:90px;height:${innerHeight * .45}px`);
      await bolt.animate([{opacity: 0}, {opacity: 1, offset: .05}, {opacity: .2, offset: .2}, {opacity: .9, offset: .3}, {opacity: 0}], {duration: 700}).finished; bolt.remove();
    });
    const {over, W, F, k} = sceneFoot(box, 'f-olympus', (W, F, k) => {
      const rock = tone('#2a2a36', '#8a8aa0'), px = W * .5, top = F * .18;
      let temple = `<rect x="${px - 20 * k}" y="${top - 2 * k}" width="${40 * k}" height="${3 * k}" fill="#e8dcc0"/><path d="M${px - 22 * k} ${top - 14 * k}L${px} ${top - 22 * k}L${px + 22 * k} ${top - 14 * k}Z" fill="#e8dcc0"/>`;
      for (let i = 0; i < 5; i++) temple += `<rect x="${px - 17 * k + i * 8.5 * k}" y="${top - 13 * k}" width="${3 * k}" height="${11 * k}" fill="#e8dcc0"/>`;
      const hx = W * .86, hy = F * .52;
      const hero = `<g fill="${tone('#0e0e14', '#3a3a48')}"><path d="M${hx - 4 * k} ${hy}l${1 * k} ${-18 * k}h${6 * k}l${1 * k} ${18 * k}Z"/><circle cx="${hx}" cy="${hy - 22 * k}" r="${3.4 * k}"/><path d="M${hx - 3 * k} ${hy - 25 * k}q${3 * k} ${-6 * k} ${8 * k} ${-4 * k}" stroke="#a81a1a" stroke-width="${2 * k}" fill="none"/>` +
        `<path d="M${hx + 3 * k} ${hy - 16 * k}l${6 * k} ${-14 * k}" stroke="${tone('#0e0e14', '#3a3a48')}" stroke-width="${1.6 * k}"/><path d="M${hx + 8 * k} ${hy - 44 * k}V${hy - 8 * k}" stroke="${tone('#8a7a5a', '#6a5a3a')}" stroke-width="${1.2 * k}"/><path d="M${hx + 8 * k} ${hy - 48 * k}l${-2 * k} ${5 * k}h${4 * k}Z" fill="#c9a05a"/>` +
        `<circle cx="${hx - 6 * k}" cy="${hy - 12 * k}" r="${6 * k}" fill="#a87a2a"/><circle cx="${hx - 6 * k}" cy="${hy - 12 * k}" r="${2 * k}" fill="#e8c35a"/></g>` +
        `<g class="u-sway" ${pivot(hx - 2 * k, hy - 18 * k, '--a:8deg;--d:1.4s')}><path d="M${hx - 2 * k} ${hy - 18 * k}q${-10 * k} ${4 * k} ${-14 * k} ${14 * k}l${6 * k} ${-2 * k}Z" fill="#a81a1a"/></g>`;
      return `<path d="M${px - W * .5} ${F}L${px - 24 * k} ${top}H${px + 24 * k}L${px + W * .5} ${F}Z" fill="${rock}"/>${temple}<path d="M${W * .74} ${F}L${W * .86} ${hy}L${W * .96} ${F}Z" fill="${rock}"/>${hero}` +
        `<ellipse cx="${px}" cy="${top + 6 * k}" rx="${40 * k}" ry="${14 * k}" fill="url(#templeGlow)"/><defs><radialGradient id="templeGlow"><stop offset="0" stop-color="#ffd56a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd56a" stop-opacity="0"/></radialGradient></defs>`;
    }, tone('#1e1e28', '#c8c8d4'));
    for (let i = 0; i < 6; i++) sceneEl(over, 'u-cloud low', '', `bottom:${sceneRand(0, F * .4).toFixed(0)}px;top:auto;--d:${sceneRand(30, 50).toFixed(0)}s;--dl:${-sceneRand(0, 40).toFixed(0)}s;--c:${tone('#4a4e60', '#ffffff')}`);
  },

  // Centaur: a starlit plain. The stars of the Archer join up one by one; on a hill a centaur draws his bow and looses an arrow,
  // which streaks up into the sky and becomes a shooting star.
  archer(box) {
    sceneSky(box, tone('#0c1024', '#cdd6ea'), tone('#141a3066', '#dfe6f466'), 85);
    scenePieces(box, 40, 'twinkle', p => { p.classList.add('star'); p.style.setProperty('--y', sceneRand(0, 55) + '%'); }, [2, 6]);
    const pts = [[20, 30], [32, 22], [44, 26], [52, 18], [60, 28], [48, 40], [36, 44], [26, 52], [58, 48], [70, 36], [80, 30]];
    sceneEl(box, 'u-abs constellation', `<svg viewBox="0 0 100 70"><path class="u-sign" pathLength="1" d="M${pts.map(p => p.join(' ')).join('L')}" stroke="${tone('#c8d6ff', '#4a5a8a')}" stroke-width=".5" fill="none" style="animation-duration:9s"/>${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.1" fill="${tone('#fff', '#2a3a6a')}"/>`).join('')}</svg>`, `left:0;top:${innerHeight * .08}px;width:100%`);
    const {over, W, F, k} = sceneFoot(box, 'f-archer', (W, F, k) => {
      const body = tone('#0a0c16', '#3a3e58'), s = 1.1 * k, cx = W * .74, cy = F * .5;
      const centaur = `<g transform="translate(${cx} ${cy}) scale(${s})" fill="${body}"><ellipse cx="10" cy="14" rx="18" ry="8"/><path d="M-4 18l-3 20h3l4-18ZM2 20l1 18h3l-1-18ZM18 18l2 20h3l-2-20ZM24 16l4 20h3l-4-20Z"/>` +
        `<g class="u-sway" ${pivot(28, 12, '--a:10deg;--d:2s')}><path d="M28 12c8-2 12 6 10 14-2-6-6-8-10-10Z"/></g><path d="M-6 12C-10 4 -10 -8 -6 -14L0 -14C2 -6 2 2 -1 10Z"/><circle cx="-3" cy="-19" r="4"/>` +
        `<path d="M-6 -10L-20 -12" stroke="${body}" stroke-width="2.4"/><path d="M-20 -26Q-30 -12 -20 2" stroke="${body}" stroke-width="1.6" fill="none"/><path class="bowstring" d="M-20 -26L-20 2" stroke="${tone('#8a8aa8', '#6a6a88')}" stroke-width=".6"/>` +
        `<path d="M-2 -10L-12 -12" stroke="${body}" stroke-width="2.2"/></g>`;
      return `<path d="${sceneHills(W, F * .66, 12 * k, 3, F)}" fill="${tone('#121626', '#8a96b8')}"/><path d="M${W * .55} ${F}C${W * .62} ${F * .56} ${W * .86} ${F * .56} ${W} ${F * .66}V${F}Z" fill="${tone('#0e1220', '#7a86a8')}"/>${centaur}`;
    }, tone('#0e1220', '#b8c2dc'));
    const bowX = W * .74 - 20 * 1.1 * k, bowY = F * .5 - 12 * 1.1 * k;
    sceneEvery(box, [4000, 8000], async () => {
      const arrow = sceneEl(over, 'u-abs arrow-streak', '', `left:${bowX}px;bottom:${F - bowY}px`);
      await arrow.animate([{transform: 'translate(0,0) rotate(-35deg) scaleX(.3)', opacity: 1}, {transform: `translate(${-W * .55}px, ${-innerHeight * .5}px) rotate(-35deg) scaleX(1.6)`, opacity: 1, offset: .7}, {transform: `translate(${-W * .7}px, ${-innerHeight * .6}px) rotate(-35deg) scaleX(2)`, opacity: 0}], {duration: 1600, easing: 'cubic-bezier(.2,.6,.4,1)'}).finished;
      arrow.remove();
    });
  },

  // Minotaur: the gate of the labyrinth. Torches flicker either side of a dark doorway in which two red eyes glow and blink and
  // breath steams in the cold; Ariadne's red thread runs across the ground into the dark, and the maze glimmers faintly behind.
  labyrinth(box) {
    // A square labyrinth: nested rings, each with a gap, joined by short walls.
    let maze = '';
    for (let r = 6; r <= 48; r += 6) {
      const side = Math.floor(sceneRand(0, 4)), at = sceneRand(-r + 3, r - 5), corners = [[50 - r, 50 - r], [50 + r, 50 - r], [50 + r, 50 + r], [50 - r, 50 + r]];
      for (let i = 0; i < 4; i++) {
        const [x1, y1] = corners[i], [x2, y2] = corners[(i + 1) % 4];
        if (i !== side) { maze += `<path d="M${x1} ${y1}L${x2} ${y2}"/>`; continue; }
        const dx = Math.sign(x2 - x1), dy = Math.sign(y2 - y1), m1 = [50 + dx * at + (dx ? 0 : x1 - 50), 50 + dy * at + (dy ? 0 : y1 - 50)];
        maze += `<path d="M${x1} ${y1}L${m1[0]} ${m1[1]}M${m1[0] + dx * 4} ${m1[1] + dy * 4}L${x2} ${y2}"/>`;
      }
      if (r < 48) { const i = Math.floor(sceneRand(0, 4)), [cx, cy] = corners[i], t = sceneRand(.3, .7); const [nx, ny] = corners[(i + 1) % 4]; const px = cx + (nx - cx) * t, py = cy + (ny - cy) * t, ox = px === 50 - r ? -6 : px === 50 + r ? 6 : 0, oy = py === 50 - r ? -6 : py === 50 + r ? 6 : 0; maze += `<path d="M${px} ${py}l${ox} ${oy}"/>`; }
    }
    sceneEl(box, 'u-abs maze u-pulse', `<svg viewBox="0 0 100 100">${maze}</svg>`, `left:-8%;top:${innerHeight * .03}px;width:116%;--d:.6s;--lo:.75`);
    sceneEl(box, 'u-fill u-pulse', '', `background:radial-gradient(ellipse at 50% 100%,${tone('#ff8a3c22', '#ffb34722')},transparent 60%);--d:.5s;--lo:.7`);
    const {over, W, F, k} = sceneFoot(box, 'f-labyrinth', (W, F, k) => {
      const wall = tone('#2a2420', '#9a8a74'), cx = W * .5, dw = 46 * k, top = F * .26;
      let blocks = ''; for (let y = top; y < F; y += 10 * k) for (let x = ((y / (10 * k)) % 2) * 14 * k; x < W; x += 28 * k) blocks += `<rect x="${x}" y="${y}" width="${27 * k}" height="${9 * k}" fill="${wall}"/>`;
      const door = `<path d="M${cx - dw / 2} ${F}V${top + 30 * k}a${dw / 2} ${dw / 2} 0 0 1 ${dw} 0V${F}Z" fill="#050404"/><path d="M${cx - dw / 2 - 4 * k} ${F}V${top + 30 * k}a${dw / 2 + 4 * k} ${dw / 2 + 4 * k} 0 0 1 ${dw + 8 * k} 0V${F}" stroke="${tone('#4a3e34', '#b8a88e')}" stroke-width="${4 * k}" fill="none"/>`;
      const head = `<g class="mino"><path d="M${cx - 9 * k} ${top + 50 * k}c0 -10 ${18 * k} -10 ${18 * k} 0c0 6 -4 ${10 * k} -9 ${10 * k}s-9 -4 -9 -10Z" fill="#160e0c"/><path d="M${cx - 9 * k} ${top + 44 * k}q${-10 * k} ${-2 * k} ${-12 * k} ${-12 * k}M${cx + 9 * k} ${top + 44 * k}q${10 * k} ${-2 * k} ${12 * k} ${-12 * k}" stroke="#2a201a" stroke-width="${3 * k}" fill="none"/>` +
        `<g class="u-blinker"><circle cx="${cx - 4 * k}" cy="${top + 48 * k}" r="${1.6 * k}" fill="#ff2a1a"/><circle cx="${cx + 4 * k}" cy="${top + 48 * k}" r="${1.6 * k}" fill="#ff2a1a"/></g></g>`;
      const torch = x => `<rect x="${x - 2 * k}" y="${top + 26 * k}" width="${4 * k}" height="${14 * k}" fill="#5a3a22"/><ellipse cx="${x}" cy="${top + 18 * k}" rx="${18 * k}" ry="${20 * k}" fill="url(#torchGlow)"/><path class="u-flame" style="--d:.4s" d="${flameD(x, top + 26 * k, 9 * k, 18 * k)}" fill="#ff8a3c"/><path class="u-flame" style="--d:.3s" d="${flameD(x, top + 26 * k, 5 * k, 11 * k)}" fill="#ffd36b"/>`;
      const thread = `<path d="M0 ${F - 10 * k}C${W * .2} ${F - 2 * k} ${W * .3} ${F - 18 * k} ${cx} ${F - 6 * k}" stroke="#c2101a" stroke-width="1.6" fill="none"/>`;
      return `<defs><radialGradient id="torchGlow"><stop offset="0" stop-color="#ffb347" stop-opacity=".5"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs><g opacity=".95">${blocks}</g>${door}${head}${torch(cx - dw / 2 - 16 * k)}${torch(cx + dw / 2 + 16 * k)}${thread}`;
    }, tone('#2a2420', '#c8b89e'));
    sceneEvery(box, [3500, 6000], () => Promise.all([-1, 1].map(s => { const puff = sceneEl(over, 'u-abs breath', '', `left:${W * .5 + s * 3 * k}px;bottom:${F - (F * .26 + 56 * k)}px`); return puff.animate([{transform: 'translate(-50%,0) scale(.3)', opacity: .6}, {transform: `translate(calc(-50% + ${s * 14}px), 6px) scale(1.6)`, opacity: 0}], {duration: 1600, easing: 'ease-out'}).finished.then(() => puff.remove()); })));
  },

  // Cyclops: the forge under the mountain. The hammer rises and strikes the anvil, where a thunderbolt is being forged, throwing
  // sparks; coals glow, sparks fly up behind the page, and high above a single great eye opens in the dark, looks about and blinks.
  forge(box) {
    sceneEl(box, 'u-fill', '', `background:linear-gradient(transparent 50%,${tone('#ff6a1f2a', '#ff9a3c33')})`);
    scenePieces(box, 24, 'rise', p => p.classList.add('ember', scenePick(['e1', 'e2', 'e3'])), [3, 6]);
    sceneEl(box, 'u-abs big-eye', `<svg viewBox="0 0 60 30"><path d="M2 15Q30 -6 58 15Q30 36 2 15Z" fill="#e8dcc8"/><circle cx="30" cy="15" r="9" fill="#7a3a12"/><circle cx="30" cy="15" r="4.5" fill="#111"/><circle cx="27" cy="12" r="1.8" fill="#fff"/></svg>`, `left:25%;top:${innerHeight * .05}px;width:50%`);
    const {over, W, F, k} = sceneFoot(box, 'f-forge', (W, F, k) => {
      const ax = W * .5, ay = F * .62, iron = tone('#3a3a44', '#5a5a66');
      const anvil = `<path d="M${ax - 34 * k} ${ay - 10 * k}h${58 * k}q${10 * k} 0 ${14 * k} ${-6 * k}l${-2 * k} ${8 * k}q${-6 * k} ${6 * k} ${-14 * k} ${6 * k}h${-8 * k}l${4 * k} ${14 * k}h${10 * k}v${6 * k}h${-52 * k}v${-6 * k}h${10 * k}l${4 * k} ${-14 * k}h${-14 * k}Z" fill="${iron}"/>` +
        `<path class="u-pulse" style="--d:.8s;--lo:.6" d="M${ax - 6 * k} ${ay - 12 * k}l${-4 * k} ${-12 * k}h${6 * k}l${-6 * k} ${-14 * k}l${16 * k} ${18 * k}h${-6 * k}l${6 * k} ${8 * k}Z" fill="#fff6c8" filter="url(#boltGlow)"/>`;
      const coals = Array.from({length: 22}, () => `<circle cx="${sceneRand(W * .04, W * .3)}" cy="${sceneRand(F * .78, F * .9)}" r="${sceneRand(3, 6) * k}" fill="${scenePick(['#ff6a1f', '#ffb347', '#c2361a'])}" class="u-pulse" style="--d:${sceneRand(.6, 1.6).toFixed(1)}s;--lo:.5"/>`).join('');
      return `<defs><filter id="boltGlow"><feGaussianBlur stdDeviation="1.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>` +
        `<rect x="0" y="${F * .74}" width="${W}" height="${F * .26}" fill="${tone('#1c1614', '#6a5a4c')}"/><path d="M${W * .02} ${F * .74}h${W * .3}l${-6 * k} ${-26 * k}h${-W * .3 + 12 * k}Z" fill="${tone('#3a2a22', '#8a6a54')}"/>${coals}${anvil}`;
    }, tone('#1c1614', '#c8b8a8'));
    const hammer = sceneEl(over, 'u-abs hammer-arm', `<svg viewBox="0 0 120 40"><path d="M120 18H40" stroke="${tone('#4a3a34', '#7a6050')}" stroke-width="14" stroke-linecap="round"/><rect x="0" y="4" width="40" height="30" rx="4" fill="${tone('#4a4a56', '#6a6a78')}"/><rect x="30" y="12" width="20" height="14" fill="#5a3a22"/></svg>`, `right:${-10}px;bottom:${F * .38 + 18 * k}px;width:${W * .55}px;transform-origin:100% 50%`);
    if (sceneStill()) { hammer.style.rotate = '-20deg'; return; }
    sceneEvery(box, [1200, 1800], async () => {
      await hammer.animate([{rotate: '0deg'}, {rotate: '-32deg', offset: .6, easing: 'ease-in'}, {rotate: '4deg'}], {duration: 900, fill: 'forwards'}).finished;
      over.querySelector('.footer').animate([{translate: '0 0'}, {translate: '0 1.5px'}, {translate: '0 0'}], {duration: 160});
      sceneBurst(over, W * .48, F * .4, 12, 'u-spark', {spread: 50, up: [20, 60]});
    });
  },

  // Phoenix: the pyre. A nest of branches burns low; every so often the fire roars up and the phoenix bursts out of it, wings
  // spread and trailing fire, and soars up and away. The flames sink back to embers until the next rebirth; ash drifts down.
  pyre(box) {
    sceneSky(box, tone('#1e1018', '#f6d2b0'), tone('#2a141e66', '#f9e2c866'));
    scenePieces(box, 14, 'fall', p => { p.classList.add('u-glitter'); p.style.color = tone('#6a5a50', '#9a8a80'); p.style.boxShadow = 'none'; }, [9, 14]);
    scenePieces(box, 16, 'rise', p => p.classList.add('ember', scenePick(['e1', 'e2', 'e3'])), [4, 8]);
    const {over, W, F, k} = sceneFoot(box, 'f-pyre', (W, F, k) => {
      const cx = W * .5, base = F * .82;
      let sticks = ''; for (let i = 0; i < 14; i++) { const a = sceneRand(-.5, .5), l = sceneRand(30, 60) * k; sticks += `<path d="M${cx - Math.cos(a) * l} ${base - Math.sin(a) * l * .3 - i * .8 * k}L${cx + Math.cos(a) * l} ${base + Math.sin(a) * l * .3 - i * .8 * k}" stroke="${scenePick([tone('#3a2418', '#6a4a30'), tone('#2a1a12', '#5a3a24')])}" stroke-width="${3 * k}" stroke-linecap="round"/>`; }
      const flames = [0, 1, 2, 3, 4].map(i => `<path class="u-flame" style="--d:${(.35 + i * .08).toFixed(2)}s" d="${flameD(cx + (i - 2) * 11 * k, base - 8 * k, 16 * k, (40 - Math.abs(i - 2) * 9) * k)}" fill="${['#c2361a', '#ff6a1f', '#ffd36b', '#ff6a1f', '#c2361a'][i]}"/>`).join('');
      return `<path d="${sceneHills(W, F * .74, 6 * k, 3, F)}" fill="${tone('#2a1a1a', '#b89078')}"/><ellipse cx="${cx}" cy="${base - 20 * k}" rx="${80 * k}" ry="${44 * k}" fill="url(#pyreGlow)"/><g class="pyre-fire" data-sprite>${flames}</g>${sticks}` +
        `<defs><radialGradient id="pyreGlow"><stop offset="0" stop-color="#ff8a3c" stop-opacity=".55"/><stop offset="1" stop-color="#ff8a3c" stop-opacity="0"/></radialGradient></defs>`;
    }, tone('#2a1a1a', '#e0c4ac'));
    const fire = over.querySelector('.pyre-fire');
    const bird = `<svg viewBox="0 0 80 60"><g class="u-flapper-w"><path d="M40 26C30 10 14 4 0 6c10 6 18 12 22 22C14 24 6 26 2 32c12-2 24 0 34 2Z" fill="#ff8a3c"/><path d="M40 26C50 10 66 4 80 6c-10 6-18 12-22 22 8-4 16-2 20 4-12-2-24 0-34 2Z" fill="#ff8a3c"/></g>` +
      `<path d="M40 20c4 0 6 4 6 8s-2 8-6 14c-4-6-6-10-6-14s2-8 6-8Z" fill="#ffd36b"/><path d="M40 40c-6 8-10 14-8 20 4-4 6-8 8-12 2 4 4 8 8 12 2-6-2-12-8-20Z" fill="#ff6a1f"/><circle cx="40" cy="18" r="4" fill="#ffd36b"/><path d="M40 14l2-6 1 6Z" fill="#ffb347"/></svg>`;
    sceneEvery(box, [9000, 15000], async () => {
      await fire.animate([{scale: '1'}, {scale: '1 1.8'}], {duration: 900, fill: 'forwards', easing: 'ease-in'}).finished;
      const p = sceneEl(over, 'u-abs phoenix', bird, `left:${W * .5 - 40}px;bottom:${F * .3}px;width:80px`);
      const trail = setInterval(() => { if (!p.isConnected) return clearInterval(trail); const r = p.getBoundingClientRect(); sceneBurst(over, r.left + 40, innerHeight - r.bottom + 10, 2, 'u-spark', {spread: 14, up: [-20, -6], dur: [600, 900]}); }, 120);
      await p.animate([{transform: 'translate(0,0) scale(.4)', opacity: 0}, {transform: 'translate(0,-40px) scale(1)', opacity: 1, offset: .15}, {transform: `translate(${sceneRand(-60, 60)}px, ${-innerHeight * .55}px) scale(1.2)`, opacity: 1, offset: .8}, {transform: `translate(${sceneRand(-80, 80)}px, ${-innerHeight}px) scale(1.3)`, opacity: 0}], {duration: 5200, easing: 'ease-in'}).finished;
      p.remove(); clearInterval(trail);
      await fire.animate([{scale: '1 1.8'}, {scale: '.6 .5', offset: .3}, {scale: '.6 .5', offset: .7}, {scale: '1'}], {duration: 5000, fill: 'forwards'}).finished;
    });
  },

  // Kitsune: a fox shrine by moonlight. Torii gates recede into the dark, stone lanterns glow, blue foxfire floats in the air, red
  // maple leaves fall, and a fox sits by the path, its nine tails fanned out and swaying.
  shrine(box) {
    sceneSky(box, tone('#0e1022', '#d8d4ec'), tone('#16183066', '#e8e4f466'));
    sceneEl(box, 'u-abs moon-plain', '', `left:${sceneWidth() * .7}px;top:${innerHeight * .08}px`);
    sceneWander(box, 10, ['#7fd8ff', '#b0f0ff', '#9fb8ff'], {cls: 'u-glow foxfire', size: [5, 8], reach: 50});
    sceneShapes(box, 12, 'fall', 'maple', ['#d8361a', '#e8702a', '#b82a10'], [10, 16], p => p.style.setProperty('--drift', sceneRand(-20, 20) + 'vw'));
    const {over, W, F, k} = sceneFoot(box, 'f-shrine', (W, F, k) => {
      const red = tone('#a82a1a', '#d8402a');
      const torii = (x, s, o) => `<g opacity="${o}" transform="translate(${x} ${F * .82}) scale(${s})"><rect x="-30" y="-56" width="60" height="5" rx="2" fill="${red}"/><path d="M-34 -58q34 -6 68 0" stroke="${red}" stroke-width="3" fill="none"/><rect x="-24" y="-46" width="48" height="3" fill="${red}"/><rect x="-20" y="-52" width="5" height="52" fill="${red}"/><rect x="15" y="-52" width="5" height="52" fill="${red}"/></g>`;
      const lantern = x => `<g transform="translate(${x} ${F * .86})"><rect x="${-2 * k}" y="${-10 * k}" width="${4 * k}" height="${10 * k}" fill="${tone('#5a5a60', '#9a9aa0')}"/><rect x="${-6 * k}" y="${-20 * k}" width="${12 * k}" height="${10 * k}" fill="${tone('#6a6a70', '#aaaab0')}"/><rect x="${-3.5 * k}" y="${-18 * k}" width="${7 * k}" height="${6 * k}" fill="#ffd56a" class="u-pulse" style="--d:1.2s;--lo:.6"/><path d="M${-9 * k} ${-20 * k}l${9 * k} ${-6 * k}l${9 * k} ${6 * k}Z" fill="${tone('#6a6a70', '#aaaab0')}"/></g>`;
      const fx = W * .2, fy = F * .86, fox = tone('#e8a060', '#d8803a');
      const tails = Array.from({length: 9}, (_, i) => { const a = -150 + i * 15; return `<g class="u-sway" ${pivot(fx + 8 * k, fy - 6 * k, `--a:${4 + i % 3}deg;--d:${(2 + i * .15).toFixed(2)}s`)}><path transform="rotate(${a} ${fx + 8 * k} ${fy - 6 * k})" d="M${fx + 8 * k} ${fy - 6 * k}c${10 * k} ${-2 * k} ${22 * k} ${-1 * k} ${30 * k} ${-6 * k}c${-4 * k} ${5 * k} ${-14 * k} ${8 * k} ${-30 * k} ${8 * k}Z" fill="${fox}"/><circle cx="${fx + 36 * k}" cy="${fy - 12 * k}" r="${2.5 * k}" fill="#fff" transform="rotate(${a} ${fx + 8 * k} ${fy - 6 * k})"/></g>`; }).join('');
      const foxBody = `<path d="M${fx - 6 * k} ${fy}c0 -12 ${4 * k} -20 ${10 * k} -22l${2 * k} ${-8 * k}l${3 * k} ${6 * k}l${4 * k} ${-6 * k}l${1 * k} ${8 * k}c${4 * k} ${4 * k} ${4 * k} ${12 * k} ${2 * k} ${22 * k}Z" fill="${fox}"/><path d="M${fx - 2 * k} ${fy - 20 * k}l${-6 * k} ${3 * k}l${6 * k} ${1 * k}Z" fill="#fff"/>`;
      return `<path d="M0 ${F * .84}H${W}V${F}H0Z" fill="${tone('#16141e', '#b8b0c8')}"/><path d="M${W * .3} ${F}L${W * .5} ${F * .7}L${W * .7} ${F}Z" fill="${tone('#22202a', '#c8c0d8')}" opacity=".7"/>` +
        `${torii(W * .5, .5 * k, .5)}${torii(W * .5, .75 * k, .75)}${torii(W * .5, 1.05 * k, 1)}${lantern(W * .3)}${lantern(W * .7)}${tails}${foxBody}`;
    }, tone('#16141e', '#d8d0e4'));
  },

  // Djinn: an oasis under the desert stars. Palms stand over the water and a brass lamp rests on a cushion; every so often smoke
  // pours from its spout and gathers into the shape of a djinn, arms folded, glittering, before it melts away.
  oasis(box) {
    sceneSky(box, tone('#0c0a22', '#e8d4f0'), tone('#16123066', '#f4e4f466'), 85);
    scenePieces(box, 40, 'twinkle', p => { p.classList.add('star'); p.style.setProperty('--y', sceneRand(0, 50) + '%'); }, [2, 6]);
    sceneEl(box, 'u-abs crescent', '', `left:${sceneWidth() * .78}px;top:${innerHeight * .08}px`);
    const {over, W, F, k} = sceneFoot(box, 'f-oasis', (W, F, k) => {
      const dune = tone('#3a2a2a', '#e0b890');
      const palm = (x, h, lean) => `<path d="M${x} ${F * .8}q${lean * 6 * k} ${-h * .5} ${lean * 12 * k} ${-h}" stroke="${tone('#3a2a20', '#7a5a40')}" stroke-width="${3 * k}" fill="none"/><g class="u-sway" ${pivot(x + lean * 12 * k, F * .8 - h, '--a:4deg;--d:3s')}>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${x + lean * 12 * k} ${F * .8 - h}q${(i - 2.5) * 8 * k} ${-6 * k} ${(i - 2.5) * 16 * k} ${6 * k}" stroke="${tone('#2a4a2a', '#4a8a48')}" stroke-width="${3 * k}" fill="none"/>`).join('')}</g>`;
      const lx = W * .55, ly = F * .8;
      const lamp = `<ellipse cx="${lx}" cy="${ly + 4 * k}" rx="${26 * k}" ry="${6 * k}" fill="#7a2a5a"/><path d="M${lx - 16 * k} ${ly - 2 * k}c${6 * k} ${6 * k} ${26 * k} ${6 * k} ${32 * k} 0l${10 * k} ${-7 * k}l${-12 * k} ${2 * k}c${-2 * k} ${-6 * k} ${-22 * k} ${-8 * k} ${-28 * k} 0c${-5 * k} ${-3 * k} ${-10 * k} ${-1 * k} ${-11 * k} ${2 * k}c${5 * k} 0 ${7 * k} ${2 * k} ${9 * k} ${3 * k}Z" fill="#c9962b"/><ellipse cx="${lx}" cy="${ly - 8 * k}" rx="${6 * k}" ry="${2 * k}" fill="#e8c35a"/>`;
      return `<path d="${sceneHills(W, F * .66, 16 * k, 3, F)}" fill="${tone('#2a1e22', '#d4a880')}"/><ellipse cx="${W * .22}" cy="${F * .84}" rx="${W * .16}" ry="${6 * k}" fill="${tone('#1a2a3a', '#7ab0c8')}"/>${palm(W * .12, 50 * k, 1)}${palm(W * .3, 40 * k, -1)}` +
        `<path d="${sceneHills(W, F * .8, 6 * k, 4, F)}" fill="${dune}"/>${lamp}`;
    }, tone('#2a1e22', '#ecc8a4'));
    const lx = W * .55 + 30 * k, ly = F - F * .8 + 6 * k;
    for (let i = 0; i < 4; i++) sceneEl(over, 'u-smoke thin', '', `left:${lx}px;bottom:${ly}px;--d:${sceneRand(4, 6).toFixed(1)}s;--dl:${-i}s;--c:#b8a0ff`);
    const genie = `<svg viewBox="0 0 60 90"><defs><linearGradient id="genieFade" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#b8a0ff" stop-opacity="0"/><stop offset=".4" stop-color="#9a7aff" stop-opacity=".7"/><stop offset="1" stop-color="#c8b8ff" stop-opacity=".85"/></linearGradient></defs>` +
      `<path d="M30 90C24 70 34 60 26 50C18 44 12 40 14 30C16 22 22 20 30 20S44 22 46 30C48 40 42 44 34 50C30 56 36 70 30 90Z" fill="url(#genieFade)"/><circle cx="30" cy="12" r="8" fill="#c8b8ff" opacity=".85"/><path d="M14 34h32" stroke="#e8e0ff" stroke-width="4" stroke-linecap="round" opacity=".7"/><path d="M24 4c2-4 10-4 12 0" stroke="#ffd56a" stroke-width="2" fill="none"/><circle cx="27" cy="12" r="1" fill="#fff"/><circle cx="33" cy="12" r="1" fill="#fff"/></svg>`;
    sceneEvery(box, [7000, 12000], async () => {
      const g = sceneEl(over, 'u-abs genie', genie, `left:${lx - 20}px;bottom:${ly + 6}px;width:60px`);
      for (let i = 0; i < 8; i++) sceneEl(g, 'u-abs genie-spark', sceneSvg(SHAPES.spark), `left:${sceneRand(0, 50)}px;top:${sceneRand(0, 70)}px;--d:${sceneRand(1, 2).toFixed(1)}s`);
      await g.animate([{transform: 'translateY(20px) scale(.2,.4)', opacity: 0}, {transform: 'translateY(0) scale(1)', opacity: 1, offset: .25}, {transform: 'translateY(-6px) scale(1)', opacity: 1, offset: .75}, {transform: 'translateY(-20px) scale(1.2,.9)', opacity: 0}], {duration: 6000, easing: 'ease-in-out'}).finished;
      g.remove();
    });
  },

  // Naga: a temple pool at dusk. A stone naga with a fan of cobra hoods guards the steps; lotus flowers bob on the still water,
  // ripples spread, golden light glints, fireflies drift, and now and then a great coil glides through the water.
  lotus(box) {
    sceneSky(box, tone('#14181c', '#f2dcc0'), tone('#1a222466', '#f6e6d066'));
    sceneWander(box, 12, ['#ffe08a', '#c8ff8a'], {cls: 'u-glow', size: [3, 4]});
    const {over, W, F, k} = sceneFoot(box, 'f-lotus', (W, F, k) => {
      const stone = tone('#4a4636', '#b8a880'), gold = '#c9962b', water = tone('#123030', '#6ab0a8');
      let steps = ''; for (let i = 0; i < 4; i++) steps += `<rect x="0" y="${F * .48 + i * 8 * k}" width="${W * (.34 - i * .03)}" height="${8 * k}" fill="${stone}" opacity="${1 - i * .1}"/>`;
      const nx = W * .14, ny = F * .48;
      let hoods = ''; for (let i = -2; i <= 2; i++) hoods += `<g transform="rotate(${i * 18} ${nx} ${ny})"><path d="M${nx} ${ny}C${nx - 4 * k} ${ny - 20 * k} ${nx - 9 * k} ${ny - 30 * k} ${nx} ${ny - 40 * k}C${nx + 9 * k} ${ny - 30 * k} ${nx + 4 * k} ${ny - 20 * k} ${nx} ${ny}Z" fill="${gold}"/><circle cx="${nx}" cy="${ny - 36 * k}" r="${1.2 * k}" fill="#c2101a"/></g>`;
      let lotuses = ''; for (let i = 0; i < 6; i++) { const x = sceneRand(W * .38, W * .96), y = F * sceneRand(.68, .92); lotuses += `<g class="u-bob" style="--d:${sceneRand(2, 3.5).toFixed(1)}s;--by:-2px"><ellipse cx="${x}" cy="${y + 3 * k}" rx="${12 * k}" ry="${3 * k}" fill="${tone('#2f6a3a', '#4a9a58')}"/>${i % 2 ? `<path d="M${x} ${y}C${x - 3 * k} ${y - 4 * k} ${x - 3 * k} ${y - 9 * k} ${x} ${y - 11 * k}C${x + 3 * k} ${y - 9 * k} ${x + 3 * k} ${y - 4 * k} ${x} ${y}ZM${x} ${y}C${x - 6 * k} ${y - 2 * k} ${x - 9 * k} ${y - 6 * k} ${x - 8 * k} ${y - 9 * k}C${x - 4 * k} ${y - 8 * k} ${x - 1 * k} ${y - 4 * k} ${x} ${y}ZM${x} ${y}C${x + 6 * k} ${y - 2 * k} ${x + 9 * k} ${y - 6 * k} ${x + 8 * k} ${y - 9 * k}C${x + 4 * k} ${y - 8 * k} ${x + 1 * k} ${y - 4 * k} ${x} ${y}Z" fill="#f4a8c8"/>` : ''}</g>`; }
      return `<rect x="0" y="${F * .62}" width="${W}" height="${F * .38}" fill="${water}"/><path d="M0 ${F * .62}H${W}" stroke="${tone('#3a6a6a', '#c8ecea')}" stroke-width="1"/>${steps}<rect x="${nx - 8 * k}" y="${ny}" width="${16 * k}" height="${10 * k}" fill="${stone}"/>${hoods}${lotuses}`;
    }, tone('#123030', '#a8d4cc'));
    for (let i = 0; i < 5; i++) sceneEl(over, 'u-abs ripple-ring', '', `left:${sceneRand(W * .4, W * .95)}px;bottom:${sceneRand(F * .1, F * .3)}px;--d:${sceneRand(3, 5).toFixed(1)}s;--dl:${-sceneRand(0, 4).toFixed(1)}s`);
    sceneEvery(box, [6000, 11000], () => sceneCross(over, `<svg viewBox="0 0 120 20"><path d="M0 14q15 -14 30 0t30 0t30 0t30 0" stroke="${tone('#3a8a6a', '#2f6a4a')}" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`, {y: innerHeight - F * .3, w: 140, dur: 7000, cls: 'coil'}));
  },

  // Eastern Dragon: a long dragon among the clouds. It undulates across the sky chasing a flaming pearl, over karst peaks, a pagoda
  // and pines rising from a sea of cloud.
  clouddragon(box) {
    sceneSky(box, tone('#141a2a', '#f4e8d8'), tone('#1a223466', '#f8eee466'));
    for (let i = 0; i < 6; i++) sceneEl(box, 'u-cloud', '', `top:${sceneRand(2, 50).toFixed(0)}%;--d:${sceneRand(40, 70).toFixed(0)}s;--dl:${-sceneRand(0, 60).toFixed(0)}s;--c:${tone('#3a4256', '#ffffff')}`);
    const W = sceneWidth(), body = tone('#3fa86a', '#2f8a5a');
    const dragon = () => {
      const len = 260;
      const wave = sceneWaveLine(len * 2, 20, 9, 70);
      return `<svg viewBox="0 0 ${len + 40} 40" style="overflow:visible"><defs><clipPath id="dragonBody"><rect x="0" y="0" width="${len}" height="40"/></clipPath></defs>` +
        `<g clip-path="url(#dragonBody)"><g class="dragon-wave"><path d="${wave}" stroke="${body}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="${wave}" stroke="#e8c35a" stroke-width="1.6" fill="none" stroke-dasharray="2 5"/></g></g>` +
        `<path d="M${len - 4} 20c6 -6 14 -6 18 -2l8 1-8 3c-4 4 -12 4 -18 -2Z" fill="${body}"/><path d="M${len + 6} 15l6 -10M${len + 10} 16l10 -6" stroke="#e8c35a" stroke-width="1.6"/><path d="M${len + 16} 22q8 4 14 2M${len + 16} 20q10 -2 16 -8" stroke="#e8dcc8" stroke-width=".8" fill="none"/><circle cx="${len + 10}" cy="18" r="1.3" fill="#fff"/>` +
        `<circle cx="${len + 34}" cy="20" r="4" fill="#fff6c8" filter="drop-shadow(0 0 4px #ffd56a)"/><path d="M${len + 34} 14l2 -6 2 6Z" fill="#ff8a3c"/></svg>`;
    };
    sceneEvery(box, [800, 3000], () => sceneCross(box, dragon(), {y: sceneRand(innerHeight * .05, innerHeight * .22), w: 300, dur: sceneRand(13000, 17000), fromLeft: true, dy: sceneRand(-30, 30)}));
    if (sceneStill()) sceneEl(box, 'u-abs', dragon(), `left:${W * .1}px;top:${innerHeight * .1}px;width:300px`);
    sceneFoot(box, 'f-clouddragon', (W, F, k) => {
      const rock = tone('#2a3436', '#7a8a88');
      let peaks = ''; for (const [x, w, h] of [[.12, 16, 70], [.28, 12, 50], [.62, 18, 80], [.8, 12, 56], [.92, 14, 64]]) peaks += `<path d="M${W * x - w * k} ${F}V${F - h * k + 8 * k}q${w * k} ${-14 * k} ${w * 2 * k} 0V${F}Z" fill="${rock}"/><path d="M${W * x - w * .6 * k} ${F - h * k + 4 * k}q${w * .6 * k} ${-6 * k} ${w * 1.2 * k} 0" stroke="${tone('#2f6a3a', '#4a8a48')}" stroke-width="${4 * k}" fill="none"/>`;
      const px = W * .62, py = F - 80 * k + 6 * k;
      let pagoda = ''; for (let i = 0; i < 4; i++) { const w = (22 - i * 4) * k, y = py - i * 9 * k; pagoda += `<rect x="${px - w * .35}" y="${y - 7 * k}" width="${w * .7}" height="${7 * k}" fill="${tone('#5a2a20', '#a83a2a')}"/><path d="M${px - w / 2} ${y - 7 * k}q${w / 2} ${-5 * k} ${w} 0Z" fill="${tone('#2a2a30', '#4a4a50')}"/>`; }
      let clouds = ''; for (let i = 0; i < 10; i++) clouds += `<ellipse cx="${sceneRand(0, W)}" cy="${F * sceneRand(.72, .95)}" rx="${sceneRand(30, 60) * k}" ry="${sceneRand(8, 14) * k}" fill="${tone('#3a4256', '#ffffff')}" opacity=".85"/>`;
      return `${peaks}${pagoda}<path d="M${px} ${py - 40 * k}v${-8 * k}" stroke="#c9962b" stroke-width="1.4"/>${clouds}`;
    }, tone('#2a3040', '#f0ece4'));
  },

  // Banshee: keening on the moor. A pale moon over a ruined round tower and a cottage with one lit window; crows pass in the mist;
  // the banshee stands on the hill, hair and gown streaming, and now and then she keens, rings of sound spreading out from her.
  keening(box) {
    sceneSky(box, tone('#10141c', '#d4d8e0'), tone('#181e2866', '#e2e6ec66'));
    sceneEl(box, 'u-abs moon-plain pale', '', `left:${sceneWidth() * .26}px;top:${innerHeight * .09}px`);
    sceneMist(box, 5, tone('#b8c4cc', '#ffffff'), [30, 90], .2);
    sceneEvery(box, [4000, 9000], () => sceneCross(box, sceneSvg(SHAPES.bird), {y: sceneRand(innerHeight * .05, innerHeight * .3), w: 16, dur: 8000, cls: 'u-flapper bat', dy: sceneRand(-40, 40)}));
    const {over, W, F, k} = sceneFoot(box, 'f-keening', (W, F, k) => {
      const stone = tone('#2a2c32', '#7a7c84'), tx = W * .72;
      const tower = `<path d="M${tx - 10 * k} ${F * .7}V${F * .7 - 60 * k}l${4 * k} ${-6 * k}l${4 * k} ${4 * k}l${4 * k} ${-5 * k}l${3 * k} ${7 * k}l${5 * k} ${-3 * k}V${F * .7}Z" fill="${stone}"/><rect x="${tx - 2 * k}" y="${F * .7 - 40 * k}" width="${4 * k}" height="${7 * k}" fill="#0006"/>`;
      const cx = W * .88, cy = F * .78;
      const cottage = `<rect x="${cx - 14 * k}" y="${cy - 12 * k}" width="${28 * k}" height="${12 * k}" fill="${tone('#3a3a36', '#c8c4b8')}"/><path d="M${cx - 17 * k} ${cy - 12 * k}l${17 * k} ${-12 * k}l${17 * k} ${12 * k}Z" fill="${tone('#4a4030', '#a8905a')}"/><rect class="u-pulse" style="--d:1.4s;--lo:.4" x="${cx - 8 * k}" y="${cy - 9 * k}" width="${5 * k}" height="${5 * k}" fill="#ffd56a"/>`;
      const bx = W * .3, by = F * .6;
      const banshee = `<g class="banshee"><g class="u-sway" ${pivot(bx, by - 30 * k, '--a:6deg;--d:2.4s')}><path d="M${bx - 2 * k} ${by - 32 * k}c${-10 * k} ${4 * k} ${-20 * k} ${10 * k} ${-30 * k} ${8 * k}c${8 * k} ${4 * k} ${18 * k} 0 ${26 * k} ${-2 * k}c${-6 * k} ${6 * k} ${-14 * k} ${12 * k} ${-22 * k} ${12 * k}c${10 * k} ${2 * k} ${20 * k} ${-4 * k} ${26 * k} ${-12 * k}Z" fill="${tone('#e8eef4cc', '#ffffffcc')}"/></g>` +
        `<path d="M${bx - 6 * k} ${by - 26 * k}c${-2 * k} ${10 * k} ${-6 * k} ${20 * k} ${-12 * k} ${28 * k}h${32 * k}c${-6 * k} ${-8 * k} ${-10 * k} ${-18 * k} ${-12 * k} ${-28 * k}Z" fill="${tone('#d8e4ee99', '#ffffffaa')}"/><circle cx="${bx}" cy="${by - 32 * k}" r="${5 * k}" fill="${tone('#e8eef4', '#ffffff')}"/><ellipse cx="${bx - 1 * k}" cy="${by - 30 * k}" rx="${1.2 * k}" ry="${2 * k}" fill="#1a2028"/></g>`;
      return `<path d="${sceneHills(W, F * .64, 12 * k, 3, F)}" fill="${tone('#1a1e22', '#9aa0a4')}"/>${tower}${cottage}${banshee}`;
    }, tone('#1a1e22', '#c4c8cc'));
    sceneEvery(box, [5000, 9000], () => Promise.all([0, 1, 2].map(i => { const ring = sceneEl(over, 'u-abs keen-ring', '', `left:${W * .3}px;bottom:${F - F * .6 + 30 * k}px`); return ring.animate([{transform: 'translate(-50%,50%) scale(.2)', opacity: .8}, {transform: 'translate(-50%,50%) scale(3)', opacity: 0}], {duration: 2000, delay: i * 350, easing: 'ease-out'}).finished.then(() => ring.remove()); })));
  },

  // Kraken: a ship in a storm. Lightning cracks over heaving seas; a sailing ship rocks on the swell while great tentacles rise out
  // of the water around it, curling and swaying, and spray bursts where they break the surface.
  shipwreck(box) {
    sceneSky(box, tone('#0c1018', '#9aa4b4'), tone('#121a2466', '#b8c0cc66'), 80);
    sceneEl(box, 'u-fill flash', '', '--d:5s');
    scenePieces(box, 34, 'fall', p => { p.classList.add('raindrop', 'cyan'); p.style.setProperty('--drift', '-10vh'); p.style.setProperty('--spin', '0deg'); p.style.color = tone('#8fa0b8', '#5a6a80'); }, [.8, 1.3]);
    const {over, W, F, k} = sceneFoot(box, 'f-shipwreck', () => '', tone('#0c1824', '#5a7488'));
    sceneWaveBand(over, 'storm far', W, F * .6, 10, 6, 70, `bottom:0;--d:9s`);
    const tent = (x, h, delay) => sceneEl(over, 'u-abs tentacle u-sway', `<svg viewBox="0 0 20 80"><path d="M8 80C2 60 18 50 10 30S4 8 12 2c3 4 0 10 2 14s6 18 0 30 4 20 6 34Z" fill="${tone('#5a2a4a', '#7a3a5a')}"/>${[20, 35, 50, 65].map(y => `<circle cx="${sceneRand(9, 12).toFixed(1)}" cy="${y}" r="1.6" fill="#c88aa8"/>`).join('')}</svg>`, `left:${x}px;bottom:${F * .18}px;width:${h * .25}px;transform-origin:50% 100%;--a:10deg;--d:${sceneRand(2.4, 3.6).toFixed(1)}s;--dl:${delay}s`);
    tent(W * .12, F * 1.1, 0); tent(W * .32, F * .8, -1); tent(W * .74, F * 1.0, -2); tent(W * .9, F * .7, -.5);
    const ship = sceneEl(over, 'u-abs u-sway ship-rock', `<svg viewBox="0 0 60 50"><path d="M4 34h52l-8 12H12Z" fill="${tone('#3a2418', '#5a3a24')}"/><path d="M30 34V4M18 34V12M42 34V14" stroke="${tone('#2a1a10', '#3a2a1a')}" stroke-width="1.6"/><path d="M30 6c10 4 12 12 10 22H30ZM18 13c7 3 8 9 7 17h-7ZM42 15c6 3 7 8 6 14h-6Z" fill="${tone('#c8c0b0', '#efe8d8')}"/><circle cx="50" cy="38" r="1.4" fill="#ffd36b"/></svg>`, `left:${W * .5 - 34}px;bottom:${F * .26}px;width:68px;transform-origin:50% 90%;--a:7deg;--d:2.2s`);
    sceneWaveBand(over, 'storm near', W, F * .34, 8, 7, 110, `bottom:0;--d:6s`);
    sceneEvery(box, [2000, 4000], () => sceneBurst(over, scenePick([W * .12, W * .32, W * .74, W * .9]), F * .26, 10, 'u-foam', {spread: 30, up: [16, 40]}));
  }
});
for (const [scene, places] of Object.entries({
  temple: [['Mythology', 'Greek-Inspired'], ['Real Names', 'Ancient Greek']], olympus: [['Mythology', 'Demigod']], archer: [['Mythology', 'Centaur']],
  labyrinth: [['Mythology', 'Minotaur']], forge: [['Mythology', 'Cyclops']], pyre: [['Mythology', 'Phoenix']], shrine: [['Mythology', 'Kitsune']],
  oasis: [['Mythology', 'Djinn']], lotus: [['Mythology', 'Naga']], clouddragon: [['Mythology', 'Eastern Dragon']], keening: [['Mythology', 'Banshee']],
  shipwreck: [['Mythology', 'Kraken']]
})) for (const [section, key] of places) if (catalog[section]?.[key]) catalog[section][key].scene = scene;

// ---------------- Pets ----------------
// Little side-on pets, each drawn facing right in its own box.
const PET = {
  dog: c => `<svg viewBox="0 0 64 40"><g class="u-sway" ${pivot(14, 14, '--a:18deg;--d:.25s')}><path d="M15 14C8 10 6 4 9 2" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/></g>` +
    `<g class="u-sway" ${pivot(20, 20, '--a:28deg;--d:.22s')}><path d="M17 19h5l1 14h-4Z" fill="${c}"/></g><g class="u-sway" ${pivot(42, 20, '--a:28deg;--d:.22s;--dl:-.22s')}><path d="M39 19h5l1 14h-4Z" fill="${c}"/></g>` +
    `<ellipse cx="31" cy="16" rx="17" ry="7.5" fill="${c}"/><g class="u-sway" ${pivot(24, 20, '--a:28deg;--d:.22s;--dl:-.22s')}><path d="M22 19h5l-1 14h-4Z" fill="${c}"/></g><g class="u-sway" ${pivot(45, 20, '--a:28deg;--d:.22s')}><path d="M44 19h5l-1 14h-4Z" fill="${c}"/></g>` +
    `<circle cx="49" cy="9" r="7" fill="${c}"/><ellipse cx="56" cy="12" rx="5" ry="3.4" fill="${c}"/><circle cx="60" cy="11" r="1.4" fill="#111"/><path d="M45 5c-2 2-3 7-1 10" stroke="#0005" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="51" cy="7.5" r="1.1" fill="#111"/></svg>`,
  cat: c => `<svg viewBox="0 0 48 54"><g class="u-sway" ${pivot(30, 46, '--a:14deg;--d:1.6s')}><path d="M30 47C42 47 48 40 45 30" stroke="${c}" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>` +
    `<path d="M20 50C8 50 6 36 10 28C12 22 16 20 20 20S28 22 30 28C34 36 32 50 20 50Z" fill="${c}"/><circle cx="20" cy="14" r="8.5" fill="${c}"/><g class="u-sway" ${pivot(14, 9, '--a:9deg;--d:2.8s')}><path d="M12 10l1-9 6 6Z" fill="${c}"/></g><path d="M28 10l-1-9-6 6Z" fill="${c}"/></svg>`,
  pig: c => `<svg viewBox="0 0 46 30"><ellipse cx="22" cy="17" rx="19" ry="11" fill="${c}"/><path d="M8 10c4-6 12-6 16-2-4 6-12 6-16 2Z" fill="#7a4a2a"/><ellipse cx="30" cy="20" rx="8" ry="6" fill="#fff"/><circle cx="35" cy="12" r="1.6" fill="#111"/><path d="M33 7c1-3 4-3 5 0Z" fill="#c88a6a"/><circle cx="41" cy="16" r="1.2" fill="#c88a6a"/><path d="M12 27h3v2h-3ZM30 27h3v2h-3Z" fill="#c88a6a"/></svg>`,
  rat: c => `<svg viewBox="0 0 54 18"><path d="M14 13C6 13 2 15-6 13" stroke="#c8a8a0" stroke-width="1.4" fill="none"/><path d="M12 13c0-5 6-9 14-9 6 0 10 2 12 5l5 2-4 2c-2 2-5 2-8 2H16c-2 0-3-1-4-2Z" fill="${c}"/><circle cx="34" cy="6" r="2.6" fill="#c8a8a0"/><circle cx="38" cy="9" r="1" fill="#111"/></svg>`,
  mouse: c => `<svg viewBox="0 0 40 18"><path d="M8 14C3 14 0 16-6 14" stroke="#e8c8c0" stroke-width="1" fill="none"/><path d="M6 14c0-5 5-8 11-8 4 0 8 2 10 5l4 1-3 2c-1 1-4 1-6 1H10c-2 0-3 0-4-1Z" fill="${c}"/><circle cx="20" cy="6" r="3.4" fill="#e8c8c0"/><circle cx="20" cy="6" r="2" fill="#d8a0a0"/><circle cx="27" cy="9" r=".9" fill="#111"/></svg>`,
  bunny: c => `<svg viewBox="0 0 34 30"><ellipse cx="15" cy="20" rx="11" ry="8" fill="${c}"/><circle cx="25" cy="14" r="5.5" fill="${c}"/><g class="u-sway" ${pivot(24, 9, '--a:8deg;--d:2.2s')}><ellipse cx="23" cy="3" rx="2" ry="7" fill="${c}"/><ellipse cx="27" cy="4" rx="2" ry="7" fill="${c}" transform="rotate(15 27 4)"/></g><circle cx="4" cy="19" r="3.2" fill="#fff"/><circle cx="27" cy="13" r="1" fill="#111"/><circle cx="30.5" cy="15" r=".9" fill="#f0a0b0"/></svg>`,
  bird: c => `<svg viewBox="0 0 34 30"><g class="u-sway" ${pivot(8, 16, '--a:10deg;--d:.9s')}><path d="M9 16L0 22l3-8Z" fill="#5a3a2a"/></g><path d="M8 16C8 8 16 4 22 8C28 12 26 22 18 24C12 25 8 22 8 16Z" fill="#6a4a3a"/><path d="M18 12C24 12 26 18 22 22C18 24 14 22 16 16Z" fill="${c}"/><circle cx="23" cy="8" r="5.5" fill="#6a4a3a"/><path d="M28 8l5 1.5-5 1.5Z" fill="#e8b830"/><circle cx="25" cy="7" r="1.1" fill="#111"/><path d="M15 24v5M19 24v5" stroke="#3a2a1a" stroke-width="1"/></svg>`
};

Object.assign(categoryScenes, {
  // Dog: a sunny park. Clouds drift over the trees and the fence; every so often a ball comes bouncing across the grass with a dog
  // bounding after it, tail going like mad.
  park(box) {
    sceneSky(box, tone('#16202c', '#cfe6f6'), tone('#1c283466', '#e0eef866'));
    for (let i = 0; i < 4; i++) sceneEl(box, 'u-cloud', '', `top:${sceneRand(4, 40).toFixed(0)}%;--d:${sceneRand(50, 80).toFixed(0)}s;--dl:${-sceneRand(0, 60).toFixed(0)}s;--c:${tone('#3a4656', '#ffffff')}`);
    const {over, W, F, k} = sceneFoot(box, 'f-park', (W, F, k) => {
      let fence = ''; for (let x = 4; x < W; x += 16 * k) fence += `<rect x="${x}" y="${F * .5}" width="${4 * k}" height="${22 * k}" fill="${tone('#6a5a4a', '#e8dcc8')}"/>`;
      fence += `<rect x="0" y="${F * .56}" width="${W}" height="${2.4 * k}" fill="${tone('#6a5a4a', '#e8dcc8')}"/><rect x="0" y="${F * .64}" width="${W}" height="${2.4 * k}" fill="${tone('#6a5a4a', '#e8dcc8')}"/>`;
      const tree = (x, s) => `<rect x="${x - 3 * k}" y="${F * .7 - 40 * s}" width="${6 * k}" height="${40 * s}" fill="${tone('#4a3426', '#7a5a40')}"/><g class="u-sway" ${pivot(x, F * .7 - 40 * s, '--a:2deg;--d:4s')}><circle cx="${x}" cy="${F * .7 - 50 * s}" r="${20 * s}" fill="${tone('#2f5a2a', '#5c9a48')}"/><circle cx="${x - 12 * s}" cy="${F * .7 - 40 * s}" r="${13 * s}" fill="${tone('#2a502a', '#4f8a3a')}"/><circle cx="${x + 13 * s}" cy="${F * .7 - 42 * s}" r="${14 * s}" fill="${tone('#2a502a', '#4f8a3a')}"/></g>`;
      let flowers = ''; for (let i = 0; i < 16; i++) flowers += `<circle cx="${sceneRand(0, W)}" cy="${F * sceneRand(.8, .98)}" r="${1.8 * k}" fill="${scenePick(['#fff', '#ffd56a', '#ff9ac8'])}"/>`;
      return `${tree(W * .12, k)}${tree(W * .86, 1.2 * k)}${fence}<path d="${sceneHills(W, F * .72, 4 * k, 4, F)}" fill="${tone('#22381e', '#7cbc5c')}"/>${flowers}`;
    }, tone('#22381e', '#a8d88c'));
    const dogColour = tone('#c9925a', '#a8703a');
    sceneEvery(box, [3000, 7000], async () => {
      const fromLeft = Math.random() < .5, y = innerHeight - F * .3, dur = sceneRand(4200, 5600);
      const ball = sceneCross(over, `<div class="bouncer"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#c8e040"/><path d="M3 9c6 3 12 3 18 0M3 15c6-3 12-3 18 0" stroke="#fff" stroke-width="1.6" fill="none"/></svg></div>`, {y: y - 16, w: 16, dur, fromLeft});
      await sceneWait(500);
      await Promise.all([ball, sceneCross(over, `<div class="galloper">${PET.dog(dogColour)}</div>`, {y: y - 24 * k, w: 60 * k, dur: dur * .95, fromLeft})]);
    });
  },

  // Cat: a windowsill at night. Beyond the glass the moon hangs over the rooftops; on the sill a cat sits watching, its tail
  // swishing and an ear twitching, beside a potted plant and a ball of yarn; a moth flutters about.
  windowsill(box) {
    sceneSky(box, tone('#0e1022', '#d8dcec'), tone('#16183066', '#e8eaf466'), 85);
    scenePieces(box, 30, 'twinkle', p => { p.classList.add('star'); p.style.setProperty('--y', sceneRand(0, 50) + '%'); }, [2, 6]);
    sceneEl(box, 'u-abs moon-plain', '', `left:${sceneWidth() * .72}px;top:${innerHeight * .1}px`);
    sceneWander(box, 2, ['#e8e0c8'], {cls: 'moth', size: [5, 6], reach: 70, y: [20, 60]});
    const {over, W, F, k} = sceneFoot(box, 'f-windowsill', (W, F, k) => {
      let roofs = ''; for (let x = -6; x < W; x += sceneRand(30, 50) * k) { const h = sceneRand(16, 34) * k, w = sceneRand(26, 44) * k; roofs += `<rect x="${x}" y="${F * .56 - h}" width="${w}" height="${h}" fill="${tone('#1a1a26', '#9a9cb0')}"/><path d="M${x - 2} ${F * .56 - h}l${w / 2 + 2} ${-10 * k}l${w / 2 + 2} ${10 * k}Z" fill="${tone('#22222e', '#8a8ca0')}"/>${Math.random() < .5 ? `<rect x="${x + w * .3}" y="${F * .56 - h + 6 * k}" width="${4 * k}" height="${4 * k}" fill="#ffd56a"/>` : ''}<rect x="${x + w * .7}" y="${F * .56 - h - 16 * k}" width="${4 * k}" height="${8 * k}" fill="${tone('#22222e', '#8a8ca0')}"/>`; }
      const sill = F * .7, wood = tone('#5a4030', '#c8a880');
      const plant = `<path d="M${W * .2 - 10 * k} ${sill}l${2 * k} ${-14 * k}h${16 * k}l${2 * k} ${14 * k}Z" fill="#b8603a"/>${[0, 1, 2, 3, 4].map(i => `<g class="u-sway" ${pivot(W * .2, sill - 14 * k, `--a:3deg;--d:${3 + i * .3}s`)}><path d="M${W * .2} ${sill - 14 * k}q${(i - 2) * 6 * k} ${-12 * k} ${(i - 2) * 10 * k} ${-24 * k}" stroke="${tone('#3f7a32', '#5c9a40')}" stroke-width="${3 * k}" fill="none" stroke-linecap="round"/></g>`).join('')}`;
      const yarn = `<circle cx="${W * .82}" cy="${sill - 7 * k}" r="${7 * k}" fill="#c2366a"/><path d="M${W * .82 - 6 * k} ${sill - 9 * k}c${4 * k} ${2 * k} ${8 * k} ${5 * k} ${11 * k} ${7 * k}M${W * .82 - 4 * k} ${sill - 13 * k}c${3 * k} ${3 * k} ${5 * k} ${7 * k} ${7 * k} ${11 * k}" stroke="#e86a9a" stroke-width="1.2" fill="none"/><path d="M${W * .82 + 6 * k} ${sill - 4 * k}q${10 * k} ${6 * k} ${16 * k} ${4 * k}" stroke="#c2366a" fill="none"/>`;
      return `${roofs}<rect x="0" y="${sill}" width="${W}" height="${F - sill}" fill="${wood}"/><rect x="0" y="${sill}" width="${W}" height="${3 * k}" fill="${tone('#6a5040', '#dcc0a0')}"/>${plant}${yarn}`;
    }, tone('#3a2a20', '#d8c0a0'));
    sceneEl(over, 'u-abs cat-sit', PET.cat(tone('#0a0a0e', '#2a2a32')), `left:${W * .5 - 24 * k}px;bottom:${F * .3}px;width:${48 * k}px`);
  },

  // Companion: by the fire. Flames crackle in a stone hearth and a pet sleeps curled in its basket on the rug, breathing slowly,
  // while little hearts and paw prints float up in the warm glow.
  hearth(box) {
    sceneEl(box, 'u-fill', '', `background:radial-gradient(ellipse at 50% 100%,${tone('#ff8a3c33', '#ffb34744')},transparent 65%)`);
    sceneShapes(box, 8, 'rise', 'heart', ['#e2583f', '#ff8aa0'], [8, 12], p => p.style.setProperty('--o', .75));
    sceneShapes(box, 8, 'rise', 'paw', ['#c9a37a', '#e8c8a0'], [8, 12], p => p.style.setProperty('--o', .7));
    const {over, W, F, k} = sceneFoot(box, 'f-hearth', (W, F, k) => {
      const hx = W * .3, top = F * .22, stone = tone('#4a4040', '#b8aa9a');
      let bricks = ''; for (let y = top; y < F * .8; y += 9 * k) for (let x = hx - 46 * k + ((y / (9 * k)) % 2) * 6 * k; x < hx + 40 * k; x += 13 * k) bricks += `<rect x="${x}" y="${y}" width="${12 * k}" height="${8 * k}" fill="${stone}"/>`;
      const fire = [0, 1, 2].map(i => `<path class="u-flame" style="--d:${(.4 + i * .12).toFixed(2)}s" d="${flameD(hx + (i - 1) * 9 * k, F * .78, 14 * k, (28 - Math.abs(i - 1) * 8) * k)}" fill="${['#ff6a1f', '#ffd36b', '#ff6a1f'][i]}"/>`).join('');
      const bx = W * .72, by = F * .86;
      const basket = `<ellipse cx="${bx}" cy="${by}" rx="${40 * k}" ry="${10 * k}" fill="${tone('#8a2a2a', '#c86a5a')}"/><path d="M${bx - 30 * k} ${by - 6 * k}q${30 * k} ${16 * k} ${60 * k} 0v${8 * k}q${-30 * k} ${12 * k} ${-60 * k} 0Z" fill="${tone('#8a6a40', '#c8a070')}"/>` +
        `<g class="sleeper"><ellipse cx="${bx}" cy="${by - 10 * k}" rx="${22 * k}" ry="${10 * k}" fill="${tone('#c9925a', '#d8a070')}"/><circle cx="${bx + 16 * k}" cy="${by - 12 * k}" r="${7 * k}" fill="${tone('#c9925a', '#d8a070')}"/><path d="M${bx + 13 * k} ${by - 12 * k}q${2 * k} ${2 * k} ${4 * k} 0" stroke="#3a2a1a" fill="none"/><path d="M${bx - 20 * k} ${by - 8 * k}q${-6 * k} ${-6 * k} ${2 * k} ${-12 * k}" stroke="${tone('#c9925a', '#d8a070')}" stroke-width="${4 * k}" fill="none" stroke-linecap="round"/></g>`;
      return `<rect x="0" y="${F * .8}" width="${W}" height="${F * .2}" fill="${tone('#3a2a22', '#a8846a')}"/>${bricks}<path d="M${hx - 26 * k} ${F * .8}V${F * .52}a${26 * k} ${22 * k} 0 0 1 ${52 * k} 0V${F * .8}Z" fill="#120a08"/>${fire}<rect x="${hx - 52 * k}" y="${top - 6 * k}" width="${98 * k}" height="${7 * k}" fill="${tone('#5a4a40', '#c8b8a4')}"/>` +
        `<ellipse cx="${bx}" cy="${F * .93}" rx="${60 * k}" ry="${8 * k}" fill="${tone('#5a2a3a', '#d89aa8')}"/>${basket}`;
    }, tone('#3a2a22', '#e0c8b0'));
    sceneEvery(box, [2500, 4000], () => { const z = sceneEl(over, 'u-abs zzz', 'z', `left:${W * .72 + 20}px;bottom:${F * .3}px`); return z.animate([{transform: 'translate(0,0) scale(.6)', opacity: 0}, {opacity: 1, offset: .3}, {transform: 'translate(14px,-30px) scale(1.2)', opacity: 0}], {duration: 2400}).finished.then(() => z.remove()); });
  },

  // Bird: a branch in the treetops. A robin perches by its nest, hops along the branch, tilts its head and sings, notes rising;
  // leaves stir, and flocks pass across the sky.
  branch(box) {
    sceneSky(box, tone('#16202c', '#d4ecf8'), tone('#1c283466', '#e6f4fa66'));
    for (let i = 0; i < 4; i++) sceneEl(box, 'u-cloud', '', `top:${sceneRand(4, 40).toFixed(0)}%;--d:${sceneRand(50, 80).toFixed(0)}s;--dl:${-sceneRand(0, 60).toFixed(0)}s;--c:${tone('#3a4656', '#ffffff')}`);
    sceneEvery(box, [5000, 9000], () => sceneCross(box, `<svg viewBox="0 0 70 24">${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${i * 13} ${Math.abs(i - 2) * 5})">${SHAPES.bird}</g>`).join('')}</svg>`, {y: sceneRand(innerHeight * .05, innerHeight * .3), w: 70, dur: 11000, cls: 'u-flapper flock'}));
    const {over, W, F, k} = sceneFoot(box, 'f-branch', (W, F, k) => {
      const bark = tone('#4a3426', '#7a5a40'), y0 = F * .62;
      let leaves = ''; for (let i = 0; i < 22; i++) { const x = sceneRand(0, W * .95), y = y0 + sceneRand(-30, 10) * k - x * .05; leaves += `<g class="u-sway" ${pivot(x, y, `--a:${sceneRand(4, 9).toFixed(0)}deg;--d:${sceneRand(2, 4).toFixed(1)}s`)}><path d="M${x} ${y}c${4 * k} ${-6 * k} ${12 * k} ${-6 * k} ${14 * k} 0c${-4 * k} ${6 * k} ${-10 * k} ${6 * k} ${-14 * k} 0Z" fill="${scenePick([tone('#3f7a32', '#5c9a40'), tone('#4a8a3a', '#7ab858')])}"/></g>`; }
      const nx = W * .2, ny = y0 - 2 * k;
      const nest = `<ellipse cx="${nx}" cy="${ny}" rx="${16 * k}" ry="${7 * k}" fill="${tone('#5a4030', '#9a7a5a')}"/><ellipse cx="${nx - 4 * k}" cy="${ny - 4 * k}" rx="${3 * k}" ry="${2.4 * k}" fill="#9ad8ff"/><ellipse cx="${nx + 3 * k}" cy="${ny - 4 * k}" rx="${3 * k}" ry="${2.4 * k}" fill="#9ad8ff"/><path d="M${nx - 16 * k} ${ny}q${16 * k} ${8 * k} ${32 * k} 0" stroke="${tone('#3a2a1a', '#7a5a3a')}" fill="none"/>`;
      return `<path d="M-10 ${y0 + 10 * k}C${W * .3} ${y0} ${W * .6} ${y0 - 14 * k} ${W + 10} ${y0 - 30 * k}" stroke="${bark}" stroke-width="${9 * k}" fill="none" stroke-linecap="round"/><path d="M${W * .45} ${y0 - 4 * k}q${20 * k} ${-20 * k} ${46 * k} ${-26 * k}" stroke="${bark}" stroke-width="${4 * k}" fill="none" stroke-linecap="round"/>${nest}${leaves}`;
    }, tone('#1c2834', '#c8e0ec'));
    const y0 = F * .62, bird = sceneEl(over, 'u-abs perched', PET.bird('#e86a2a'), `left:${W * .5}px;bottom:${F - y0 + 14 * k}px;width:${30 * k}px`);
    sceneEvery(box, [2500, 5000], async () => {
      if (Math.random() < .5) { const to = sceneRand(W * .3, W * .7); const dy = (to - W * .5) * .05; await bird.animate([{transform: bird.style.transform || 'translate(0,0)'}, {transform: `translate(${(to - W * .5) / 2}px, -12px)`, offset: .5}, {transform: `translate(${to - W * .5}px, ${-dy}px)`}], {duration: 500, fill: 'forwards', easing: 'ease-in-out'}).finished; bird.style.transform = `translate(${to - W * .5}px, ${-dy}px)`; bird.getAnimations().forEach(a => a.cancel()); }
      const r = bird.getBoundingClientRect();
      for (let i = 0; i < 3; i++) { const n = sceneEl(over, 'u-abs song-note small', sceneSvg(SHAPES.note), `left:${r.right - 6}px;bottom:${innerHeight - r.top}px`); n.animate([{transform: 'translate(0,0) scale(.6)', opacity: 0}, {opacity: 1, offset: .2}, {transform: `translate(${sceneRand(-10, 30)}px,${-sceneRand(40, 80)}px) scale(1)`, opacity: 0}], {duration: 2000, delay: i * 300}).finished.then(() => n.remove()); }
    });
  },

  // Guinea Pig: the hutch. A guinea pig potters in the hay beside its little wooden house, with a carrot and lettuce to hand, and
  // every so often leaps straight up in delight, popcorning, as popcorn bounces up behind it.
  hutch(box) {
    sceneEl(box, 'u-fill', '', `background:linear-gradient(transparent 50%,${tone('#3a2a1a55', '#f0dca866')})`);
    scenePieces(box, 12, 'fall', p => { p.classList.add('u-shape'); p.style.color = scenePick(['#d8c070', '#c0a850']); p.innerHTML = sceneSvg('<path d="M3 20 21 5" stroke="currentColor" stroke-width="1.6"/>'); }, [9, 14]);
    const {over, W, F, k} = sceneFoot(box, 'f-hutch', (W, F, k) => {
      let hay = ''; for (let i = 0; i < 80; i++) { const x = sceneRand(0, W), y = F * sceneRand(.66, 1), a = sceneRand(-.6, .6), l = sceneRand(8, 18) * k; hay += `<path d="M${x} ${y}l${Math.cos(a) * l} ${Math.sin(a) * l}" stroke="${scenePick(['#d8c070', '#c0a850', '#e8d890'])}" stroke-width="1.2"/>`; }
      const hx = W * .76, hy = F * .7;
      const house = `<path d="M${hx - 26 * k} ${hy}V${hy - 26 * k}L${hx} ${hy - 44 * k}L${hx + 26 * k} ${hy - 26 * k}V${hy}Z" fill="${tone('#8a6040', '#c8955a')}"/><path d="M${hx - 30 * k} ${hy - 24 * k}L${hx} ${hy - 48 * k}L${hx + 30 * k} ${hy - 24 * k}" stroke="${tone('#5a3a22', '#8a5a34')}" stroke-width="${4 * k}" fill="none"/><path d="M${hx - 10 * k} ${hy}v${-12 * k}a${10 * k} ${10 * k} 0 0 1 ${20 * k} 0v${12 * k}Z" fill="#1a1008"/>`;
      const carrot = `<path d="M${W * .14} ${F * .78}l${26 * k} ${-6 * k}c${3 * k} 0 ${3 * k} ${4 * k} 0 ${5 * k}Z" fill="#f08a2a"/><path d="M${W * .14 + 27 * k} ${F * .78 - 6 * k}l${7 * k} ${-6 * k}M${W * .14 + 27 * k} ${F * .78 - 5 * k}l${8 * k} ${-1 * k}" stroke="#5c9a40" stroke-width="2"/>`;
      const lettuce = `<path d="M${W * .32} ${F * .8}c${-6 * k} ${-14 * k} ${8 * k} ${-18 * k} ${12 * k} ${-6 * k}c${4 * k} ${-10 * k} ${16 * k} ${-4 * k} ${10 * k} ${6 * k}Z" fill="#8cc152"/>`;
      return `<rect x="0" y="${F * .66}" width="${W}" height="${F * .34}" fill="${tone('#5a4a2a', '#e0c880')}"/>${house}${carrot}${lettuce}${hay}`;
    }, tone('#5a4a2a', '#ecd8a0'));
    const pig = sceneEl(over, 'u-abs piggy', PET.pig(tone('#c88a5a', '#d89a6a')), `left:${W * .46}px;bottom:${F * .22}px;width:${50 * k}px`);
    sceneEvery(box, [2200, 4500], async () => {
      await pig.animate([{transform: 'translateY(0) rotate(0)'}, {transform: 'translateY(-28px) rotate(-8deg)', offset: .45, easing: 'ease-out'}, {transform: 'translateY(0) rotate(4deg)', easing: 'ease-in'}], {duration: 560}).finished;
      for (let i = 0; i < 3; i++) { const p = sceneEl(over, 'u-abs popcorn-kernel', '<svg viewBox="0 0 24 24"><circle cx="9" cy="11" r="5"/><circle cx="15" cy="10" r="5"/><circle cx="12" cy="15" r="5"/></svg>', `left:${sceneRand(W * .1, W * .9)}px;bottom:${F * .3}px`); p.animate([{transform: 'translate(0,0)', opacity: 1, easing: 'cubic-bezier(.2,.7,.4,1)'}, {transform: `translate(${sceneRand(-20, 20)}px,${-sceneRand(50, 110)}px) rotate(180deg)`, offset: .5, easing: 'cubic-bezier(.5,0,.8,.5)'}, {transform: `translate(${sceneRand(-30, 30)}px,0) rotate(360deg)`, opacity: 0}], {duration: 1400}).finished.then(() => p.remove()); }
    });
  },

  // Rat: the cellar. Candlelight flickers on barrels and a cheese wheel with a wedge cut out, cobwebs hang in the corners, dust
  // floats in the dark, and every so often a mischief of rats scurries across the floor.
  cellar(box) {
    sceneEl(box, 'u-fill', '', `background:radial-gradient(ellipse at 30% 100%,${tone('#ffb34722', '#ffd56a33')},transparent 60%)`);
    sceneWander(box, 16, ['#e8dcc8'], {size: [1.5, 2.5], reach: 30});
    for (const right of [false, true]) sceneEl(box, 'u-abs cobweb', `<svg viewBox="0 0 80 80"><g stroke="${tone('#c8c0b8', '#8a8078')}" stroke-width=".6" fill="none" opacity=".55"><path d="M0 0L80 30M0 0L60 60M0 0L30 80"/><path d="M0 16q12 2 14-14M0 32q24 4 28-28M0 50q38 6 44-44M0 68q50 6 58-58"/></g></svg>`, `${right ? 'right:0;scale:-1 1' : 'left:0'};top:0;width:90px`);
    const {over, W, F, k} = sceneFoot(box, 'f-cellar', (W, F, k) => {
      let floor = ''; for (let y = F * .72; y < F; y += 8 * k) for (let x = ((y / (8 * k)) % 2) * 10 * k; x < W; x += 20 * k) floor += `<rect x="${x}" y="${y}" width="${19 * k}" height="${7 * k}" fill="${tone('#2a2420', '#8a7e70')}"/>`;
      const barrel = (x, s) => { const b = F * .72, h = 46 * s, w = 15 * s; return `<path d="M${x - w * .8} ${b}C${x - w * 1.12} ${b - h * .35} ${x - w * 1.12} ${b - h * .65} ${x - w * .8} ${b - h}H${x + w * .8}C${x + w * 1.12} ${b - h * .65} ${x + w * 1.12} ${b - h * .35} ${x + w * .8} ${b}Z" fill="${tone('#5a3a22', '#8a6040')}"/>${[.25, .5, .75].map(f => `<path d="M${x - w * .5 + f * w} ${b}V${b - h}" stroke="${tone('#4a2e1a', '#7a5034')}" stroke-width="${1.2 * s}"/>`).join('')}<path d="M${x - w * .98} ${b - h * .22}h${w * 1.96}M${x - w * .98} ${b - h * .78}h${w * 1.96}" stroke="${tone('#3a3a3e', '#5a5a60')}" stroke-width="${2.6 * s}"/><ellipse cx="${x}" cy="${b - h}" rx="${w * .8}" ry="${3 * s}" fill="${tone('#6a4a30', '#a07850')}"/>`; };
      const cx = W * .55, cy = F * .72;
      const cheese = `<path d="M${cx - 26 * k} ${cy}v${-14 * k}a${26 * k} ${8 * k} 0 0 1 ${52 * k} 0v${14 * k}a${26 * k} ${8 * k} 0 0 1 ${-52 * k} 0Z" fill="#e8b830"/><ellipse cx="${cx}" cy="${cy - 14 * k}" rx="${26 * k}" ry="${8 * k}" fill="#f2c94c"/><path d="M${cx} ${cy - 14 * k}L${cx + 24 * k} ${cy - 17 * k}V${cy - 3 * k}L${cx} ${cy}Z" fill="#c9962b"/><circle cx="${cx - 12 * k}" cy="${cy - 6 * k}" r="${2 * k}" fill="#c9962b"/><circle cx="${cx - 4 * k}" cy="${cy - 2 * k}" r="${1.4 * k}" fill="#c9962b"/>`;
      const candle = `<rect x="${W * .22 - 3 * k}" y="${F * .72 - 70 * k}" width="${6 * k}" height="${12 * k}" fill="#e8dcc8"/><ellipse cx="${W * .22}" cy="${F * .72 - 76 * k}" rx="${16 * k}" ry="${18 * k}" fill="url(#cellarGlow)"/><path class="u-flame" style="--d:.45s" d="${flameD(W * .22, F * .72 - 70 * k, 5 * k, 11 * k)}" fill="#ffb347"/>`;
      return `<defs><radialGradient id="cellarGlow"><stop offset="0" stop-color="#ffd36b" stop-opacity=".5"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient></defs><rect x="0" y="${F * .72}" width="${W}" height="${F * .28}" fill="${tone('#1e1a16', '#6a6054')}"/>${floor}${barrel(W * .14, k)}${barrel(W * .27, .8 * k)}${barrel(W * .88, 1.1 * k)}${candle}${cheese}`;
    }, tone('#1e1a16', '#a89c8c'));
    sceneEvery(box, [3000, 6000], async () => {
      const fromLeft = Math.random() < .5, n = Math.floor(sceneRand(2, 5));
      await Promise.all(Array.from({length: n}, (_, i) => sceneWait(i * 260).then(() => sceneCross(over, `<div class="scurry">${PET.rat(tone('#6a5e58', '#5a504a'))}</div>`, {y: innerHeight - F * .2 - sceneRand(0, 8), w: 54 * k, dur: 3200, fromLeft}))));
    });
  },

  // Mouse: the mouse hole. Warm light glows inside a little arched hole in the skirting board; a mouse peeps out, darts across the
  // floorboards to a crumb of cheese, and scampers home with it.
  mousehole(box) {
    sceneEl(box, 'u-fill wallpaper', '');
    sceneWander(box, 12, ['#fff6dc'], {size: [1.5, 2.5], reach: 30});
    const hx = sceneWidth() * .74;
    const {over, W, F, k} = sceneFoot(box, 'f-mousehole', (W, F, k) => {
      const skirt = F * .5, wood = tone('#5a4030', '#c8a880');
      let boards = ''; for (let y = F * .74; y < F; y += 8 * k) boards += `<path d="M0 ${y}H${W}" stroke="${tone('#3a2a1e', '#a8885e')}" stroke-width="1"/>`;
      return `<rect x="0" y="${skirt}" width="${W}" height="${F * .24}" fill="${tone('#6a5e54', '#fffaf0')}"/><rect x="0" y="${skirt}" width="${W}" height="${4 * k}" fill="${tone('#7e7064', '#e8dcc8')}"/>` +
        `<path d="M${hx - 14 * k} ${F * .74}v${-14 * k}a${14 * k} ${14 * k} 0 0 1 ${28 * k} 0v${14 * k}Z" fill="#1a0e08"/><ellipse cx="${hx}" cy="${F * .7}" rx="${10 * k}" ry="${8 * k}" fill="#ffb347" opacity=".45" class="u-pulse" style="--d:2s"/>` +
        `<rect x="0" y="${F * .74}" width="${W}" height="${F * .26}" fill="${wood}"/>${boards}<path d="M${W * .24} ${F * .86}l${8 * k} ${-5 * k}v${6 * k}Z" fill="#f2c94c"/>`;
    }, tone('#5a4030', '#e0c8a8'));
    const mouse = sceneEl(over, 'u-abs scurry', PET.mouse(tone('#c8bab0', '#9a8c82')), `left:${hx - 14 * k}px;bottom:${F * .25}px;width:${44 * k}px;opacity:0`), face = right => mouse.firstElementChild.style.scale = right ? '1 1' : '-1 1';
    sceneEvery(box, [3500, 7000], async () => {
      const go = -(hx - W * .26);
      mouse.style.opacity = 1; face(false);
      await mouse.animate([{transform: 'translateX(0)', opacity: 0}, {transform: 'translateX(-4px)', opacity: 1, offset: .15}, {transform: 'translateX(-4px)', offset: .3}, {transform: `translateX(${go}px)`}], {duration: 2000, easing: 'ease-in-out', fill: 'forwards'}).finished;
      await sceneWait(700);
      face(true);
      await mouse.animate([{transform: `translateX(${go}px)`}, {transform: 'translateX(0)', offset: .9}, {transform: 'translateX(0)', opacity: 0}], {duration: 1400, easing: 'ease-in', fill: 'forwards'}).finished;
      mouse.style.opacity = 0; mouse.getAnimations().forEach(a => a.cancel());
    });
  },

  // Bunny: a meadow at sunrise. A bunny hops out across the grass, stops to twitch its ears by the carrot patch and hops on;
  // clover nods, butterflies wander and dandelion seeds float by.
  burrow(box) {
    sceneSky(box, tone('#1e1a2a', '#f8dcc8'), tone('#26203466', '#fae8dc66'));
    sceneShapes(box, 10, 'fall', '<path d="M12 23V11M12 11 6 5M12 11l6-6M12 11V3M12 11 4 10M12 11l8-1" stroke="currentColor" stroke-width="1.1" fill="none"/>', [tone('#e8e0d0', '#a89a88')], [12, 18], p => p.style.setProperty('--drift', sceneRand(10, 40) + 'vw'));
    sceneEvery(box, [4000, 8000], () => sceneCross(box, `<svg viewBox="0 0 24 20" class="u-wings"><path d="M12 10C8 2 1 1 2 7s7 5 10 3ZM12 11c-3 4-7 8-8 5s4-6 8-5ZM12 10C16 2 23 1 22 7s-7 5-10 3ZM12 11c3 4 7 8 8 5s-4-6-8-5Z" fill="${scenePick(['#ff9ac8', '#9ad8ff', '#ffe08a'])}"/></svg>`, {y: sceneRand(innerHeight * .2, innerHeight * .6), w: 18, dur: 10000, dy: sceneRand(-60, 60)}));
    const {over, W, F, k} = sceneFoot(box, 'f-burrow', (W, F, k) => {
      let carrots = ''; for (let i = 0; i < 6; i++) { const x = W * .55 + i * 14 * k, y = F * .74; carrots += `<path d="M${x} ${y}v${-8 * k}" stroke="#5c9a40" stroke-width="2"/><path d="M${x} ${y - 8 * k}l${-4 * k} ${-6 * k}M${x} ${y - 8 * k}l${4 * k} ${-6 * k}" stroke="#5c9a40" stroke-width="1.6"/><path d="M${x - 2.5 * k} ${y}h${5 * k}l${-2.5 * k} ${4 * k}Z" fill="#f08a2a"/>`; }
      let clover = ''; for (let i = 0; i < 24; i++) { const x = sceneRand(0, W), y = F * sceneRand(.78, .98); clover += `<g class="u-sway" ${pivot(x, y, '--a:6deg;--d:3s')} fill="${tone('#3f7a32', '#4f8a3a')}">${[0, 120, 240].map(a => `<circle r="${2.2 * k}" cx="${x}" cy="${y - 2.4 * k}" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g>`; }
      return `<path d="${sceneHills(W, F * .66, 10 * k, 3, F)}" fill="${tone('#22301f', '#9ccc84')}"/><ellipse cx="${W * .16}" cy="${F * .74}" rx="${18 * k}" ry="${8 * k}" fill="#1a1008"/><path d="M${W * .16 - 22 * k} ${F * .74}q${22 * k} ${-14 * k} ${44 * k} 0" fill="${tone('#3a2a1e', '#a8845a')}"/>${carrots}${clover}`;
    }, tone('#22301f', '#bcdca8'));
    const bunny = sceneEl(over, 'u-abs hopper', PET.bunny(tone('#e8e0d8', '#c8b8a8')), `left:0;bottom:${F * .22}px;width:${34 * k}px;opacity:0`);
    if (sceneStill()) { bunny.style.transform = `translateX(${W * .4}px)`; bunny.style.opacity = 1; return; }
    sceneEvery(box, [1500, 3500], async () => {
      const W2 = sceneWidth(); let x = W2 * .16;
      await bunny.animate([{transform: `translate(${x}px, 10px)`, opacity: 0}, {transform: `translate(${x}px, 0)`, opacity: 1}], {duration: 500, fill: 'forwards'}).finished;
      bunny.style.opacity = 1;
      for (const stop of [W2 * .36, W2 * .5]) { await bunny.animate(Array.from({length: 5}, (_, i) => ({transform: `translate(${x + (stop - x) * i / 4}px, ${i % 2 ? -18 : 0}px)`})), {duration: 1100, easing: 'linear', fill: 'forwards'}).finished; x = stop; await sceneWait(sceneRand(900, 1800)); }
      await bunny.animate(Array.from({length: 7}, (_, i) => ({transform: `translate(${x + (W2 + 40 - x) * i / 6}px, ${i % 2 ? -18 : 0}px)`})), {duration: 1600, fill: 'forwards'}).finished;
      bunny.getAnimations().forEach(a => a.cancel()); bunny.style.opacity = 0;
    });
  },

  // Lizard: a sunbaked rock. A huge sun shimmers over the desert; on a flat rock a lizard basks, every so often doing its little
  // push-ups and flicking its tongue, among cacti and pebbles.
  sunrock(box) {
    sceneSky(box, tone('#2a1a14', '#fbe4b8'), tone('#3a221866', '#fdf0d466'));
    sceneEl(box, 'u-abs u-pulse sunball', '', `right:-14%;top:-8%;--d:3s;--lo:.7`);
    const {over, W, F, k} = sceneFoot(box, 'f-sunrock', (W, F, k) => {
      const cactus = (x, h) => `<path d="M${x} ${F * .8}V${F * .8 - h}" stroke="${tone('#2f5a2a', '#4f8a3a')}" stroke-width="${7 * k}" stroke-linecap="round"/><path d="M${x} ${F * .8 - h * .5}h${-8 * k}v${-12 * k}M${x} ${F * .8 - h * .65}h${8 * k}v${-10 * k}" stroke="${tone('#2f5a2a', '#4f8a3a')}" stroke-width="${5 * k}" fill="none" stroke-linecap="round"/>`;
      const rx = W * .52;
      return `<path d="${sceneHills(W, F * .7, 6 * k, 3, F)}" fill="${tone('#4a2e1e', '#e0a870')}"/>${cactus(W * .12, 40 * k)}${cactus(W * .9, 30 * k)}<path d="M${rx - 50 * k} ${F * .86}c${6 * k} ${-24 * k} ${86 * k} ${-28 * k} ${100 * k} 0Z" fill="${tone('#6a5a50', '#b8a090')}"/><path d="M${rx - 40 * k} ${F * .76}q${40 * k} ${-8 * k} ${80 * k} 0" stroke="${tone('#8a7a70', '#d0bca8')}" stroke-width="1.4" fill="none"/>`;
    }, tone('#4a2e1e', '#ecc496'));
    sceneEl(over, 'u-abs lizard', `<svg viewBox="0 0 70 24"><g class="pushup"><path d="M2 16C12 18 20 14 28 14h16c6 0 10-2 14-4l6 1-4 3c-4 3-10 5-16 5H28C18 19 10 20 2 16Z" fill="${tone('#6aa848', '#4f8a3a')}"/><circle cx="58" cy="11" r="1.2" fill="#111"/><path class="tongue" d="M64 13h6l2-1M70 13l2 1" stroke="#e2583f" stroke-width="1"/></g><path d="M30 18l-4 5M44 18l4 5M34 18l2 5M50 17l2 5" stroke="${tone('#5a9a3a', '#3f7a32')}" stroke-width="2"/></svg>`, `left:${W * .52 - 34 * k}px;bottom:${F * .3}px;width:${70 * k}px`);
  }
});
for (const [scene, key] of [['park', 'Dog'], ['windowsill', 'Cat'], ['hearth', 'Companion'], ['branch', 'Bird'], ['hutch', 'Guinea Pig'], ['cellar', 'Rat'], ['mousehole', 'Mouse'], ['burrow', 'Bunny'], ['sunrock', 'Lizard']]) if (catalog.Pet[key]) catalog.Pet[key].scene = scene;
