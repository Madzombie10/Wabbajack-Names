// Scenes for lands, cities, towns and the real-world countries, built with the toolkit in scenes3.js.

// A flag that ripples in the wind: bands of colour across it (or down it, with `upright`), its hoist at (x, y), w wide and h high,
// on a pole running down from its top. A taper narrows it towards the fly, for pennants. sceneWaveFlags sets every flag in a
// layer rippling.
function flagBand(x, y, w, h, u0, u1, v0, v1, amp, taper, phase) {
  const at = (u, v) => [x + u * w, y + h * .5 + (v - .5) * h * (1 - taper * u) + amp * u * Math.sin(u * 7 - phase)];
  const pts = [];
  for (let i = 0; i <= 8; i++) pts.push(at(u0 + (u1 - u0) * i / 8, v0));
  for (let i = 1; i <= 2; i++) pts.push(at(u1, v0 + (v1 - v0) * i / 2));
  for (let i = 7; i >= 0; i--) pts.push(at(u0 + (u1 - u0) * i / 8, v1));
  pts.push(at(u0, (v0 + v1) / 2));
  return 'M' + pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join('L') + 'Z';
}
function sceneFlagSvg(x, y, w, h, colours, {upright = false, taper = 0, pole = '#4a3a2a', poleLength = h * 2.4, amp = h * .16} = {}) {
  const n = colours.length;
  const bands = colours.map((c, i) => {
    const [u0, u1, v0, v1] = upright ? [i / n, (i + 1) / n, 0, 1] : [0, 1, i / n, (i + 1) / n];
    const args = [x, y, w, h, u0, u1, v0, v1, amp, taper];
    return `<path data-wave="${args.map(v => +v.toFixed(3)).join(',')}" fill="${c}" d="${flagBand(...args, 0)}"/>`;
  }).join('');
  return `<path d="M${x} ${y - 1}V${y + poleLength}" stroke="${pole}" stroke-width="${Math.max(1.2, h * .09).toFixed(1)}" stroke-linecap="round"/>` +
    `<circle cx="${x}" cy="${y - 1.5}" r="${Math.max(1.1, h * .08).toFixed(1)}" fill="#e8c26a"/>${bands}`;
}
function sceneWaveFlags(layer, period = 1500) {
  if (sceneStill()) return;
  layer.querySelectorAll('path[data-wave]').forEach(path => {
    const args = path.dataset.wave.split(',').map(Number), delay = -sceneRand(0, period);
    path.animate([0, 1, 2, 3, 4].map(i => ({d: `path("${flagBand(...args, i * Math.PI / 2)}")`})), {duration: period, iterations: Infinity, delay});
  });
}
// A castle: a curtain wall between two round-roofed towers, a keep behind with a lit window, a gate, and a flag on the keep.
function sceneCastle(x, base, s, wall, shade, roof, flag) {
  const merlons = (x0, x1, y, m = 3.4 * s) => { let d = ''; for (let xx = x0; xx <= x1 - m; xx += m * 2) d += `<rect x="${xx.toFixed(1)}" y="${(y - m).toFixed(1)}" width="${m.toFixed(1)}" height="${m.toFixed(1)}"/>`; return d; };
  const tower = (tx, tw, th) => `<rect x="${tx - tw / 2}" y="${base - th}" width="${tw}" height="${th}"/><path d="M${tx - tw * .66} ${base - th}L${tx} ${base - th - tw * 1.4}L${tx + tw * .66} ${base - th}Z" fill="${roof}"/>` +
    `<rect x="${tx - tw * .12}" y="${base - th * .7}" width="${tw * .24}" height="${tw * .5}" fill="${shade}"/>`;
  const ww = 64 * s, wh = 22 * s, kw = 24 * s, kh = 50 * s, tw = 13 * s, th = 38 * s;
  let g = `<g fill="${wall}"><rect x="${x - kw / 2}" y="${base - kh}" width="${kw}" height="${kh}"/>${merlons(x - kw / 2, x + kw / 2, base - kh)}` +
    `<rect x="${x - ww / 2}" y="${base - wh}" width="${ww}" height="${wh}"/>${merlons(x - ww / 2, x + ww / 2, base - wh)}${tower(x - ww / 2, tw, th)}${tower(x + ww / 2, tw, th)}</g>`;
  g += `<rect x="${x + kw * .12}" y="${base - kh}" width="${kw * .38}" height="${kh - wh}" fill="${shade}" opacity=".3"/>` +
    `<path d="M${x - 6 * s} ${base}v${-10 * s}a${6 * s} ${6 * s} 0 0 1 ${12 * s} 0v${10 * s}Z" fill="${shade}"/>` +
    `<rect class="u-pulse" style="--d:${sceneRand(2, 4).toFixed(1)}s;--lo:.55" x="${x - 1.6 * s}" y="${base - kh + 12 * s}" width="${3.2 * s}" height="${6 * s}" rx="${1.6 * s}" fill="#ffd56a"/>`;
  if (flag) g += sceneFlagSvg(x, base - kh - 24 * s, 15 * s, 9 * s, flag, {poleLength: 24 * s - 3.4 * s});
  return g;
}
// A building with rows of windows, some lit; `lit` is the share of windows alight.
function sceneBlock(x, base, w, h, body, lit, {roof = '', win = '#ffd56a', step = 7} = {}) {
  let g = `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${body}"/>${roof}`;
  for (let wy = base - h + step * .7; wy < base - step * .8; wy += step) for (let wx = x + 2.5; wx < x + w - 3.5; wx += 5.5)
    if (Math.random() < lit) g += `<rect x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="2.6" height="3.4" fill="${win}"${Math.random() < .15 ? ` class="u-pulse" style="--d:${sceneRand(2, 6).toFixed(1)}s;--lo:.1"` : ''}/>`;
  return g;
}
// A pine tree with a dusting of snow (or none), standing at (x, base).
function scenePine(x, base, h, green, snow) {
  let g = `<rect x="${x - h * .04}" y="${base - h * .16}" width="${h * .08}" height="${h * .16}" fill="#4a3426"/>`;
  for (let i = 0; i < 3; i++) {
    const top = base - h + i * h * .24, w = h * (.24 + i * .1), bot = top + h * .42;
    g += `<path d="M${x} ${top}L${x + w} ${bot}H${x - w}Z" fill="${green}"/>`;
    if (snow) g += `<path d="M${x} ${top}L${x + w * .45} ${top + h * .19}Q${x} ${top + h * .14} ${x - w * .45} ${top + h * .19}Z" fill="${snow}"/>`;
  }
  return g;
}
// Smoke from a chimney at (x, y) in a footer: puffs rising from that point on the layer above the page.
function sceneChimney(over, x, F, y, n = 3, colour = '#c8c8d0') {
  for (let i = 0; i < n; i++) sceneEl(over, 'u-smoke thin', '', `left:${x}px;bottom:${F - y}px;--c:${colour};--d:${sceneRand(5, 8).toFixed(1)}s;--dl:${-i * 2.2}s`);
}
// Something that bobs on water: an inline style that rocks and lifts it gently.
const sceneRock = (x, y, d = 3) => `class="rocker" style="--ox:${x.toFixed(1)}px;--oy:${y.toFixed(1)}px;--d:${d}s;--dl:${-sceneRand(0, d).toFixed(1)}s"`;

