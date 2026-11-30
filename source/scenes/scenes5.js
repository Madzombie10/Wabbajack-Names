// Scenes for the Bits n Bobs: factions, religions, banks, relics, bands and plants, built with the toolkit in scenes3.js.

// A string of little flags or lights hanging between two points, as SVG. `item(x, y, i)` draws each thing along it.
function sceneSwag(x0, y0, x1, y1, sag, n, item, line = '#5a4a3a') {
  const cx = (x0 + x1) / 2, cy = Math.max(y0, y1) + sag;
  let s = `<path d="M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}" stroke="${line}" stroke-width="1" fill="none"/>`;
  for (let i = 1; i < n; i++) { const t = i / n, x = (1 - t) ** 2 * x0 + 2 * t * (1 - t) * cx + t * t * x1, y = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * cy + t * t * y1; s += item(x, y, i); }
  return s;
}
// Little silhouettes for shop signs and stencils, drawn in a 24 × 24 box.
const SIGNS = {
  key: '<circle cx="7" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M11 12H22M18 12v4M21 12v3" stroke="currentColor" stroke-width="2.4" fill="none"/>',
  boot: '<path d="M7 3H13V14L20 15Q22 16 22 19V21H5V19L7 17Z"/>',
  anvil: '<path d="M2 8H20Q22 8 22 10Q17 11 15 13V16H18V20H6V16H9V13Q5 12 4 10H2Z"/>',
  book: '<path d="M2 5Q7 3 12 6Q17 3 22 5V20Q17 18 12 21Q7 18 2 20Z"/><path d="M12 6V21" stroke="#0006" stroke-width="1"/>',
  lantern: '<path d="M9 2H15V4H9ZM8 5H16L17 18H7ZM6 18H18V21H6Z"/><path d="M10 7H14V16H10Z" fill="#ffd56a"/>',
  scroll: '<path d="M5 4H19V18Q19 21 16 21H5Q2 21 2 18V7Q2 4 5 4Z"/><path d="M6 9H15M6 12H15M6 15H12" stroke="#0006" stroke-width="1.2"/>',
  star: '<circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4L14.3 9.6L20.4 9.9L15.7 13.8L17.2 19.7L12 16.4L6.8 19.7L8.3 13.8L3.6 9.9L9.7 9.6Z"/>',
  bolt: '<path d="M14 1L4 14H11L9 23L20 9H13Z"/>',
  chain: '<rect x="1" y="8" width="10" height="8" rx="4" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="14" y="8" width="9" height="8" rx="4" fill="none" stroke="currentColor" stroke-width="2.4" transform="rotate(-18 18 12)"/>',
  bird: '<path d="M2 14C6 10 9 10 12 13C15 8 19 6 23 7C19 9 17 13 15 17C11 18 6 17 2 14Z"/>'
};
// A shield with a heraldic design, at (x, y) with width w.
function sceneShield(x, y, w, [field, charge], design) {
  const h = w * 1.2, d = `M${x - w / 2} ${y}H${x + w / 2}V${y + h * .45}Q${x + w / 2} ${y + h * .85} ${x} ${y + h}Q${x - w / 2} ${y + h * .85} ${x - w / 2} ${y + h * .45}Z`;
  const id = 'sh' + Math.random().toString(36).slice(2, 8);
  const marks = {
    cross: `<path d="M${x - w * .1} ${y}h${w * .2}v${h}h${-w * .2}ZM${x - w / 2} ${y + h * .32}h${w}v${h * .18}h${-w}Z"/>`,
    chevron: `<path d="M${x - w / 2} ${y + h * .78}L${x} ${y + h * .3}L${x + w / 2} ${y + h * .78}V${y + h * .98}L${x} ${y + h * .52}L${x - w / 2} ${y + h * .98}Z"/>`,
    bend: `<path d="M${x - w / 2} ${y}h${w * .3}L${x + w / 2} ${y + h * .8}v${h * .3}Z"/>`,
    quarter: `<path d="M${x - w / 2} ${y}H${x}V${y + h * .45}H${x - w / 2}ZM${x} ${y + h * .45}H${x + w / 2}V${y + h}H${x}Z"/>`,
    pale: `<path d="M${x - w * .16} ${y}h${w * .32}v${h}h${-w * .32}Z"/>`,
    star: `<path transform="translate(${x - w * .3} ${y + h * .18}) scale(${w * .6 / 24})" d="M12 2L14.6 8.6L21.5 9.2L16.2 13.7L17.9 20.6L12 16.8L6.1 20.6L7.8 13.7L2.5 9.2L9.4 8.6Z"/>`
  };
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${field}"/><g clip-path="url(#${id})" fill="${charge}">${marks[design]}</g><path d="${d}" fill="none" stroke="#c9a43a" stroke-width="${(w * .06).toFixed(1)}"/>`;
}
// A candle at (x, base): a stick of wax with a flickering flame and a soft glow.
const sceneCandle = (x, base, h, w = 4, wax = '#f0e6d2') => `<circle class="u-pulse" style="--d:${sceneRand(.5, .9).toFixed(2)}s;--lo:.55" cx="${x}" cy="${base - h - w * 1.6}" r="${w * 3.4}" fill="url(#candleGlow)"/>` +
  `<rect x="${x - w / 2}" y="${base - h}" width="${w}" height="${h}" fill="${wax}"/><path class="u-flame" style="--d:${sceneRand(.35, .6).toFixed(2)}s" d="${flameD(x, base - h - .5, w * .9, w * 2.6)}" fill="#ffc45a"/>`;
const CANDLE_GLOW = '<radialGradient id="candleGlow"><stop offset="0" stop-color="#ffc45a" stop-opacity=".55"/><stop offset="1" stop-color="#ffc45a" stop-opacity="0"/></radialGradient>';

Object.assign(categoryScenes, {
  // Dead city: the end of the world, a few years on. Broken skyscrapers stand against a smoky dusk, a crane leans over a tower
  // that fell against its neighbour, smoke rises from the ruins and ash drifts down. A few windows still flicker where someone
  // has a lamp. Crows cross the sky, and now and then a slow, stooped figure shuffles along the road past the abandoned cars.
  deadcity(box) {
    const W = sceneWidth(), H = innerHeight;
    sceneSky(box, tone('#141614', '#cfc8b8'), tone('#3a2a1e88', '#e6d4b888'), 80);
    sceneEl(box, 'u-fill', '', `background:radial-gradient(ellipse 70% 30% at 70% 62%,${tone('#7a3a1a55', '#e8a07055')},transparent 70%)`);
    const F = Math.min(H * .19, 160), k = F / 160, base = H - F + 18 * k, steel = tone('#1d1f22', '#8a867c'), steel2 = tone('#26292c', '#9c968a'), lamp = '#ffc861';
    // The skyline: towers with broken tops, some windows still lit.
    const tower = (x, w, h, broken, c, tilt = 0) => {
      let top = `M${x} ${base}V${base - h}`;
      if (broken) { const n = 5; for (let i = 1; i <= n; i++) top += `L${x + w * i / n} ${base - h + sceneRand(0, h * .14) * (i % 2 ? 1 : .3)}`; }
      else top += `H${x + w}`;
      let win = '';
      for (let y = base - h + 18 * k; y < base - 10 * k; y += 11 * k) for (let wx = x + 5 * k; wx < x + w - 6 * k; wx += 9 * k) {
        const r = Math.random();
        if (r < .025) win += `<rect class="u-pulse" style="--d:${sceneRand(1.5, 4).toFixed(1)}s;--lo:.25" x="${wx}" y="${y}" width="${4 * k}" height="${6 * k}" fill="${lamp}"/>`;
        else if (r < .55) win += `<rect x="${wx}" y="${y}" width="${4 * k}" height="${6 * k}" fill="${tone('#0b0c0d', '#6e6a60')}" opacity=".8"/>`;
      }
      return `<g transform="rotate(${tilt} ${x + w / 2} ${base})"><path d="${top}V${base}Z" fill="${c}"/>${win}</g>`;
    };
    let sky = '';
    const plan = [[.02, .13, .52, 1], [.13, .1, .34, 0], [.22, .14, .62, 1], [.37, .09, .4, 1], [.47, .16, .7, 1], [.64, .11, .45, 0], [.76, .13, .58, 1], [.9, .12, .38, 1]];
    for (const [px, pw, ph, b] of plan) sky += tower(W * px, W * pw, (H * .5) * ph, b, Math.random() < .5 ? steel : steel2);
    // A tower fallen against its neighbour, and a crane leaning over the gap.
    sky += tower(W * .31, W * .08, H * .5 * .5, 1, steel2, 14);
    const cx = W * .58, cy = base - H * .5 * .72;
    sky += `<path d="M${cx} ${base - H * .5 * .55}L${cx + 4 * k} ${cy}" stroke="${steel2}" stroke-width="${4 * k}"/><path d="M${cx - 40 * k} ${cy + 10 * k}L${cx + 70 * k} ${cy - 6 * k}" stroke="${steel2}" stroke-width="${3 * k}"/><path d="M${cx + 60 * k} ${cy - 5 * k}V${cy + 30 * k}" stroke="${steel2}" stroke-width="1"/>`;
    sceneEl(box, 'u-abs deadcity-sky', `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" width="${W}" height="${H}">${sky}</svg>`, `left:0;top:0;width:${W}px;height:${H}px;opacity:${tone(.9, .55)}`);
    // Smoke from the ruins, and ash on the wind.
    for (const [x, h] of [[W * .25, .38], [W * .72, .3]]) for (let i = 0; i < 3; i++) sceneEl(box, 'u-smoke big', '', `left:${x}px;bottom:${H * h}px;--c:${tone('#3a3632', '#8a8276')};--d:${sceneRand(9, 13).toFixed(1)}s;--dl:${-i * 4}s`);
    scenePieces(box, 22, 'fall', p => { p.classList.add('u-glitter'); p.style.color = tone('#8a847a', '#6a645a'); }, [14, 24]);
    // The street: cracked road, abandoned cars, a toppled sign.
    const {over} = sceneFoot(box, 'f-deadcity', (W, F, k) => {
      const road = tone('#1a1b1c', '#7a766c'), car = (x, c, flip) => `<g transform="translate(${x} ${F * .9}) scale(${flip ? -k : k} ${k})"><path d="M-34 0V-12L-24 -14L-14 -24H12L22 -14L34 -12V0Z" fill="${c}"/><path d="M-12 -21H-2V-14H-19ZM1 -21H10L18 -14H1Z" fill="${tone('#0b0c0d', '#4a4a46')}"/><circle cx="-20" cy="0" r="6" fill="${tone('#0b0b0b', '#2a2a28')}"/><circle cx="20" cy="0" r="6" fill="${tone('#0b0b0b', '#2a2a28')}"/></g>`;
      const cracks = Array.from({length: 6}, () => { const x = sceneRand(0, W); return `<path d="M${x} ${F * .74}l${sceneRand(-14, 14)} ${8 * k}l${sceneRand(-10, 10)} ${9 * k}l${sceneRand(-8, 8)} ${10 * k}" stroke="${tone('#0a0a0a', '#5a564c')}" stroke-width="1" fill="none"/>`; }).join('');
      const sign = `<g transform="rotate(-62 ${W * .55} ${F * .92})"><path d="M${W * .55} ${F * .92}V${F * .4}" stroke="${tone('#3a3e42', '#5a5e62')}" stroke-width="${2.4 * k}"/><rect x="${W * .55 - 14 * k}" y="${F * .4 - 10 * k}" width="${28 * k}" height="${12 * k}" fill="${tone('#2a5a3a', '#3a7a4a')}"/></g>`;
      const tyres = [0, 1, 2].map(i => `<ellipse cx="${W * .86}" cy="${F * .93 - i * 7 * k}" rx="${13 * k}" ry="${4.5 * k}" fill="none" stroke="${tone('#0d0d0d', '#2a2a28')}" stroke-width="${4 * k}"/>`).join('');
      return `<rect x="0" y="${F * .7}" width="${W}" height="${F * .3}" fill="${road}"/><path d="M0 ${F * .84}H${W}" stroke="${tone('#6a6040', '#b8a870')}" stroke-width="${2 * k}" stroke-dasharray="${14 * k} ${16 * k}" opacity=".5"/>${cracks}` +
        car(W * .2, tone('#3a2422', '#8a5a4a'), false) + car(W * .66, tone('#22303a', '#5a6a7a'), true) + sign + tyres;
    }, tone('#1a1b1c', '#7a766c'));
    // Crows overhead, and now and then someone (or something) shuffling past.
    const crow = '<svg viewBox="0 0 24 12" aria-hidden="true"><path d="M0 6Q6 0 12 6Q18 0 24 6Q18 3 12 8Q6 3 0 6Z" fill="currentColor"/></svg>';
    sceneEvery(box, [3000, 7000], () => sceneCross(box, crow, {y: sceneRand(H * .08, H * .3), w: sceneRand(14, 22), dur: sceneRand(9000, 14000), cls: 'deadcity-crow'}));
    const walker = `<svg viewBox="0 0 20 40" aria-hidden="true"><g fill="${tone('#0a0a0b', '#3a3632')}"><circle cx="11" cy="5" r="3.4"/><path d="M8 9Q13 8 13 12L14 23L12 24L12 33L14 39H11L9 32L7 39H4L6 31L6 22Q5 15 8 9Z"/><path d="M12 12L19 15L18 17L11 15Z"/></g></svg>`;
    sceneEvery(box, [8000, 16000], () => sceneCross(over, walker, {y: F * .62, w: 16 * k, dur: sceneRand(38000, 52000), cls: 'deadcity-walker', dy: 0}));
  },

  // Guild: a street of craft halls on market day. Bunting sways overhead, each hall hangs out its iron sign (a key, a boot, a book,
  // a lantern, a map) creaking in the breeze over striped awnings, and in the open smithy the hammer rings on the anvil in sparks.
  guildstreet(box) {
    const W = sceneWidth(), H = innerHeight;
    sceneSky(box, tone('#141824', '#f6e6c8'), tone('#1a1e2a66', '#faf0dc66'), 80);
    const flags = ['#c2362a', '#e8b830', '#2a6aa8', '#3f8a4a', '#8a4ac8'];
    const bunting = (y0, y1, sag) => sceneSwag(-10, y0, W + 10, y1, sag, 16, (x, y, i) => `<g class="u-sway" ${pivot(x, y, `--a:7deg;--d:${sceneRand(1.4, 2.4).toFixed(1)}s;--dl:${-sceneRand(0, 2).toFixed(1)}s`)}><path d="M${(x - 7).toFixed(1)} ${y.toFixed(1)}h14l-7 13Z" fill="${flags[i % flags.length]}"/></g>`, tone('#8a7a6a', '#6a5a4a'));
    sceneEl(box, 'u-fill', `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%">${bunting(H * .06, H * .1, H * .07)}${bunting(H * .2, H * .16, H * .06)}</svg>`);
    const {over, F, k} = sceneFoot(box, 'f-guildstreet', (W, F, k) => {
      const beam = tone('#2a1e16', '#5a3a26'), plaster = tone(['#5a5044', '#4a4440', '#5a4a40', '#4a4a50'], ['#f4e8d0', '#e8dcc4', '#f0dcc8', '#e4e0d8']), iron = tone('#1a1614', '#2a2420');
      const shops = [['key', '#c2362a'], ['forge', '#3f8a4a'], ['book', '#2a6aa8'], ['lantern', '#8a4ac8'], ['scroll', '#e8a030']];
      const sw = W / 4.2, base = F * .84;
      let row = '';
      shops.forEach(([sign, awn], i) => {
        const x = i * sw - sw * .1, top = F * .08, mid = F * .44;
        row += `<rect x="${x}" y="${top}" width="${sw}" height="${base - top}" fill="${plaster[i % 4]}"/><path d="M${x - 3 * k} ${top}L${x + sw / 2} ${top - 22 * k}L${x + sw + 3 * k} ${top}Z" fill="${tone('#3a2a2e', '#8a4a3a')}"/>` +
          `<path d="M${x} ${top}V${mid}M${x + sw} ${top}V${mid}M${x} ${mid}H${x + sw}M${x} ${top}L${x + sw / 2} ${mid}L${x + sw} ${top}" stroke="${beam}" stroke-width="${2 * k}" fill="none"/><rect x="${x + sw * .38}" y="${top + 8 * k}" width="${sw * .24}" height="${12 * k}" fill="#ffd56a" opacity="${tone(.85, .5)}"/>`;
        if (sign === 'forge') {
          row += `<rect x="${x + sw * .12}" y="${mid + 6 * k}" width="${sw * .76}" height="${base - mid - 6 * k}" fill="#1a0e08"/><circle class="u-pulse" style="--d:1.2s;--lo:.6" cx="${x + sw * .32}" cy="${base - 10 * k}" r="${22 * k}" fill="url(#forgeGlow)"/>` +
            `<rect x="${x + sw * .2}" y="${base - 16 * k}" width="${sw * .24}" height="${16 * k}" fill="#3a2a22"/><path class="u-flame" style="--d:.4s" d="${flameD(x + sw * .32, base - 15 * k, 12 * k, 12 * k)}" fill="#ff8a3c"/>` +
            `<path d="M${x + sw * .56} ${base - 12 * k}h${18 * k}q${3 * k} 0 ${3 * k} ${2 * k}q${-6 * k} ${1 * k} ${-8 * k} ${4 * k}v${6 * k}h${-8 * k}v${-6 * k}q${-4 * k} ${-2 * k} ${-5 * k} ${-6 * k}Z" fill="#3a3a44"/>` +
            `<g class="hammer" style="--ox:${x + sw * .9}px;--oy:${base - 22 * k}px"><path d="M${x + sw * .9} ${base - 22 * k}L${x + sw * .66} ${base - 18 * k}" stroke="#6a4a2a" stroke-width="${2 * k}"/><rect x="${x + sw * .62}" y="${base - 23 * k}" width="${7 * k}" height="${9 * k}" fill="#4a4a54"/></g>`;
        } else {
          row += `<rect x="${x + sw * .1}" y="${mid + 10 * k}" width="${sw * .44}" height="${base - mid - 16 * k}" fill="${tone('#ffd56a', '#fff6dc')}" opacity="${tone(.75, 1)}"/><path d="M${x + sw * .1} ${mid + 10 * k}h${sw * .44}v${base - mid - 16 * k}h${-sw * .44}ZM${x + sw * .32} ${mid + 10 * k}v${base - mid - 16 * k}" stroke="${beam}" stroke-width="1.4" fill="none"/>` +
            `<rect x="${x + sw * .64}" y="${mid + 14 * k}" width="${sw * .22}" height="${base - mid - 14 * k}" fill="${beam}"/>` +
            `<path d="M${x + sw * .06} ${mid + 10 * k}H${x + sw * .58}L${x + sw * .64} ${mid + 22 * k}H${x}Z" fill="${awn}"/>${[0, 1, 2, 3].map(j => `<path d="M${x + sw * (.12 + j * .13)} ${mid + 10 * k}L${x + sw * (.08 + j * .145)} ${mid + 22 * k}" stroke="#ffffffaa" stroke-width="${3 * k}"/>`).join('')}`;
          const bx = x + sw * .96, by = mid - 8 * k;
          row += `<path d="M${bx} ${by}h${-22 * k}M${bx} ${by + 8 * k}q${-10 * k} ${-2 * k} ${-14 * k} ${-8 * k}" stroke="${iron}" stroke-width="${1.6 * k}" fill="none"/>` +
            `<g class="u-sway" ${pivot(bx - 14 * k, by, `--a:9deg;--d:${sceneRand(2.2, 3.2).toFixed(1)}s`)}><path d="M${bx - 20 * k} ${by}v${5 * k}M${bx - 8 * k} ${by}v${5 * k}" stroke="${iron}"/><rect x="${bx - 25 * k}" y="${by + 5 * k}" width="${22 * k}" height="${20 * k}" rx="${3 * k}" fill="${tone('#3a2e22', '#f4e4c0')}" stroke="${iron}" stroke-width="1.4"/>` +
            `<g transform="translate(${bx - 22 * k} ${by + 7.5 * k}) scale(${16 * k / 24})" fill="${awn}" color="${awn}">${SIGNS[sign]}</g></g>`;
        }
      });
      let cobbles = ''; for (let y = base + 3 * k; y < F; y += 6 * k) for (let x = ((y / (6 * k)) % 2) * 5 * k; x < W; x += 10 * k) cobbles += `<ellipse cx="${x}" cy="${y}" rx="${4.4 * k}" ry="${2.4 * k}" fill="${tone('#2a2622', '#c8bca8')}"/>`;
      return `<defs><radialGradient id="forgeGlow"><stop offset="0" stop-color="#ff8a3c" stop-opacity=".8"/><stop offset="1" stop-color="#ff8a3c" stop-opacity="0"/></radialGradient></defs>${row}<rect x="0" y="${base}" width="${W}" height="${F - base}" fill="${tone('#3a342e', '#e0d4c0')}"/>${cobbles}`;
    }, tone('#3a342e', '#e0d4c0'));
    const sw = W / 4.2, ax = sw - sw * .1 + sw * .66;
    sceneEvery(box, [1100, 1100], () => sceneBurst(over, ax, F * .16 + 12 * k, 8, 'u-spark', {spread: 26, up: [14, 40], dur: [500, 900]}));
  },

  // Rebel: the barricade at night. Searchlights sweep the sky, a banner of defiance flies over a wall of crates, barrels and
  // sandbags, a fire burns in a drum throwing up embers, and on the wall behind, stencilled signs appear one by one.
  barricade(box) {
    const H = innerHeight;
    sceneSky(box, tone('#0e0a10', '#dcd2cc'), tone('#160e1466', '#ece4de66'), 85);
    for (const [side, dl] of [['left', 0], ['right', -4]]) sceneEl(box, 'u-abs searchlight', '', `${side}:8%;bottom:10%;--dl:${dl}s;${side === 'right' ? 'scale:-1 1;' : ''}`);
    sceneMist(box, 4, tone('#5a4a4a', '#b8aca4'), [40, 90], .22);
    scenePieces(box, 18, 'rise', p => { p.classList.add('u-glitter'); p.style.color = scenePick(['#ff8a3c', '#ffb347', '#ff5a2a']); }, [6, 11]);
    const {over, W, F, k} = sceneFoot(box, 'f-barricade', (W, F, k) => {
      const brick = tone('#3a2626', '#b8806a'), mortar = tone('#2a1a1a', '#9a6a58'), wood = tone('#4a3424', '#8a6040'), woodDark = tone('#2e2016', '#5a3a26'), sand = tone('#5a5038', '#c8b48a');
      let wall = `<rect x="0" y="${F * .08}" width="${W}" height="${F * .74}" fill="${brick}"/>`;
      for (let y = F * .08 + 7 * k; y < F * .82; y += 7 * k) wall += `<path d="M0 ${y}H${W}" stroke="${mortar}" stroke-width=".8"/>` + Array.from({length: Math.ceil(W / (16 * k))}, (_, i) => `<path d="M${i * 16 * k + ((y / (7 * k)) % 2) * 8 * k} ${y - 7 * k}v${7 * k}" stroke="${mortar}" stroke-width=".8"/>`).join('');
      const poster = (x, y, w, h, c, r) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x} ${y}h${w}l-2 ${h * .4}l2 ${h * .6}h${-w * .6}l-3 -4l-4 4h${-w * .4 + 7}Z" fill="${c}"/><path d="M${x + w * .2} ${y + h * .25}h${w * .6}M${x + w * .2} ${y + h * .45}h${w * .4}" stroke="#0006" stroke-width="${2.4 * k}"/></g>`;
      const crate = (x, y, s) => `<rect x="${x}" y="${y - s}" width="${s}" height="${s}" fill="${wood}" stroke="${woodDark}" stroke-width="1.4"/><path d="M${x} ${y - s}L${x + s} ${y}M${x + s} ${y - s}L${x} ${y}" stroke="${woodDark}" stroke-width="1.4"/>`;
      const barrel = (x, y, s) => `<rect x="${x - 9 * s}" y="${y - 26 * s}" width="${18 * s}" height="${26 * s}" rx="${3 * s}" fill="${tone('#3a3e44', '#6a7078')}"/><path d="M${x - 9 * s} ${y - 20 * s}h${18 * s}M${x - 9 * s} ${y - 6 * s}h${18 * s}" stroke="${tone('#2a2e34', '#4a5058')}" stroke-width="${2 * s}"/>`;
      let bags = ''; for (let row = 0; row < 3; row++) for (let i = 0; i < 6 - row; i++) bags += `<ellipse cx="${W * .62 + i * 14 * k + row * 7 * k}" cy="${F * .94 - row * 8 * k}" rx="${8 * k}" ry="${5 * k}" fill="${sand}" stroke="${tone('#3a3424', '#a8946a')}"/>`;
      const wheel = `<g transform="rotate(-12 ${W * .42} ${F * .78})"><circle cx="${W * .42}" cy="${F * .78}" r="${16 * k}" fill="none" stroke="${woodDark}" stroke-width="${3 * k}"/>${[0, 45, 90, 135].map(a => `<path d="M${W * .42 - 16 * k} ${F * .78}H${W * .42 + 16 * k}" stroke="${woodDark}" stroke-width="${1.6 * k}" transform="rotate(${a} ${W * .42} ${F * .78})"/>`).join('')}</g>`;
      const planks = `<path d="M${W * .2} ${F}L${W * .5} ${F * .58}" stroke="${wood}" stroke-width="${6 * k}"/><path d="M${W * .48} ${F}L${W * .3} ${F * .62}" stroke="${woodDark}" stroke-width="${5 * k}"/>`;
      const fx = W * .9, drum = `<circle class="u-pulse" style="--d:.6s;--lo:.6" cx="${fx}" cy="${F * .66}" r="${34 * k}" fill="url(#fireGlow)"/>${barrel(fx, F, 1.2 * k)}` +
        [0, 1, 2].map(i => `<path class="u-flame" style="--d:${(.35 + i * .1).toFixed(2)}s" d="${flameD(fx + (i - 1) * 6 * k, F - 30 * k, 10 * k, (22 - Math.abs(i - 1) * 6) * k)}" fill="${['#ff6a1f', '#ffd36b', '#ff6a1f'][i]}"/>`).join('');
      return `<defs><radialGradient id="fireGlow"><stop offset="0" stop-color="#ff8a3c" stop-opacity=".7"/><stop offset="1" stop-color="#ff8a3c" stop-opacity="0"/></radialGradient></defs>${wall}` +
        `${poster(W * .08, F * .16, 30 * k, 38 * k, tone('#8a7a5a', '#f4e8c8'), -4)}${poster(W * .7, F * .12, 26 * k, 34 * k, tone('#6a2a2a', '#e88a6a'), 5)}` +
        `<rect x="0" y="${F * .82}" width="${W}" height="${F * .18}" fill="${tone('#1e1a1a', '#8a8078')}"/>${planks}${crate(W * .04, F, 30 * k)}${crate(W * .14, F * .9, 24 * k)}${crate(W * .08, F - 30 * k, 22 * k)}${barrel(W * .32, F, k)}${wheel}${crate(W * .46, F, 28 * k)}${bags}` +
        sceneFlagSvg(W * .26, F * .02 - 40 * k, 40 * k, 26 * k, ['#b8282e', tone('#1a1a1a', '#2a2a2a')], {poleLength: F * .98 + 40 * k - F * .02, pole: woodDark}) + drum;
    }, tone('#1e1a1a', '#8a8078'));
    sceneWaveFlags(over, 1700);
    sceneEvery(box, [500, 900], () => sceneBurst(over, W * .9, 30 * k, 2, 'u-spark', {spread: 14, up: [40, 90], dur: [1200, 1800]}));
    sceneEvery(box, [2500, 4500], async () => {
      const s = sceneRand(30, 44) * k, mark = sceneEl(over, 'u-abs stencil', sceneSvg(SIGNS[scenePick(['star', 'bolt', 'chain', 'bird'])]),
        `left:${sceneRand(W * .3, W * .62)}px;bottom:${F * sceneRand(.36, .62)}px;width:${s}px;color:${scenePick(['#e8e0d0', '#ff4a6a', '#ffd23a', '#4ad8ff'])};rotate:${sceneRand(-12, 12).toFixed(0)}deg`);
      await mark.animate([{opacity: 0, filter: 'blur(4px)', scale: 1.15}, {opacity: .85, filter: 'blur(0)', scale: 1, offset: .08}, {opacity: .85, offset: .8}, {opacity: 0}], {duration: 9000}).finished;
      mark.remove();
    });
  },

  // Order: the great hall of a knightly order. Moonlight falls through tall arched windows, heraldic banners hang from the rafters,
  // the shields of the order line the wall above the long table, and candles flicker beside the helm of its founder.
  hall(box) {
    const W = sceneWidth(), H = innerHeight;
    sceneEl(box, 'u-fill', '', `background:linear-gradient(${tone('#140f12', '#e8e0d4')},${tone('#1a141666', '#f2ece466')} 70%,transparent 92%)`);
    for (const [x, r] of [[.1, 18], [.9, -18]]) {
      sceneEl(box, 'u-abs hall-window', `<svg viewBox="0 0 40 90"><path d="M2 90V20A18 18 0 0 1 38 20V90Z" fill="${tone('#2a3a5a', '#c8dcf0')}"/><path d="M20 2V90M2 40H38M2 64H38" stroke="${tone('#140f12', '#8a7a6a')}" stroke-width="2.4"/></svg>`, `left:${W * x - 20}px;top:${H * .1}px;width:40px`);
      sceneEl(box, 'u-abs hall-beam', '', `left:${W * x - 20}px;top:${H * .16}px;rotate:${r}deg`);
    }
    const banners = [['#8a1e2a', '#e8c26a', 'cross'], ['#1e3a6a', '#f4f0e0', 'star'], ['#1e5a3a', '#e8c26a', 'chevron'], ['#4a1e5a', '#f4f0e0', 'pale']];
    banners.forEach(([c, ch, mark], i) => {
      const x = W * (.24 + i * .17), w = 34, h = 120;
      sceneEl(box, 'u-abs u-sway hall-banner', `<svg viewBox="0 0 ${w} ${h + 10}"><path d="M0 0H${w}V${h}L${w / 2} ${h - 14}L0 ${h}Z" fill="${c}"/><path d="M0 4H${w}" stroke="#c9a43a" stroke-width="3"/>` +
        `<g transform="translate(5 26)">${sceneShield(12, 0, 24, [ch, c], mark)}</g></svg>`, `left:${x - w / 2}px;top:-4px;width:${w}px;--a:2.4deg;--d:${sceneRand(3, 5).toFixed(1)}s;--dl:${-sceneRand(0, 4).toFixed(1)}s`);
    });
    sceneWander(box, 14, ['#c8d8ff'], {size: [1.5, 2.5], y: [20, 70], reach: 30});
    sceneFoot(box, 'f-hall', (W, F, k) => {
      const stone = tone('#2e2a2c', '#c8bcac'), stoneDark = tone('#221e20', '#a89a88'), wood = tone('#4a2e1e', '#8a5a34'), cloth = tone('#5a1e24', '#a8323a');
      let wall = `<rect x="0" y="0" width="${W}" height="${F * .7}" fill="${stone}"/>`;
      for (let y = 10 * k; y < F * .7; y += 12 * k) wall += `<path d="M0 ${y}H${W}" stroke="${stoneDark}"/>` + Array.from({length: Math.ceil(W / (26 * k))}, (_, i) => `<path d="M${i * 26 * k + ((y / (12 * k)) % 2) * 13 * k} ${y - 12 * k}v${12 * k}" stroke="${stoneDark}"/>`).join('');
      const designs = ['quarter', 'chevron', 'cross', 'bend', 'star'], tinctures = [['#1e3a6a', '#e8c26a'], ['#8a1e2a', '#f4f0e0'], ['#f4f0e0', '#8a1e2a'], ['#1e5a3a', '#e8c26a'], ['#2a2a2e', '#e8c26a']];
      let shields = ''; designs.forEach((d, i) => { const x = W * (.12 + i * .19); shields += sceneShield(x, F * .1, 26 * k, tinctures[i], d); if (i < 4) shields += `<path d="M${x + W * .07} ${F * .1}l${W * .05} ${30 * k}M${x + W * .12} ${F * .1}l${-W * .05} ${30 * k}" stroke="${tone('#a8a8b0', '#6a6a72')}" stroke-width="${1.8 * k}"/>`; });
      const ty = F * .72;
      const table = `<rect x="${W * .04}" y="${ty}" width="${W * .92}" height="${6 * k}" fill="${wood}"/><path d="M${W * .04} ${ty + 6 * k}h${W * .92}v${10 * k}l-6 3h${-W * .92 + 12}l-6 -3Z" fill="${cloth}"/><path d="M${W * .08} ${ty + 16 * k}V${F}M${W * .92} ${ty + 16 * k}V${F}" stroke="${wood}" stroke-width="${5 * k}"/>`;
      const goblet = x => `<path d="M${x - 4 * k} ${ty - 12 * k}h${8 * k}q0 ${6 * k} ${-3 * k} ${7 * k}v${3 * k}h${2 * k}v${2 * k}h${-6 * k}v${-2 * k}h${2 * k}v${-3 * k}q${-3 * k} ${-1 * k} ${-3 * k} ${-7 * k}Z" fill="#c9a43a"/>`;
      const hx = W * .86, helm = `<path d="M${hx - 10 * k} ${ty}V${ty - 20 * k}Q${hx - 10 * k} ${ty - 34 * k} ${hx} ${ty - 34 * k}Q${hx + 10 * k} ${ty - 34 * k} ${hx + 10 * k} ${ty - 20 * k}V${ty}Z" fill="${tone('#8a8a94', '#b8bcc8')}"/><path d="M${hx - 8 * k} ${ty - 20 * k}H${hx + 8 * k}M${hx} ${ty - 20 * k}V${ty - 6 * k}" stroke="#1a1a1e" stroke-width="${2 * k}"/><path d="M${hx} ${ty - 34 * k}q${6 * k} ${-14 * k} ${16 * k} ${-12 * k}q${-8 * k} ${2 * k} ${-12 * k} ${12 * k}" fill="#c2362a"/>`;
      const candles = [.16, .3, .48, .62, .74].map(x => sceneCandle(W * x, ty, (14 + Math.random() * 8) * k, 3.4 * k)).join('');
      return `<defs>${CANDLE_GLOW}</defs>${wall}${shields}<rect x="0" y="${F * .7}" width="${W}" height="${F * .3}" fill="${stoneDark}"/>${table}${goblet(W * .22)}${goblet(W * .55)}${goblet(W * .68)}${candles}${helm}`;
    }, tone('#221e20', '#a89a88'));
  },

  // Religion: a great sanctum. Its rose window turns slowly in coloured light at the top of the vault, rays fall through the
  // incense to the altar where an eternal flame burns, banks of candles flicker on either side, and motes drift in the beams.
  sanctum(box) {
    const W = sceneWidth(), H = innerHeight, cx = W / 2, rw = Math.min(W * .5, 200);
    sceneEl(box, 'u-fill', '', `background:radial-gradient(ellipse at 50% 12%,${tone('#3a2a4a', '#fff4dc')},${tone('#120e18', '#f2ecf2')} 55%,transparent 90%)`);
    for (let i = 0; i < 5; i++) sceneEl(box, 'u-abs sanctum-ray', '', `left:${cx}px;top:${H * .08 + rw / 2}px;rotate:${(i - 2) * 9}deg;--dl:${-i * 1.3}s`);
    let petals = ''; const cols = ['#c2362a', '#2a6ad0', '#e8b830', '#3f9a5a', '#8a4ac8', '#2a9ac8'];
    for (let i = 0; i < 12; i++) petals += `<path d="M50 50L${50 + 44 * Math.cos((i - .5) * Math.PI / 6)} ${50 + 44 * Math.sin((i - .5) * Math.PI / 6)}A44 44 0 0 1 ${50 + 44 * Math.cos((i + .5) * Math.PI / 6)} ${50 + 44 * Math.sin((i + .5) * Math.PI / 6)}Z" fill="${cols[i % 6]}"/>`;
    for (let i = 0; i < 12; i++) petals += `<circle cx="${50 + 30 * Math.cos(i * Math.PI / 6)}" cy="${50 + 30 * Math.sin(i * Math.PI / 6)}" r="8" fill="${cols[(i + 3) % 6]}" stroke="#1a1418" stroke-width="1.6"/>`;
    sceneEl(box, 'u-abs rose-window', `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#1a1418"/><g class="u-spin" style="--ox:50px;--oy:50px;--d:90s">${petals}<path d="M50 6V94M6 50H94M19 19L81 81M81 19L19 81" stroke="#1a1418" stroke-width="2"/></g>` +
      `<circle cx="50" cy="50" r="12" fill="#ffd56a" stroke="#1a1418" stroke-width="2"/><circle cx="50" cy="50" r="47" fill="none" stroke="#c9a43a" stroke-width="2"/></svg>`, `left:${cx - rw / 2}px;top:${H * .08}px;width:${rw}px`);
    sceneWander(box, 20, ['#ffe8a8'], {size: [1.5, 3], x: [25, 75], y: [20, 80], reach: 30});
    const {over, F, k} = sceneFoot(box, 'f-sanctum', (W, F, k) => {
      const stone = tone('#3a3240', '#e4dcd0'), stoneLight = tone('#4a4250', '#f0e8dc'), gold = '#c9a43a';
      let steps = ''; for (let i = 0; i < 3; i++) steps += `<rect x="${W * (.3 - i * .08)}" y="${F * (.7 + i * .1)}" width="${W * (.4 + i * .16)}" height="${F * .1}" fill="${i % 2 ? stone : stoneLight}"/>`;
      const altar = `<rect x="${W * .38}" y="${F * .44}" width="${W * .24}" height="${F * .26}" fill="${stoneLight}"/><rect x="${W * .36}" y="${F * .42}" width="${W * .28}" height="${4 * k}" fill="${gold}"/><path d="M${W * .42} ${F * .5}h${W * .16}v${F * .14}h${-W * .16}Z" fill="${tone('#5a1e2a', '#a8323a')}"/><path d="M${cx} ${F * .52}v${F * .1}M${cx - 6 * k} ${F * .56}h${12 * k}" stroke="${gold}" stroke-width="${2 * k}"/>` +
        `<path d="M${cx - 10 * k} ${F * .42}l${4 * k} ${-10 * k}h${12 * k}l${4 * k} ${10 * k}Z" fill="${gold}"/><circle class="u-pulse" style="--d:1s;--lo:.6" cx="${cx}" cy="${F * .26}" r="${30 * k}" fill="url(#candleGlow)"/>` +
        [0, 1, 2].map(i => `<path class="u-flame" style="--d:${(.4 + i * .12).toFixed(2)}s" d="${flameD(cx + (i - 1) * 4 * k, F * .32, 8 * k, (20 - Math.abs(i - 1) * 6) * k)}" fill="${['#ff9a3c', '#fff0b0', '#ff9a3c'][i]}"/>`).join('');
      const rack = x0 => { let s = `<path d="M${x0} ${F * .7}h${W * .22}l${-8 * k} ${-24 * k}h${-W * .22 + 16 * k}Z" fill="${tone('#2a2228', '#8a7a6a')}"/>`; for (let r = 0; r < 3; r++) for (let i = 0; i < 6 - r; i++) s += sceneCandle(x0 + 10 * k + r * 6 * k + i * (W * .22 - 24 * k) / 6, F * .7 - r * 8 * k, (6 + Math.random() * 4) * k, 2.4 * k); return s; };
      return `<defs>${CANDLE_GLOW}</defs>${steps}${rack(W * .03)}${rack(W * .75)}${altar}`;
    }, tone('#3a3240', '#e4dcd0'));
    sceneChimney(over, W * .2, F, F * .5, 2, tone('#8a7a9a', '#c8b8c8'));
  },

  // Faith: a quiet chapel on a sunny day. Light pours through tall stained-glass windows, laying pools of colour on the floor that
  // slowly move as the sun crosses the sky; lilies stand by the lectern, a single candle burns and a dove passes the window.
  chapel(box) {
    const W = sceneWidth(), H = innerHeight;
    sceneEl(box, 'u-fill', '', `background:linear-gradient(${tone('#16141c', '#f8f2e6')},${tone('#1a182066', '#faf6ee66')} 70%,transparent 92%)`);
    const glass = (flip) => { const cols = ['#c2362a', '#2a6ad0', '#e8b830', '#3f9a5a', '#8a4ac8']; let s = '';
      for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) s += `<rect x="${4 + c * 16}" y="${22 + r * 16}" width="16" height="16" fill="${cols[(r * 2 + c + (flip ? 2 : 0)) % 5]}"/>`;
      return `<svg viewBox="0 0 40 124"><defs><clipPath id="lancet${flip ? 'b' : 'a'}"><path d="M4 124V30Q4 8 20 2Q36 8 36 30V124Z"/></clipPath></defs><g clip-path="url(#lancet${flip ? 'b' : 'a'})">${s}<circle cx="20" cy="18" r="8" fill="${cols[flip ? 4 : 2]}"/></g>` +
        `<path d="M4 124V30Q4 8 20 2Q36 8 36 30V124ZM20 6V124M4 54H36M4 86H36" fill="none" stroke="${tone('#16141c', '#5a4a3a')}" stroke-width="2.4"/></svg>`; };
    for (const [x, flip] of [[.08, false], [.92, true]]) {
      sceneEl(box, 'u-abs chapel-window', glass(flip), `left:${W * x - 20}px;top:${H * .12}px;width:40px`);
      sceneEl(box, 'u-abs chapel-beam', '', `left:${W * x}px;top:${H * .2}px;--r:${flip ? 16 : -16}deg;--dl:${flip ? -6 : 0}s`);
    }
    sceneWander(box, 14, ['#fff0c0'], {size: [1.5, 3], y: [25, 80], reach: 30});
    sceneEvery(box, [7000, 14000], () => sceneCross(box, `<svg viewBox="0 0 24 24">${SHAPES.bird}</svg>`, {y: sceneRand(H * .1, H * .3), w: 20, dur: 9000, cls: 'u-flapper dove-white'}));
    const {over, F, k} = sceneFoot(box, 'f-chapel', (W, F, k) => {
      const floor = tone('#2a2428', '#e8dcc8'), wood = tone('#4a2e1e', '#9a6a40'), woodDark = tone('#2e1c12', '#6a4628');
      let tiles = ''; for (let i = 0; i < 9; i++) tiles += `<path d="M${W / 2 + (i - 4) * W * .06} ${F * .42}L${W / 2 + (i - 4) * W * .22} ${F}" stroke="${tone('#221e22', '#d8ccb6')}" stroke-width="1"/>`;
      for (let y = F * .5; y < F; y += (y - F * .3) * .22) tiles += `<path d="M0 ${y}H${W}" stroke="${tone('#221e22', '#d8ccb6')}" stroke-width="1"/>`;
      const pew = (x0, x1, y) => `<rect x="${x0}" y="${y - 22 * k}" width="${x1 - x0}" height="${5 * k}" fill="${wood}"/><rect x="${x0}" y="${y - 10 * k}" width="${x1 - x0}" height="${4 * k}" fill="${woodDark}"/><path d="M${x0 + 3 * k} ${y - 22 * k}V${y}M${x1 - 3 * k} ${y - 22 * k}V${y}" stroke="${woodDark}" stroke-width="${4 * k}"/>`;
      const lx = W / 2, lectern = `<path d="M${lx - 3 * k} ${F * .82}V${F * .52}h${6 * k}V${F * .82}Z" fill="${wood}"/><path d="M${lx - 14 * k} ${F * .86}h${28 * k}l${-6 * k} ${-6 * k}h${-16 * k}Z" fill="${woodDark}"/><path d="M${lx - 16 * k} ${F * .52}L${lx + 16 * k} ${F * .48}L${lx + 14 * k} ${F * .42}L${lx - 14 * k} ${F * .46}Z" fill="${wood}"/>` +
        `<path d="M${lx - 13 * k} ${F * .455}Q${lx - 6 * k} ${F * .41} ${lx} ${F * .44}Q${lx + 6 * k} ${F * .4} ${lx + 13 * k} ${F * .425}L${lx} ${F * .45}Z" fill="${tone('#e8e0d0', '#fffaf0')}"/>`;
      const vx = W * .68, lilies = `<path d="M${vx - 6 * k} ${F * .82}h${12 * k}l${-2 * k} ${-16 * k}h${-8 * k}Z" fill="${tone('#5a6a8a', '#8aa8c8')}"/>` + [-10, 0, 9].map((dx, i) => `<g class="u-sway" ${pivot(vx, F * .66, `--a:2deg;--d:${3 + i}s`)}><path d="M${vx} ${F * .66}Q${vx + dx * k * .5} ${F * .5} ${vx + dx * k} ${F * .38}" stroke="#4f8a3a" stroke-width="1.4" fill="none"/>` +
        `<path d="M${vx + dx * k} ${F * .38}l${-5 * k} ${-4 * k}l${3 * k} ${5 * k}l${-1 * k} ${-8 * k}l${3 * k} ${7 * k}l${3 * k} ${-7 * k}l${-1 * k} ${8 * k}l${3 * k} ${-5 * k}l${-5 * k} ${4 * k}Z" fill="#fffaf0"/></g>`).join('');
      return `<defs>${CANDLE_GLOW}</defs><rect x="0" y="${F * .42}" width="${W}" height="${F * .58}" fill="${floor}"/>${tiles}${pew(W * .02, W * .34, F * .84)}${pew(W * .66, W * .98, F * .84)}${pew(0, W * .3, F)}${pew(W * .7, W, F)}${lectern}${lilies}${sceneCandle(W * .34, F * .8, 16 * k, 4 * k)}`;
    }, tone('#2a2428', '#e8dcc8'));
    for (const [c, x, d] of [['#e2583f', .3, 9], ['#3a7ae8', .5, 11], ['#f2c94c', .62, 13], ['#4fae6a', .42, 10]]) sceneEl(over, 'u-abs light-pool', '', `left:${W * x}px;bottom:${F * .2}px;--c:${c};--d:${d}s;--dl:${-sceneRand(0, d).toFixed(1)}s`);
  },

  // Monastic: an abbey on its hill at first light. Mist lies in the valley, the bell swings in the open belfry sending its peals
  // out over the hills, incense drifts from the cloister, and a line of monks with lanterns climbs the path to the gate.
  monastery(box) {
    const W = sceneWidth(), H = innerHeight;
    sceneSky(box, tone('#140e1a', '#ffdcc4'), tone('#1a142066', '#ffecdc66'), 85);
    sceneMist(box, 5, tone('#4a4258', '#fff4ec'), [55, 92], .3);
    sceneEvery(box, [6000, 12000], () => sceneCross(box, `<svg viewBox="0 0 70 24">${[0, 1, 2].map(i => `<g transform="translate(${i * 16} ${i % 2 * 6})">${SHAPES.bird}</g>`).join('')}</svg>`, {y: sceneRand(H * .1, H * .4), w: 40, dur: 13000, cls: 'u-flapper flock'}));
    const bx = W * .66, bellY = 0;
    const {over, F, k} = sceneFoot(box, 'f-monastery', (W, F, k) => {
      const hill = tone('#22201e', '#a8b088'), stone = tone('#5a5248', '#e4d8c0'), stoneDark = tone('#463e36', '#c8b898'), roof = tone('#3a2a2a', '#8a4a3a');
      const far = scenePeaks(W, F * .4, [[W * .1, 40 * k], [W * .34, 30 * k], [W * .9, 46 * k]], F);
      const hillD = `M0 ${F * .7}C${W * .2} ${F * .6} ${W * .36} ${F * .38} ${W * .6} ${F * .36}C${W * .8} ${F * .34} ${W * .9} ${F * .44} ${W} ${F * .5}V${F}H0Z`;
      const base = F * .4, x0 = W * .44, x1 = W * .9;
      let arcade = ''; for (let x = x0 + 6 * k; x < x1 - 10 * k; x += 12 * k) arcade += `<path d="M${x} ${base}v${-9 * k}a${4 * k} ${4 * k} 0 0 1 ${8 * k} 0v${9 * k}Z" fill="${stoneDark}"/>`;
      const church = `<rect x="${x0}" y="${base - 30 * k}" width="${x1 - x0}" height="${30 * k}" fill="${stone}"/><path d="M${x0 - 3 * k} ${base - 30 * k}L${x0 + 20 * k} ${base - 46 * k}H${x1 - 20 * k}L${x1 + 3 * k} ${base - 30 * k}Z" fill="${roof}"/>${arcade}` +
        `<rect x="${W * .5}" y="${base - 26 * k}" width="${5 * k}" height="${8 * k}" rx="${2.5 * k}" fill="#ffd56a" opacity=".85"/><rect x="${W * .56}" y="${base - 26 * k}" width="${5 * k}" height="${8 * k}" rx="${2.5 * k}" fill="#ffd56a" opacity=".85"/>`;
      const tw = 18 * k, tt = base - 92 * k;
      const tower = `<rect x="${bx - tw / 2}" y="${tt}" width="${tw}" height="${base - tt}" fill="${stone}"/><path d="M${bx - tw / 2 - 3 * k} ${tt}L${bx} ${tt - 22 * k}L${bx + tw / 2 + 3 * k} ${tt}Z" fill="${roof}"/><path d="M${bx} ${tt - 22 * k}v${-8 * k}M${bx - 3 * k} ${tt - 27 * k}h${6 * k}" stroke="${tone('#c9a43a', '#7a5a2a')}" stroke-width="1.4"/>` +
        `<path d="M${bx - 6 * k} ${tt + 26 * k}v${-14 * k}a${6 * k} ${6 * k} 0 0 1 ${12 * k} 0v${14 * k}Z" fill="#1a1210"/>` +
        `<g class="u-sway" ${pivot(bx, tt + 8 * k, '--a:22deg;--d:1.5s')}><path d="M${bx} ${tt + 8 * k}v${3 * k}" stroke="#2a2420"/><path d="M${bx - 5 * k} ${tt + 21 * k}Q${bx - 5 * k} ${tt + 11 * k} ${bx} ${tt + 11 * k}Q${bx + 5 * k} ${tt + 11 * k} ${bx + 5 * k} ${tt + 21 * k}Z" fill="#c9a43a"/><circle cx="${bx}" cy="${tt + 22 * k}" r="${1.6 * k}" fill="#8a6a2a"/></g>`;
      const wall = `<path d="M${W * .38} ${base + 6 * k}H${W * .96}V${base + 24 * k}H${W * .38}Z" fill="${stoneDark}"/><path d="M${W * .4} ${base + 24 * k}v${-12 * k}a${5 * k} ${5 * k} 0 0 1 ${10 * k} 0v${12 * k}Z" fill="#1a1210"/>`;
      const path = `<path d="M${W * .43} ${base + 24 * k}C${W * .3} ${F * .62} ${W * .18} ${F * .7} ${W * .02} ${F * .86}" stroke="${tone('#4a4038', '#e8dcc0')}" stroke-width="${5 * k}" fill="none" stroke-linecap="round"/>`;
      let cypress = ''; for (const x of [W * .34, W * .97, W * .3]) cypress += `<path d="M${x} ${base + 12 * k}c${4 * k} ${-12 * k} ${3 * k} ${-26 * k} 0 ${-34 * k}c${-3 * k} ${8 * k} ${-4 * k} ${22 * k} 0 ${34 * k}Z" fill="${tone('#16200f', '#3a5a2a')}"/>`;
      return `<path d="${far}" fill="${tone('#2a2636', '#d0c0d0')}"/><path d="${hillD}" fill="${hill}"/>${path}${church}${tower}${wall}${cypress}`;
    }, tone('#22201e', '#a8b088'));
    const tt = F * .4 - 92 * k;
    sceneEvery(box, [1500, 1500], () => { const r = sceneEl(over, 'u-abs peal', '', `left:${bx}px;bottom:${F - tt - 16 * k}px`); return r.animate([{scale: .2, opacity: .8}, {scale: 2.6, opacity: 0}], {duration: 2400, easing: 'ease-out'}).finished.then(() => r.remove()); });
    sceneChimney(over, W * .72, F, F * .4 - 34 * k, 2, tone('#8a7a8a', '#e8e0e8'));
    const monk = `<svg viewBox="0 0 18 30"><circle class="u-pulse" style="--d:.8s;--lo:.6" cx="15" cy="18" r="6" fill="#ffc45a" opacity=".6"/><path d="M8 2Q13 2 13 8L15 30H2L4 8Q4 2 8 2Z" fill="${tone('#2a1e1a', '#6a4a3a')}"/><path d="M13 14L16 18" stroke="${tone('#2a1e1a', '#6a4a3a')}" stroke-width="2"/><rect x="13.6" y="17" width="3" height="4" fill="#ffd56a"/></svg>`;
    const walk = () => { const el = sceneEl(over, 'u-abs monk', monk, `left:0;top:${innerHeight - F * .14 - 20 * k}px;width:${12 * k}px`), rise = F * .86 - (F * .4 + 24 * k) - 6 * k;
      return el.animate([{translate: '-20px 0', opacity: 0}, {opacity: 1, offset: .06}, {translate: `${W * .2}px ${-rise * .45}px`, offset: .5}, {opacity: 1, offset: .9}, {translate: `${W * .41}px ${-rise}px`, opacity: 0}], {duration: 18000, easing: 'linear'}).finished.then(() => el.remove(), () => el.remove()); };
    sceneEvery(box, [2000, 5000], async () => { const going = []; for (let i = 0; i < 4; i++) { going.push(walk()); await sceneWait(1600); } await Promise.all(going); });
  },

  // Commercial Bank: the vault. A great round door stands open with its wheel turning, a market chart climbs in the background,
  // gold coins rain down onto the stacks below with a ring and a glint, and bars of gold are piled up beside them.
  vault(box) {
    const W = sceneWidth(), H = innerHeight, gold = '#e8b830';
    sceneEl(box, 'u-fill', '', `background:linear-gradient(${tone('#0e1214', '#eef0ee')},${tone('#12161866', '#f4f6f466')} 70%,transparent 92%)`);
    let grid = ''; for (let i = 1; i < 8; i++) grid += `M0 ${i * 12.5}H100M${i * 12.5} 0V100`;
    let pts = [], y = 80; for (let x = 0; x <= 100; x += 5) { y = Math.max(8, y - sceneRand(-6, 10)); pts.push([x, y]); }
    sceneEl(box, 'u-abs vault-chart', `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${grid}" stroke="${tone('#2a4a3a', '#b8d0c0')}" stroke-width=".4" fill="none" vector-effect="non-scaling-stroke"/>` +
      `<path class="u-sign" pathLength="1" d="M${pts.map(p => p.join(' ')).join('L')}" stroke="#3fd07a" stroke-width="2" fill="none" vector-effect="non-scaling-stroke"/></svg>`, `left:6%;top:12%;width:58%;height:32%`);
    const D = Math.min(W * .9, 380);
    let bolts = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; bolts += `<circle cx="${50 + 40 * Math.cos(a)}" cy="${50 + 40 * Math.sin(a)}" r="2.2" fill="${tone('#5a6068', '#9aa0a8')}"/>`; }
    sceneEl(box, 'u-abs vault-door', `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="${tone('#2a2e34', '#b8bcc4')}"/><circle cx="50" cy="50" r="44" fill="${tone('#3a3e46', '#c8ccd4')}"/>${bolts}<circle cx="50" cy="50" r="30" fill="none" stroke="${tone('#2a2e34', '#a8acb4')}" stroke-width="3"/>` +
      `<g class="vault-wheel"><circle cx="50" cy="50" r="18" fill="none" stroke="${tone('#8a8e96', '#6a6e76')}" stroke-width="3"/>${[0, 60, 120].map(a => `<path d="M50 30V70" stroke="${tone('#8a8e96', '#6a6e76')}" stroke-width="3" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="6" fill="${gold}"/></g></svg>`, `right:${-D * .42}px;top:${H * .3}px;width:${D}px`);
    const {over, F, k} = sceneFoot(box, 'f-vault', (W, F, k) => {
      const marble = tone('#24282c', '#e4e6e4'), vein = tone('#30353a', '#cfd2d0');
      let veins = ''; for (let i = 0; i < 6; i++) veins += `<path d="M${sceneRand(0, W)} ${F * .7}q${sceneRand(-40, 40)} ${F * .1} ${sceneRand(-60, 60)} ${F * .3}" stroke="${vein}" fill="none"/>`;
      const stack = (x, n) => { let s = ''; for (let i = 0; i < n; i++) s += `<ellipse cx="${x}" cy="${F * .86 - i * 4 * k}" rx="${11 * k}" ry="${3.4 * k}" fill="${i % 2 ? '#c9962b' : gold}" stroke="#a8781e" stroke-width=".6"/>`; return s; };
      const bar = (x, y) => `<path d="M${x} ${y}h${26 * k}l${-4 * k} ${-8 * k}h${-18 * k}Z" fill="${gold}" stroke="#a8781e" stroke-width=".8"/><path d="M${x + 4 * k} ${y - 8 * k}h${18 * k}" stroke="#fff3" stroke-width="1.4"/>`;
      let bars = ''; for (const [r, n] of [[0, 4], [1, 3], [2, 2], [3, 1]]) for (let i = 0; i < n; i++) bars += bar(W * .62 + i * 27 * k + r * 13.5 * k, F * .92 - r * 8 * k);
      return `<rect x="0" y="${F * .6}" width="${W}" height="${F * .4}" fill="${marble}"/>${veins}${stack(W * .1, 9)}${stack(W * .2, 13)}${stack(W * .3, 7)}${stack(W * .42, 11)}${bars}`;
    }, tone('#24282c', '#e4e6e4'));
    const stacks = [[.1, 9], [.2, 13], [.3, 7], [.42, 11]];
    sceneEvery(box, [500, 1200], async () => {
      const [x, n] = scenePick(stacks), coin = sceneEl(over, 'u-abs falling-coin', sceneSvg(SHAPES.coin), `left:${W * x - 9 * k}px;top:${innerHeight - F - 40}px;width:${18 * k}px;color:${gold}`);
      const drop = F * .86 - (n - 1) * 4 * k + 40 - 9 * k;
      await coin.animate([{translate: '0 0', scale: '1 1'}, {translate: `0 ${drop}px`, scale: '1 1', offset: .85}, {translate: `0 ${drop}px`, scale: '1 .3'}], {duration: 900, easing: 'cubic-bezier(.5,0,1,.6)'}).finished;
      const glint = sceneEl(over, 'u-abs coin-glint', sceneSvg(SHAPES.spark), `left:${W * x + 4 * k}px;bottom:${F - (F * .86 - (n - 1) * 4 * k) - 2}px;width:${12 * k}px`);
      coin.remove();
      await glint.animate([{scale: 0, rotate: '0deg', opacity: 1}, {scale: 1, rotate: '45deg', opacity: 1, offset: .4}, {scale: 0, rotate: '90deg', opacity: 0}], {duration: 600}).finished;
      glint.remove();
    });
  },

  // Cooperative Bank: a community garden where savings grow. In the shared plot, coins sprout from the soil on green stems and open
  // into golden blooms, a watering can tips over them, a piggy bank sits by the fence, and the neighbours' houses look on.
  coopgarden(box) {
    const W = sceneWidth(), H = innerHeight;
    sceneSky(box, tone('#121a16', '#e6f2dc'), tone('#18201c66', '#f0f8ea66'));
    sceneEl(box, 'u-abs u-pulse sunball', '', 'right:-20%;top:-10%;--d:5s;--lo:.6');
    sceneShapes(box, 8, 'rise', 'heart', ['#e2583f', '#ff9ab0'], [10, 16], p => p.style.setProperty('--o', .6));
    const {over, F, k} = sceneFoot(box, 'f-coopgarden', (W, F, k) => {
      const soil = tone('#2e2016', '#8a5a36'), grass = tone('#22301e', '#8cc45c'), wood = tone('#5a4030', '#c8a070');
      const houses = [.06, .2, .34, .74, .88].map((x, i) => { const c = tone(['#4a4458', '#5a4a40', '#3a4a50', '#504a3a', '#48404a'], ['#f4c8a0', '#c8e0f4', '#f4e0a0', '#d8c8f0', '#c8f0d0'])[i];
        return `<rect x="${W * x - 12 * k}" y="${F * .38 - 16 * k}" width="${24 * k}" height="${16 * k}" fill="${c}"/><path d="M${W * x - 15 * k} ${F * .38 - 15 * k}L${W * x} ${F * .38 - 28 * k}L${W * x + 15 * k} ${F * .38 - 15 * k}Z" fill="${tone('#3a2a2e', '#b8603a')}"/><rect x="${W * x - 3 * k}" y="${F * .38 - 9 * k}" width="${6 * k}" height="${9 * k}" fill="${tone('#ffd56a', '#6a4a3a')}"/>`; }).join('');
      const links = sceneSwag(W * .06, F * .38 - 22 * k, W * .34, F * .38 - 22 * k, 10 * k, 9, (x, y, i) => `<path d="M${x - 4} ${y}h8l-4 7Z" fill="${['#e2583f', '#e8b830', '#3f8a4a', '#2a6aa8'][i % 4]}"/>`, tone('#8a7a6a', '#6a5a4a')) +
        sceneSwag(W * .74, F * .38 - 22 * k, W * .88, F * .38 - 22 * k, 8 * k, 5, (x, y, i) => `<path d="M${x - 4} ${y}h8l-4 7Z" fill="${['#e2583f', '#e8b830', '#3f8a4a', '#2a6aa8'][i % 4]}"/>`, tone('#8a7a6a', '#6a5a4a'));
      let fence = ''; for (let x = 4; x < W; x += 12 * k) fence += `<path d="M${x} ${F * .62}v${-16 * k}l${2.5 * k} ${-3 * k}l${2.5 * k} ${3 * k}v${16 * k}Z" fill="${wood}"/>`;
      fence += `<rect x="0" y="${F * .52}" width="${W}" height="${2.4 * k}" fill="${wood}"/>`;
      let plants = '';
      [.16, .28, .4, .52, .64].forEach((x, i) => {
        const px = W * x, py = F * .8, h = (34 + (i % 2) * 8) * k;
        plants += `<g class="coin-plant" style="--dl:${(-i * 1.7).toFixed(1)}s;--ox:${px}px;--oy:${py}px"><path d="M${px} ${py}Q${px - 3 * k} ${py - h * .5} ${px} ${py - h}" stroke="#4f9a3a" stroke-width="${2.4 * k}" fill="none"/>` +
          `<path d="M${px} ${py - h * .4}q${-12 * k} ${-4 * k} ${-14 * k} ${-12 * k}q${10 * k} ${0} ${14 * k} ${12 * k}ZM${px} ${py - h * .6}q${12 * k} ${-4 * k} ${14 * k} ${-12 * k}q${-10 * k} ${0} ${-14 * k} ${12 * k}Z" fill="#5cae48"/>` +
          `<g class="coin-bloom" style="--ox:${px}px;--oy:${py - h - 7 * k}px"><circle cx="${px}" cy="${py - h - 7 * k}" r="${8 * k}" fill="#e8b830" stroke="#a8781e" stroke-width="1"/><circle cx="${px}" cy="${py - h - 7 * k}" r="${5 * k}" fill="none" stroke="#a8781e" stroke-width=".8"/></g></g>`;
      });
      const pig = `<g transform="translate(${W * .84} ${F * .86})"><ellipse cx="0" cy="${-12 * k}" rx="${20 * k}" ry="${14 * k}" fill="#f4a0b0"/><circle cx="${16 * k}" cy="${-16 * k}" r="${7 * k}" fill="#f4a0b0"/><ellipse cx="${22 * k}" cy="${-15 * k}" rx="${3 * k}" ry="${3.4 * k}" fill="#e88a9a"/><circle cx="${15 * k}" cy="${-19 * k}" r="${1.2 * k}" fill="#2a1a1a"/>` +
        `<path d="M${8 * k} ${-26 * k}l${3 * k} ${-6 * k}l${3 * k} ${5 * k}Z" fill="#e88a9a"/><rect x="${-6 * k}" y="${-26.5 * k}" width="${10 * k}" height="${2 * k}" rx="${1 * k}" fill="#a8606a"/><path d="M${-12 * k} 0v${-4 * k}M${10 * k} 0v${-4 * k}" stroke="#e88a9a" stroke-width="${4 * k}"/></g>`;
      return `${houses}${links}<path d="${sceneHills(W, F * .5, 6 * k, 3, F)}" fill="${grass}"/>${fence}<path d="M${W * .08} ${F * .8}Q${W * .4} ${F * .72} ${W * .72} ${F * .8}V${F}H${W * .08}Z" fill="${soil}"/>${plants}${pig}`;
    }, tone('#22301e', '#8cc45c'));
    const can = sceneEl(over, 'u-abs watering-can', `<svg viewBox="0 0 60 40"><path d="M14 12H40V34H14Z" fill="#3a8ac8"/><path d="M40 16L56 6" stroke="#3a8ac8" stroke-width="4" stroke-linecap="round"/><path d="M53 4l6 -2v6Z" fill="#2a6aa8"/><path d="M14 16Q4 18 8 28" stroke="#2a6aa8" stroke-width="3" fill="none"/>` +
      `<g class="pour">${[0, 1, 2, 3].map(i => `<path class="u-spout" d="M${57 + i} 8l${2 + i} 14" stroke="#9ad8ff" stroke-width="1.4" stroke-dasharray="3 5"/>`).join('')}</g></svg>`, `left:${W * .3}px;bottom:${F * .52}px;width:${50 * k}px`);
    if (!sceneStill()) can.animate([{left: `${W * .1}px`}, {left: `${W * .46}px`}], {duration: 16000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out'});
  },

  // Relic: a forgotten crypt. A single shaft of light falls from above onto a stone pedestal where the relic glows, wrapped in
  // turning rings; runes light up one by one in the circle on the floor, motes spiral in the beam, and candles gutter in the dark.
  reliquary(box) {
    const W = sceneWidth(), H = innerHeight, cx = W / 2;
    sceneEl(box, 'u-fill', '', `background:linear-gradient(${tone('#0a080a', '#e2dace')},${tone('#0e0c0e66', '#ece6dc66')} 70%,transparent 92%)`);
    sceneEl(box, 'u-abs relic-shaft', '', `left:${cx}px;top:0;height:${H}px`);
    let arches = ''; for (const x of [W * .12, W * .88]) arches += `<path d="M${x - 40} ${H}V${H * .4}A40 40 0 0 1 ${x + 40} ${H * .4}V${H}" stroke="${tone('#2a2428', '#b8ac9c')}" stroke-width="10" fill="none"/>`;
    sceneEl(box, 'u-fill', `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%">${arches}</svg>`);
    for (let i = 0; i < 18; i++) sceneEl(box, 'u-abs relic-mote', '', `left:${cx}px;top:${sceneRand(H * .15, H * .8).toFixed(0)}px;--r:${sceneRand(8, 34).toFixed(0)}px;--d:${sceneRand(5, 10).toFixed(1)}s;--dl:${-sceneRand(0, 10).toFixed(1)}s`);
    for (const right of [false, true]) sceneEl(box, 'u-abs cobweb', `<svg viewBox="0 0 80 80"><g stroke="${tone('#c8c0b8', '#8a8078')}" stroke-width=".6" fill="none" opacity=".5"><path d="M0 0L80 30M0 0L60 60M0 0L30 80"/><path d="M0 16q12 2 14-14M0 32q24 4 28-28M0 50q38 6 44-44M0 68q50 6 58-58"/></g></svg>`, `${right ? 'right:0;scale:-1 1' : 'left:0'};top:0;width:90px`);
    sceneFoot(box, 'f-reliquary', (W, F, k) => {
      const stone = tone('#2a2428', '#bcb0a0'), stoneLight = tone('#3a3236', '#d4c8b8'), glow = '#ffcf6a';
      const runes = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ';
      let ring = `<ellipse cx="${cx}" cy="${F * .84}" rx="${W * .42}" ry="${F * .12}" fill="none" stroke="${tone('#4a3a2a', '#9a8a6a')}" stroke-width="1.4"/><ellipse cx="${cx}" cy="${F * .84}" rx="${W * .34}" ry="${F * .09}" fill="none" stroke="${tone('#4a3a2a', '#9a8a6a')}" stroke-width=".8"/>`;
      [...runes].forEach((r, i) => { const a = i / runes.length * Math.PI * 2, x = cx + Math.cos(a) * W * .38, y = F * .84 + Math.sin(a) * F * .105;
        ring += `<text class="rune-glow" style="--dl:${(i * .5).toFixed(1)}s" x="${x.toFixed(1)}" y="${(y + 3).toFixed(1)}" text-anchor="middle" font-size="${9 * k}" fill="${glow}">${r}</text>`; });
      const ped = `<path d="M${cx - 18 * k} ${F * .86}h${36 * k}l${-4 * k} ${-6 * k}h${-28 * k}Z" fill="${stone}"/><rect x="${cx - 10 * k}" y="${F * .4}" width="${20 * k}" height="${F * .4}" fill="${stoneLight}"/><path d="M${cx - 4 * k} ${F * .42}V${F * .78}M${cx + 4 * k} ${F * .42}V${F * .78}" stroke="${stone}"/><path d="M${cx - 16 * k} ${F * .4}h${32 * k}l${-3 * k} ${-6 * k}h${-26 * k}Z" fill="${stone}"/>`;
      const oy = F * .4 - 20 * k;
      const relic = `<circle class="u-pulse" style="--d:2s;--lo:.5" cx="${cx}" cy="${oy}" r="${34 * k}" fill="url(#relicGlow)"/><path d="M${cx - 10 * k} ${F * .4 - 6 * k}q${10 * k} ${-6 * k} ${20 * k} 0l${-4 * k} ${-4 * k}h${-12 * k}Z" fill="#c9a43a"/>` +
        `<circle cx="${cx}" cy="${oy}" r="${8 * k}" fill="#fff4c8"/><circle cx="${cx}" cy="${oy}" r="${8 * k}" fill="url(#relicGlow)"/>` +
        `<g class="u-spin" ${pivot(cx, oy, '--d:7s')}><ellipse cx="${cx}" cy="${oy}" rx="${15 * k}" ry="${5 * k}" fill="none" stroke="#c9a43a" stroke-width="1.4"/></g><g class="u-spin" ${pivot(cx, oy, '--d:11s;animation-direction:reverse')}><ellipse cx="${cx}" cy="${oy}" rx="${5 * k}" ry="${15 * k}" fill="none" stroke="#e8c26a" stroke-width="1"/></g>`;
      const candles = [[.16, 12], [.22, 18], [.78, 16], [.85, 10]].map(([x, h]) => sceneCandle(W * x, F * .8, h * k, 3.4 * k, tone('#c8bca8', '#f0e6d2'))).join('');
      return `<defs>${CANDLE_GLOW}<radialGradient id="relicGlow"><stop offset="0" stop-color="${glow}" stop-opacity=".9"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient></defs><rect x="0" y="${F * .62}" width="${W}" height="${F * .38}" fill="${stone}"/>${ring}${ped}${relic}${candles}`;
    }, tone('#2a2428', '#bcb0a0'));
  },

  // Rock: the main stage. Coloured spotlights sweep through the haze, the strobes flash, the speaker stacks thump, the drum kit sits
  // under the lights, and the crowd bobs along with lighters held high.
  stage(box) {
    const W = sceneWidth(), H = innerHeight;
    sceneEl(box, 'u-fill', '', `background:linear-gradient(${tone('#0a0810', '#e87a6a')},${tone('#120e1866', '#ffd8c066')} 70%,transparent 92%)`);
    ['#ff3a5a', '#3ad0ff', '#ffd23a', '#c84aff', '#ff8a3a'].forEach((c, i) => sceneEl(box, 'u-abs spot', '', `left:${(10 + i * 20)}%;top:-4%;--c:${c};--a:${(i % 2 ? 1 : -1) * sceneRand(18, 30).toFixed(0)}deg;--d:${sceneRand(3, 5).toFixed(1)}s;--dl:${-sceneRand(0, 4).toFixed(1)}s`));
    sceneMist(box, 4, '#c8b8d8', [30, 80], .14);
    sceneEvery(box, [3000, 7000], async () => { for (let i = 0; i < 3; i++) { const f = sceneEl(box, 'u-fill strobe'); await f.animate([{opacity: .5}, {opacity: 0}], {duration: 120}).finished; f.remove(); await sceneWait(80); } });
    const {F, k} = sceneFoot(box, 'f-stage', (W, F, k) => {
      const deck = tone('#141016', '#3a3038'), amp = tone('#1a181c', '#2a262c'), grille = tone('#2a282e', '#4a464e');
      const cab = (x, y, s) => `<rect x="${x}" y="${y - 30 * s}" width="${30 * s}" height="${30 * s}" rx="${2 * s}" fill="${amp}"/><rect x="${x + 2 * s}" y="${y - 28 * s}" width="${26 * s}" height="${26 * s}" fill="${grille}"/>` +
        [[9, 10], [21, 10], [9, 21], [21, 21]].map(([cx, cy]) => `<circle class="thump" style="--ox:${x + cx * s}px;--oy:${y - 30 * s + cy * s}px" cx="${x + cx * s}" cy="${y - 30 * s + cy * s}" r="${5 * s}" fill="${amp}"/>`).join('');
      const stack = x => cab(x, F * .56, k) + cab(x, F * .56 - 30 * k, k) + cab(x, F * .56 - 60 * k, k);
      const dx = W / 2, dy = F * .54;
      const kit = `<circle cx="${dx}" cy="${dy - 12 * k}" r="${12 * k}" fill="${tone('#e8e0d8', '#f4f0ec')}" stroke="#c2362a" stroke-width="${2 * k}"/><rect x="${dx - 26 * k}" y="${dy - 20 * k}" width="${12 * k}" height="${9 * k}" rx="${2 * k}" fill="#c2362a"/><rect x="${dx + 14 * k}" y="${dy - 20 * k}" width="${12 * k}" height="${9 * k}" rx="${2 * k}" fill="#c2362a"/>` +
        `<g class="u-sway" ${pivot(dx - 30 * k, dy - 36 * k, '--a:8deg;--d:.4s')}><ellipse cx="${dx - 30 * k}" cy="${dy - 36 * k}" rx="${12 * k}" ry="${2.4 * k}" fill="#e8c26a"/></g><path d="M${dx - 30 * k} ${dy - 36 * k}V${dy}" stroke="#8a8a92"/>` +
        `<g class="u-sway" ${pivot(dx + 32 * k, dy - 30 * k, '--a:10deg;--d:.3s')}><ellipse cx="${dx + 32 * k}" cy="${dy - 30 * k}" rx="${10 * k}" ry="${2 * k}" fill="#e8c26a"/></g><path d="M${dx + 32 * k} ${dy - 30 * k}V${dy}" stroke="#8a8a92"/>`;
      const mic = `<path d="M${W * .32} ${F * .56}V${F * .3}l${10 * k} ${-6 * k}" stroke="#8a8a92" stroke-width="1.4" fill="none"/><ellipse cx="${W * .32 + 11 * k}" cy="${F * .3 - 7 * k}" rx="${2.4 * k}" ry="${3.4 * k}" fill="#3a3a44"/>`;
      let crowd = '';
      for (let row = 0; row < 2; row++) for (let x = -10; x < W + 10; x += sceneRand(14, 20) * k) {
        const y = F * (.82 + row * .1), lift = Math.random() < .25;
        crowd += `<g class="u-bob" style="--d:${sceneRand(.42, .52).toFixed(2)}s;--dl:${-sceneRand(0, .5).toFixed(2)}s;--by:${-sceneRand(3, 6).toFixed(0)}px"><circle cx="${x}" cy="${y - 12 * k}" r="${6 * k}" fill="${tone('#060408', '#1a1418')}"/><path d="M${x - 11 * k} ${F}Q${x - 10 * k} ${y - 4 * k} ${x} ${y - 4 * k}Q${x + 10 * k} ${y - 4 * k} ${x + 11 * k} ${F}Z" fill="${tone('#060408', '#1a1418')}"/>` +
          (lift ? `<path d="M${x + 6 * k} ${y - 2 * k}L${x + 10 * k} ${y - 28 * k}" stroke="${tone('#060408', '#1a1418')}" stroke-width="${3.4 * k}" stroke-linecap="round"/>${Math.random() < .6 ? `<path class="u-flame" style="--d:.3s" d="${flameD(x + 10.5 * k, y - 30 * k, 3 * k, 7 * k)}" fill="#ffc45a"/>` : ''}` : '') + '</g>';
      }
      return `<rect x="0" y="${F * .56}" width="${W}" height="${F * .44}" fill="${deck}"/><rect x="0" y="${F * .56}" width="${W}" height="${2 * k}" fill="#ff3a5a" class="u-pulse" style="--d:.5s;--lo:.4"/>${stack(W * .02)}${stack(W * .98 - 30 * k)}${kit}${mic}${crowd}`;
    }, tone('#141016', '#3a3038'));
  },

  // Punk: a back alley wall. Torn gig posters flap on the bricks, paint splats burst onto the wall in neon one after another, a
  // street lamp buzzes and flickers over the bins, and now and then a skateboard rattles past.
  alley(box) {
    const W = sceneWidth(), H = innerHeight;
    sceneEl(box, 'u-fill alley-bricks', '', `--b:${tone('#2a1a1c', '#c89a88')};--m:${tone('#160e10', '#a8786a')}`);
    const posters = [[.06, .12, -5, '#ff3a8a'], [.6, .08, 4, '#ffe03a'], [.3, .3, -2, '#3ad8ff'], [.72, .42, 6, '#7aff5a']];
    posters.forEach(([x, y, r, c], i) => sceneEl(box, 'u-abs poster', `<svg viewBox="0 0 60 80"><path d="M0 0H60V62L54 66L58 72L50 80H0Z" fill="${tone('#e8e0d0', '#fffaf0')}"/><rect x="6" y="6" width="48" height="40" fill="${c}"/>` +
      `<g transform="translate(18 14) scale(1)" fill="#111" color="#111">${SIGNS[['star', 'bolt', 'chain', 'bird'][i]]}</g><path d="M8 54H52M8 62H40" stroke="#111" stroke-width="4"/><g class="u-sway" style="--ox:60px;--oy:62px;--a:16deg;--d:1.4s"><path d="M60 62L48 80H60Z" fill="${tone('#c8c0b0', '#e8e0d0')}"/></g></svg>`,
      `left:${W * x}px;top:${H * y}px;width:${W * .22}px;rotate:${r}deg`));
    const splat = c => { let d = 'M50 50'; const n = 14; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, r = i % 2 ? sceneRand(18, 26) : sceneRand(30, 46); d += `L${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)}`; }
      return `<svg viewBox="0 0 100 140"><path d="${d}Z" fill="${c}"/>${[0, 1, 2].map(() => { const x = sceneRand(36, 64); return `<path class="drip" d="M${x} 60V${sceneRand(90, 130)}" stroke="${c}" stroke-width="${sceneRand(3, 6)}" stroke-linecap="round"/>`; }).join('')}<circle cx="${sceneRand(8, 20)}" cy="${sceneRand(10, 30)}" r="4" fill="${c}"/><circle cx="${sceneRand(80, 94)}" cy="${sceneRand(60, 90)}" r="3" fill="${c}"/></svg>`; };
    sceneEvery(box, [1400, 3000], async () => {
      const el = sceneEl(box, 'u-abs splat', splat(scenePick(['#ff2a8a', '#c8ff2a', '#2ad8ff', '#ffe02a', '#ff6a2a'])), `left:${sceneRand(0, W - 80)}px;top:${sceneRand(H * .05, H * .65)}px;width:${sceneRand(60, 100)}px;rotate:${sceneRand(-30, 30).toFixed(0)}deg`);
      await el.animate([{scale: .2, opacity: 0}, {scale: 1.08, opacity: .9, offset: .06}, {scale: 1, opacity: .85, offset: .1}, {opacity: .85, offset: .85}, {opacity: 0}], {duration: 12000}).finished;
      el.remove();
    });
    const {over, F, k} = sceneFoot(box, 'f-alley', (W, F, k) => {
      const ground = tone('#1e1c1e', '#8a8680'), bin = tone('#2a3a2e', '#4a6a50'), binDark = tone('#1e2a22', '#3a5240');
      const lx = W * .82, lamp = `<path d="M${lx} ${F}V${F * .1}q0 ${-10 * k} ${-12 * k} ${-10 * k}h${-8 * k}" stroke="${tone('#3a3a40', '#4a4a52')}" stroke-width="${3 * k}" fill="none"/><path d="M${lx - 28 * k} ${F * .1 - 10 * k}h${16 * k}l${-3 * k} ${6 * k}h${-10 * k}Z" fill="${tone('#3a3a40', '#4a4a52')}"/>` +
        `<path class="lamp-cone" d="M${lx - 23 * k} ${F * .1 - 4 * k}L${lx - 60 * k} ${F * .96}H${lx + 14 * k}L${lx - 17 * k} ${F * .1 - 4 * k}Z" fill="url(#lampCone)"/>`;
      const dumpster = `<rect x="${W * .08}" y="${F * .58}" width="${W * .34}" height="${F * .34}" fill="${bin}"/><path d="M${W * .08} ${F * .66}h${W * .34}M${W * .08} ${F * .8}h${W * .34}" stroke="${binDark}" stroke-width="${2 * k}"/><circle cx="${W * .12}" cy="${F * .95}" r="${4 * k}" fill="#111"/><circle cx="${W * .38}" cy="${F * .95}" r="${4 * k}" fill="#111"/>` +
        `<g class="lid" style="--ox:${W * .08}px;--oy:${F * .58}px"><path d="M${W * .07} ${F * .58}h${W * .36}l${-2 * k} ${-7 * k}h${-W * .36 + 4 * k}Z" fill="${binDark}"/></g><path d="M${W * .14} ${F * .7}l${12 * k} ${4 * k}l${-4 * k} ${8 * k}" stroke="#ff2a8a" stroke-width="${3 * k}" fill="none"/>`;
      const can = `<path d="M${W * .5} ${F * .94}l${3 * k} ${-26 * k}h${18 * k}l${3 * k} ${26 * k}Z" fill="${tone('#5a5a62', '#8a8a92')}"/><path d="M${W * .5 + 1 * k} ${F * .94 - 26 * k}h${22 * k}" stroke="${tone('#3a3a42', '#6a6a72')}" stroke-width="${3 * k}"/>`;
      const pin = `<g transform="translate(${W * .6} ${F * .92}) rotate(-20)"><path d="M0 0H${22 * k}a${3 * k} ${3 * k} 0 0 1 0 ${6 * k}H${4 * k}" stroke="#c8ccd4" stroke-width="${1.6 * k}" fill="none"/><circle cx="${23 * k}" cy="${3 * k}" r="${3.4 * k}" fill="#c8ccd4"/></g>`;
      return `<defs><linearGradient id="lampCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a" stop-opacity=".55"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></linearGradient></defs><rect x="0" y="${F * .9}" width="${W}" height="${F * .1}" fill="${ground}"/>${lamp}${dumpster}${can}${pin}`;
    }, tone('#1e1c1e', '#8a8680'));
    const board = `<div class="skate"><svg viewBox="0 0 60 16"><path d="M2 6Q2 2 8 3H52Q58 2 58 6Q58 9 52 9H8Q2 10 2 6Z" fill="#ff2a8a"/><path d="M10 6H50" stroke="#111" stroke-width="1" stroke-dasharray="2 3"/><circle cx="14" cy="12" r="3" fill="#ffe02a"/><circle cx="46" cy="12" r="3" fill="#ffe02a"/></svg></div>`;
    sceneEvery(box, [4000, 9000], () => sceneCross(over, board, {y: innerHeight - F * .1 - 12 * k, w: 52 * k, dur: sceneRand(2400, 3400)}));
  },

  // Pop: the dance floor. A mirror ball turns overhead scattering spots of light round the room, confetti tumbles down, the light-up
  // floor changes colour to the beat, and sparkles pop all over.
  discoball(box) {
    const W = sceneWidth(), H = innerHeight, cx = W / 2, by = H * .14, r = Math.min(W * .14, 56);
    sceneEl(box, 'u-fill', '', `background:radial-gradient(ellipse at 50% 14%,${tone('#3a1a4a', '#ffe4f4')},${tone('#120a1e', '#fbeef6')} 55%,transparent 90%)`);
    const spin = sceneEl(box, 'u-abs disco-spots', '', `left:${cx}px;top:${by}px`);
    for (let i = 0; i < 46; i++) { const a = sceneRand(0, Math.PI * 2), d = sceneRand(60, Math.max(W, H)); sceneEl(spin, 'disco-dot', '', `left:${(Math.cos(a) * d).toFixed(0)}px;top:${(Math.sin(a) * d * .9).toFixed(0)}px;--c:${scenePick(['#ff6ad8', '#6ad8ff', '#ffe06a', '#ffffff', '#9aff6a'])};--dl:${-sceneRand(0, 2).toFixed(1)}s`); }
    let facets = ''; for (let row = -5; row <= 5; row++) { const y = row * 9, half = Math.sqrt(Math.max(0, 50 * 50 - y * y)); for (let x = -60; x < 60; x += 9) facets += `<rect class="facet" style="--dl:${-sceneRand(0, 2).toFixed(1)}s" x="${x + (row % 2) * 4.5}" y="${y - 4}" width="8" height="8" fill="${scenePick(['#d8dce8', '#a8b0c0', '#f4f6fa', '#8890a0'])}"/>`; }
    sceneEl(box, 'u-abs disco-ball', `<svg viewBox="-52 -64 104 116"><path d="M0 -64V-50" stroke="${tone('#8a8a92', '#6a6a72')}" stroke-width="1.4"/><defs><clipPath id="ballClip"><circle r="50"/></clipPath><radialGradient id="ballShade" cx=".35" cy=".3" r=".8"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>` +
      `<g clip-path="url(#ballClip)"><circle r="50" fill="#5a6070"/><g class="facets">${facets}</g><circle r="50" fill="url(#ballShade)"/></g></svg>`, `left:${cx - r}px;top:${by - r * 1.28}px;width:${r * 2}px`);
    sceneShapes(box, 26, 'fall', '<rect x="8" y="4" width="8" height="16" rx="1"/>', ['#ff6ad8', '#6ad8ff', '#ffe06a', '#9aff6a', '#ff8a5a'], [7, 12]);
    sceneEvery(box, [300, 700], () => { const s = sceneEl(box, 'u-abs disco-spark', sceneSvg(SHAPES.spark), `left:${sceneRand(5, 95)}%;top:${sceneRand(5, 80)}%;color:${scenePick(['#ffffff', '#ffe06a', '#ff9ae8'])}`); return s.animate([{scale: 0, rotate: '0deg'}, {scale: 1, rotate: '45deg', offset: .5}, {scale: 0, rotate: '90deg'}], {duration: 800}).finished.then(() => s.remove()); });
    sceneFoot(box, 'f-discoball', (W, F, k) => {
      const top = F * .5, cols = ['#ff3aa8', '#3ad0ff', '#ffd23a', '#8a4aff', '#3aff8a'];
      let tiles = ''; const rows = 4;
      for (let r = 0; r < rows; r++) { const y0 = top + (F - top) * r / rows, y1 = top + (F - top) * (r + 1) / rows, s0 = .6 + .4 * r / rows, s1 = .6 + .4 * (r + 1) / rows, n = 8;
        for (let i = 0; i < n; i++) { const u0 = (i / n - .5), u1 = ((i + 1) / n - .5);
          tiles += `<path class="floor-tile" style="--c:${cols[(i + r * 3) % 5]};--dl:${-((i * 7 + r * 3) % 8) * .25}s" d="M${W / 2 + u0 * W * 1.2 * s0} ${y0}L${W / 2 + u1 * W * 1.2 * s0} ${y0}L${W / 2 + u1 * W * 1.2 * s1} ${y1}L${W / 2 + u0 * W * 1.2 * s1} ${y1}Z" stroke="${tone('#0a0610', '#3a2a40')}" stroke-width="1.6"/>`; } }
      const spk = x => `<rect x="${x}" y="${top - 46 * k}" width="${26 * k}" height="${46 * k}" rx="${3 * k}" fill="${tone('#1a1420', '#3a3040')}"/><circle class="thump" style="--ox:${x + 13 * k}px;--oy:${top - 16 * k}px" cx="${x + 13 * k}" cy="${top - 16 * k}" r="${9 * k}" fill="${tone('#2a2230', '#4a4050')}" stroke="#ff3aa8" stroke-width="1"/><circle cx="${x + 13 * k}" cy="${top - 36 * k}" r="${5 * k}" fill="${tone('#2a2230', '#4a4050')}"/>`;
      return `<rect x="0" y="${top}" width="${W}" height="${F - top}" fill="${tone('#0a0610', '#3a2a40')}"/>${tiles}${spk(W * .03)}${spk(W * .97 - 26 * k)}`;
    }, tone('#0a0610', '#3a2a40'));
  },

  // Alternative: a bedroom studio late at night. Polaroids hang from a string of fairy lights, rain runs down the window, a record
  // turns on the turntable under its arm, the lava lamp's blobs rise and fall, the plant trails over the shelf and notes drift up.
  bedroom(box) {
    const W = sceneWidth(), H = innerHeight;
    sceneEl(box, 'u-fill', '', `background:linear-gradient(${tone('#14101a', '#f6eee6')},${tone('#18142066', '#faf4ee66')} 70%,transparent 92%)`);
    const wx = W * .66, wy = H * .26, ww = W * .28, wh = H * .2;
    let rain = ''; for (let i = 0; i < 12; i++) rain += `<i style="left:${sceneRand(4, 96).toFixed(0)}%;--d:${sceneRand(.8, 1.6).toFixed(1)}s;--dl:${-sceneRand(0, 2).toFixed(1)}s"></i>`;
    sceneEl(box, 'u-abs room-window', rain, `left:${wx}px;top:${wy}px;width:${ww}px;height:${wh}px`);
    const pics = [['#ff9a6a', '#3a2a5a', 'sun'], ['#6ab0e8', '#e8f4ff', 'peak'], ['#8ad07a', '#f4e8d0', 'tree'], ['#e86a9a', '#2a1a2a', 'moon'], ['#e8c86a', '#5a8ad0', 'sea']];
    const pic = ([a, b, kind]) => { const art = {sun: `<circle cx="20" cy="22" r="7" fill="#ffe08a"/><path d="M4 32H36" stroke="${b}" stroke-width="6"/>`, peak: `<path d="M4 34L16 16L24 26L30 20L36 34Z" fill="#fff"/>`, tree: `<circle cx="20" cy="18" r="9" fill="#3f8a3a"/><path d="M20 26V34" stroke="#6a4a2a" stroke-width="3"/>`, moon: `<circle cx="22" cy="18" r="7" fill="#fff4d8"/><circle cx="25" cy="16" r="6" fill="${a}"/>`, sea: `<path d="M4 26q4 -3 8 0t8 0t8 0t8 0V36H4Z" fill="#2a5aa8"/><circle cx="26" cy="14" r="4" fill="#fff4d8"/>`}[kind];
      return `<svg viewBox="0 0 40 48"><rect width="40" height="48" fill="#fbf8f2"/><rect x="4" y="4" width="32" height="32" fill="${a}"/>${art}<rect x="16" y="-4" width="8" height="10" fill="#c8a070"/></svg>`; };
    const sx0 = -10, sx1 = W + 10, sy = H * .06, sag = H * .1;
    sceneEl(box, 'u-fill', `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%">${sceneSwag(sx0, sy, sx1, sy, sag, 22, (x, y, i) => `<circle class="u-pulse" style="--d:${sceneRand(1, 2.4).toFixed(1)}s;--dl:${-sceneRand(0, 2).toFixed(1)}s;--lo:.35" cx="${x.toFixed(1)}" cy="${(y + 2).toFixed(1)}" r="2.6" fill="#ffd56a"/>`, tone('#3a3044', '#8a7a6a'))}</svg>`);
    pics.forEach((p, i) => { const t = (i + 1) / 6, x = (1 - t) ** 2 * sx0 + 2 * t * (1 - t) * W / 2 + t * t * sx1, y = (1 - t) ** 2 * sy + 2 * t * (1 - t) * (sy + sag) + t * t * sy;
      sceneEl(box, 'u-abs u-sway polaroid', pic(p), `left:${x - 17}px;top:${y + 2}px;width:34px;--a:${sceneRand(3, 6).toFixed(0)}deg;--d:${sceneRand(2.6, 4).toFixed(1)}s;--dl:${-sceneRand(0, 3).toFixed(1)}s;rotate:${sceneRand(-8, 8).toFixed(0)}deg`); });
    sceneShapes(box, 8, 'rise', 'note', [tone('#c8b8ff', '#8a6ac8'), tone('#ffb8d8', '#c8508a')], [10, 16], p => p.style.setProperty('--o', .6));
    const {over, F, k} = sceneFoot(box, 'f-bedroom', (W, F, k) => {
      const shelf = tone('#4a3424', '#c8a070'), shelfDark = tone('#2e2016', '#8a6a44'), top = F * .6;
      const tx = W * .34, ty = top - 4 * k;
      const deck = `<rect x="${tx - 40 * k}" y="${ty - 8 * k}" width="${80 * k}" height="${12 * k}" rx="${2 * k}" fill="${tone('#2a2a30', '#3a3a42')}"/><ellipse cx="${tx - 6 * k}" cy="${ty - 9 * k}" rx="${30 * k}" ry="${8 * k}" fill="#111"/>` +
        `<g transform="translate(${tx - 6 * k} ${ty - 9 * k}) scale(1 .26)"><g class="u-spin" style="--ox:0px;--oy:0px;--d:1.8s"><circle r="${27 * k}" fill="none" stroke="#2a2a2e" stroke-width="1.4"/><circle r="${20 * k}" fill="none" stroke="#2a2a2e" stroke-width="1.4"/><circle r="${8 * k}" fill="#e2583f"/><path d="M${-26 * k} 0h${17 * k}" stroke="#ffffff30" stroke-width="${3 * k}"/><circle r="${1.4 * k}" fill="#111"/></g></g>` +
        `<path d="M${tx + 30 * k} ${ty - 12 * k}L${tx + 26 * k} ${ty - 16 * k}L${tx + 8 * k} ${ty - 11 * k}" stroke="#c8ccd4" stroke-width="${1.6 * k}" fill="none"/>`;
      const lx = W * .1, lava = `<path d="M${lx - 8 * k} ${top}h${16 * k}l${-3 * k} ${-8 * k}h${-10 * k}Z" fill="#8a8a92"/><path d="M${lx - 5 * k} ${top - 8 * k}L${lx - 9 * k} ${top - 40 * k}Q${lx} ${top - 52 * k} ${lx + 9 * k} ${top - 40 * k}L${lx + 5 * k} ${top - 8 * k}Z" fill="${tone('#5a1e6a', '#c87ae8')}" opacity=".9"/>` +
        [0, 1, 2].map(i => `<ellipse class="lava-blob" style="--d:${(5 + i * 1.6).toFixed(1)}s;--dl:${-i * 2}s" cx="${lx + (i - 1) * 2 * k}" cy="${top - 12 * k}" rx="${(4 - i * .6) * k}" ry="${(5 - i * .6) * k}" fill="#ff8a5a"/>`).join('') + `<path d="M${lx - 6 * k} ${top - 44 * k}h${12 * k}l${-2 * k} ${-6 * k}h${-8 * k}Z" fill="#8a8a92"/>`;
      const records = [0, 1, 2, 3].map(i => `<rect x="${W * .56 + i * 5 * k}" y="${top - 34 * k}" width="${4 * k}" height="${34 * k}" fill="${['#e2583f', '#2a6aa8', '#e8b830', '#3a3a3a'][i]}" transform="rotate(${i * 4} ${W * .56 + i * 5 * k} ${top})"/>`).join('');
      const px = W * .8, plant = `<path d="M${px - 12 * k} ${top}l${-2 * k} ${-16 * k}h${28 * k}l${-2 * k} ${16 * k}Z" fill="#c8603a"/>` + [[-1, 30], [0, 44], [1, 26]].map(([s, l], i) => `<g class="u-sway" ${pivot(px, top - 16 * k, `--a:3deg;--d:${3 + i}s`)}><path d="M${px} ${top - 16 * k}q${s * 18 * k} ${4 * k} ${s * 14 * k + 6 * k} ${l * k}" stroke="#4f8a3a" stroke-width="1.4" fill="none"/>` +
        [.3, .6, .9].map(t => `<ellipse cx="${px + (s * 14 * k + 6 * k) * t + s * 3 * k}" cy="${top - 16 * k + l * k * t}" rx="${4 * k}" ry="${2.6 * k}" fill="#5cae48" transform="rotate(${30 * s} ${px + (s * 14 * k + 6 * k) * t} ${top - 16 * k + l * k * t})"/>`).join('') + '</g>').join('');
      const tape = `<rect x="${W * .66}" y="${top - 10 * k}" width="${22 * k}" height="${10 * k}" rx="${1.4 * k}" fill="${tone('#e8e0d0', '#2a2a30')}"/><circle cx="${W * .66 + 7 * k}" cy="${top - 5 * k}" r="${2 * k}" fill="#555"/><circle cx="${W * .66 + 15 * k}" cy="${top - 5 * k}" r="${2 * k}" fill="#555"/>`;
      return `<rect x="0" y="${top}" width="${W}" height="${5 * k}" fill="${shelf}"/><rect x="0" y="${top + 5 * k}" width="${W}" height="${F - top}" fill="${shelfDark}"/>${lava}${deck}${records}${tape}${plant}`;
    }, tone('#2e2016', '#8a6a44'));
  },

  // Herb: the apothecary. Bundles of herbs hang drying from the beam, leaves drift down, the pestle grinds in the mortar, the kettle
  // steams on its burner, and jars of every colour line the counter.
  apothecary(box) {
    const W = sceneWidth(), H = innerHeight;
    sceneEl(box, 'u-fill', '', `background:linear-gradient(${tone('#14100c', '#f2e8d4')},${tone('#1a141066', '#f6eedc66')} 70%,transparent 92%)`);
    const beamY = H * .05, kinds = [['#7a5aa8', '#8a6ac8'], ['#5a8a5a', '#7aaa6a'], ['#e8d870', '#fff6c8'], ['#3f7a4a', '#6aa85a'], ['#c8503a', '#e88a5a']];
    let bundles = ''; kinds.forEach(([a, b], i) => { const x = W * (.12 + i * .19), len = 70 + (i % 2) * 20;
      let leaves = ''; for (let j = 0; j < 9; j++) { const y = beamY + 24 + j * (len - 24) / 9, dx = sceneRand(-10, 10); leaves += `<ellipse cx="${(x + dx).toFixed(1)}" cy="${y.toFixed(1)}" rx="5" ry="3" fill="${j % 2 ? a : b}" transform="rotate(${(dx * 4).toFixed(0)} ${(x + dx).toFixed(1)} ${y.toFixed(1)})"/>`; }
      bundles += `<g class="u-sway" ${pivot(x, beamY + 6, `--a:3deg;--d:${sceneRand(3, 5).toFixed(1)}s;--dl:${-sceneRand(0, 4).toFixed(1)}s`)}><path d="M${x} ${beamY + 6}V${beamY + 20}" stroke="#8a6a44" stroke-width="1.4"/>` +
        `${[-6, -3, 0, 3, 6].map(d => `<path d="M${x} ${beamY + 20}Q${x + d} ${beamY + len * .6} ${x + d * 1.6} ${beamY + len}" stroke="#6a5a3a" stroke-width="1" fill="none"/>`).join('')}<rect x="${x - 4}" y="${beamY + 18}" width="8" height="4" fill="#c8a070"/>${leaves}</g>`; });
    sceneEl(box, 'u-fill', `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%"><rect x="0" y="${beamY - 6}" width="${W}" height="12" fill="${tone('#3a2618', '#8a5a34')}"/>${bundles}</svg>`);
    sceneShapes(box, 12, 'fall', 'leaf', ['#5a8a5a', '#7a5aa8', '#a8c070'], [10, 16]);
    const {over, F, k} = sceneFoot(box, 'f-apothecary', (W, F, k) => {
      const wood = tone('#4a3424', '#a8784a'), woodDark = tone('#2e2016', '#7a5434'), top = F * .62;
      const jar = (x, w, h, c, lid) => `<rect x="${x}" y="${top - h}" width="${w}" height="${h}" rx="${3 * k}" fill="${tone('#c8d8e0', '#e8f4f8')}" opacity=".55"/><rect x="${x + 2 * k}" y="${top - h * .7}" width="${w - 4 * k}" height="${h * .7 - 2 * k}" rx="${2 * k}" fill="${c}"/>` +
        `<rect x="${x - 1 * k}" y="${top - h - 4 * k}" width="${w + 2 * k}" height="${5 * k}" rx="${1.6 * k}" fill="${lid}"/><rect x="${x + w * .2}" y="${top - h * .55}" width="${w * .6}" height="${h * .24}" fill="#f4ecd8"/><path d="M${x + w * .3} ${top - h * .45}h${w * .4}" stroke="#8a6a44" stroke-width=".8"/>`;
      const jars = jar(W * .04, 18 * k, 30 * k, '#7a5aa8', '#8a6a44') + jar(W * .12, 14 * k, 22 * k, '#c8503a', '#3a3a44') + jar(W * .19, 20 * k, 36 * k, '#5a8a5a', '#8a6a44') + jar(W * .74, 16 * k, 26 * k, '#e8c040', '#3a3a44') + jar(W * .82, 22 * k, 34 * k, '#3a6aa8', '#8a6a44') + jar(W * .91, 14 * k, 20 * k, '#e88a9a', '#3a3a44');
      const mx = W * .38, mortar = `<path d="M${mx - 18 * k} ${top - 18 * k}h${36 * k}q0 ${16 * k} ${-18 * k} ${18 * k}q${-18 * k} ${-2 * k} ${-18 * k} ${-18 * k}Z" fill="${tone('#8a8a8a', '#b8b4ac')}"/><ellipse cx="${mx}" cy="${top - 18 * k}" rx="${18 * k}" ry="${4 * k}" fill="${tone('#5a5a5a', '#8a867e')}"/>` +
        `<g class="pestle" style="--ox:${mx + 2 * k}px;--oy:${top - 16 * k}px"><path d="M${mx + 2 * k} ${top - 16 * k}L${mx + 20 * k} ${top - 44 * k}" stroke="${tone('#a8a8a8', '#d8d4cc')}" stroke-width="${6 * k}" stroke-linecap="round"/></g>`;
      const kx = W * .58, kettle = `<path d="M${kx - 10 * k} ${top}h${20 * k}l${-3 * k} ${-6 * k}h${-14 * k}Z" fill="#3a3a44"/><circle class="u-pulse" style="--d:.6s;--lo:.5" cx="${kx}" cy="${top - 3 * k}" r="${6 * k}" fill="#3a8aff" opacity=".6"/>` +
        `<path d="M${kx - 14 * k} ${top - 6 * k}q${-2 * k} ${-20 * k} ${14 * k} ${-22 * k}q${16 * k} ${2 * k} ${14 * k} ${22 * k}Z" fill="#b87a3a"/><path d="M${kx + 12 * k} ${top - 18 * k}l${10 * k} ${-8 * k}" stroke="#b87a3a" stroke-width="${3 * k}"/><path d="M${kx - 6 * k} ${top - 28 * k}q${6 * k} ${-8 * k} ${12 * k} 0" stroke="#8a5a2a" stroke-width="${1.6 * k}" fill="none"/>`;
      let scatter = ''; for (let i = 0; i < 6; i++) scatter += `<ellipse cx="${sceneRand(W * .3, W * .7)}" cy="${top + sceneRand(3, 8) * k}" rx="${3 * k}" ry="${1.6 * k}" fill="${scenePick(['#5a8a5a', '#7a5aa8'])}"/>`;
      return `<rect x="0" y="${top}" width="${W}" height="${5 * k}" fill="${wood}"/><rect x="0" y="${top + 5 * k}" width="${W}" height="${F - top}" fill="${woodDark}"/>${[0, 1, 2].map(i => `<rect x="${W * (.08 + i * .32)}" y="${top + 14 * k}" width="${W * .24}" height="${F - top - 20 * k}" fill="none" stroke="${wood}" stroke-width="1.4"/><circle cx="${W * (.2 + i * .32)}" cy="${top + 26 * k}" r="${2 * k}" fill="#c9a43a"/>`).join('')}${jars}${mortar}${kettle}${scatter}`;
    }, tone('#2e2016', '#7a5434'));
    sceneChimney(over, W * .58 + 22 * k, F, F * .62 - 26 * k, 3, tone('#8a8a96', '#d8d8e0'));
  },

  // Flower: a meadow in full bloom. Daisies, poppies, tulips, bluebells and sunflowers nod in the breeze and open their petals,
  // bees buzz from flower to flower, butterflies flit past and petals drift on the wind.
  meadow(box) {
    const W = sceneWidth(), H = innerHeight;
    sceneSky(box, tone('#141a20', '#e2f0f8'), tone('#1a202866', '#eef6fa66'));
    sceneEl(box, 'u-abs u-pulse sunball', '', 'right:-20%;top:-10%;--d:5s;--lo:.6');
    sceneShapes(box, 14, 'fall', 'petal', ['#ff9ac8', '#ffffff', '#ffd56a', '#e2583f'], [10, 16]);
    sceneEvery(box, [3000, 7000], () => sceneCross(box, `<svg viewBox="0 0 24 20" class="u-wings"><path d="M12 10C8 2 1 1 2 7s7 5 10 3ZM12 11c-3 4-7 8-8 5s4-6 8-5ZM12 10C16 2 23 1 22 7s-7 5-10 3ZM12 11c3 4 7 8 8 5s-4-6-8-5Z" fill="${scenePick(['#ff9ac8', '#9ad8ff', '#ffe08a', '#c8a8ff'])}"/></svg>`, {y: sceneRand(H * .3, H * .7), w: 18, dur: 10000, dy: sceneRand(-60, 60)}));
    const {over, F, k} = sceneFoot(box, 'f-meadow', (W, F, k) => {
      const stem = tone('#3f7a32', '#4f8a3a');
      const head = (kind, x, y, s) => ({
        daisy: `${Array.from({length: 10}, (_, i) => `<ellipse cx="${x}" cy="${y - 6 * s}" rx="${2 * s}" ry="${5 * s}" fill="#fffaf0" transform="rotate(${i * 36} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="${3 * s}" fill="#f2c94c"/>`,
        poppy: `${[0, 90, 180, 270].map(a => `<circle cx="${x}" cy="${y - 4 * s}" r="${5 * s}" fill="#e2383a" transform="rotate(${a} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="${2.4 * s}" fill="#1a1a1a"/>`,
        tulip: `<path d="M${x - 6 * s} ${y - 8 * s}Q${x - 7 * s} ${y + 4 * s} ${x} ${y + 4 * s}Q${x + 7 * s} ${y + 4 * s} ${x + 6 * s} ${y - 8 * s}L${x + 3 * s} ${y - 3 * s}L${x} ${y - 9 * s}L${x - 3 * s} ${y - 3 * s}Z" fill="${scenePick(['#e86a9a', '#ffb347', '#c84ac8'])}"/>`,
        bell: `${[-1, 0, 1].map(i => `<path d="M${x + i * 5 * s} ${y + Math.abs(i) * 3 * s}q${-3 * s} 0 ${-3 * s} ${5 * s}h${6 * s}q0 ${-5 * s} ${-3 * s} ${-5 * s}Z" fill="#6a7ae8"/>`).join('')}`,
        sun: `${Array.from({length: 14}, (_, i) => `<ellipse cx="${x}" cy="${y - 9 * s}" rx="${2.6 * s}" ry="${6 * s}" fill="#f2c94c" transform="rotate(${i * 360 / 14} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="${6 * s}" fill="#6a4a2a"/>`
      })[kind];
      let back = '', front = '';
      for (let i = 0; i < 26; i++) { const x = sceneRand(0, W), y = F * sceneRand(.48, .66); back += `<path d="M${x} ${F}V${y}" stroke="${stem}" stroke-width="1" opacity=".6"/><g opacity=".7">${head(scenePick(['daisy', 'poppy', 'bell']), x, y, .6 * k)}</g>`; }
      for (let i = 0; i < 16; i++) { const x = (i + sceneRand(.1, .9)) * W / 16, y = F * sceneRand(.56, .78), kind = scenePick(['daisy', 'poppy', 'tulip', 'bell', 'daisy', 'poppy', 'sun']), s = (kind === 'sun' ? 1.3 : 1) * k;
        front += `<g class="u-sway" ${pivot(x, F, `--a:${sceneRand(2, 4).toFixed(1)}deg;--d:${sceneRand(2.4, 3.6).toFixed(1)}s;--dl:${-(x / W * 2).toFixed(2)}s`)}><path d="M${x} ${F}Q${x + 3 * k} ${(y + F) / 2} ${x} ${y}" stroke="${stem}" stroke-width="${1.8 * k}" fill="none"/>` +
          `<path d="M${x} ${(y + F) / 2 + 8 * k}q${-10 * k} ${-4 * k} ${-12 * k} ${-12 * k}q${8 * k} 0 ${12 * k} ${12 * k}Z" fill="${stem}"/><g class="bloom" style="--ox:${x}px;--oy:${y}px;--dl:${-sceneRand(0, 12).toFixed(1)}s">${head(kind, x, y, s)}</g></g>`; }
      return `<path d="${sceneHills(W, F * .5, 6 * k, 3, F)}" fill="${tone('#22301e', '#a8d88c')}"/>${back}<path d="${sceneHills(W, F * .74, 4 * k, 4, F)}" fill="${tone('#1e2a1a', '#8cc470')}"/>${front}`;
    }, tone('#1e2a1a', '#8cc470'));
    for (let i = 0; i < 5; i++) {
      const bee = sceneEl(over, 'u-abs bee', '<svg viewBox="0 0 20 14"><ellipse cx="8" cy="5" rx="4" ry="3" fill="#e8f4ff" opacity=".8" class="wing"/><ellipse cx="10" cy="9" rx="7" ry="4.4" fill="#f2c94c"/><path d="M8 5V13M12 5V13" stroke="#2a2a2a" stroke-width="1.8"/><circle cx="16.5" cy="8" r="1" fill="#111"/></svg>', `left:${sceneRand(5, 85).toFixed(0)}%;bottom:${(F * sceneRand(.3, .6)).toFixed(0)}px;width:${14 * k}px`);
      if (!sceneStill()) { const path = [{translate: '0 0'}]; for (let j = 0; j < 5; j++) path.push({translate: `${sceneRand(-60, 60).toFixed(0)}px ${sceneRand(-40, 20).toFixed(0)}px`}); path.push({translate: '0 0'}); bee.animate(path, {duration: sceneRand(7000, 11000), iterations: Infinity, easing: 'ease-in-out'}); }
    }
  },

  // Tree: one great tree through the turning year. It blossoms pink in spring, fills out green in summer, burns orange and red in
  // autumn as its leaves fall, and stands bare under snow in winter, while the grass beneath changes with it.
  seasons(box) {
    const W = sceneWidth(), H = innerHeight, tx = W * .72, base = H, top = H * .44;
    sceneSky(box, tone('#121a22', '#dcecf6'), tone('#18202866', '#ecf4fa66'));
    const branch = (x, y, a, len, w, depth, out) => { if (depth === 0 || len < 8) return; const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
      out.wood += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke-width="${w.toFixed(1)}"/>`;
      if (depth <= 3) out.tips.push([x2, y2]); if (depth <= 3) out.snow += `<path d="M${x.toFixed(1)} ${(y - w / 2).toFixed(1)}L${x2.toFixed(1)} ${(y2 - w / 2).toFixed(1)}" stroke-width="${(w * .45).toFixed(1)}"/>`;
      branch(x2, y2, a - sceneRand(.3, .55), len * sceneRand(.7, .8), w * .66, depth - 1, out); branch(x2, y2, a + sceneRand(.3, .55), len * sceneRand(.7, .8), w * .66, depth - 1, out); };
    const out = {wood: `<path d="M${tx - 16} ${base}Q${tx - 8} ${(base + top) / 2} ${tx} ${top + 40}L${tx + 6} ${top + 40}Q${tx + 12} ${(base + top) / 2} ${tx + 22} ${base}Z" stroke="none"/>`, snow: '', tips: []};
    const reach = Math.min(W * .2, 80);
    branch(tx + 3, top + 40, -Math.PI / 2 - .42, reach, 14, 6, out); branch(tx + 3, top + 40, -Math.PI / 2 + .38, reach * .9, 13, 6, out); branch(tx + 3, top + 40, -Math.PI / 2, reach * 1.05, 12, 5, out); branch(tx + 3, top + 90, -Math.PI / 2 - 1.05, reach * .8, 10, 5, out);
    let canopy = ''; for (const [x, y] of out.tips) canopy += `<circle cx="${(x + sceneRand(-8, 8)).toFixed(1)}" cy="${(y + sceneRand(-8, 6)).toFixed(1)}" r="${sceneRand(12, 20).toFixed(1)}"/>`;
    sceneEl(box, 'u-fill', `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%"><g class="u-sway" ${pivot(tx, base, '--a:.6deg;--d:5s')}><g fill="${tone('#3a2a20', '#6a4a34')}" stroke="${tone('#3a2a20', '#6a4a34')}" stroke-linecap="round">${out.wood}</g>` +
      `<g class="season-snow" stroke="${tone('#d8e0ec', '#ffffff')}" stroke-linecap="round" fill="none">${out.snow}</g><g class="season-canopy">${canopy}</g></g></svg>`);
    const groups = [['spring', 'petal', ['#ffc8d8', '#ffb0c8', '#ffffff']], ['autumn', 'maple', ['#e08a2a', '#c8502a', '#e8b830']], ['winter', null, null]];
    for (const [season, shape, colours] of groups) {
      const g = sceneEl(box, `u-fill season-fall s-${season}`);
      if (shape) sceneShapes(g, 16, 'fall', shape, colours, [8, 13]); else scenePieces(g, 34, 'fall', p => p.classList.add('snowdot'), [9, 15]);
    }
    sceneFoot(box, 'f-seasons', (W, F, k) => {
      let tufts = ''; for (let x = 0; x < W; x += 7 * k) tufts += `<path d="M${x} ${F * .72}l${2 * k} ${-6 * k}l${2 * k} ${6 * k}" />`;
      const bench = `<rect x="${W * .2}" y="${F * .58}" width="${60 * k}" height="${4 * k}" fill="${tone('#5a3a24', '#9a6234')}"/><rect x="${W * .2}" y="${F * .5}" width="${60 * k}" height="${3 * k}" fill="${tone('#5a3a24', '#9a6234')}"/><path d="M${W * .2 + 6 * k} ${F * .5}V${F * .72}M${W * .2 + 54 * k} ${F * .5}V${F * .72}" stroke="#2a2a30" stroke-width="${2.4 * k}"/>`;
      return `<path class="season-ground" d="${sceneHills(W, F * .62, 6 * k, 3, F)}"/><g class="season-ground" stroke-width="1.6">${tufts}</g>${bench}`;
    }, tone('#1e2a1a', '#a8d88c'));
  },

  // Fungus: the forest floor at night. Toadstools glow in blue, green and violet, pulsing softly; glowing threads of mycelium run
  // through the soil, spores float up like sparks, shelf fungi climb a fallen log, and fireflies drift between the trunks.
  glowshrooms(box) {
    const W = sceneWidth(), H = innerHeight;
    sceneEl(box, 'u-fill', '', `background:linear-gradient(${tone('#060c0c', '#e2ece4')},${tone('#0a121066', '#eef4ee66')} 70%,transparent 92%)`);
    let trunks = ''; for (const [x, w] of [[.06, 26], [.3, 14], [.62, 20], [.9, 30]]) trunks += `<rect x="${W * x - w / 2}" y="0" width="${w}" height="${H}" fill="${tone('#0e1814', '#b8c8bc')}"/>`;
    sceneEl(box, 'u-fill', `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:100%">${trunks}</svg>`);
    scenePieces(box, 26, 'rise', p => { p.classList.add('u-glitter'); p.style.color = scenePick(['#5ae8d8', '#9aff8a', '#c89aff']); }, [8, 14]);
    sceneWander(box, 8, ['#d8ff8a'], {size: [2, 3], y: [40, 85], reach: 50});
    sceneFoot(box, 'f-glowshrooms', (W, F, k) => {
      const soil = tone('#0e1410', '#6a5a44'), moss = tone('#16241a', '#7aa85a');
      const glowCols = tone(['#5ae8d8', '#9aff8a', '#c89aff', '#ffb35a'], ['#2ab8a8', '#5cbe48', '#9a6ad8', '#e8803a']);
      let threads = ''; for (let i = 0; i < 6; i++) { let x = sceneRand(0, W), y = F * .86, d = `M${x} ${y}`; for (let j = 0; j < 5; j++) { x += sceneRand(-30, 30); y = F * sceneRand(.82, .98); d += `L${x.toFixed(1)} ${y.toFixed(1)}`; } threads += `<path class="u-stream" style="--dl:${-sceneRand(0, 1.2).toFixed(1)}s" pathLength="1" d="${d}" stroke="${scenePick(glowCols)}" stroke-width="1.2" fill="none" opacity=".7"/>`; }
      const log = `<path d="M${W * .52} ${F * .8}L${W * 1.02} ${F * .64}V${F * .82}L${W * .54} ${F * .94}Z" fill="${tone('#2a1e16', '#7a5434')}"/><ellipse cx="${W * .53}" cy="${F * .87}" rx="${6 * k}" ry="${7 * k}" fill="${tone('#3a2a1e', '#a87a54')}"/>` +
        [0, 1, 2].map(i => `<path d="M${W * (.62 + i * .1)} ${F * (.76 - i * .03)}q${8 * k} ${-6 * k} ${16 * k} 0Z" fill="${glowCols[3]}"/>`).join('');
      let caps = '';
      for (let i = 0; i < 11; i++) {
        const x = sceneRand(W * .02, W * .5) + (i > 6 ? W * .45 : 0), b = F * sceneRand(.86, .98), s = sceneRand(.6, 1.4) * k, c = scenePick(glowCols.slice(0, 3)), h = 18 * s;
        caps += `<g class="shroom" style="--d:${sceneRand(2, 4).toFixed(1)}s;--dl:${-sceneRand(0, 4).toFixed(1)}s"><circle cx="${x}" cy="${b - h}" r="${16 * s}" fill="url(#gl${glowCols.indexOf(c)})"/><path d="M${x - 2 * s} ${b}Q${x - 3 * s} ${b - h * .6} ${x - 1.4 * s} ${b - h}h${2.8 * s}Q${x + 3 * s} ${b - h * .6} ${x + 2 * s} ${b}Z" fill="${tone('#d8e8e0', '#f4f0e4')}"/>` +
          `<path d="M${x - 10 * s} ${b - h}Q${x} ${b - h - 12 * s} ${x + 10 * s} ${b - h}Q${x} ${b - h + 3 * s} ${x - 10 * s} ${b - h}Z" fill="${c}"/><circle cx="${x - 3 * s}" cy="${b - h - 5 * s}" r="${1.4 * s}" fill="#fff" opacity=".7"/><circle cx="${x + 4 * s}" cy="${b - h - 3 * s}" r="${1 * s}" fill="#fff" opacity=".7"/></g>`;
      }
      const grads = glowCols.map((c, i) => `<radialGradient id="gl${i}"><stop offset="0" stop-color="${c}" stop-opacity="${tone(.6, .3)}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('');
      return `<defs>${grads}</defs><rect x="0" y="${F * .8}" width="${W}" height="${F * .2}" fill="${soil}"/><path d="${sceneHills(W, F * .82, 4 * k, 5, F * .86)}" fill="${moss}"/>${threads}${log}${caps}`;
    }, tone('#0e1410', '#6a5a44'));
  },

  // Vine: briars over an old stone wall. Thorny stems creep down from the corners and grow across the wall, roses open one by one
  // along them, and petals fall past the rusted iron gate.
  briarwall(box) {
    const W = sceneWidth(), H = innerHeight;
    sceneEl(box, 'u-fill', '', `background:linear-gradient(${tone('#120e10', '#f2ece4')},${tone('#16121466', '#f6f2ec66')} 70%,transparent 92%)`);
    const stem = tone('#2a3a22', '#3f5a2a'), thorn = tone('#4a3a2a', '#6a4a2a');
    const briar = (pts, w, cls, dl) => { const d = sceneSmooth(pts); let thorns = ''; for (let i = 1; i < pts.length - 1; i++) { const [x, y] = pts[i]; thorns += `<path d="M${x} ${y}l${sceneRand(-6, 6).toFixed(1)} ${-5}l${3} ${4}Z" fill="${thorn}"/>`; }
      let leaves = ''; for (let i = 1; i < pts.length; i++) { const [x, y] = pts[i]; leaves += `<ellipse cx="${(x + 6).toFixed(1)}" cy="${(y - 2).toFixed(1)}" rx="6" ry="3.4" fill="${tone('#2f5a2a', '#4f8a3a')}" transform="rotate(${sceneRand(-50, 50).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; }
      return `<g class="${cls}" style="--dl:${dl}s"><path class="briar-grow" pathLength="1" d="${d}" stroke="${stem}" stroke-width="${w}" fill="none" stroke-linecap="round"/><g class="briar-bits">${leaves}${thorns}</g></g>`; };
    const rose = (x, y, s, dl) => `<g class="rose" style="--ox:${x.toFixed(1)}px;--oy:${y.toFixed(1)}px;--dl:${dl}s"><circle cx="${x}" cy="${y}" r="${7 * s}" fill="#a81e2e"/><path d="M${x - 4 * s} ${y}a${4 * s} ${4 * s} 0 1 1 ${8 * s} 0a${3 * s} ${3 * s} 0 1 1 ${-6 * s} 0" stroke="#e2485a" stroke-width="${1.2 * s}" fill="none"/><circle cx="${x}" cy="${y}" r="${1.6 * s}" fill="#e2485a"/></g>`;
    const corner = right => { const s = right ? -1 : 1, x0 = right ? W : 0, pts = [[x0, -10]]; for (let i = 1; i < 8; i++) pts.push([x0 + s * (i * 16 + Math.sin(i) * 14), -10 + i * H * .045 + Math.cos(i * 1.7) * 14]);
      let roses = ''; [2, 4, 6].forEach((j, n) => { roses += rose(pts[j][0], pts[j][1] + 6, .9, ((right ? -3 : 0) + 3 + n * 1.2).toFixed(1)); });
      return briar(pts, 4, 'briar', right ? -3 : 0) + roses; };
    sceneEl(box, 'u-fill', `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%">${corner(false)}${corner(true)}</svg>`);
    sceneShapes(box, 10, 'fall', 'petal', ['#c2283a', '#e2485a', '#a81e2e'], [9, 15]);
    sceneFoot(box, 'f-briarwall', (W, F, k) => {
      const stone = tone(['#3a3634', '#46403c', '#34302e'], ['#c8beb0', '#b8ac9c', '#d4cabc']), mortar = tone('#1e1a1a', '#8a8070'), top = F * .34;
      let wall = `<rect x="0" y="${top}" width="${W}" height="${F - top}" fill="${mortar}"/>`;
      for (let y = top; y < F; y += 14 * k) for (let x = -((y / (14 * k)) % 2) * 12 * k; x < W; ) { const w = sceneRand(20, 34) * k; wall += `<rect x="${x + 1.2}" y="${y + 1.2}" width="${w - 2.4}" height="${14 * k - 2.4}" rx="${3 * k}" fill="${scenePick(stone)}"/>`; x += w; }
      wall += `<rect x="0" y="${top - 6 * k}" width="${W}" height="${8 * k}" rx="${2 * k}" fill="${stone[1]}"/>`;
      const gx = W * .5, gw = 46 * k, gate = `<path d="M${gx - gw / 2} ${F}V${top + 10 * k}A${gw / 2} ${gw / 2} 0 0 1 ${gx + gw / 2} ${top + 10 * k}V${F}Z" fill="${tone('#0a0808', '#5a5048')}"/>` +
        Array.from({length: 7}, (_, i) => `<path d="M${gx - gw / 2 + (i + .5) * gw / 7} ${F}V${top + 4 * k + Math.abs(i - 3) * 4 * k}" stroke="${tone('#5a3a2a', '#3a2a22')}" stroke-width="${1.6 * k}"/>`).join('') +
        `<path d="M${gx - gw / 2} ${F * .7}H${gx + gw / 2}M${gx - gw / 2} ${F * .9}H${gx + gw / 2}" stroke="${tone('#5a3a2a', '#3a2a22')}" stroke-width="${2 * k}"/><circle cx="${gx}" cy="${top + 16 * k}" r="${6 * k}" fill="none" stroke="${tone('#5a3a2a', '#3a2a22')}" stroke-width="${1.6 * k}"/>`;
      const climb = (x0, dir, dl) => { const pts = []; for (let i = 0; i < 7; i++) pts.push([x0 + dir * i * W * .06, F - i * (F - top) * .16 + Math.sin(i * 1.3) * 8 * k]);
        let roses = ''; [2, 4, 6].forEach((j, n) => { roses += rose(pts[j][0], pts[j][1] - 4 * k, k, (dl + 3 + n * 1.2).toFixed(1)); });
        const d = sceneSmooth(pts); let thorns = ''; for (let i = 1; i < pts.length; i++) thorns += `<path d="M${pts[i][0]} ${pts[i][1]}l${3 * k} ${-5 * k}l${2 * k} ${5 * k}Z" fill="${thorn}"/>`;
        let leaves = ''; for (let i = 1; i < pts.length; i++) leaves += `<ellipse cx="${pts[i][0] - dir * 6 * k}" cy="${pts[i][1] + 4 * k}" rx="${5 * k}" ry="${3 * k}" fill="${tone('#2f5a2a', '#4f8a3a')}" transform="rotate(${dir * 30} ${pts[i][0]} ${pts[i][1]})"/>`;
        return `<g class="briar" style="--dl:${dl}s"><path class="briar-grow" pathLength="1" d="${d}" stroke="${stem}" stroke-width="${3.4 * k}" fill="none" stroke-linecap="round"/><g class="briar-bits">${thorns}${leaves}</g></g>${roses}`; };
      return `${wall}${gate}${climb(W * .02, 1, 0)}${climb(W * .98, -1, -4)}${climb(W * .3, 1, -8)}`;
    }, tone('#1e1a1a', '#8a8070'));
  }
});
for (const [scene, places] of Object.entries({
  guildstreet: [['Faction', 'Guild']], barricade: [['Faction', 'Rebel']], hall: [['Faction', 'Order']],
  sanctum: [['Religion', 'Religion']], chapel: [['Religion', 'Faith']], monastery: [['Religion', 'Monastic']],
  vault: [['Bank', 'Commercial']], coopgarden: [['Bank', 'Cooperative']], reliquary: [['Artifact', 'Relic']],
  stage: [['Band', 'Rock']], alley: [['Band', 'Punk']], discoball: [['Band', 'Pop']], bedroom: [['Band', 'Alternative']],
  apothecary: [['Plant', 'Herb']], meadow: [['Plant', 'Flower']], seasons: [['Plant', 'Tree']], glowshrooms: [['Plant', 'Fungus']], briarwall: [['Plant', 'Vine']]
})) for (const [section, key] of places) if (catalog[section]?.[key]) catalog[section][key].scene = scene;
