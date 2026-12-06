// Batch 1 of the new background scenes (Fantasy creatures). Each fills the whole screen behind the page, in layers: a far
// backdrop, a middle with something alive in it, and a near edge, with small things drifting through. Everything is drawn
// here as SVG and HTML and moved with the same animation tools as the scenes before it; the look (colours for the dark and
// light themes, and every animation) is in scenes/scenes.css under the scene's own name.
// A full-screen SVG layer: sits at the bottom (or top) of the screen and stretches to fit, whatever the phone's shape.
// On a wide screen (a computer) the drawing keeps the size it has on a phone, measured against the height of the screen,
// and the layer shows more of it to each side instead of blowing it up and cutting it down to a strip. `inner` can be
// a function of the stretch of x then on screen (x0 to x1, wider than the viewBox), so that ground and hills can be
// drawn right across it; a drawing given plainly stands in the middle. The layer's node.span is that stretch, and
// sceneAt(node, x) turns a place in the drawing into a share of the screen's width (for things set over it).
const sceneLayer = (box, cls, inner, viewBox, align = 'xMidYMax') => {
  const [vx, vy, w, h] = viewBox.split(' ').map(Number);
  if (innerWidth <= innerHeight) {
    const node = sceneEl(box, cls, sceneSvg(typeof inner === 'function' ? inner(vx, vx + w) : inner, viewBox));
    node.querySelector('svg').setAttribute('preserveAspectRatio', align + ' slice');
    node.span = [vx, vx + w];
    return node;
  }
  const node = sceneEl(box, cls, sceneSvg('', viewBox)), r = node.getBoundingClientRect(), svg = node.querySelector('svg');
  const k = innerHeight * Math.max(390 / 844 / w, r.height / innerHeight / h), vis = r.width / k, tall = r.height / k;
  const x0 = vx + w / 2 - vis / 2, y0 = align.includes('YMin') ? vy : vy + h - tall;
  svg.setAttribute('viewBox', `${x0.toFixed(2)} ${y0.toFixed(2)} ${vis.toFixed(2)} ${tall.toFixed(2)}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.innerHTML = typeof inner === 'function' ? inner(x0, x0 + vis) : inner;
  node.span = [x0, x0 + vis];
  return node;
};
const sceneAt = (node, x) => innerWidth <= innerHeight ? x : (x - node.span[0]) / (node.span[1] - node.span[0]) * 100;
// A ridge (as sceneRidge) running from x0 to x1.
const sceneRidgeAcross = (x0, x1, h, lo, hi, step, top) => x0 === 0 && x1 === 100 ? sceneRidge(100, h, lo, hi, step, top)
  : sceneRidge(x1 - x0, h, lo, hi, step, top).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => (+x + x0).toFixed(1) + ' ' + y);
// A ragged edge (cave roof, treeline, palisade): `n` points between `lo` and `hi`, as a closed path to the bottom/top of the box.
const sceneRidge = (w, h, lo, hi, step, top) => {
  let d = top ? `M0 0L0 ${lo}` : `M0 ${h}L0 ${hi}`;
  for (let x = step; x < w + step; x += sceneRand(step * .6, step * 1.4)) d += `L${x.toFixed(1)} ${sceneRand(lo, hi).toFixed(1)}`;
  return d + (top ? `L${w + 40} 0Z` : `L${w + 40} ${h}Z`);
};
// Something that is shown for a while, then goes away, over and over, in a fresh place each time.
const sceneLoop = (box, still, build, wait = [2000, 6000]) => {
  if (still) { build(true); return; }
  sceneRepeat(box, async () => { await sceneWait(sceneRand(...wait)); await build(false); });
};

Object.assign(categoryScenes, {
  // Dragon: the dark of a lair. A huge eye opens in the shadow, looks about and shuts; heaps of gold glint below; smoke and embers rise.
  dragonlair(box) {
    const still = sceneStill();
    sceneEl(box, 'dl-glow');
    sceneLayer(box, 'dl-roof', `<path d="${sceneRidge(100, 60, 4, 30, 5, true)}"/><path class="far" d="${sceneRidge(100, 60, 2, 16, 4, true)}"/>`, '0 0 100 60', 'xMidYMin');
    const eye = sceneEl(box, 'dl-eye', sceneSvg(
      '<path class="lid" d="M2 30Q30 -6 60 2Q92 -6 118 30Q92 62 60 58Q30 62 2 30Z"/><path class="iris" d="M30 30Q44 6 60 4Q76 6 90 30Q76 54 60 56Q44 54 30 30Z"/>' +
      '<ellipse class="slit" cx="60" cy="30" rx="4.5" ry="24"/><path class="shine" d="M38 26Q46 14 58 12Q48 18 42 30Z"/>', '0 0 120 60'));
    if (still) { eye.style.opacity = 1; } else {
      sceneRepeat(box, async () => {
        await sceneWait(sceneRand(500, 5000));
        eye.style.setProperty('--look', sceneRand(-14, 14).toFixed(1) + 'px');
        const shut = {opacity: 0, transform: 'scaleY(.04)'}, open = {opacity: 1, transform: 'scaleY(1)'};
        await eye.animate([shut, {...open, offset: .14}, {...open, offset: .5}, {...shut, offset: .54}, {...open, offset: .58}, {...open, offset: .86}, shut], {duration: sceneRand(6500, 9500), easing: 'ease-in-out'}).finished;
      });
    }
    // The hoard: heaps of gold along the bottom, with coins, a crown and a goblet half-buried.
    let heap = '', coins = '';
    for (let k = 0; k < 5; k++) heap += `<path class="gold g${k % 3}" d="M${-10 + k * 26} 100Q${k * 26 + 4} ${sceneRand(40, 70).toFixed(0)} ${k * 26 + 20} ${sceneRand(36, 60).toFixed(0)}Q${k * 26 + 40} ${sceneRand(40, 66).toFixed(0)} ${k * 26 + 56} 100Z"/>`;
    for (let k = 0; k < 46; k++) coins += `<ellipse class="coin" cx="${sceneRand(0, 100).toFixed(1)}" cy="${sceneRand(52, 98).toFixed(1)}" rx="${sceneRand(1.2, 2.4).toFixed(1)}" ry=".7" transform="rotate(${sceneRand(-30, 30).toFixed(0)})"/>`;
    sceneLayer(box, 'dl-hoard', `${heap}${coins}<path class="crown" d="M44 56L46 46L50 52L54 44L58 52L62 46L64 56Z"/>`, '0 0 100 100');
    scenePieces(box, 16, 'twinkle', piece => { piece.classList.add('dl-glint'); piece.style.setProperty('--y', sceneRand(76, 98).toFixed(0) + '%'); }, [2, 5]);
    scenePieces(box, 9, 'rise', piece => piece.classList.add('dl-smoke'), [12, 20]);
    scenePieces(box, 18, 'rise', piece => piece.classList.add('dl-ember'), [7, 13]);
    // Now and then something huge passes overhead: the shadow of a wing.
    const wing = sceneEl(box, 'dl-wing', sceneSvg('<path d="M0 50Q20 6 70 0Q56 14 64 26Q50 24 46 38Q34 32 30 46Q16 40 0 50Z"/>', '0 0 70 50'));
    sceneLoop(box, still, async done => { if (done) return; wing.style.top = sceneRand(8, 40) + '%';
      await wing.animate([{transform: 'translateX(-60vw) scale(.7)', opacity: 0}, {opacity: .5, offset: .3}, {opacity: .5, offset: .7}, {transform: 'translateX(120vw) scale(1.3)', opacity: 0}], {duration: sceneRand(5000, 7500), easing: 'ease-in-out'}).finished; }, [6000, 12000]);
  },

  // Vampire: a ruined hall by night. Moonlight falls through tall windows, mist creeps over the floor, , candles gutter.
  crypt(box) {
    const still = sceneStill();
    sceneEl(box, 'cr-night');
    let windows = '';
    [[12, 90], [50, 70], [88, 90]].forEach(([x, h]) => { windows += `<path class="win" d="M${x - 11} 200L${x - 11} ${200 - h}Q${x - 11} ${200 - h - 22} ${x} ${200 - h - 28}Q${x + 11} ${200 - h - 22} ${x + 11} ${200 - h}L${x + 11} 200Z"/>`; });
    sceneLayer(box, 'cr-wall', `${windows}<path class="rib" d="M0 0Q50 26 100 0"/>`, '0 0 100 200', 'xMidYMax');
    ['a', 'b', 'c'].forEach((k, i) => sceneEl(box, 'cr-beam ' + k, '', `--i:${i}`));
    sceneLayer(box, 'cr-floor', `<path d="M0 40Q25 28 50 38Q75 48 100 34L100 60L0 60Z"/>`, '0 0 100 60', 'xMidYMax');
    for (let k = 0; k < 4; k++) sceneEl(box, 'cr-mist', '', `--y:${(60 + k * 11) % 100}%;--d:${(26 + k * 9)}s;--dl:${-k * 7}s;--s:${(1.2 + k * .35).toFixed(2)}`);
    scenePieces(box, 22, 'twinkle', piece => piece.classList.add('cr-dust'), [5, 11]);
    for (let k = 0; k < 3; k++) sceneEl(box, 'cr-candle', `<i class="stick"></i><i class="flame"></i>`, `left:${12 + k * 36 + sceneRand(-6, 6)}%;--d:${sceneRand(.35, .7).toFixed(2)}s;--dl:${-sceneRand(0, 1).toFixed(2)}s`);
    // Blood seeps from the ceiling and drips, as in the old vampire scene.
    categoryScenes.blood(box);
  },

  // Werewolf: a huge moon over a pine ridge. A wolf on the rock lifts its head and howls; rings of sound go out, clouds slide over the moon.
  howl(box) {
    const still = sceneStill();
    sceneEl(box, 'hw-sky');
    scenePieces(box, 40, 'twinkle', piece => { piece.classList.add('hw-star'); piece.style.setProperty('--y', sceneRand(0, 55).toFixed(0) + '%'); }, [2.5, 6]);
    sceneEl(box, 'hw-moon', '<i class="halo"></i><i class="disc"></i>');
    for (let k = 0; k < 3; k++) sceneEl(box, 'hw-cloud', sceneSvg('<path d="M0 30Q6 10 22 16Q30 0 50 10Q66 2 76 16Q94 12 100 30Q60 36 0 30Z"/>', '0 0 100 36'), `--y:${14 + k * 9}%;--d:${70 + k * 25}s;--dl:${-k * 30}s;--s:${(1.1 + k * .5).toFixed(2)}`);
    let pines = '';
    for (let k = 0; k < 16; k++) { const x = k * 6.6 + sceneRand(-2, 2), h = sceneRand(30, 62), w = sceneRand(7, 11);
      pines += `<path d="M${x} 100L${x + w / 2} ${100 - h}L${x + w} 100Z"/><path d="M${x + 1} ${100 - h * .55}L${x + w / 2} ${100 - h * 1.05}L${x + w - 1} ${100 - h * .55}Z"/>`; }
    sceneLayer(box, 'hw-pines far', pines, '0 0 100 100');
    sceneLayer(box, 'hw-pines near', pines, '0 0 100 100');
    // The rock and the wolf (sitting, in profile, facing the moon). The head lifts to howl; the neck stays.
    sceneLayer(box, 'hw-rock', '<path d="M0 100L0 62Q12 52 26 56Q36 40 52 46Q58 58 70 60L100 66L100 100Z"/>', '0 0 100 100', 'xMinYMax');
    const wolf = sceneEl(box, 'hw-wolf', sceneSvg('<path class="body" d="M4 60L10 34Q14 22 24 20L40 26L52 22Q58 30 54 44L60 60Z"/><g class="head"><path d="M22 24Q24 8 36 4L58 -6Q56 6 46 14Q50 22 40 28Q32 30 22 24Z"/><path d="M34 6L36 -6L42 2Z"/></g><path class="tail" d="M4 56Q-8 62 -12 76Q2 68 8 62Z"/>', '-14 -8 80 76'));
    const head = wolf.querySelector('.head');
    const rings = sceneEl(box, 'hw-rings');
    if (!still) sceneRepeat(box, async () => {
      await sceneWait(sceneRand(3000, 7000));
      head.animate([{transform: 'rotate(0)'}, {transform: 'rotate(-34deg)', offset: .18}, {transform: 'rotate(-34deg)', offset: .85}, {transform: 'rotate(0)'}], {duration: 5200, easing: 'ease-in-out', transformOrigin: '40% 90%'});
      for (let k = 0; k < 3; k++) { await sceneWait(900); const r = sceneEl(rings, 'ring'); r.animate([{transform: 'scale(.2)', opacity: .55}, {transform: 'scale(5)', opacity: 0}], {duration: 3600, easing: 'ease-out'}).finished.then(() => r.remove()); }
      await sceneWait(2000);
    }); else head.style.transform = 'rotate(-34deg)';
    for (let k = 0; k < 2; k++) sceneEl(box, 'hw-fog', '', `--y:${68 + k * 12}%;--d:${34 + k * 14}s;--dl:${-k * 15}s`);
    // Eyes watching from among the trees.
    const eyes = sceneEl(box, 'hw-eyes', sceneSvg('<ellipse cx="6" cy="6" rx="3.4" ry="2"/><ellipse cx="20" cy="6" rx="3.4" ry="2"/>', '0 0 26 12'));
    sceneLoop(box, still, async done => { const [x, y] = [sceneRand(6, 92), sceneRand(70, 90)]; eyes.style.cssText += `;left:${x}%;top:${y}%`; if (done) { eyes.style.opacity = 1; return; }
      await eyes.animate([{opacity: 0}, {opacity: 1, offset: .15}, {opacity: 1, offset: .4}, {opacity: 0, offset: .44}, {opacity: 1, offset: .48}, {opacity: 1, offset: .85}, {opacity: 0}], {duration: sceneRand(4500, 7000)}).finished; }, [2500, 8000]);
  },

  // Witch: a hut at night. A cauldron bubbles over a green fire, steam curls, herbs and bones sway from the beams, candles float.
  witchhut(box) {
    const still = sceneStill();
    sceneEl(box, 'wh-room');
    let beam = '<path class="beam" d="M0 0L100 0L100 7L0 11Z"/>';
    for (let k = 0; k < 7; k++) { const x = 8 + k * 14 + sceneRand(-3, 3), len = sceneRand(14, 30); beam += `<g class="hang" style="--dl:${-sceneRand(0, 4).toFixed(2)}s;--d:${sceneRand(3.2, 5.5).toFixed(2)}s;transform-origin:${x}px 6px"><path class="cord" d="M${x} 6L${x} ${6 + len * .4}"/>` +
      (k % 3 === 0 ? `<path class="herb" d="M${x - 4} ${6 + len * .4}Q${x} ${6 + len * 1.05} ${x + 4} ${6 + len * .4}Z"/>` : k % 3 === 1 ? `<ellipse class="bone" cx="${x}" cy="${6 + len * .7}" rx="1.4" ry="${len * .3}"/>` : `<path class="bundle" d="M${x - 3} ${6 + len * .4}L${x} ${6 + len * .95}L${x + 3} ${6 + len * .4}Z"/>`) + '</g>'; }
    sceneLayer(box, 'wh-beams', beam, '0 0 100 60', 'xMidYMin');
    sceneEl(box, 'wh-glow');
    const pot = sceneEl(box, 'wh-pot', sceneSvg('<path class="logs" d="M4 86L34 78M96 86L66 78M14 92L50 80M86 92L50 80"/><path class="fire" d="M30 80Q34 64 42 72Q44 56 50 66Q56 54 58 72Q66 64 70 80Z"/><path class="iron" d="M14 40Q14 76 50 78Q86 76 86 40Q80 34 50 34Q20 34 14 40Z"/><ellipse class="brew" cx="50" cy="38" rx="34" ry="5"/>', '0 0 100 96'));
    sceneEl(box, 'wh-steam', '', '--x:50%');
    scenePieces(box, 12, 'rise', piece => { piece.classList.add('wh-bubble'); piece.style.setProperty('--x', sceneRand(36, 64).toFixed(0) + '%'); piece.style.setProperty('--drift', sceneRand(-30, 30) + 'px'); }, [4, 8]);
    scenePieces(box, 16, 'rise', piece => piece.classList.add('wh-spark', scenePick(['a', 'b'])), [6, 12]);
    for (let k = 0; k < 4; k++) sceneEl(box, 'wh-candle', '<i class="flame"></i><i class="wax"></i>', `left:${10 + k * 25 + sceneRand(-5, 5)}%;--y:${sceneRand(20, 46).toFixed(0)}%;--d:${sceneRand(5, 9).toFixed(1)}s;--dl:${-sceneRand(0, 6).toFixed(1)}s`);
    const crow = sceneEl(box, 'wh-crow', sceneSvg('<path d="M4 20Q8 6 20 8Q24 2 32 6L40 4L34 10Q40 20 28 28L24 40L20 28Q10 30 4 20Z"/><circle class="eye" cx="30" cy="8" r="1.4"/>', '0 0 44 44'));
    sceneLoop(box, still, async done => { if (done) { crow.style.opacity = 1; return; }
      await crow.animate([{opacity: 0, transform: 'translateY(8px) scale(.9)'}, {opacity: 1, transform: 'none', offset: .12}, {opacity: 1, transform: 'rotate(-6deg)', offset: .4}, {opacity: 1, transform: 'rotate(4deg)', offset: .7}, {opacity: 0, transform: 'translateY(-4px)'}], {duration: 9000, easing: 'ease-in-out'}).finished; }, [3000, 9000]);
  },

  // Orc: a war camp before the raid. A bonfire roars, banners snap in the wind, war drums beat a red pulse through the dark.
  orcfort(box) {
    const still = sceneStill();
    sceneEl(box, 'of-sky');
    sceneEl(box, 'of-pulse');
    // On a wide screen the hills, their torches and the palisade run out to either side; the fire and banners stay in the middle.
    sceneLayer(box, 'of-hills', (x0, x1) => {
      const L = Math.min(0, x0).toFixed(1), R = Math.max(100, x1).toFixed(1);
      let hills = `<path class="hill" d="M${L} 100L${L} 58Q16 48 30 54Q46 40 62 52Q80 44 ${R} 56L${R} 100Z"/>`;
      for (let k = Math.floor(x0 / 7.2), end = x0 < 0 ? Math.ceil(x1 / 7.2) : 14; k < end; k++) hills += `<rect class="torch" x="${(k * 7.2 + 1).toFixed(1)}" y="${(50 + sceneRand(-6, 6)).toFixed(1)}" width=".7" height="2.4"/>`;
      return hills; }, '0 0 100 100');
    // Banners on tall poles, each snapping in the wind.
    const banner = (x, h, skew) => `<g class="pole" style="--dl:${-sceneRand(0, 3).toFixed(2)}s"><path class="stick" d="M${x} 100L${x} ${100 - h}"/><path class="cloth" d="M${x} ${100 - h}L${x + 16} ${100 - h + 3}Q${x + 22} ${100 - h + 10} ${x + 14} ${100 - h + 20}L${x} ${100 - h + 24}Z"/><path class="sigil" d="M${x + 4} ${100 - h + 6}L${x + 12} ${100 - h + 12}L${x + 4} ${100 - h + 18}Z"/></g>`;
    sceneLayer(box, 'of-banners', banner(10, 60, 1) + banner(86, 74, -1) + banner(46, 44, 1), '0 0 100 100');
    // The palisade along the bottom, with spiked logs, and the fire in front of it.
    sceneLayer(box, 'of-palisade', (x0, x1) => { let logs = '';
      for (let x = x0 < 0 ? -2 - Math.ceil((-2 - x0) / 5.2) * 5.2 : -2; x < Math.max(104, x1 + 4); x += 5.2) { const h = sceneRand(16, 30); logs += `<path d="M${+x.toFixed(1)} 100L${+x.toFixed(1)} ${100 - h}L${+(x + 2.3).toFixed(1)} ${100 - h - 7}L${+(x + 4.6).toFixed(1)} ${100 - h}L${+(x + 4.6).toFixed(1)} 100Z"/>`; }
      return logs; }, '0 0 100 100');
    let fl = '';
    for (let k = 0; k < 9; k++) { const x = 38 + k * 3.1 + sceneRand(-1, 1), tip = sceneRand(30, 68); fl += `<path style="--d:${sceneRand(.5, 1.1).toFixed(2)}s;--dl:${-sceneRand(0, 1.5).toFixed(2)}s" d="M${x - 4} 100C${x - 4} ${tip + 24} ${x - 1} ${tip + 8} ${x + 1} ${tip}C${x + 2} ${tip + 10} ${x + 5} ${tip + 22} ${x + 4} 100Z"/>`; }
    sceneLayer(box, 'of-fire', `<defs><linearGradient id="ofFl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd36b"/><stop offset=".5" stop-color="#ff6a1f"/><stop offset="1" stop-color="#b3200f" stop-opacity="0"/></linearGradient></defs><g fill="url(#ofFl)">${fl}</g>`, '0 0 100 100');
    scenePieces(box, 26, 'rise', piece => { piece.classList.add('of-spark'); piece.style.setProperty('--x', sceneRand(30, 70).toFixed(0) + '%'); piece.style.setProperty('--drift', sceneRand(-50, 50) + 'px'); }, [4, 9]);
    scenePieces(box, 8, 'rise', piece => piece.classList.add('of-smoke'), [14, 24]);
  },

  // Fae: a glade at dusk. A ring of glowing mushrooms, hanging blossoms, fireflies and wisps wandering, seeds and pollen on the air.
  faeglade(box) {
    const still = sceneStill();
    sceneEl(box, 'fg-sky');
    sceneEl(box, 'fg-moon');
    scenePieces(box, 26, 'twinkle', piece => { piece.classList.add('fg-star'); piece.style.setProperty('--y', sceneRand(0, 45).toFixed(0) + '%'); }, [3, 7]);
    let vines = '';
    for (let k = 0; k < 9; k++) { const x = k * 12.5 + sceneRand(-3, 3), len = sceneRand(14, 40); vines += `<g class="vine" style="--d:${sceneRand(5, 9).toFixed(1)}s;--dl:${-sceneRand(0, 6).toFixed(1)}s;transform-origin:${x}px 0"><path class="stem" d="M${x} 0Q${x + 4} ${len * .5} ${x - 2} ${len}"/>` +
      `<circle class="bloom b${k % 3}" cx="${x - 2}" cy="${len + 1.5}" r="2.6"/><circle class="core" cx="${x - 2}" cy="${len + 1.5}" r="1"/></g>`; }
    sceneLayer(box, 'fg-vines', vines, '0 0 100 80', 'xMidYMin');
    // Great trunks at either edge, and the ground in front.
    sceneLayer(box, 'fg-trees', '<path d="M-4 200L-4 0L8 0Q14 60 10 110Q18 150 24 200Z"/><path d="M104 200L104 0L92 0Q86 70 92 120Q84 160 78 200Z"/>', '0 0 100 200', 'xMidYMax');
    let ring = '';
    for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2, x = 50 + Math.cos(a) * 40, y = 50 + Math.sin(a) * 9, s = sceneRand(2.4, 4.4);
      ring += `<g class="shroom s${k % 3}" style="--dl:${-sceneRand(0, 4).toFixed(2)}s" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><path class="cap" d="M${-s} 0Q${-s} ${-s * 1.6} 0 ${-s * 1.6}Q${s} ${-s * 1.6} ${s} 0Z"/><path class="stalk" d="M${-s * .25} 0L${-s * .25} ${s * .9}L${s * .25} ${s * .9}L${s * .25} 0Z"/><circle class="dot" cx="${-s * .3}" cy="${-s * .8}" r="${s * .16}"/></g>`; }
    sceneLayer(box, 'fg-ring', `<ellipse class="pool" cx="50" cy="50" rx="46" ry="12"/>${ring}`, '0 0 100 100');
    // Wisps go round the glade on slow loops, each its own colour, each trailing a little light.
    for (let k = 0; k < 4; k++) sceneEl(box, 'fg-wisp w' + k, '<i></i>', `--d:${sceneRand(16, 26).toFixed(1)}s;--dl:${-sceneRand(0, 20).toFixed(1)}s;--y:${(24 + k * 12)}%;--r:${sceneRand(14, 34).toFixed(0)}vw`);
    scenePieces(box, 22, 'rise', piece => { piece.classList.add('fg-fly'); piece.style.setProperty('--drift', sceneRand(-90, 90) + 'px'); }, [9, 17]);
    scenePieces(box, 12, 'rise', piece => piece.classList.add('fg-seed'), [14, 24]);
  }
});