Object.assign(categoryScenes, {
  // Continent: an explorer's chart. Rhumb lines fan out from a compass rose across the parchment, and coastlines draw themselves in
  // ink, fill with colour and fade to be drawn again; a ship sails the dotted route between them, a sea serpent loops through the
  // waves, and along the bottom a brass compass needle swings on the desk beside the inkwell.
  chart(box) {
    const W = sceneWidth(), H = innerHeight, ink = tone('#c9a36a', '#8a6236'), paper = tone('#2a2116', '#f4e8cc'), still = sceneStill();
    sceneEl(box, 'u-fill', '', `background:linear-gradient(${tone('#261d13', '#efdfb8')},${tone('#1e170f99', '#f2e4c299')} 70%,transparent 92%)`);
    const blob = (x, y, r) => {
      const ph = Array.from({length: 4}, () => sceneRand(0, 6.28)), pts = [];
      for (let i = 0; i <= 44; i++) { const t = i / 44 * Math.PI * 2, rr = r * (1 + .24 * Math.sin(2 * t + ph[0]) + .14 * Math.sin(3 * t + ph[1]) + .08 * Math.sin(5 * t + ph[2]) + .05 * Math.sin(11 * t + ph[3])); pts.push([x + Math.cos(t) * rr * 1.3, y + Math.sin(t) * rr]); }
      return sceneSmooth(pts) + 'Z';
    };
    const rx = W * .78, ry = H * .14;
    let grid = ''; for (let i = 1; i < 6; i++) grid += `M${(W * i / 6).toFixed(0)} 0V${H}`; for (let i = 1; i < 10; i++) grid += `M0 ${(H * i / 10).toFixed(0)}H${W}`;
    let rhumb = ''; for (let a = 0; a < 16; a++) { const t = a * Math.PI / 8; rhumb += `M${rx} ${ry}L${(rx + Math.cos(t) * H * 1.3).toFixed(0)} ${(ry + Math.sin(t) * H * 1.3).toFixed(0)}`; }
    let rose = `<circle cx="${rx}" cy="${ry}" r="34" fill="${paper}" stroke="${ink}"/><circle cx="${rx}" cy="${ry}" r="29" fill="none" stroke="${ink}" stroke-width=".6" stroke-dasharray="2 3"/>`;
    for (const i of [1, 3, 5, 7, 0, 2, 4, 6]) {
      const a = i * Math.PI / 4 - Math.PI / 2, l = i % 2 ? 22 : 40, w = 5.5, tip = [rx + Math.cos(a) * l, ry + Math.sin(a) * l];
      const s1 = [rx + Math.cos(a + Math.PI / 2) * w, ry + Math.sin(a + Math.PI / 2) * w], s2 = [rx - Math.cos(a + Math.PI / 2) * w, ry - Math.sin(a + Math.PI / 2) * w];
      rose += `<path d="M${rx} ${ry}L${s1.map(v => v.toFixed(1))}L${tip.map(v => v.toFixed(1))}Z" fill="${ink}"/><path d="M${rx} ${ry}L${s2.map(v => v.toFixed(1))}L${tip.map(v => v.toFixed(1))}Z" fill="${paper}" stroke="${ink}" stroke-width=".6"/>`;
    }
    rose += `<path d="M${rx} ${ry - 50}l-4 7h8Z" fill="${ink}"/><circle cx="${rx}" cy="${ry}" r="3" fill="${ink}"/>`;
    const lands = [[W * .22, H * .2, 50], [W * .74, H * .46, 58], [W * .26, H * .58, 42], [W * .58, H * .27, 13], [W * .88, H * .7, 11], [W * .07, H * .38, 9], [W * .46, H * .72, 10]];
    const coasts = lands.map(([x, y, r], i) => {
      const d = blob(x, y, r);
      let hills = ''; if (r > 30) for (let m = 0; m < 5; m++) { const px = x + sceneRand(-r * .7, r * .7), py = y + sceneRand(-r * .4, r * .4); hills += `M${(px - 5).toFixed(1)} ${(py + 3).toFixed(1)}l5 -8 5 8`; }
      let trees = ''; if (r > 30) for (let m = 0; m < 4; m++) trees += `<circle cx="${(x + sceneRand(-r * .7, r * .7)).toFixed(1)}" cy="${(y + sceneRand(-r * .4, r * .5)).toFixed(1)}" r="2.2"/>`;
      return `<g class="landmass" style="--dl:${(-i * 2.4).toFixed(1)}s"><path class="ring" d="${d}" transform="translate(${x} ${y}) scale(1.16) translate(${-x} ${-y})"/><path class="coast" pathLength="1" d="${d}"/><path class="hills" d="${hills}"/><g class="trees">${trees}</g></g>`;
    }).join('');
    const route = `M${W * .34} ${H * .25}Q${W * .55} ${H * .36} ${W * .62} ${H * .42}T${W * .5} ${H * .62}Q${W * .4} ${H * .7} ${W * .36} ${H * .56}Q${W * .18} ${H * .4} ${W * .34} ${H * .25}Z`;
    const ship = `<g class="chart-ship"${still ? ` transform="translate(${W * .55} ${H * .355}) rotate(30)"` : ''}><path d="M-8 -3.5H5L9 0L5 3.5H-8Z" fill="${tone('#8a6a40', '#6a4a2a')}"/><path d="M-1 -10V10" stroke="${ink}" stroke-width="1.2"/><path d="M0 -9Q6 0 0 9Z" fill="${tone('#e8dcc0', '#fffaf0')}" stroke="${ink}" stroke-width=".5"/>` +
      (still ? '' : `<animateMotion dur="26s" repeatCount="indefinite" rotate="auto"><mpath href="#chartRoute"/></animateMotion>`) + '</g>';
    const sx = W * .6, sy = H * .82;
    const serpent = `<g class="serpent">${[0, 1, 2].map(i => `<path d="M${sx + i * 22} ${sy}a9 ${11 - i * 2} 0 0 1 18 0" fill="none" stroke="${tone('#4f8a6a', '#3f7a5a')}" stroke-width="${6 - i * 1.4}" stroke-linecap="round"/>`).join('')}` +
      `<path d="M${sx - 2} ${sy}q-2 -16 -12 -18q-8 0 -8 6l8 2" fill="none" stroke="${tone('#4f8a6a', '#3f7a5a')}" stroke-width="6" stroke-linecap="round"/><circle cx="${sx - 13}" cy="${sy - 16}" r="1.2" fill="#111"/>` +
      `<path d="M${sx - 30} ${sy + 2}q8 -4 16 0t16 0t16 0t16 0t16 0t16 0" fill="none" stroke="${ink}" stroke-width="1"/></g>`;
    sceneEl(box, 'u-fill chart-map', `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:100%"><g class="grid" stroke="${ink}"><path d="${grid}"/></g><g class="rhumb" stroke="${ink}"><path d="${rhumb}"/></g>` +
      `<g style="--ink:${ink};--land:${tone('#6a5430', '#d8bc7c')}">${coasts}</g><path id="chartRoute" class="route" d="${route}" stroke="${tone('#d06a4a', '#a83a2a')}"/>${ship}${serpent}${rose}</svg>`);
    sceneFoot(box, 'f-chart', (W, F, k) => {
      const wood = tone('#3a2618', '#9a6a40'), y0 = F * .56, cx = W * .74, cy = F * .78;
      let grain = ''; for (let i = 0; i < 6; i++) grain += `<path d="M0 ${y0 + 8 + i * 11}Q${W * .3} ${y0 + 4 + i * 11} ${W * .6} ${y0 + 9 + i * 11}T${W} ${y0 + 6 + i * 11}" stroke="${tone('#2e1e12', '#86582f')}" fill="none"/>`;
      const compass = `<ellipse cx="${cx}" cy="${cy + 3 * k}" rx="${30 * k}" ry="${14 * k}" fill="#0004"/><ellipse cx="${cx}" cy="${cy}" rx="${30 * k}" ry="${14 * k}" fill="#b8892e"/><ellipse cx="${cx}" cy="${cy - 1.5 * k}" rx="${25 * k}" ry="${11 * k}" fill="${tone('#e8dcc0', '#fffaf0')}"/>` +
        `<g transform="translate(${cx} ${cy - 1.5 * k}) scale(1 .44)"><path d="M0 -21V21M-21 0H21" stroke="${ink}" stroke-width=".8"/><g class="u-sway" style="--ox:0px;--oy:0px;--a:28deg;--d:2.6s"><path d="M0 -20L3.6 0H-3.6Z" fill="#c2362a"/><path d="M0 20L3.6 0H-3.6Z" fill="#3a3a44"/></g></g><circle cx="${cx}" cy="${cy - 1.5 * k}" r="${1.8 * k}" fill="#b8892e"/>`;
      const ix = W * .2, iy = F * .84;
      const inkwell = `<ellipse cx="${ix}" cy="${iy}" rx="${15 * k}" ry="${5 * k}" fill="#0005"/><path d="M${ix - 13 * k} ${iy}V${iy - 14 * k}Q${ix} ${iy - 20 * k} ${ix + 13 * k} ${iy - 14 * k}V${iy}Q${ix} ${iy + 4 * k} ${ix - 13 * k} ${iy}Z" fill="${tone('#1a2030', '#2a3a5a')}"/>` +
        `<rect x="${ix - 6 * k}" y="${iy - 22 * k}" width="${12 * k}" height="${6 * k}" fill="${tone('#2a2a36', '#3a4a6a')}"/><path d="M${ix - 10 * k} ${iy - 12 * k}q4 -3 8 -1" stroke="#ffffff55" fill="none"/>` +
        `<g class="u-sway" ${pivot(ix, iy - 20 * k, '--a:2deg;--d:4s')}><path d="M${ix} ${iy - 20 * k}L${ix - 30 * k} ${iy - 92 * k}" stroke="${tone('#d8ccb0', '#8a7a60')}" stroke-width="1.4"/>` +
        `<path d="M${ix - 8 * k} ${iy - 40 * k}C${ix - 30 * k} ${iy - 50 * k} ${ix - 40 * k} ${iy - 80 * k} ${ix - 31 * k} ${iy - 96 * k}C${ix - 20 * k} ${iy - 80 * k} ${ix - 6 * k} ${iy - 60 * k} ${ix - 8 * k} ${iy - 40 * k}Z" fill="${tone('#e8e0cc', '#fffaf0')}" stroke="${tone('#a89878', '#c8b898')}" stroke-width=".6"/></g>`;
      const dividers = `<path d="M${W * .44} ${F * .9}L${W * .5} ${F * .66}L${W * .58} ${F * .92}" stroke="#b8892e" stroke-width="${2 * k}" fill="none"/><circle cx="${W * .5}" cy="${F * .66}" r="${2.6 * k}" fill="#b8892e"/>`;
      const roll = `<rect x="${W * .3}" y="${y0 - 6 * k}" width="${W * .4}" height="${12 * k}" rx="${6 * k}" fill="${tone('#5a4a30', '#e8d6a8')}"/><ellipse cx="${W * .7}" cy="${y0}" rx="${3 * k}" ry="${6 * k}" fill="${tone('#3a2e1e', '#c8b080')}"/>`;
      return `<rect x="0" y="${y0}" width="${W}" height="${F - y0}" fill="${wood}"/>${grain}<rect x="0" y="${y0}" width="${W}" height="${3 * k}" fill="${tone('#4a321e', '#b07a48')}"/>${roll}${dividers}${inkwell}${compass}`;
    }, tone('#3a2618', '#9a6a40'));
  },

  // Country: rolling countryside under a big sky. Patchwork fields in every green and gold climb the hills between hedgerows, a
  // flag flies from the hilltop, sheep graze, the lane winds away, and now and then a hot-air balloon drifts over the clouds.
  countryside(box) {
    const H = innerHeight;
    sceneSky(box, tone('#101a26', '#bfe0f4'), tone('#16202c66', '#dcecf866'), 80);
    for (let i = 0; i < 4; i++) sceneEl(box, 'u-cloud', '', `top:${sceneRand(4, 40).toFixed(0)}%;--d:${sceneRand(60, 90).toFixed(0)}s;--dl:${-sceneRand(0, 70).toFixed(0)}s;--c:${tone('#3a4656', '#ffffff')}`);
    const balloon = () => { const [a, b] = scenePick([['#e2583f', '#ffd56a'], ['#3a7ad0', '#ffffff'], ['#8a4ac8', '#7ad0a0'], ['#e86a9a', '#ffe08a']]);
      return `<div class="balloon"><svg viewBox="0 0 40 60"><path d="M20 2C6 2 2 14 2 22C2 32 12 38 15 44H25C28 38 38 32 38 22C38 14 34 2 20 2Z" fill="${a}"/><path d="M20 2C13 2 11 14 11 22C11 32 15 38 17 44H23C25 38 29 32 29 22C29 14 27 2 20 2Z" fill="${b}"/>` +
        `<path d="M20 2V44" stroke="${a}" stroke-width="2"/><path d="M15 44L16 51M25 44L24 51" stroke="#5a4a3a" stroke-width=".8"/><rect x="15" y="51" width="10" height="7" rx="1" fill="#8a6040"/></svg></div>`; };
    sceneEvery(box, [1500, 12000], () => sceneCross(box, balloon(), {y: sceneRand(H * .06, H * .4), w: 40, dur: sceneRand(36000, 50000), flip: false, dy: sceneRand(-50, 30)}));
    sceneEvery(box, [6000, 12000], () => sceneCross(box, `<svg viewBox="0 0 70 24">${[0, 1, 2, 3].map(i => `<g transform="translate(${i * 14} ${Math.abs(i - 1.5) * 5})">${SHAPES.bird}</g>`).join('')}</svg>`, {y: sceneRand(H * .08, H * .3), w: 54, dur: 14000, cls: 'u-flapper flock'}));
    const flagSets = [['#5a2a8a', '#e8c26a', '#5a2a8a'], ['#8a1e3a', '#e8c26a', '#1e3a6a'], ['#1e7a7a', '#f4f0e0', '#c2362a'], ['#2a6a3a', '#e8c26a', '#2a6a3a']];
    const {over} = sceneFoot(box, 'f-countryside', (W, F, k) => {
      const fields = tone(['#26361c', '#2f421f', '#3a4622', '#2a3e26', '#433f22'], ['#8cc45c', '#a8d070', '#d8c870', '#78b050', '#c4d884']);
      const hedge = tone('#16220f', '#4a7a32'), haze = tone('#101a26', '#dcecf8');
      const hill = (id, y, amp, mist) => {
        const d = sceneHills(W, y, amp * k, 3, F), top = y - amp * k * 1.3;
        let quilt = '', x = -30; while (x < W + 30) { const w = sceneRand(36, 74) * k, sl = sceneRand(-24, 24) * k; quilt += `<path d="M${x.toFixed(1)} ${top}L${(x + w).toFixed(1)} ${top}L${(x + w + sl).toFixed(1)} ${F}L${(x + sl).toFixed(1)} ${F}Z" fill="${scenePick(fields)}" stroke="${hedge}" stroke-width="${1.6 * k}"/>`; x += w; }
        let rows = ''; for (let i = 1; i < 3; i++) { const yy = y + i * (F - y) / 3; rows += `<path d="M-10 ${yy}Q${W / 2} ${yy - 10 * k} ${W + 10} ${yy + 4 * k}" stroke="${hedge}" stroke-width="${1.8 * k}" fill="none"/>`; }
        let trees = ''; for (let i = 0; i < 7; i++) { const tx = sceneRand(0, W), ty = sceneRand(y, F * .96); trees += `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${(sceneRand(2.4, 4) * k).toFixed(1)}" fill="${hedge}"/>`; }
        return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${quilt}${rows}${trees}<rect width="${W}" height="${F}" fill="${haze}" opacity="${mist}"/></g>`;
      };
      const fx = W * .2, fy = F * .3 - 30 * k;
      const cottage = (x, y, s) => `<rect x="${x - 7 * s}" y="${y - 9 * s}" width="${14 * s}" height="${9 * s}" fill="${tone('#c8bca8', '#fffaf0')}"/><path d="M${x - 9 * s} ${y - 8 * s}L${x} ${y - 16 * s}L${x + 9 * s} ${y - 8 * s}Z" fill="${tone('#6a3a2a', '#b8603a')}"/><rect x="${x - 1.5 * s}" y="${y - 5 * s}" width="${3 * s}" height="${5 * s}" fill="${tone('#ffd56a', '#6a4a3a')}"/>`;
      let sheep = ''; for (let i = 0; i < 5; i++) { const x = W * sceneRand(.5, .95), y = F * sceneRand(.82, .95); sheep += `<g><ellipse cx="${x}" cy="${y}" rx="${5 * k}" ry="${3.4 * k}" fill="${tone('#d8d4cc', '#ffffff')}"/><g class="u-sway" ${pivot(x + 4 * k, y - 1 * k, `--a:14deg;--d:${sceneRand(1.4, 2.6).toFixed(1)}s`)}><ellipse cx="${x + 5.6 * k}" cy="${y + .5 * k}" rx="${2 * k}" ry="${1.6 * k}" fill="#2a2a2a"/></g><path d="M${x - 3 * k} ${y + 3 * k}v${2.4 * k}M${x + 3 * k} ${y + 3 * k}v${2.4 * k}" stroke="#2a2a2a"/></g>`; }
      const lane = `<path d="M${W * .38} ${F}C${W * .44} ${F * .9} ${W * .3} ${F * .82} ${W * .42} ${F * .74}S${W * .5} ${F * .62} ${W * .46} ${F * .54}" stroke="${tone('#5a4a34', '#e8d8b0')}" stroke-width="${5 * k}" fill="none" stroke-linecap="round"/>`;
      return `${hill('cs-back', F * .3, 14, .45)}${sceneFlagSvg(fx, fy, 26 * k, 16 * k, scenePick(flagSets), {upright: true, poleLength: 34 * k})}${hill('cs-mid', F * .52, 16, .2)}${cottage(W * .7, F * .56, k)}${cottage(W * .78, F * .58, .8 * k)}` +
        `${hill('cs-front', F * .74, 10, 0)}${lane}${sheep}`;
    }, tone('#1e2c18', '#9ccc70'));
    sceneWaveFlags(over);
  },

  // Dimension: a rift torn open in the sky. Rings of light spin round a dark core, spiral arms turn, shards of other worlds orbit
  // it and are drawn in, sparks crackle at its edge, and below, broken islands of rock float and shed pebbles into the void.
  rift(box) {
    const W = sceneWidth(), H = innerHeight, cx = W * .5, cy = H * .27, S = Math.min(W * .78, 320);
    sceneEl(box, 'u-fill', '', `background:radial-gradient(circle at 50% 27%,${tone('#3a1a5a', '#d4c4f4')},${tone('#140a26', '#ebe4f8')} 38%,transparent 78%)`);
    if (sceneDark()) scenePieces(box, 40, 'twinkle', p => { p.classList.add('star'); p.style.setProperty('--y', sceneRand(0, 75) + '%'); }, [2, 6]);
    const portal = sceneEl(box, 'u-abs rift-portal', '', `left:${cx - S / 2}px;top:${cy - S / 2}px;width:${S}px;height:${S}px`);
    sceneEl(portal, 'rift-glow');
    let arms = ''; for (let a = 0; a < 5; a++) { const pts = []; for (let r = 8; r <= 48; r += 2) { const t = a * Math.PI * 2 / 5 + r * .09; pts.push([Math.cos(t) * r, Math.sin(t) * r]); } arms += `<path d="${sceneSmooth(pts)}" stroke="${['#a06aff', '#5ae0ff', '#ff6ad8', '#c8b8ff', '#7a5aff'][a]}"/>`; }
    sceneEl(portal, 'rift-swirl', `<svg viewBox="-50 -50 100 100">${arms}</svg>`);
    for (const r of ['r1', 'r2', 'r3']) sceneEl(portal, 'rift-ring ' + r);
    sceneEl(portal, 'rift-core');
    const shard = () => `<svg viewBox="0 0 20 30"><path d="M10 0L18 12L12 30L3 16Z" fill="${scenePick(['#8a6aff', '#5ae0ff', '#ff6ad8', '#c8b8ff'])}"/><path d="M10 0L12 30L3 16Z" fill="#fff" opacity=".3"/></svg>`;
    for (let i = 0; i < 12; i++) {
      const w = sceneRand(7, 16);
      sceneEl(box, 'u-abs rift-shard', shard(), `left:${cx - w / 2}px;top:${cy - w * .75}px;width:${w}px;--start:${sceneRand(0, 360).toFixed(0)}deg;--rx:${sceneRand(S * .5, S * .9).toFixed(0)}px;--od:${sceneRand(24, 48).toFixed(0)}s;--sd:${sceneRand(4, 9).toFixed(1)}s;--dl:${-sceneRand(0, 40).toFixed(0)}s`);
    }
    sceneEvery(box, [900, 2200], () => {
      const el = sceneEl(box, 'u-abs rift-shard pulled', shard(), `left:${cx - 6}px;top:${cy - 9}px;width:12px`), a = sceneRand(0, 360);
      return el.animate([{transform: `rotate(${a}deg) translateX(${S * .95}px) scale(1)`, opacity: 0}, {opacity: 1, offset: .2}, {transform: `rotate(${a + 220}deg) translateX(${S * .1}px) scale(.15)`, opacity: 0}],
        {duration: sceneRand(3500, 5000), easing: 'cubic-bezier(.5,0,.9,.6)'}).finished.then(() => el.remove(), () => el.remove());
    });
    sceneEvery(box, [1400, 3200], () => {
      const a = sceneRand(0, Math.PI * 2); let r = S * .34, d = `M${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
      for (let i = 0; i < 6; i++) { r += sceneRand(6, 14); const t = a + sceneRand(-.12, .12); d += `L${(cx + Math.cos(t) * r).toFixed(1)} ${(cy + Math.sin(t) * r).toFixed(1)}`; }
      const bolt = sceneEl(box, 'u-fill rift-bolt', `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%"><path d="${d}"/></svg>`);
      return bolt.animate([{opacity: 0}, {opacity: 1, offset: .1}, {opacity: .2, offset: .3}, {opacity: 1, offset: .45}, {opacity: 0}], {duration: 450}).finished.then(() => bolt.remove(), () => bolt.remove());
    });
    const {over, F} = sceneFoot(box, 'f-rift', (W, F, k) => {
      const rock = tone('#2a2238', '#8a80a0'), edge = tone('#3a3050', '#a8a0c0'), glow = '#b07aff';
      let ground = `<path d="M0 ${F * .72}L${W * .2} ${F * .68}L${W * .34} ${F * .76}L${W * .42} ${F * .7}L${W * .46} ${F}H0Z" fill="${rock}"/><path d="M${W * .56} ${F}L${W * .6} ${F * .72}L${W * .78} ${F * .66}L${W} ${F * .72}V${F}Z" fill="${rock}"/>`;
      ground += `<path class="u-pulse" style="--d:2s;--lo:.3" d="M${W * .1} ${F * .8}l${10 * k} ${8 * k} ${-4 * k} ${8 * k} ${12 * k} ${6 * k}M${W * .8} ${F * .76}l${-8 * k} ${10 * k} ${6 * k} ${8 * k}M${W * .28} ${F * .9}l${14 * k} ${-6 * k}" stroke="${glow}" stroke-width="${1.6 * k}" fill="none"/>`;
      return ground;
    }, tone('#1a1428', '#c8c0dc'));
    const island = (x, bottom, w, d) => {
      const crystals = [0, 1, 2].map(i => `<path d="M${10 + i * 11} 7l${2 + i % 2} -${8 + i * 3} ${3} ${8 + i * 3}Z" fill="${['#8a6aff', '#5ae0ff', '#ff6ad8'][i]}"/>`).join('');
      const el = sceneEl(over, 'u-abs u-bob rift-isle', `<svg viewBox="0 -14 44 62"><path d="M0 8Q20 3 44 7L40 14L34 24L28 38L22 48L16 32L8 22Z" fill="${tone('#2a2238', '#8a80a0')}"/><path d="M0 8Q20 3 44 7L42 11Q22 9 1 11Z" fill="${tone('#4a6a4a', '#7ab07a')}"/>${crystals}</svg>` +
        '<i></i><i></i>', `left:${x}px;bottom:${bottom}px;width:${w}px;--d:${d}s;--by:-7px`);
      return el;
    };
    island(W * .06, F * .55, 40 * (F / 160), 3.2); island(W * .44, F * .3, 34 * (F / 160), 2.6); island(W * .8, F * .62, 46 * (F / 160), 3.8);
  },

  // Realm: kingdoms across a wide land at dawn. Castles stand on their hills, near and far, banners flying from their keeps, a road
  // winds between them, birds cross the sky and now and then a carriage rattles along the road.
  kingdoms(box) {
    const H = innerHeight;
    sceneSky(box, tone('#1a1426', '#ffe0c0'), tone('#221a3066', '#fff0dc66'), 80);
    sceneEl(box, 'u-abs u-pulse sunball', '', 'right:-18%;top:-10%;--d:5s;--lo:.6');
    for (let i = 0; i < 4; i++) sceneEl(box, 'u-cloud', '', `top:${sceneRand(6, 44).toFixed(0)}%;--d:${sceneRand(60, 90).toFixed(0)}s;--dl:${-sceneRand(0, 70).toFixed(0)}s;--c:${tone('#3a3456', '#fff4e8')}`);
    sceneEvery(box, [5000, 10000], () => sceneCross(box, `<svg viewBox="0 0 70 24">${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${i * 13} ${Math.abs(i - 2) * 5})">${SHAPES.bird}</g>`).join('')}</svg>`, {y: sceneRand(H * .06, H * .3), w: 60, dur: 13000, cls: 'u-flapper flock'}));
    const {over, W, F, k} = sceneFoot(box, 'f-kingdoms', (W, F, k) => {
      const far = tone('#2c2a44', '#c4bcd8'), farShade = tone('#24223a', '#b0a8c8');
      const peaks = scenePeaks(W, F * .44, [[W * .08, 44 * k], [W * .3, 62 * k], [W * .56, 48 * k], [W * .74, 66 * k], [W * .96, 50 * k]], F);
      let snow = ''; for (const [x, h] of [[W * .3, 62 * k], [W * .74, 66 * k]]) snow += `<path d="M${x} ${F * .44 - h}l${h * .21} ${h * .3}l${-h * .1} ${-h * .06}l${-h * .11} ${h * .08}l${-h * .1} ${-h * .1}l${-h * .1} ${h * .06}Z" fill="${tone('#8a88a8', '#ffffff')}"/>`;
      const mid = sceneHills(W, F * .62, 18 * k, 3, F), near = `M0 ${F * .5}C${W * .2} ${F * .44} ${W * .36} ${F * .56} ${W * .56} ${F * .8}L${W * .6} ${F}H0Z`;
      const road = `<path d="M${W * .78} ${F * .58}C${W * .7} ${F * .7} ${W * .9} ${F * .76} ${W * .7} ${F * .86}S${W * .4} ${F * .9} ${W * .2} ${F * .92}" stroke="${tone('#5a4a3a', '#e8d4a8')}" stroke-width="${4 * k}" fill="none" stroke-linecap="round"/>`;
      return `<path d="${peaks}" fill="${far}"/>${snow}${sceneCastle(W * .56, F * .44 - 22 * k, .4 * k, farShade, far, tone('#3a3858', '#a098c0'), ['#c9a43a', '#4a3a8a'])}` +
        `<path d="${mid}" fill="${tone('#22301e', '#a2c880')}"/>${sceneCastle(W * .8, F * .6, .6 * k, tone('#6a6a78', '#d8d4cc'), tone('#3a3a48', '#9a96a0'), tone('#2a4a8a', '#3a6ac0'), ['#2a5ab8', '#f4f0e0'])}` +
        `<path d="${near}" fill="${tone('#1a2616', '#7cb05a')}"/>${sceneCastle(W * .2, F * .48, .9 * k, tone('#7a7068', '#e8e0d4'), tone('#3a342e', '#a89a8a'), tone('#7a2a2a', '#b8403a'), ['#b8282e', '#e8b830'])}` +
        `<rect x="0" y="${F * .86}" width="${W}" height="${F * .14}" fill="${tone('#16200f', '#8cbc66')}"/>${road}`;
    }, tone('#16200f', '#8cbc66'));
    sceneWaveFlags(over);
    const carriage = `<div class="carriage"><svg viewBox="0 0 90 34"><path d="M58 12l6-6h8l4 4 6 2-2 4-6-1-2 9h-3l-1-8-6 1-1 7h-3Z" fill="${tone('#5a4030', '#7a5a3a')}"/><path d="M76 8l3-5 1 5Z" fill="${tone('#5a4030', '#7a5a3a')}"/>` +
      `<path d="M48 18H58" stroke="#3a2a1a" stroke-width="1.2"/><path d="M4 6H46V22H4Z" fill="${tone('#5a1e2a', '#8a2a3a')}"/><path d="M2 6H48L44 2H6Z" fill="${tone('#3a1218', '#5a1a24')}"/><rect x="12" y="9" width="9" height="8" fill="#ffd56a"/><rect x="27" y="9" width="9" height="8" fill="#ffd56a"/>` +
      `<g class="u-spin" style="--ox:12px;--oy:26px;--d:.8s"><circle cx="12" cy="26" r="7" fill="none" stroke="#e8c26a" stroke-width="1.6"/><path d="M5 26H19M12 19V33" stroke="#e8c26a"/></g><g class="u-spin" style="--ox:38px;--oy:27px;--d:.7s"><circle cx="38" cy="27" r="6" fill="none" stroke="#e8c26a" stroke-width="1.6"/><path d="M32 27H44M38 21V33" stroke="#e8c26a"/></g></svg></div>`;
    sceneEvery(box, [4000, 9000], () => sceneCross(over, carriage, {y: innerHeight - F * .1 - 30 * k, w: 76 * k, dur: sceneRand(9000, 12000)}));
  },

  // Coastal City: a harbour city at dusk. The lighthouse on the headland turns its beam over the water, flashing as it faces you;
  // the waterfront towers light up window by window and shimmer in the harbour, boats ride at anchor, a ferry crosses, gulls wheel.
  harbour(box) {
    const H = innerHeight, W = sceneWidth();
    sceneSky(box, tone('#0a1020', '#ffd2a8'), tone('#141a3066', '#ffe6cc66'), 85);
    if (sceneDark()) scenePieces(box, 30, 'twinkle', p => { p.classList.add('star'); p.style.setProperty('--y', sceneRand(0, 55) + '%'); }, [2, 6]);
    const F = Math.min(H * .19, 160), k = F / 160, lx = W * .86, ly = H - F + F * .08 - 5.5 * k;
    sceneEl(box, 'u-abs lh-beam', '', `left:${lx}px;top:${ly - 22}px;width:${W * 1.05}px`);
    const {over} = sceneFoot(box, 'f-harbour', (W, F, k) => {
      const bodies = tone(['#1a2236', '#222a40', '#1e263a'], ['#7a849c', '#8a90a8', '#6a7490']), sea = tone('#0e1a2e', '#6a90b8');
      let city = '';
      for (let x = -4; x < W * .66;) { const w = sceneRand(16, 30) * k, h = sceneRand(30, 92) * k * (1 - Math.abs(x - W * .3) / W * .9);
        const roof = Math.random() < .25 ? `<path d="M${x + w / 2} ${F * .64 - h - 14 * k}V${F * .64 - h}" stroke="${bodies[0]}" stroke-width="1.4"/><circle cx="${x + w / 2}" cy="${F * .64 - h - 14 * k}" r="1.4" fill="#ff5a46" class="u-pulse" style="--d:1.2s;--lo:0"/>` : '';
        city += sceneBlock(x, F * .64, w, h, scenePick(bodies), tone(.45, .25), {roof}); x += w + sceneRand(0, 3) * k; }
      const head = `<path d="M${W * .64} ${F * .66}C${W * .72} ${F * .5} ${W * .78} ${F * .4} ${W} ${F * .38}V${F * .7}H${W * .64}Z" fill="${tone('#1a1e1a', '#6a7058')}"/>`;
      const t0 = F * .4, t1 = F * .08, tx = W * .86;
      let stripes = ''; for (let i = 0; i < 4; i++) { const a = t0 - (t0 - t1) * i / 4, b = t0 - (t0 - t1) * (i + .5) / 4; stripes += `<path d="M${tx - 7 * k + i * .7 * k} ${a}L${tx - 7 * k + (i + .5) * .7 * k} ${b}H${tx + 7 * k - (i + .5) * .7 * k}L${tx + 7 * k - i * .7 * k} ${a}Z" fill="#c8323a"/>`; }
      const tower = `<path d="M${tx - 7 * k} ${t0}L${tx - 4 * k} ${t1}H${tx + 4 * k}L${tx + 7 * k} ${t0}Z" fill="#f4f0e8"/>${stripes}<rect x="${tx - 6 * k}" y="${t1 - 2 * k}" width="${12 * k}" height="${2.4 * k}" fill="#2a2a30"/>` +
        `<rect x="${tx - 4 * k}" y="${t1 - 9 * k}" width="${8 * k}" height="${7 * k}" fill="#ffe9a0"/><path d="M${tx - 5 * k} ${t1 - 9 * k}L${tx} ${t1 - 14 * k}L${tx + 5 * k} ${t1 - 9 * k}Z" fill="#2a2a30"/>`;
      let shimmer = ''; for (let i = 0; i < 26; i++) { const x = sceneRand(0, W * .7), y = sceneRand(F * .68, F * .98); shimmer += `<path class="u-pulse" style="--d:${sceneRand(1, 2.4).toFixed(1)}s;--dl:${-sceneRand(0, 2).toFixed(1)}s;--lo:.1" d="M${x} ${y}h${sceneRand(6, 16) * k}" stroke="${scenePick(['#ffd56a', '#ffb347', tone('#5a7aa8', '#ffffff')])}" stroke-width="1.2"/>`; }
      const boat = (x, y, s, sail) => `<g ${sceneRock(x, y, 3.4)}><path d="M${x - 12 * s} ${y}h${24 * s}l-4 ${5 * s}h${-16 * s}Z" fill="${tone('#e8e0d0', '#ffffff')}"/><path d="M${x} ${y}V${y - 26 * s}" stroke="#5a4a3a" stroke-width="1"/><path d="M${x + 1} ${y - 25 * s}L${x + 1} ${y - 3 * s}L${x + 12 * s} ${y - 3 * s}Z" fill="${sail}"/><path d="M${x - 1} ${y - 22 * s}L${x - 1} ${y - 3 * s}L${x - 8 * s} ${y - 3 * s}Z" fill="${tone('#c8c0b0', '#f4f0e0')}"/></g>`;
      return `${city}<rect x="0" y="${F * .64}" width="${W}" height="${F * .36}" fill="${sea}"/>${head}${tower}<rect x="0" y="${F * .635}" width="${W * .66}" height="${2.4 * k}" fill="${tone('#2a2a34', '#8a8478')}"/>${shimmer}${boat(W * .5, F * .8, k, '#e2583f')}${boat(W * .2, F * .9, .8 * k, tone('#d8d0c0', '#ffffff'))}`;
    }, tone('#0e1a2e', '#6a90b8'));
    sceneEl(over, 'u-abs lh-flare', '', `left:${lx}px;top:${ly}px`);
    const ferry = `<svg viewBox="0 0 70 24"><path d="M2 14H68L62 22H8Z" fill="${tone('#e8e4dc', '#ffffff')}"/><path d="M14 14V7H54V14Z" fill="${tone('#c8c4bc', '#e8e4dc')}"/><path d="M22 7V3H34V7Z" fill="#c8323a"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${17 + i * 6}" y="9" width="3" height="3" fill="#ffd56a"/>`).join('')}<path d="M2 14H68" stroke="#2a3a5a" stroke-width="1.4"/></svg>`;
    sceneEvery(box, [3000, 8000], () => sceneCross(over, ferry, {y: innerHeight - F * .26 - 18 * k, w: 62 * k, dur: sceneRand(16000, 22000)}));
    sceneEvery(box, [3000, 7000], () => sceneCross(box, `<svg viewBox="0 0 24 24">${SHAPES.bird}</svg>`, {y: sceneRand(H * .3, H * .7), w: 16, dur: sceneRand(7000, 10000), dy: sceneRand(-60, 60), cls: 'u-flapper gull'}));
  },

  // Inland City: a river city on a bright day. Domes and spires crowd both banks, an old stone bridge strides across on its arches,
  // the river runs under it carrying a barge, chimneys smoke, and the windmill on the hill turns its sails.
  rivertown(box) {
    const H = innerHeight;
    sceneSky(box, tone('#121a26', '#d2e6f4'), tone('#18202c66', '#e4f0f866'));
    for (let i = 0; i < 4; i++) sceneEl(box, 'u-cloud', '', `top:${sceneRand(4, 40).toFixed(0)}%;--d:${sceneRand(55, 85).toFixed(0)}s;--dl:${-sceneRand(0, 70).toFixed(0)}s;--c:${tone('#3a4656', '#ffffff')}`);
    sceneEvery(box, [5000, 10000], () => sceneCross(box, `<svg viewBox="0 0 70 24">${[0, 1, 2].map(i => `<g transform="translate(${i * 16} ${i % 2 * 6})">${SHAPES.bird}</g>`).join('')}</svg>`, {y: sceneRand(H * .08, H * .35), w: 44, dur: 12000, cls: 'u-flapper flock'}));
    const chimneys = [];
    const {over, W, F, k} = sceneFoot(box, 'f-rivertown', (W, F, k) => {
      const stone = tone('#5a5248', '#d8ccb4'), roofs = tone(['#5a2e24', '#3a3a4a', '#4a3a2a'], ['#b8603a', '#5a6a8a', '#9a6a40']), walls = tone(['#3a3430', '#423a34', '#36302c'], ['#e8dcc4', '#f4ead4', '#dccca8']);
      const mill = `<path d="M${W * .08} ${F * .5}C${W * .2} ${F * .32} ${W * .32} ${F * .36} ${W * .44} ${F * .5}Z" fill="${tone('#22301e', '#9cc478')}"/><path d="M${W * .2 - 7 * k} ${F * .4}L${W * .2 - 4 * k} ${F * .22}H${W * .2 + 4 * k}L${W * .2 + 7 * k} ${F * .4}Z" fill="${walls[2]}"/><path d="M${W * .2 - 5 * k} ${F * .22}L${W * .2} ${F * .16}L${W * .2 + 5 * k} ${F * .22}Z" fill="${roofs[0]}"/>` +
        `<g class="u-spin" ${pivot(W * .2, F * .2, '--d:9s')}>${[0, 90, 180, 270].map(a => `<g transform="rotate(${a} ${W * .2} ${F * .2})"><path d="M${W * .2} ${F * .2}V${F * .2 - 22 * k}" stroke="${tone('#8a7a60', '#6a5a40')}" stroke-width="1.4"/><rect x="${W * .2 + 1}" y="${F * .2 - 21 * k}" width="${5 * k}" height="${15 * k}" fill="${tone('#a89878', '#f4ecd8')}" stroke="${tone('#8a7a60', '#6a5a40')}" stroke-width=".5"/></g>`).join('')}</g>`;
      let back = '';
      for (let x = W * .3; x < W + 10;) { const w = sceneRand(16, 28) * k, h = sceneRand(24, 44) * k, base = F * .58, i = Math.floor(sceneRand(0, 3));
        let roof = `<path d="M${x - 1} ${base - h}L${x + w / 2} ${base - h - 10 * k}L${x + w + 1} ${base - h}Z" fill="${roofs[i]}"/>`;
        if (Math.random() < .2) roof = `<path d="M${x + w * .15} ${base - h}a${w * .35} ${w * .4} 0 0 1 ${w * .7} 0Z" fill="${tone('#4a6a6a', '#6aa8a0')}"/><path d="M${x + w / 2} ${base - h - w * .4}v${-6 * k}" stroke="${roofs[0]}"/>`;
        else if (Math.random() < .2) roof = `<path d="M${x + w * .3} ${base - h}L${x + w / 2} ${base - h - 30 * k}L${x + w * .7} ${base - h}Z" fill="${roofs[1]}"/>`;
        else if (Math.random() < .5) chimneys.push([x + w * .75, base - h - 4 * k]);
        back += sceneBlock(x, base, w, h, walls[i], tone(.35, .15), {roof, win: tone('#ffd56a', '#6a7a9a'), step: 8}); x += w + 1; }
      let front = '';
      for (const [x0, x1] of [[-4, W * .16], [W * .84, W + 4]]) for (let x = x0; x < x1;) { const w = sceneRand(14, 22) * k, h = sceneRand(22, 36) * k, i = Math.floor(sceneRand(0, 3));
        front += sceneBlock(x, F * .74, w, h, walls[i], tone(.4, .15), {roof: `<path d="M${x - 1} ${F * .74 - h}L${x + w / 2} ${F * .74 - h - 9 * k}L${x + w + 1} ${F * .74 - h}Z" fill="${roofs[i]}"/>`, win: tone('#ffd56a', '#6a7a9a'), step: 8}); x += w; }
      const deck = F * .64, x0 = W * .12, x1 = W * .88, span = (x1 - x0) / 3;
      let bridge = `M${x0} ${deck - 6 * k}H${x1}V${F}H${x0}Z`;
      for (let i = 0; i < 3; i++) bridge += `M${x0 + span * i + 5 * k} ${F}V${deck + 14 * k}A${span / 2 - 5 * k} ${22 * k} 0 0 1 ${x0 + span * (i + 1) - 5 * k} ${deck + 14 * k}V${F}Z`;
      bridge = `<path fill-rule="evenodd" d="${bridge}" fill="${stone}"/><rect x="${x0}" y="${deck - 9 * k}" width="${x1 - x0}" height="${3 * k}" fill="${tone('#6a6258', '#e8dcc4')}"/>`;
      let posts = ''; for (let x = x0 + 4; x < x1; x += 10 * k) posts += `<rect x="${x}" y="${deck - 14 * k}" width="${2 * k}" height="${5 * k}" fill="${stone}"/>`;
      let flow = ''; for (let i = 0; i < 12; i++) { const y = sceneRand(F * .82, F * .98), x = sceneRand(0, W); flow += `<path class="river-flow" style="--d:${sceneRand(3, 6).toFixed(1)}s;--dl:${-sceneRand(0, 6).toFixed(1)}s" d="M${x} ${y}h${sceneRand(10, 24) * k}" stroke="${tone('#5a7aa8', '#ffffff')}" stroke-width="1.2"/>`; }
      return `${mill}${back}<rect x="0" y="${F * .74}" width="${W}" height="${F * .26}" fill="${tone('#16263a', '#7aa8d0')}"/>${flow}${front}${bridge}${posts}`;
    }, tone('#16263a', '#7aa8d0'));
    for (const [x, y] of chimneys.slice(0, 4)) sceneChimney(over, x, F, y, 2, tone('#5a5a66', '#e8e8f0'));
    const barge = `<svg viewBox="0 0 70 20"><path d="M2 8H68L64 16H6Z" fill="${tone('#4a3424', '#7a4a2a')}"/><path d="M8 8V3H40V8Z" fill="${tone('#6a2a2a', '#b84a3a')}"/><path d="M46 8V4H58V8Z" fill="${tone('#5a4a3a', '#d8c098')}"/><rect x="12" y="4" width="4" height="3" fill="#ffd56a"/><rect x="20" y="4" width="4" height="3" fill="#ffd56a"/></svg>`;
    sceneEvery(box, [2000, 7000], () => sceneCross(over, barge, {y: innerHeight - F * .12 - 14 * k, w: 64 * k, dur: sceneRand(18000, 24000)}));
  },

  // Ancient Greek City: a city of white houses climbing its rocky hill at sunset, the great temple glowing gold on the summit.
  // Cypresses sway, the sun sinks into a glittering sea, and a trireme rows past beneath the cliffs.
  acropolis(box) {
    const H = innerHeight;
    sceneSky(box, tone('#1c0e1a', '#ffbf94'), tone('#26141e66', '#ffdcbc66'), 85);
    sceneEvery(box, [5000, 10000], () => sceneCross(box, `<svg viewBox="0 0 70 24">${[0, 1, 2, 3].map(i => `<g transform="translate(${i * 14} ${Math.abs(i - 1.5) * 5})">${SHAPES.bird}</g>`).join('')}</svg>`, {y: sceneRand(H * .1, H * .4), w: 50, dur: 13000, cls: 'u-flapper flock'}));
    const {over, W, F, k} = sceneFoot(box, 'f-acropolis', (W, F, k) => {
      const sea = tone('#2a1a2e', '#e89a7a'), rock = tone('#3a2a28', '#c89a78'), rockShade = tone('#2e201e', '#a87a5a'), marble = tone('#e8c890', '#fff0d8'), shade = tone('#b8905a', '#e8c8a0');
      let glitter = ''; for (let i = 0; i < 18; i++) { const y = sceneRand(F * .62, F * .96), x = W * .2 + sceneRand(-30, 30) * (y / F) * k * 2; glitter += `<path class="u-pulse" style="--d:${sceneRand(.8, 2).toFixed(1)}s;--dl:${-sceneRand(0, 2).toFixed(1)}s;--lo:.1" d="M${x.toFixed(1)} ${y.toFixed(1)}h${(sceneRand(6, 14) * k).toFixed(1)}" stroke="#ffd59a" stroke-width="1.4"/>`; }
      const hill = `M${W * .3} ${F}C${W * .36} ${F * .7} ${W * .4} ${F * .5} ${W * .44} ${F * .34}L${W * .5} ${F * .26}H${W * .84}L${W * .88} ${F * .36}C${W * .94} ${F * .5} ${W} ${F * .56} ${W} ${F * .6}V${F}Z`;
      const tx = W * .67, base = F * .26, tw = 80 * k, th = 22 * k;
      let cols = ''; for (let i = 0; i < 8; i++) { const x = tx - tw / 2 + 4 * k + i * (tw - 8 * k) / 7; cols += `<rect x="${x - 2 * k}" y="${base - th}" width="${4 * k}" height="${th}" fill="${marble}"/><rect x="${x - 2 * k}" y="${base - th}" width="${1.3 * k}" height="${th}" fill="${shade}"/>`; }
      const temple = `<rect x="${tx - tw / 2 - 4 * k}" y="${base - 3 * k}" width="${tw + 8 * k}" height="${3 * k}" fill="${marble}"/><rect x="${tx - tw / 2 - 2 * k}" y="${base - 5 * k}" width="${tw + 4 * k}" height="${2 * k}" fill="${shade}"/>${cols}` +
        `<rect x="${tx - tw / 2}" y="${base - th - 6 * k}" width="${tw}" height="${6 * k}" fill="${marble}"/><path d="M${tx - tw / 2 - 2 * k} ${base - th - 6 * k}L${tx} ${base - th - 17 * k}L${tx + tw / 2 + 2 * k} ${base - th - 6 * k}Z" fill="${marble}"/><path d="M${tx - tw / 2 + 6 * k} ${base - th - 7.5 * k}L${tx} ${base - th - 14.5 * k}L${tx + tw / 2 - 6 * k} ${base - th - 7.5 * k}Z" fill="${shade}"/>`;
      let houses = '';
      for (let i = 0; i < 26; i++) { const x = sceneRand(W * .34, W * .98), slope = x < W * .5 ? F * .34 + (W * .5 - x) / (W * .2) * F * .4 : x > W * .86 ? F * .38 + (x - W * .86) / (W * .14) * F * .2 : F * .3; const y = sceneRand(Math.max(slope + 8 * k, F * .36), F * .98), w = sceneRand(8, 14) * k, h = sceneRand(6, 10) * k;
        houses += `<rect x="${x.toFixed(1)}" y="${(y - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${tone('#d8c0a8', '#fffaf0')}"/><rect x="${x.toFixed(1)}" y="${(y - h).toFixed(1)}" width="${(w * .3).toFixed(1)}" height="${h.toFixed(1)}" fill="${tone('#b89a80', '#ecdcc8')}"/>` +
          (Math.random() < .5 ? `<path d="M${(x - 1).toFixed(1)} ${(y - h).toFixed(1)}L${(x + w / 2).toFixed(1)} ${(y - h - 4 * k).toFixed(1)}L${(x + w + 1).toFixed(1)} ${(y - h).toFixed(1)}Z" fill="${tone('#8a3a2a', '#c8603a')}"/>` : '') +
          `<rect x="${(x + w * .55).toFixed(1)}" y="${(y - h * .7).toFixed(1)}" width="${(2 * k).toFixed(1)}" height="${(2.6 * k).toFixed(1)}" fill="${tone('#ffd56a', '#3a6aa8')}"/>`; }
      const cypress = (x, y, h) => `<g class="u-sway" ${pivot(x, y, `--a:2.5deg;--d:${sceneRand(3, 5).toFixed(1)}s`)}><path d="M${x} ${y - h}C${x + h * .14} ${y - h * .6} ${x + h * .12} ${y - h * .1} ${x} ${y}C${x - h * .12} ${y - h * .1} ${x - h * .14} ${y - h * .6} ${x} ${y - h}Z" fill="${tone('#16200f', '#3a5a2a')}"/></g>`;
      const sun = `<circle cx="${W * .2}" cy="${F * .6}" r="${62 * k}" fill="url(#acroGlow)"/><circle cx="${W * .2}" cy="${F * .6}" r="${34 * k}" fill="${tone('#ff9a5a', '#fff0c8')}"/>`;
      return `<defs><radialGradient id="acroGlow"><stop offset=".45" stop-color="#ffb060" stop-opacity=".8"/><stop offset="1" stop-color="#ff8a4a" stop-opacity="0"/></radialGradient></defs>${sun}<rect x="0" y="${F * .6}" width="${W}" height="${F * .4}" fill="${sea}"/>${glitter}<path d="${hill}" fill="${rock}"/><path d="M${W * .44} ${F * .34}L${W * .5} ${F * .26}H${W * .56}L${W * .5} ${F * .5}L${W * .42} ${F * .7}Z" fill="${rockShade}"/>${temple}${houses}` +
        `${cypress(W * .4, F * .82, 34 * k)}${cypress(W * .93, F * .7, 30 * k)}${cypress(W * .55, F, 40 * k)}`;
    }, tone('#2a1a2e', '#e89a7a'));
    const trireme = `<div class="trireme"><svg viewBox="0 0 90 44"><path d="M4 30Q46 38 82 28L88 22L84 30Q46 42 6 34Z" fill="${tone('#3a2418', '#6a3a20')}"/><path d="M6 30Q46 36 82 28" stroke="#c8a040" stroke-width="1.2" fill="none"/><circle cx="78" cy="30" r="1.4" fill="#fff"/><circle cx="78" cy="30" r=".7" fill="#111"/>` +
      `<path d="M44 30V4" stroke="${tone('#3a2418', '#5a3a20')}" stroke-width="1.4"/><path d="M30 6H58V24H30Z" fill="${tone('#d8c8a8', '#f4ecd8')}"/><path d="M30 12H58M30 18H58" stroke="#b8403a" stroke-width="2.4"/>` +
      `<g class="oars">${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${16 + i * 9} 33l-6 9" stroke="${tone('#8a6a4a', '#5a3a20')}" stroke-width="1"/>`).join('')}</g></svg></div>`;
    sceneEvery(box, [3000, 9000], () => sceneCross(over, trireme, {y: innerHeight - F * .32 - 30 * k, w: 70 * k, dur: sceneRand(20000, 26000), fromLeft: true}));
  },

  // Western Town: a frontier main street at sundown. A hawk circles over the mesas, the saloon doors swing, the water tower stands
  // by the store, dust blows down the street and tumbleweeds bounce along with the wind.
  frontier(box) {
    const H = innerHeight;
    sceneSky(box, tone('#1e1210', '#ffd29a'), tone('#2a1a1466', '#ffe4bc66'), 85);
    sceneEl(box, 'u-abs hawk-orbit', `<svg viewBox="0 0 40 24"><path d="M20 4C16 8 8 8 0 12C8 13 14 13 18 14L16 22H24L22 14C26 13 32 13 40 12C32 8 24 8 20 4Z" fill="${tone('#120a08', '#4a2e1e')}"/></svg>`, `left:${sceneWidth() * .6}px;top:${H * .2}px;--start:0deg;--rx:60px`);
    for (let i = 0; i < 6; i++) sceneEl(box, 'u-dust', '', `top:${sceneRand(62, 92).toFixed(0)}%;--s:${sceneRand(2, 4).toFixed(1)}px;--c:${tone('#8a6a4a', '#c8986a')};--d:${sceneRand(6, 12).toFixed(1)}s;--dl:${-sceneRand(0, 12).toFixed(1)}s`);
    const {over, W, F, k} = sceneFoot(box, 'f-frontier', (W, F, k) => {
      const mesa = tone('#3a1e16', '#d88e64'), mesaShade = tone('#2e1812', '#c07850'), ground = tone('#4a2e1e', '#e8b880'), plank = tone('#5a3a24', '#a8784a'), plankDark = tone('#3a2416', '#7a5030');
      const mesas = `<path d="M0 ${F * .4}H${W * .06}L${W * .1} ${F * .2}H${W * .3}L${W * .34} ${F * .4}H${W * .62}L${W * .65} ${F * .26}H${W * .78}L${W * .82} ${F * .4}H${W}V${F * .6}H0Z" fill="${mesa}"/><path d="M${W * .26} ${F * .2}H${W * .3}L${W * .34} ${F * .4}H${W * .28}Z" fill="${mesaShade}"/>`;
      const sx = W * .36, sw = 74 * k, sb = F * .78, sh = 54 * k;
      const saloon = `<path d="M${sx - sw / 2} ${sb}V${sb - sh}H${sx - sw * .3}V${sb - sh - 8 * k}H${sx + sw * .3}V${sb - sh}H${sx + sw / 2}V${sb}Z" fill="${plank}"/>` +
        Array.from({length: 9}, (_, i) => `<path d="M${sx - sw / 2} ${sb - sh + 4 * k + i * 6 * k}H${sx + sw / 2}" stroke="${plankDark}" stroke-width=".6"/>`).join('') +
        `<rect x="${sx - sw * .36}" y="${sb - sh - 3 * k}" width="${sw * .72}" height="${10 * k}" fill="${tone('#2a1a10', '#f4e4c4')}"/><text x="${sx}" y="${sb - sh + 4.6 * k}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${8 * k}" letter-spacing="${1.5 * k}" fill="${tone('#e8c26a', '#7a2a1a')}">SALOON</text>` +
        `<rect x="${sx - sw / 2 - 4 * k}" y="${sb - 24 * k}" width="${sw + 8 * k}" height="${3 * k}" fill="${plankDark}"/><path d="M${sx - sw / 2 - 2 * k} ${sb - 21 * k}V${sb}M${sx + sw / 2 + 2 * k} ${sb - 21 * k}V${sb}" stroke="${plankDark}" stroke-width="${2 * k}"/>` +
        `<rect x="${sx - sw * .4}" y="${sb - sh + 14 * k}" width="${10 * k}" height="${9 * k}" fill="#ffd56a" opacity=".8"/><rect x="${sx + sw * .4 - 10 * k}" y="${sb - sh + 14 * k}" width="${10 * k}" height="${9 * k}" fill="#ffd56a" opacity=".8"/>` +
        `<rect x="${sx - 8 * k}" y="${sb - 18 * k}" width="${16 * k}" height="${18 * k}" fill="#1a0e08"/><rect x="${sx - 8 * k}" y="${sb - 16 * k}" width="${16 * k}" height="${10 * k}" fill="#ffb347" opacity=".5"/>` +
        `<g class="u-sway" ${pivot(sx - 8 * k, sb - 12 * k, '--a:22deg;--d:1.8s')}><rect x="${sx - 8 * k}" y="${sb - 15 * k}" width="${7.6 * k}" height="${9 * k}" fill="${plank}" stroke="${plankDark}" stroke-width=".8"/></g>` +
        `<g class="u-sway" ${pivot(sx + 8 * k, sb - 12 * k, '--a:22deg;--d:1.8s;--dl:-.9s')}><rect x="${sx + .4 * k}" y="${sb - 15 * k}" width="${7.6 * k}" height="${9 * k}" fill="${plank}" stroke="${plankDark}" stroke-width=".8"/></g>`;
      const gx = W * .66, gw = 50 * k, gh = 40 * k;
      const store = `<rect x="${gx - gw / 2}" y="${sb - gh}" width="${gw}" height="${gh}" fill="${tone('#4a3a2a', '#c8a878')}"/><path d="M${gx - gw / 2 - 3 * k} ${sb - gh}L${gx} ${sb - gh - 12 * k}L${gx + gw / 2 + 3 * k} ${sb - gh}Z" fill="${plankDark}"/>` +
        `<rect x="${gx - gw * .4}" y="${sb - gh + 6 * k}" width="${gw * .8}" height="${7 * k}" fill="${tone('#2a1a10', '#f4e4c4')}"/><text x="${gx}" y="${sb - gh + 11.4 * k}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${5.4 * k}" fill="${tone('#e8c26a', '#2a4a6a')}">GENERAL STORE</text>` +
        `<rect x="${gx - 6 * k}" y="${sb - 18 * k}" width="${12 * k}" height="${18 * k}" fill="${plankDark}"/><rect x="${gx - gw * .4}" y="${sb - 20 * k}" width="${10 * k}" height="${10 * k}" fill="#ffd56a" opacity=".7"/>`;
      const wx = W * .9, wb = F * .74;
      const tower = `<path d="M${wx - 12 * k} ${wb}L${wx - 9 * k} ${wb - 34 * k}M${wx + 12 * k} ${wb}L${wx + 9 * k} ${wb - 34 * k}M${wx - 11 * k} ${wb - 6 * k}L${wx + 10 * k} ${wb - 30 * k}M${wx + 11 * k} ${wb - 6 * k}L${wx - 10 * k} ${wb - 30 * k}" stroke="${plankDark}" stroke-width="${2 * k}"/>` +
        `<rect x="${wx - 14 * k}" y="${wb - 56 * k}" width="${28 * k}" height="${22 * k}" rx="${3 * k}" fill="${plank}"/><path d="M${wx - 14 * k} ${wb - 50 * k}H${wx + 14 * k}M${wx - 14 * k} ${wb - 40 * k}H${wx + 14 * k}" stroke="${plankDark}" stroke-width="${1.4 * k}"/><path d="M${wx - 16 * k} ${wb - 56 * k}L${wx} ${wb - 66 * k}L${wx + 16 * k} ${wb - 56 * k}Z" fill="${plankDark}"/>`;
      const cactus = (x, h) => `<path d="M${x} ${F * .82}V${F * .82 - h}" stroke="${tone('#2f4a2a', '#4f8a3a')}" stroke-width="${6 * k}" stroke-linecap="round"/><path d="M${x} ${F * .82 - h * .5}h${-8 * k}v${-12 * k}M${x} ${F * .82 - h * .65}h${8 * k}v${-10 * k}" stroke="${tone('#2f4a2a', '#4f8a3a')}" stroke-width="${4.5 * k}" fill="none" stroke-linecap="round"/>`;
      const walk = `<rect x="${W * .2}" y="${sb}" width="${W * .62}" height="${4 * k}" fill="${plank}"/><path d="M${W * .2} ${sb + 4 * k}H${W * .82}" stroke="${plankDark}"/>`;
      const post = `<path d="M${W * .52} ${sb + 4 * k}V${sb - 10 * k}M${W * .6} ${sb + 4 * k}V${sb - 10 * k}M${W * .51} ${sb - 8 * k}H${W * .61}" stroke="${plankDark}" stroke-width="${2 * k}"/>`;
      const sun = `<circle cx="${W * .2}" cy="${F * .3}" r="${70 * k}" fill="url(#westGlow)"/><circle cx="${W * .2}" cy="${F * .3}" r="${30 * k}" fill="${tone('#ff8a3a', '#fff0c0')}"/>`;
      return `<defs><radialGradient id="westGlow"><stop offset=".35" stop-color="#ffb347" stop-opacity=".75"/><stop offset="1" stop-color="#ff8a3a" stop-opacity="0"/></radialGradient></defs>${sun}${mesas}<rect x="0" y="${F * .58}" width="${W}" height="${F * .42}" fill="${ground}"/><path d="${sceneHills(W, F * .6, 4 * k, 3, F)}" fill="${ground}"/>${tower}${store}${saloon}${walk}${post}${cactus(W * .08, 36 * k)}`;
    }, tone('#4a2e1e', '#e8b880'));
    const weed = `<div class="tumble"><svg viewBox="0 0 30 30"><g fill="none" stroke="${tone('#8a6a40', '#a07040')}" stroke-width="1.2"><circle cx="15" cy="15" r="12"/><path d="M4 10C12 14 18 6 26 12M5 20C12 16 20 24 27 18M10 4C14 12 8 18 14 27M20 4C16 12 22 20 18 27M8 8L22 22M22 8L8 22"/></g></svg></div>`;
    sceneEvery(box, [2500, 6000], () => sceneCross(over, weed, {y: innerHeight - F * .16 - 24 * k, w: 24 * k, dur: sceneRand(3800, 5400), fromLeft: true, flip: false}));
  },

  // Medieval Town: the town wall at nightfall. Torches flicker along the battlements and in the gateway, banners fly from the gate
  // towers, timber-framed houses and the church spire crowd behind with their windows lit, a guard walks the wall, bats flit about.
  burgh(box) {
    const H = innerHeight;
    sceneSky(box, tone('#0e0c1a', '#c8cce4'), tone('#16142466', '#dcdef066'), 85);
    if (sceneDark()) scenePieces(box, 30, 'twinkle', p => { p.classList.add('star'); p.style.setProperty('--y', sceneRand(0, 55) + '%'); }, [2, 6]);
    sceneEl(box, 'u-abs moon-plain', '', `left:${sceneWidth() * .24}px;top:${H * .14}px`);
    sceneEvery(box, [3000, 7000], () => sceneCross(box, `<svg viewBox="0 0 24 24">${SHAPES.bat}</svg>`, {y: sceneRand(H * .1, H * .5), w: 18, dur: sceneRand(5000, 8000), dy: sceneRand(-80, 80), cls: 'u-flapper bat'}));
    const {over, W, F, k} = sceneFoot(box, 'f-burgh', (W, F, k) => {
      const stone = tone('#4a4450', '#b8b0a4'), stoneDark = tone('#36323c', '#9a9286'), beam = tone('#2a1e16', '#5a3a26'), plaster = tone('#6a6050', '#f0e4cc'), roof = tone('#3a2a2e', '#7a4a3a');
      let houses = '';
      for (let x = -6; x < W + 6;) { const w = sceneRand(22, 34) * k, h = sceneRand(26, 42) * k, base = F * .5;
        houses += `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${plaster}"/><path d="M${x} ${base - h}V${base}M${x + w} ${base - h}V${base}M${x} ${base - h * .5}H${x + w}M${x} ${base - h}L${x + w * .5} ${base - h * .5}L${x + w} ${base - h}" stroke="${beam}" stroke-width="${1.6 * k}" fill="none"/>` +
          `<path d="M${x - 2 * k} ${base - h}L${x + w / 2} ${base - h - w * .8}L${x + w + 2 * k} ${base - h}Z" fill="${roof}"/>` +
          `<rect x="${x + w * .3}" y="${base - h * .4}" width="${4 * k}" height="${5 * k}" fill="#ffd56a" opacity="${Math.random() < .6 ? .9 : 0}"/><rect x="${x + w * .3}" y="${base - h - w * .35}" width="${3 * k}" height="${4 * k}" fill="#ffd56a" opacity="${Math.random() < .4 ? .9 : 0}"/>`; x += w; }
      const sx = W * .7, spire = `<rect x="${sx - 9 * k}" y="${F * .5 - 64 * k}" width="${18 * k}" height="${64 * k}" fill="${stoneDark}"/><path d="M${sx - 11 * k} ${F * .5 - 64 * k}L${sx} ${F * .5 - 112 * k}L${sx + 11 * k} ${F * .5 - 64 * k}Z" fill="${roof}"/>` +
        `<path d="M${sx} ${F * .5 - 112 * k}v${-8 * k}M${sx - 3 * k} ${F * .5 - 117 * k}h${6 * k}" stroke="${tone('#c8a040', '#8a6a2a')}" stroke-width="1.4"/><path d="M${sx - 3 * k} ${F * .5 - 40 * k}v${-8 * k}a${3 * k} ${3 * k} 0 0 1 ${6 * k} 0v${8 * k}Z" fill="#ffd56a" opacity=".85"/>`;
      const top = F * .52, merlon = 6 * k;
      let wall = `<rect x="0" y="${top}" width="${W}" height="${F - top}" fill="${stone}"/>`;
      for (let x = 0; x < W; x += merlon * 2) wall += `<rect x="${x}" y="${top - merlon}" width="${merlon}" height="${merlon}" fill="${stone}"/>`;
      for (let y = top + 8 * k; y < F; y += 8 * k) for (let x = ((y / (8 * k)) % 2) * 9 * k; x < W; x += 18 * k) wall += `<path d="M${x} ${y}h${16 * k}" stroke="${stoneDark}" stroke-width=".8"/>`;
      const gx = W * .46, gw = 26 * k;
      const gate = `<path d="M${gx - gw / 2} ${F}V${F * .76}A${gw / 2} ${gw / 2} 0 0 1 ${gx + gw / 2} ${F * .76}V${F}Z" fill="#1a0e08"/><path d="M${gx - gw / 2} ${F}V${F * .76}A${gw / 2} ${gw / 2} 0 0 1 ${gx + gw / 2} ${F * .76}V${F}Z" fill="url(#burghGlow)"/>` +
        Array.from({length: 5}, (_, i) => `<path d="M${gx - gw / 2 + (i + .5) * gw / 5} ${F * .7}V${F * .9}" stroke="${tone('#3a3236', '#3a3236')}" stroke-width="1.4"/>`).join('') +
        [0, 1, 2].map(i => `<path d="M${gx - gw / 2} ${F * .76 + i * 6 * k}H${gx + gw / 2}" stroke="#3a3236" stroke-width="1.4"/>`).join('');
      const towerAt = x => `<rect x="${x - 13 * k}" y="${top - 30 * k}" width="${26 * k}" height="${F - top + 30 * k}" fill="${stone}"/><rect x="${x + 4 * k}" y="${top - 30 * k}" width="${9 * k}" height="${F - top + 30 * k}" fill="${stoneDark}" opacity=".6"/>` +
        `<path d="M${x - 16 * k} ${top - 30 * k}L${x} ${top - 62 * k}L${x + 16 * k} ${top - 30 * k}Z" fill="${roof}"/><rect x="${x - 2 * k}" y="${top - 18 * k}" width="${4 * k}" height="${8 * k}" fill="#ffd56a" opacity=".9"/>` +
        sceneFlagSvg(x, top - 80 * k, 18 * k, 11 * k, ['#8a1e2a', '#e8b830', '#8a1e2a'], {taper: .7, poleLength: 18 * k});
      const torch = x => `<circle class="u-pulse" style="--d:.7s;--lo:.5" cx="${x}" cy="${top + 10 * k}" r="${16 * k}" fill="url(#burghGlow)"/><path d="M${x} ${top + 20 * k}l${-2 * k} ${-8 * k}h${4 * k}Z" fill="#3a2a1e"/><path class="u-flame" style="--d:.45s" d="${flameD(x, top + 12 * k, 5 * k, 11 * k)}" fill="#ffb347"/>`;
      return `<defs><radialGradient id="burghGlow"><stop offset="0" stop-color="#ffb347" stop-opacity=".7"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs>${spire}${houses}${wall}${gate}${towerAt(gx - 30 * k)}${towerAt(gx + 30 * k)}` +
        `${torch(W * .12)}${torch(W * .82)}${torch(gx - 16 * k)}${torch(gx + 16 * k)}<rect x="0" y="${F * .94}" width="${W}" height="${F * .06}" fill="${stoneDark}"/>`;
    }, tone('#36323c', '#9a9286'));
    sceneWaveFlags(over, 1300);
    const guard = `<svg viewBox="0 0 16 34"><path d="M13 0V34" stroke="${tone('#0a080c', '#3a3236')}" stroke-width="1"/><path d="M11 0l2 -0l1 4h-4Z" fill="#c8c8d0"/><circle cx="7" cy="6" r="3.2" fill="${tone('#0a080c', '#3a3236')}"/><path d="M3 11h8l1 12H2Z" fill="${tone('#0a080c', '#3a3236')}"/><g class="legs"><path d="M5 23l-2 10M9 23l2 10" stroke="${tone('#0a080c', '#3a3236')}" stroke-width="2"/></g></svg>`;
    sceneEvery(box, [2000, 8000], () => sceneCross(over, guard, {y: innerHeight - F + F * .52 - 6 * k - 34 * k * .9, w: 14 * k, dur: sceneRand(22000, 30000)}));
  },

  // Fantasy Town: a crooked little town on festival night. Paper lanterns float up into the stars, strings of fairy lights twinkle
  // between the wonky roofs, a mushroom cottage glows, and the wizard's spiral tower pulses with light at its tip.
  lanterntown(box) {
    const H = innerHeight;
    sceneSky(box, tone('#0e0a22', '#e2d8f4'), tone('#18123066', '#f0eafa66'), 85);
    if (sceneDark()) scenePieces(box, 40, 'twinkle', p => { p.classList.add('star'); p.style.setProperty('--y', sceneRand(0, 60) + '%'); }, [2, 6]);
    sceneEl(box, 'u-abs moon-plain', '', `left:${sceneWidth() * .78}px;top:${H * .12}px`);
    scenePieces(box, 14, 'rise', p => { p.classList.add('sky-lantern'); p.innerHTML = `<svg viewBox="0 0 20 26"><path d="M3 4Q10 0 17 4L15 20H5Z" fill="${scenePick(['#ff9a3c', '#ffb347', '#ff7a5a', '#ffd06a'])}"/><path d="M5 20H15V22H5Z" fill="#8a4a1e"/><ellipse cx="10" cy="21" rx="3" ry="1.4" fill="#fff6c8"/></svg>`; }, [16, 26]);
    sceneWander(box, 10, ['#d8ff8a', '#ffe08a'], {size: [2, 3.5], y: [55, 92], reach: 40});
    const {W, F, k} = sceneFoot(box, 'f-lanterntown', (W, F, k) => {
      const walls = tone(['#4a3a5a', '#3a4a5a', '#5a3a4a'], ['#e8d8f4', '#d8e8f0', '#f4dce4']), roofs = tone(['#2a1e3a', '#1e2a3a', '#3a1e2a'], ['#7a5aa8', '#4a7aa8', '#a85a7a']);
      const house = (x, base, w, h, lean, i) => {
        const tl = [x + lean, base - h], tr = [x + w + lean * .6, base - h * 1.04];
        return `<path d="M${x} ${base}L${tl}L${tr}L${x + w} ${base}Z" fill="${walls[i]}"/><path d="M${tl[0] - 4 * k} ${tl[1] + 2 * k}Q${x + w * .4 + lean} ${base - h - w * .3} ${x + w * .55 + lean * 1.6} ${base - h - w * 1.1}Q${x + w * .7 + lean} ${base - h - w * .3} ${tr[0] + 4 * k} ${tr[1] + 2 * k}Z" fill="${roofs[i]}"/>` +
          `<circle cx="${x + w * .5 + lean * .4}" cy="${base - h * .55}" r="${4.4 * k}" fill="#ffd56a"/><path d="M${x + w * .5 + lean * .4 - 4.4 * k} ${base - h * .55}h${8.8 * k}M${x + w * .5 + lean * .4} ${base - h * .55 - 4.4 * k}v${8.8 * k}" stroke="${roofs[i]}" stroke-width="1"/>` +
          `<path d="M${x + w * .2} ${base}v${-12 * k}a${4 * k} ${4 * k} 0 0 1 ${8 * k} 0v${12 * k}Z" fill="${roofs[i]}"/><rect x="${x + w * .74 + lean * .6}" y="${base - h - 6 * k}" width="${5 * k}" height="${12 * k}" fill="${walls[(i + 1) % 3]}" transform="rotate(${lean > 0 ? 8 : -8} ${x + w * .74} ${base - h})"/>`;
      };
      const base = F * .8;
      const houses = [[W * .02, 30, 44, -4, 0], [W * .17, 26, 54, 5, 1], [W * .48, 28, 40, -5, 2], [W * .63, 24, 48, 4, 0]].map(([x, w, h, lean, i]) => house(x, base, w * k, h * k, lean * k, i)).join('');
      const mx = W * .4, mush = `<rect x="${mx - 8 * k}" y="${base - 26 * k}" width="${16 * k}" height="${26 * k}" rx="${4 * k}" fill="${tone('#d8ccb8', '#fffaf0')}"/><path d="M${mx - 3 * k} ${base}v${-9 * k}a${3 * k} ${3 * k} 0 0 1 ${6 * k} 0v${9 * k}Z" fill="#8a5a3a"/><circle cx="${mx}" cy="${base - 18 * k}" r="${2.6 * k}" fill="#ffd56a"/>` +
        `<path d="M${mx - 24 * k} ${base - 24 * k}Q${mx} ${base - 56 * k} ${mx + 24 * k} ${base - 24 * k}Z" fill="#c2362a"/>${[[-12, -30], [2, -38], [12, -28], [-2, -28]].map(([dx, dy]) => `<circle cx="${mx + dx * k}" cy="${base + dy * k}" r="${2.8 * k}" fill="#fff6e8"/>`).join('')}`;
      const wx = W * .88, tower = `<path d="M${wx - 13 * k} ${base}L${wx - 8 * k} ${base - 92 * k}H${wx + 8 * k}L${wx + 13 * k} ${base}Z" fill="${walls[1]}"/>` +
        [0, 1, 2, 3, 4].map(i => `<path d="M${wx - 12 * k + i * k} ${base - 10 * k - i * 18 * k}L${wx + 12 * k - i * k} ${base - 22 * k - i * 18 * k}" stroke="${roofs[1]}" stroke-width="${2 * k}"/>`).join('') +
        `<path d="M${wx - 14 * k} ${base - 92 * k}L${wx + 3 * k} ${base - 140 * k}L${wx + 14 * k} ${base - 92 * k}Z" fill="${roofs[0]}"/><rect x="${wx - 3 * k}" y="${base - 72 * k}" width="${6 * k}" height="${9 * k}" rx="${3 * k}" fill="#ffd56a"/>` +
        `<circle class="u-pulse" style="--d:1.6s;--lo:.3" cx="${wx + 3 * k}" cy="${base - 144 * k}" r="${10 * k}" fill="url(#ltGlow)"/><circle cx="${wx + 3 * k}" cy="${base - 144 * k}" r="${3.4 * k}" fill="#d8b8ff"/>`;
      const string = (x0, y0, x1, y1, n) => { let s = `<path d="M${x0} ${y0}Q${(x0 + x1) / 2} ${Math.max(y0, y1) + 16 * k} ${x1} ${y1}" stroke="${tone('#3a3048', '#8a7a9a')}" stroke-width=".8" fill="none"/>`;
        for (let i = 1; i < n; i++) { const t = i / n, x = (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * (x0 + x1) / 2 + t * t * x1, y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * (Math.max(y0, y1) + 16 * k) + t * t * y1;
          s += `<circle class="u-pulse" style="--d:${sceneRand(.8, 1.8).toFixed(1)}s;--dl:${-sceneRand(0, 2).toFixed(1)}s;--lo:.3" cx="${x.toFixed(1)}" cy="${(y + 1.5).toFixed(1)}" r="${1.8 * k}" fill="${scenePick(['#ffd56a', '#ff9ac8', '#9ad8ff', '#c8ff9a'])}"/>`; } return s; };
      const lights = string(W * .02 + 26 * k, base - 52 * k, W * .17 + 4 * k, base - 60 * k, 6) + string(W * .17 + 30 * k, base - 56 * k, W * .48, base - 46 * k, 9) + string(W * .63 + 24 * k, base - 50 * k, wx - 9 * k, base - 80 * k, 8);
      return `<defs><radialGradient id="ltGlow"><stop offset="0" stop-color="#c89aff"/><stop offset="1" stop-color="#c89aff" stop-opacity="0"/></radialGradient></defs><path d="${sceneHills(W, F * .76, 6 * k, 3, F)}" fill="${tone('#1a2a22', '#a8d0a0')}"/>${tower}${houses}${mush}${lights}`;
    }, tone('#1a2a22', '#a8d0a0'));
  },

  // Sci-Fi Town: a colony on a red world. A ringed giant hangs in the sky with two small moons, glass domes glow with life, beacons
  // blink on the masts, hover-cars glide past, and from the pad a shuttle lifts off on a column of fire and later comes back down.
  colony(box) {
    const H = innerHeight, W = sceneWidth();
    sceneSky(box, tone('#1a0c10', '#f6cfae'), tone('#24101466', '#fae0c866'), 85);
    if (sceneDark()) scenePieces(box, 40, 'twinkle', p => { p.classList.add('star'); p.style.setProperty('--y', sceneRand(0, 60) + '%'); }, [2, 6]);
    sceneEl(box, 'u-abs colony-world', scenePlanet('ringed'), `left:${W * .38}px;top:${H * .04}px;width:${W * .62}px`);
    sceneEl(box, 'u-abs colony-world', scenePlanet('rock'), `left:${W * .12}px;top:${H * .1}px;width:34px`);
    sceneEl(box, 'u-abs colony-world', scenePlanet('ice'), `left:${W * .26}px;top:${H * .22}px;width:20px`);
    const car = () => `<svg viewBox="0 0 60 16"><path d="M0 9H30" stroke="${scenePick(['#5ae0ff', '#ff6ad8', '#ffd56a'])}" stroke-width="2" opacity=".6" stroke-linecap="round"/><path d="M30 10Q34 3 44 3Q54 3 58 10Q54 13 44 13H34Q30 13 30 10Z" fill="${tone('#c8ccd8', '#e8ecf4')}"/><path d="M38 5Q44 3 50 5L48 8H40Z" fill="#5ae0ff"/></svg>`;
    sceneEvery(box, [2000, 5000], () => sceneCross(box, car(), {y: sceneRand(H * .32, H * .6), w: 44, dur: sceneRand(5000, 8000)}));
    const {over, F, k} = sceneFoot(box, 'f-colony', (W, F, k) => {
      const sand = tone('#4a1e14', '#e09a70'), sandDark = tone('#3a160e', '#c8805a'), metal = tone('#7a7e8a', '#c8ccd8'), metalDark = tone('#4a4e5a', '#9a9eaa');
      const dome = (x, base, r) => `<path d="M${x - r} ${base}A${r} ${r} 0 0 1 ${x + r} ${base}Z" fill="url(#domeGlass)"/><path d="M${x - r} ${base}A${r} ${r} 0 0 1 ${x + r} ${base}M${x - r * .5} ${base}A${r * .5} ${r} 0 0 1 ${x + r * .5} ${base}M${x - r * .87} ${base - r * .5}H${x + r * .87}" stroke="${metal}" stroke-width="1.2" fill="none"/>` +
        `<rect x="${x - r * .5}" y="${base - r * .4}" width="${r * .3}" height="${r * .4}" fill="#5c9a48" opacity=".8"/><circle cx="${x + r * .2}" cy="${base - r * .3}" r="${r * .18}" fill="#5c9a48" opacity=".8"/><rect x="${x - r - 2}" y="${base - 3 * k}" width="${2 * r + 4}" height="${4 * k}" fill="${metalDark}"/>`;
      const tube = (x0, x1, y) => `<rect x="${x0}" y="${y - 6 * k}" width="${x1 - x0}" height="${7 * k}" rx="${3 * k}" fill="${metal}"/>${Array.from({length: Math.floor((x1 - x0) / (8 * k))}, (_, i) => `<path d="M${x0 + (i + .5) * 8 * k} ${y - 6 * k}v${7 * k}" stroke="${metalDark}"/>`).join('')}`;
      const mast = (x, h) => `<path d="M${x} ${F * .74}V${F * .74 - h}" stroke="${metalDark}" stroke-width="${2 * k}"/><path d="M${x - 8 * k} ${F * .74 - h + 2 * k}Q${x} ${F * .74 - h + 8 * k} ${x + 8 * k} ${F * .74 - h + 2 * k}" stroke="${metal}" stroke-width="${2 * k}" fill="none"/><circle class="beacon" cx="${x}" cy="${F * .74 - h - 2 * k}" r="${2 * k}" fill="#ff3a3a"/>`;
      const px = W * .84;
      const pad = `<ellipse cx="${px}" cy="${F * .82}" rx="${34 * k}" ry="${7 * k}" fill="${metalDark}"/><ellipse cx="${px}" cy="${F * .81}" rx="${28 * k}" ry="${5 * k}" fill="none" stroke="#ffd56a" stroke-width="1.2" stroke-dasharray="4 4"/>`;
      return `<defs><linearGradient id="domeGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${tone('#8ad8ff', '#d8f4ff')}" stop-opacity=".55"/><stop offset="1" stop-color="${tone('#ffb347', '#ffe0a0')}" stop-opacity=".5"/></linearGradient></defs>` +
        `<path d="${sceneHills(W, F * .56, 10 * k, 3, F)}" fill="${sandDark}"/><path d="${sceneHills(W, F * .74, 6 * k, 2, F)}" fill="${sand}"/>${mast(W * .06, 44 * k)}${mast(W * .66, 56 * k)}${tube(W * .14, W * .3, F * .74)}${tube(W * .48, W * .6, F * .76)}` +
        `${dome(W * .22, F * .74, 30 * k)}${dome(W * .42, F * .76, 22 * k)}${dome(W * .58, F * .76, 14 * k)}${pad}`;
    }, tone('#4a1e14', '#e09a70'));
    const shuttle = sceneEl(over, 'u-abs shuttle', `<svg viewBox="0 0 30 60"><path class="burn" data-sprite d="M9 50Q15 74 21 50Z" fill="#ffd56a"/><path class="burn" data-sprite d="M11 50Q15 64 19 50Z" fill="#fff"/><path d="M15 2Q24 14 23 40L28 48V52H2V48L7 40Q6 14 15 2Z" fill="${tone('#d8dce8', '#f4f6fa')}"/>` +
      `<path d="M15 2Q20 8 21.5 16H8.5Q10 8 15 2Z" fill="#c8323a"/><circle cx="15" cy="24" r="3" fill="#5ae0ff"/><path d="M7 40L2 48V52H7ZM23 40L28 48V52H23Z" fill="${tone('#8a8e9a', '#aab0bc')}"/></svg>`, `left:${W * .84 - 11 * k}px;bottom:${F * .17}px;width:${22 * k}px`);
    sceneEvery(box, [4000, 8000], async () => {
      shuttle.classList.add('firing');
      const puffs = Array.from({length: 8}, (_, i) => sceneEl(over, 'u-abs launch-puff', '', `left:${W * .84}px;bottom:${F * .14}px;--dx:${(i - 3.5) * 14}px`));
      await shuttle.animate([{translate: '0 0'}, {translate: '1px 0', offset: .05}, {translate: '-1px -2px', offset: .1}, {translate: `0 ${-innerHeight}px`}], {duration: 5200, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'forwards'}).finished;
      puffs.forEach(p => p.remove());
      await sceneWait(sceneRand(3000, 6000));
      if (!box.isConnected) return;
      await shuttle.animate([{translate: `0 ${-innerHeight}px`}, {translate: '0 0'}], {duration: 4200, easing: 'cubic-bezier(.1,.6,.4,1)', fill: 'forwards'}).finished;
      shuttle.classList.remove('firing');
      shuttle.getAnimations().forEach(a => a.cancel());
    });
  },

  // Rural Village: a farm on a summer's day. The wheat ripples in waves of wind, the windpump spins over the red barn and its silo,
  // hay bales sit in the stubble, a scarecrow sways with a crow on its arm, hens peck, and the village church peeps over the hill.
  farmstead(box) {
    const H = innerHeight;
    sceneSky(box, tone('#141a20', '#cde6f4'), tone('#1a202866', '#e2f0f866'));
    for (let i = 0; i < 4; i++) sceneEl(box, 'u-cloud', '', `top:${sceneRand(4, 40).toFixed(0)}%;--d:${sceneRand(55, 85).toFixed(0)}s;--dl:${-sceneRand(0, 70).toFixed(0)}s;--c:${tone('#3a4656', '#ffffff')}`);
    sceneEvery(box, [4000, 9000], () => sceneCross(box, `<svg viewBox="0 0 70 24">${[0, 1, 2].map(i => `<g transform="translate(${i * 18} ${i % 2 * 7})">${SHAPES.bird}</g>`).join('')}</svg>`, {y: sceneRand(H * .1, H * .45), w: 44, dur: 11000, cls: 'u-flapper flock'}));
    const {W, F, k} = sceneFoot(box, 'f-farmstead', (W, F, k) => {
      const far = tone('#22301e', '#a8cc84'), field = tone('#4a4020', '#e8c86a'), wheat = tone(['#8a7430', '#a08a3a'], ['#d8a83a', '#c89a2a']);
      const village = [W * .5, W * .56, W * .62].map((x, i) => `<rect x="${x}" y="${F * .36 - 8 * k}" width="${10 * k}" height="${8 * k}" fill="${tone('#8a8070', '#fffaf0')}"/><path d="M${x - 1.5 * k} ${F * .36 - 8 * k}L${x + 5 * k} ${F * .36 - 14 * k}L${x + 11.5 * k} ${F * .36 - 8 * k}Z" fill="${tone('#5a2e24', '#b8603a')}"/>`).join('') +
        `<rect x="${W * .44}" y="${F * .36 - 22 * k}" width="${8 * k}" height="${22 * k}" fill="${tone('#8a8070', '#f4ecdc')}"/><path d="M${W * .44 - 1 * k} ${F * .36 - 22 * k}L${W * .44 + 4 * k} ${F * .36 - 36 * k}L${W * .44 + 9 * k} ${F * .36 - 22 * k}Z" fill="${tone('#3a3a4a', '#5a6a8a')}"/>`;
      const bx = W * .22, bb = F * .62, bw = 50 * k, bh = 30 * k;
      const barn = `<rect x="${bx + bw / 2 - 2 * k}" y="${bb - 50 * k}" width="${16 * k}" height="${50 * k}" fill="${tone('#8a8a92', '#c8ccd4')}"/><path d="M${bx + bw / 2 - 2 * k} ${bb - 50 * k}a${8 * k} ${7 * k} 0 0 1 ${16 * k} 0Z" fill="${tone('#6a6a72', '#a8acb4')}"/>` +
        `<path d="M${bx - bw / 2} ${bb}V${bb - bh}L${bx - bw * .3} ${bb - bh - 14 * k}H${bx + bw * .3}L${bx + bw / 2} ${bb - bh}V${bb}Z" fill="${tone('#7a1e1e', '#b8322a')}"/><path d="M${bx - bw / 2 - 2 * k} ${bb - bh}L${bx - bw * .3} ${bb - bh - 15 * k}H${bx + bw * .3}L${bx + bw / 2 + 2 * k} ${bb - bh}" stroke="${tone('#e8e0d0', '#ffffff')}" stroke-width="${2 * k}" fill="none"/>` +
        `<rect x="${bx - 10 * k}" y="${bb - 20 * k}" width="${20 * k}" height="${20 * k}" fill="none" stroke="${tone('#e8e0d0', '#ffffff')}" stroke-width="${2 * k}"/><path d="M${bx - 10 * k} ${bb - 20 * k}L${bx + 10 * k} ${bb}M${bx + 10 * k} ${bb - 20 * k}L${bx - 10 * k} ${bb}" stroke="${tone('#e8e0d0', '#ffffff')}" stroke-width="${1.4 * k}"/><rect x="${bx - 4 * k}" y="${bb - bh - 6 * k}" width="${8 * k}" height="${7 * k}" fill="${tone('#ffd56a', '#3a1a12')}"/>`;
      const px = W * .84, pb = F * .64, ph = 70 * k, hub = [px, pb - ph];
      const pump = `<path d="M${px - 12 * k} ${pb}L${px - 2 * k} ${pb - ph}M${px + 12 * k} ${pb}L${px + 2 * k} ${pb - ph}${[0, 1, 2, 3].map(i => `M${px - 12 * k + i * 2.4 * k} ${pb - i * ph / 4}L${px + 9.6 * k - i * 2.4 * k} ${pb - (i + 1) * ph / 4}M${px + 12 * k - i * 2.4 * k} ${pb - i * ph / 4}L${px - 9.6 * k + i * 2.4 * k} ${pb - (i + 1) * ph / 4}`).join('')}" stroke="${tone('#6a6e78', '#7a7e88')}" stroke-width="1.2"/>` +
        `<path d="M${hub[0]} ${hub[1]}h${20 * k}l${6 * k} ${-6 * k}v${12 * k}Z" fill="${tone('#6a6e78', '#8a8e98')}"/>` +
        `<g class="u-spin" ${pivot(hub[0], hub[1], '--d:3s')}>${Array.from({length: 12}, (_, i) => `<path d="M${hub[0]} ${hub[1]}L${hub[0] - 3 * k} ${hub[1] - 18 * k}L${hub[0] + 3 * k} ${hub[1] - 18 * k}Z" fill="${tone('#9a9ea8', '#d8dce4')}" transform="rotate(${i * 30} ${hub[0]} ${hub[1]})"/>`).join('')}<circle cx="${hub[0]}" cy="${hub[1]}" r="${3 * k}" fill="${tone('#4a4e58', '#5a5e68')}"/></g>`;
      const bale = (x, y, r) => `<circle cx="${x}" cy="${y - r}" r="${r}" fill="${tone('#8a7430', '#e0b850')}"/><circle cx="${x}" cy="${y - r}" r="${r * .6}" fill="none" stroke="${tone('#6a5a24', '#c09a3a')}" stroke-width="1.2"/><circle cx="${x}" cy="${y - r}" r="${r * .25}" fill="${tone('#6a5a24', '#c09a3a')}"/>`;
      const cx = W * .64, cb = F * .76;
      const crow = `<path d="M${cx + 12 * k} ${cb - 34 * k}c${3 * k} ${-5 * k} ${9 * k} ${-5 * k} ${10 * k} 0l${3 * k} ${1 * k}l${-3 * k} ${1 * k}c${-1 * k} ${3 * k} ${-6 * k} ${4 * k} ${-10 * k} ${2 * k}l${-4 * k} ${1 * k}Z" fill="#111"/>`;
      const scare = `<g class="u-sway" ${pivot(cx, cb, '--a:3deg;--d:3.4s')}><path d="M${cx} ${cb}V${cb - 44 * k}M${cx - 20 * k} ${cb - 32 * k}H${cx + 20 * k}" stroke="#6a4a2a" stroke-width="${2.4 * k}"/><path d="M${cx - 9 * k} ${cb - 34 * k}H${cx + 9 * k}L${cx + 7 * k} ${cb - 14 * k}H${cx - 7 * k}Z" fill="#4a6aa8"/>` +
        `<path d="M${cx - 18 * k} ${cb - 34 * k}H${cx + 18 * k}V${cb - 30 * k}H${cx - 18 * k}Z" fill="#c2362a"/><circle cx="${cx}" cy="${cb - 40 * k}" r="${5 * k}" fill="#e8d8a8"/><path d="M${cx - 9 * k} ${cb - 43 * k}H${cx + 9 * k}L${cx + 4 * k} ${cb - 43 * k}L${cx} ${cb - 52 * k}L${cx - 4 * k} ${cb - 43 * k}Z" fill="#8a6a3a"/>${crow}</g>`;
      const hen = (x, y) => `<g><ellipse cx="${x}" cy="${y - 4 * k}" rx="${5 * k}" ry="${4 * k}" fill="${tone('#c8b8a8', '#ffffff')}"/><g class="u-sway" ${pivot(x + 3 * k, y - 6 * k, `--a:30deg;--d:${sceneRand(.6, 1.2).toFixed(1)}s`)}><circle cx="${x + 5 * k}" cy="${y - 8 * k}" r="${2.4 * k}" fill="${tone('#c8b8a8', '#ffffff')}"/><path d="M${x + 7 * k} ${y - 8 * k}l${2 * k} ${.6 * k}l${-2 * k} ${.6 * k}Z" fill="#e8a030"/><path d="M${x + 4 * k} ${y - 10.4 * k}h${2 * k}" stroke="#c2362a" stroke-width="1.4"/></g><path d="M${x - 1 * k} ${y}v${-1 * k}M${x + 1 * k} ${y}v${-1 * k}" stroke="#e8a030"/></g>`;
      let tufts = ''; for (let x = -4; x < W + 6; x += 9 * k) { const y = F * sceneRand(.84, 1.02), h = sceneRand(18, 26) * k;
        tufts += `<g class="u-sway" ${pivot(x, y, `--a:6deg;--d:1.6s;--dl:${(-(x / W) * 1.6).toFixed(2)}s`)}>${[-3, 0, 3].map(dx => `<path d="M${x + dx * k} ${y}Q${x + dx * 1.4 * k} ${y - h * .6} ${x + dx * 2 * k} ${y - h}" stroke="${wheat[0]}" stroke-width="1" fill="none"/><ellipse cx="${x + dx * 2 * k}" cy="${y - h - 3 * k}" rx="${1.6 * k}" ry="${4 * k}" fill="${scenePick(wheat)}" transform="rotate(${dx * 4} ${x + dx * 2 * k} ${y - h - 3 * k})"/>`).join('')}</g>`; }
      return `<path d="${sceneHills(W, F * .38, 10 * k, 3, F)}" fill="${far}"/>${village}<path d="${sceneHills(W, F * .6, 4 * k, 2, F)}" fill="${field}"/>${pump}${barn}${bale(W * .44, F * .72, 9 * k)}${bale(W * .52, F * .74, 8 * k)}${scare}${hen(W * .06, F * .74)}${hen(W * .36, F * .78)}` +
        `<rect x="0" y="${F * .84}" width="${W}" height="${F * .16}" fill="${tone('#5a4a22', '#d8b050')}"/>${tufts}`;
    }, tone('#5a4a22', '#d8b050'));
  },

  // Coastal Town: a fishing village on a bright, breezy day. Painted cottages climb the cliff above the harbour, fishing boats bob
  // by the pier with buoys and lobster pots, waves roll in, and gulls wheel and cry overhead.
  fishingvillage(box) {
    const H = innerHeight;
    sceneSky(box, tone('#101a26', '#c8e6f8'), tone('#16202c66', '#e0f0fa66'));
    for (let i = 0; i < 4; i++) sceneEl(box, 'u-cloud', '', `top:${sceneRand(4, 40).toFixed(0)}%;--d:${sceneRand(45, 70).toFixed(0)}s;--dl:${-sceneRand(0, 60).toFixed(0)}s;--c:${tone('#3a4656', '#ffffff')}`);
    sceneEvery(box, [1500, 4000], () => sceneCross(box, `<svg viewBox="0 0 24 24">${SHAPES.bird}</svg>`, {y: sceneRand(H * .15, H * .6), w: sceneRand(14, 22), dur: sceneRand(6000, 10000), dy: sceneRand(-80, 80), cls: 'u-flapper gull'}));
    const {over, W, F, k} = sceneFoot(box, 'f-fishingvillage', (W, F, k) => {
      const sea = tone('#10243a', '#4a90c8'), cliff = tone('#3a3a34', '#a8a088'), grass = tone('#2a3a24', '#7cb05a'), wood = tone('#4a3424', '#8a6040');
      const paints = tone(['#5a6a8a', '#8a6a5a', '#6a8a7a', '#8a8a6a', '#7a5a7a'], ['#f4a0a0', '#a0d0f4', '#f4e0a0', '#a8e0b8', '#ffffff', '#d8b8f0']);
      const rock = `M0 ${F * .1}C${W * .1} ${F * .08} ${W * .2} ${F * .16} ${W * .26} ${F * .3}C${W * .32} ${F * .44} ${W * .36} ${F * .52} ${W * .4} ${F * .62}V${F}H0Z`;
      let homes = '';
      for (const [row, y, x1] of [[0, F * .22, W * .2], [1, F * .38, W * .28], [2, F * .54, W * .34]]) for (let x = 2 + row * 4; x < x1;) { const w = sceneRand(14, 20) * k, h = sceneRand(10, 14) * k;
        homes += `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${scenePick(paints)}"/><path d="M${x - 1.5} ${y - h}L${x + w / 2} ${y - h - 7 * k}L${x + w + 1.5} ${y - h}Z" fill="${tone('#3a3a44', '#5a5a6a')}"/><rect x="${x + w * .3}" y="${y - h * .65}" width="${3 * k}" height="${3.4 * k}" fill="${tone('#ffd56a', '#3a5a8a')}"/>`; x += w + sceneRand(1, 4) * k; }
      const deck = F * .58;
      let pier = `<rect x="${W * .4}" y="${deck}" width="${W * .56}" height="${4 * k}" fill="${wood}"/>`;
      for (let x = W * .42; x < W * .96; x += 18 * k) pier += `<rect x="${x}" y="${deck}" width="${3 * k}" height="${F * .3}" fill="${wood}"/>`;
      pier += `<rect x="${W * .74}" y="${deck - 6 * k}" width="${8 * k}" height="${6 * k}" fill="none" stroke="${tone('#8a6a4a', '#c8a070')}"/><rect x="${W * .78}" y="${deck - 5 * k}" width="${7 * k}" height="${5 * k}" fill="none" stroke="${tone('#8a6a4a', '#c8a070')}"/><path d="M${W * .58} ${deck}v${-10 * k}h${1.4 * k}v${10 * k}" fill="${wood}"/>`;
      const boat = (x, y, s, hull, cab) => `<g ${sceneRock(x, y, sceneRand(2.6, 3.6).toFixed(1))}><path d="M${x - 18 * s} ${y - 6 * s}H${x + 20 * s}L${x + 14 * s} ${y + 4 * s}H${x - 14 * s}Z" fill="${hull}"/><path d="M${x - 18 * s} ${y - 6 * s}H${x + 20 * s}" stroke="#ffffff" stroke-width="1.4"/><rect x="${x - 6 * s}" y="${y - 14 * s}" width="${12 * s}" height="${8 * s}" fill="${cab}"/>` +
        `<rect x="${x - 3 * s}" y="${y - 12 * s}" width="${4 * s}" height="${3 * s}" fill="#9ad8ff"/><path d="M${x + 10 * s} ${y - 6 * s}V${y - 28 * s}L${x - 14 * s} ${y - 6 * s}" stroke="${tone('#8a8a8a', '#5a5a5a')}" stroke-width="1" fill="none"/></g>`;
      const buoy = (x, y, c) => `<g ${sceneRock(x, y, 2.4)}><path d="M${x - 3 * k} ${y}L${x} ${y - 9 * k}L${x + 3 * k} ${y}Z" fill="${c}"/><rect x="${x - 3 * k}" y="${y - 4 * k}" width="${6 * k}" height="${2 * k}" fill="#fff"/></g>`;
      let waves = ''; for (let i = 0; i < 4; i++) waves += `<path class="sea-roll" style="--d:${(5 + i).toFixed(0)}s" d="${sceneWaveLine(W + 80, F * (.66 + i * .09), 2.6 * k, 40)}" stroke="${tone('#4a7aa8', '#ffffff')}" stroke-width="1.2" fill="none" opacity=".6"/>`;
      return `<rect x="0" y="${F * .5}" width="${W}" height="${F * .5}" fill="${sea}"/>${waves}<path d="${rock}" fill="${cliff}"/><path d="M0 ${F * .1}C${W * .1} ${F * .08} ${W * .2} ${F * .16} ${W * .26} ${F * .3}L${W * .22} ${F * .3}C${W * .16} ${F * .2} ${W * .08} ${F * .14} 0 ${F * .16}Z" fill="${grass}"/>${homes}` +
        `${pier}${boat(W * .54, F * .78, k, '#2a5aa8', '#f4f0e8')}${boat(W * .84, F * .86, .9 * k, '#c2362a', '#f4f0e8')}${buoy(W * .45, F * .9, '#e8a030')}${buoy(W * .97, F * .7, '#c2362a')}`;
    }, tone('#10243a', '#4a90c8'));
  },

  // Mountain Town: an alpine village in the snow. Great peaks rise behind it, a cable car glides up to the summit station and back,
  // an eagle circles, snow drifts down, and the chalets' windows glow warm as their chimneys smoke among the pines.
  alpine(box) {
    const W = sceneWidth(), H = innerHeight, F = Math.min(H * .19, 160);
    sceneSky(box, tone('#0e1624', '#c8e0f6'), tone('#141c2c66', '#dceaf866'), 80);
    const mh = H * .42, top = H - mh;
    const snow = tone('#c8d0e0', '#ffffff'), rockC = tone('#2a3040', '#8a96aa'), rockFar = tone('#222838', '#a8b4c8');
    const peak = (x, h, w) => `<path d="M${x - w} ${mh}L${x} ${mh - h}L${x + w} ${mh}Z"/><path d="M${x} ${mh - h}L${x + w * .3} ${mh - h * .7}L${x + w * .12} ${mh - h * .74}L${x} ${mh - h * .64}L${x - w * .14} ${mh - h * .76}L${x - w * .3} ${mh - h * .7}Z" fill="${snow}"/>`;
    const sx = W * .82, sy = mh - mh * .78;
    sceneEl(box, 'u-abs alpine-peaks', `<svg viewBox="0 0 ${W} ${mh}" preserveAspectRatio="none" style="width:100%;height:100%"><g fill="${rockFar}" opacity=".8">${peak(W * .14, mh * .62, W * .3)}${peak(W * .5, mh * .7, W * .28)}</g>` +
      `<g fill="${rockC}">${peak(W * .82, mh * .82, W * .34)}${peak(W * .32, mh * .5, W * .24)}</g><rect x="${sx - 12}" y="${sy - 10}" width="24" height="12" fill="${tone('#5a4a3a', '#a8784a')}"/><path d="M${sx - 14} ${sy - 10}L${sx} ${sy - 18}L${sx + 14} ${sy - 10}Z" fill="${snow}"/>` +
      `<path d="M${W * .06} ${mh + 40}L${sx} ${sy - 6}" stroke="${tone('#8a8a9a', '#4a4a5a')}" stroke-width="1"/></svg>`, `left:0;top:${top}px;width:${W}px;height:${mh}px`);
    const x0 = W * .06, y0 = top + mh + 40, x1 = sx, y1 = top + sy - 6;
    const car = sceneEl(box, 'u-abs gondola', `<svg viewBox="0 0 20 30"><path d="M10 0V8" stroke="#3a3a44" stroke-width="1.2"/><rect x="2" y="8" width="16" height="16" rx="3" fill="#c2362a"/><rect x="4" y="11" width="12" height="6" rx="1" fill="#9ad8ff"/><rect x="2" y="22" width="16" height="2" fill="#7a1e1e"/></svg>`, `left:${x0 - 10}px;top:${y0}px;width:20px`);
    const along = t => `${(x1 - x0) * t}px ${(y1 - y0) * t}px`;
    if (sceneStill()) car.style.translate = along(.62);
    else sceneRepeat(box, async () => {
      await car.animate([{translate: along(.35)}, {translate: along(.98)}], {duration: 14000, easing: 'ease-in-out', fill: 'forwards'}).finished;
      await sceneWait(2000);
      await car.animate([{translate: along(.98)}, {translate: along(.35)}], {duration: 14000, easing: 'ease-in-out', fill: 'forwards'}).finished;
      await sceneWait(2000);
    });
    sceneEl(box, 'u-abs hawk-orbit eagle', `<svg viewBox="0 0 40 24"><path d="M20 4C16 8 8 8 0 12C8 13 14 13 18 14L16 22H24L22 14C26 13 32 13 40 12C32 8 24 8 20 4Z" fill="${tone('#0a0c12', '#3a2a1e')}"/></svg>`, `left:${W * .3}px;top:${H * .16}px;--start:120deg;--rx:70px`);
    scenePieces(box, 34, 'fall', p => p.classList.add('snowdot'), [10, 18]);
    const {over, k} = sceneFoot(box, 'f-alpine', (W, F, k) => {
      const ground = tone('#c8d0de', '#ffffff'), wood = tone('#5a3a24', '#9a6234'), woodDark = tone('#3a2416', '#6a4020');
      const chalet = (x, base, s) => `<rect x="${x - 18 * s}" y="${base - 22 * s}" width="${36 * s}" height="${22 * s}" fill="${wood}"/>${[0, 1, 2, 3].map(i => `<path d="M${x - 18 * s} ${base - 4 * s - i * 5 * s}H${x + 18 * s}" stroke="${woodDark}" stroke-width=".7"/>`).join('')}` +
        `<path d="M${x - 24 * s} ${base - 20 * s}L${x} ${base - 40 * s}L${x + 24 * s} ${base - 20 * s}Z" fill="${woodDark}"/><path d="M${x - 25 * s} ${base - 19 * s}L${x} ${base - 41 * s}L${x + 25 * s} ${base - 19 * s}L${x + 20 * s} ${base - 20 * s}L${x} ${base - 37 * s}L${x - 20 * s} ${base - 20 * s}Z" fill="${ground}"/>` +
        `<rect x="${x - 12 * s}" y="${base - 18 * s}" width="${7 * s}" height="${7 * s}" fill="#ffd56a"/><rect x="${x + 5 * s}" y="${base - 18 * s}" width="${7 * s}" height="${7 * s}" fill="#ffd56a"/><rect x="${x - 4 * s}" y="${base - 30 * s}" width="${8 * s}" height="${6 * s}" fill="#ffd56a"/>` +
        `<path d="M${x - 19 * s} ${base - 10 * s}H${x + 19 * s}" stroke="${woodDark}" stroke-width="${2 * s}"/>${Array.from({length: 9}, (_, i) => `<path d="M${x - 18 * s + i * 4.5 * s} ${base - 10 * s}v${-4 * s}" stroke="${woodDark}"/>`).join('')}<rect x="${x + 10 * s}" y="${base - 38 * s}" width="${4 * s}" height="${9 * s}" fill="${woodDark}"/>`;
      const church = `<rect x="${W * .5 - 7 * k}" y="${F * .62 - 40 * k}" width="${14 * k}" height="${40 * k}" fill="${tone('#a8a098', '#f4f0e8')}"/><ellipse cx="${W * .5}" cy="${F * .62 - 46 * k}" rx="${7 * k}" ry="${8 * k}" fill="${tone('#3a2a2a', '#7a3a2a')}"/><path d="M${W * .5} ${F * .62 - 54 * k}v${-8 * k}" stroke="${tone('#3a2a2a', '#7a3a2a')}" stroke-width="1.4"/><circle cx="${W * .5}" cy="${F * .62 - 28 * k}" r="${3 * k}" fill="${tone('#e8c26a', '#3a3a44')}"/>`;
      const station = `<rect x="${W * .06 - 12 * k}" y="${F * .5}" width="${24 * k}" height="${16 * k}" fill="${wood}"/><path d="M${W * .06 - 15 * k} ${F * .5}L${W * .06} ${F * .5 - 8 * k}L${W * .06 + 15 * k} ${F * .5}Z" fill="${ground}"/>`;
      let pines = ''; for (const [x, b, h] of [[W * .18, F * .7, 46], [W * .27, F * .66, 34], [W * .62, F * .64, 40], [W * .94, F * .7, 50], [W * .72, F * .74, 30], [W * .38, F * .78, 28]]) pines += scenePine(x, b, h * k, tone('#1a2c26', '#2f5a40'), ground);
      return `<path d="${sceneHills(W, F * .56, 10 * k, 3, F)}" fill="${ground}"/>${station}${church}${pines}${chalet(W * .3, F * .9, k)}${chalet(W * .78, F * .86, .85 * k)}<path d="${sceneHills(W, F * .9, 3 * k, 4, F)}" fill="${ground}"/>`;
    }, tone('#c8d0de', '#ffffff'));
    sceneChimney(over, W * .3 + 12 * k, F, F * .9 - 38 * k, 3, tone('#8a8a96', '#d8d8e0'));
    sceneChimney(over, W * .78 + 10 * k, F, F * .86 - 33 * k, 3, tone('#8a8a96', '#d8d8e0'));
  }
});
for (const [scene, places] of Object.entries({
  chart: [['Place', 'Continent']], countryside: [['Place', 'Country']], rift: [['Place', 'Dimension']], kingdoms: [['Place', 'Realm']],
  harbour: [['City', 'Coastal']], rivertown: [['City', 'Inland']], acropolis: [['City', 'Ancient Greek']],
  frontier: [['Town', 'Western']], burgh: [['Town', 'Medieval']], lanterntown: [['Town', 'Fantasy']], colony: [['Town', 'Sci Fi']],
  farmstead: [['Town', 'Rural']], fishingvillage: [['Town', 'Coastal']], alpine: [['Town', 'Mountainous']]
})) for (const [section, key] of places) if (catalog[section]?.[key]) catalog[section][key].scene = scene;
