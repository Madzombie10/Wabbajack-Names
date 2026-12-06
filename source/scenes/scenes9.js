// Batch 4 of the new background scenes, all of them landscapes and skies: meadow, high peaks, farmland, deep wood, dusty frontier,
// golden plain, thunderstorm and the moon's surface. Same method as scenes6.js to scenes8.js (sceneLayer, sceneRidge and sceneLoop
// come from scenes6.js); colours and animations are in scenes/scenes.css under each scene's own name. Nothing here is a creature or
// a vehicle: only land, sky, weather and light.
const sceneBlades = (x0, x1, step, lo, hi, cls = 'blade') => {
  let d = '';
  for (let x = x0; x < x1; x += step) { const h = sceneRand(lo, hi), bend = sceneRand(-3, 3); d += `<path class="${cls}" style="--dl:${-sceneRand(0, 4).toFixed(2)}s" d="M${x.toFixed(1)} 100Q${(x + bend / 2).toFixed(1)} ${(100 - h / 2).toFixed(1)} ${(x + bend).toFixed(1)} ${(100 - h).toFixed(1)}"/>`; }
  return d;
};
const sceneCloudsAt = (box, cls, count, y0, step, d0) => { for (let k = 0; k < count; k++) sceneEl(box, cls, '', `--y:${y0 + k * step}%;--d:${d0 + k * 28}s;--dl:${-k * d0 * .4}s;--s:${(.8 + k * .25).toFixed(2)}`); };
Object.assign(categoryScenes, {
  // Flowers, valleys, bunnies and guinea pigs: a sunny meadow. Grass and flowers sway, clouds drift, petals and pollen float.
  sunmeadow(box) {
    sceneEl(box, 'sm-sky');
    sceneEl(box, 'sm-sun');
    sceneCloudsAt(box, 'sm-cloud', 3, 6, 10, 80);
    sceneLayer(box, 'sm-hill far', (x0, x1) => `<path d="${sceneRidgeAcross(x0, x1, 100, 50, 62, 10, false)}"/>`, '0 0 100 100');
    sceneLayer(box, 'sm-hill mid', (x0, x1) => `<path d="${sceneRidgeAcross(x0, x1, 100, 62, 74, 9, false)}"/>${sceneBlades(x0, x1, 2.2, 3, 6, 'tuft')}`, '0 0 100 100');
    sceneLayer(box, 'sm-near', (x0, x1) => { let near = sceneBlades(x0, x1, 1.5, 8, 18);
    for (let k = 0; k < Math.round(16 * (x1 - x0) / 100); k++) { const x = sceneRand(x0 + 2, x1 - 2), h = sceneRand(10, 22); near += `<g class="bloom" style="--dl:${-sceneRand(0, 4).toFixed(2)}s"><path class="stem" d="M${x.toFixed(1)} 100L${x.toFixed(1)} ${(100 - h).toFixed(1)}"/><circle class="f c${k % 3}" cx="${x.toFixed(1)}" cy="${(100 - h).toFixed(1)}" r="${sceneRand(1.4, 2.4).toFixed(1)}"/></g>`; }
    return near; }, '0 0 100 100');
    scenePieces(box, 22, 'fall', piece => piece.classList.add('sm-petal'), [9, 16]);
    scenePieces(box, 26, 'twinkle', piece => piece.classList.add('sm-pollen'), [3, 7]);
  },

  // Mountains, mountain towns and ice hockey: high peaks. Snow-capped ridges stand in layers, mist slides between them, snow blows across.
  highpeaks(box) {
    sceneEl(box, 'hp-sky');
    sceneEl(box, 'hp-sun');
    sceneCloudsAt(box, 'hp-cloud', 2, 8, 12, 90);
    const peaks = (lo, hi) => { let d = 'M0 100L0 70'; for (let x = 0; x < 110; x += sceneRand(10, 18)) { d += `L${(x + 6).toFixed(1)} ${sceneRand(lo, hi).toFixed(1)}L${(x + 12).toFixed(1)} ${sceneRand(hi, hi + 18).toFixed(1)}`; } return d + 'L120 100Z'; };
    sceneLayer(box, 'hp-range far', `<path d="${peaks(20, 36)}"/>`, '0 0 100 100');
    sceneEl(box, 'hp-mist', '', '--y:50%;--d:50s;--dl:0s');
    sceneLayer(box, 'hp-range mid', `<path d="${peaks(34, 50)}"/>`, '0 0 100 100');
    sceneEl(box, 'hp-mist', '', '--y:64%;--d:38s;--dl:-14s');
    let pines = '';
    for (let x = 2; x < 104; x += sceneRand(3, 6)) { const h = sceneRand(9, 20); pines += `<path class="pine" style="--dl:${-sceneRand(0, 5).toFixed(2)}s" d="M${x.toFixed(1)} 100L${(x - 2.4).toFixed(1)} 100L${x.toFixed(1)} ${(100 - h).toFixed(1)}L${(x + 2.4).toFixed(1)} 100Z"/>`; }
    sceneLayer(box, 'hp-near', `<path class="rock" d="${sceneRidge(100, 100, 84, 94, 12, false)}"/>${pines}`, '0 0 100 100');
    scenePieces(box, 40, 'fall', piece => { piece.classList.add('hp-snow'); piece.style.setProperty('--y', sceneRand(0, 90).toFixed(0) + '%'); }, [3, 7]);
  },

  // Countries, hills, rivers, rural towns and pubs: farmland. Fields in patchwork, a river glinting through, cloud shadows crossing, crops rippling.
  farmland(box) {
    sceneEl(box, 'fl-sky');
    sceneCloudsAt(box, 'fl-cloud', 3, 5, 9, 90);
    // The fields run out to either side on a wide screen: more columns of them, in the same perspective.
    sceneLayer(box, 'fl-fields', (x0, x1) => {
      const L = x0.toFixed(1), R = x1.toFixed(1);
      let fields = x0 === 0 ? '<path class="far" d="M0 100L0 44Q20 36 40 42Q70 34 100 42L100 100Z"/>' : `<path class="far" d="M${L} 100L${L} 44Q20 36 40 42Q70 34 ${R} 42L${R} 100Z"/>`;
      const cols = ['a', 'b', 'c', 'd'], c0 = x0 === 0 ? 0 : Math.floor(x0 * 6 / 100) - 1, c1 = x0 === 0 ? 6 : Math.ceil(x1 * 6 / 100) + 1;
      for (let r = 0; r < 5; r++) for (let c = c0; c < c1; c++) { const y0 = 44 + r * r * 2.2 + r * 5, y1 = 44 + (r + 1) * (r + 1) * 2.2 + (r + 1) * 5, w = 100 / 6, spread = 1 + r * .35, xm = 50; const xa = xm + (c * w - xm) * spread, xb = xm + ((c + 1) * w - xm) * spread; fields += `<path class="fd ${cols[(((r * 2 + c) % 4) + 4) % 4]}" d="M${xa.toFixed(1)} ${y0.toFixed(1)}L${xb.toFixed(1)} ${y0.toFixed(1)}L${(xm + ((c + 1) * w - xm) * spread * 1.35).toFixed(1)} ${y1.toFixed(1)}L${(xm + (c * w - xm) * spread * 1.35).toFixed(1)} ${y1.toFixed(1)}Z"/>`; }
      return fields; }, '0 0 100 100');
    sceneLayer(box, 'fl-river', '<path d="M52 44Q46 52 54 60Q64 70 48 80Q38 88 44 100L58 100Q52 88 62 78Q74 66 62 58Q56 52 56 44Z"/>', '0 0 100 100');
    for (let k = 0; k < 3; k++) sceneEl(box, 'fl-shadow', '', `--y:${46 + k * 16}%;--d:${60 + k * 20}s;--dl:${-k * 22}s`);
    sceneLayer(box, 'fl-mill', '<path class="tower" d="M8 100L10 76L16 76L18 100Z"/><g class="sails"><path d="M13 76L13 62M13 76L13 90M13 76L1 76M13 76L25 76"/></g>', '0 0 100 100');
  },

  // Forests, druids, dryads and nature magic: deep wood. Sunbeams sway between trunks, motes rise, leaves and fireflies drift.
  deepwood(box) {
    sceneEl(box, 'dw-sky');
    for (let layer = 0; layer < 3; layer++) {
      let trunks = '';
      for (let x = -4; x < 108; x += sceneRand(9, 16) - layer * 2) { const w = sceneRand(2.2, 4.2) + layer * 1.4; trunks += `<rect class="trunk" x="${x.toFixed(1)}" y="0" width="${w.toFixed(1)}" height="216"/>`; }
      sceneEl(box, 'dw-trees t' + layer, sceneSvg(trunks, '0 0 100 216'));
      if (layer === 0) { for (let k = 0; k < 4; k++) sceneEl(box, 'dw-beam', '', `--x:${8 + k * 24}%;--w:${sceneRand(10, 20).toFixed(0)}vw;--d:${sceneRand(7, 12).toFixed(1)}s;--dl:${-k * 2.3}s`); }
    }
    sceneEl(box, 'dw-fog', '', '--d:40s;--dl:0s');
    sceneLayer(box, 'dw-floor', `<path d="${sceneRidge(100, 100, 88, 96, 8, false)}"/>${sceneBlades(0, 100, 2.4, 3, 8, 'fern')}`, '0 0 100 100');
    scenePieces(box, 18, 'fall', piece => piece.classList.add('dw-leaf'), [10, 18]);
    scenePieces(box, 30, 'rise', piece => piece.classList.add('dw-mote'), [8, 14]);
    scenePieces(box, 16, 'twinkle', piece => piece.classList.add('dw-fly'), [2.5, 6]);
  },

  // Western towns and saloons: a frontier at dusk. Mesas against a burning sky, cacti, dust blowing low, stars coming out.
  dustdusk(box) {
    sceneEl(box, 'dd-sky');
    scenePieces(box, 40, 'twinkle', piece => { piece.classList.add('dd-star'); piece.style.setProperty('--y', sceneRand(0, 36).toFixed(0) + '%'); }, [3, 8]);
    sceneEl(box, 'dd-sun');
    sceneLayer(box, 'dd-mesa far', '<path d="M0 100L0 64L10 62L12 52L26 52L28 60L40 62L44 56L52 56L56 64L70 64L72 50L90 50L92 62L100 62L100 100Z"/>', '0 0 100 100');
    sceneLayer(box, 'dd-mesa near', '<path d="M0 100L0 78L14 76L16 70L34 70L36 76L60 78L64 72L80 72L82 78L100 80L100 100Z"/>', '0 0 100 100');
    let cacti = '';
    for (const x of [8, 30, 72, 90]) { const h = sceneRand(12, 20); cacti += `<g class="cactus"><path d="M${x} 100L${x} ${100 - h}"/><path d="M${x} ${100 - h * .4}L${x - 4} ${100 - h * .4}L${x - 4} ${100 - h * .7}"/><path d="M${x} ${100 - h * .55}L${x + 4} ${100 - h * .55}L${x + 4} ${100 - h * .85}"/></g>`; }
    sceneLayer(box, 'dd-ground', `<path class="sand" d="${sceneRidge(100, 100, 90, 95, 14, false)}"/>${cacti}`, '0 0 100 100');
    for (let k = 0; k < 3; k++) sceneEl(box, 'dd-dust', '', `--y:${68 + k * 8}%;--d:${16 + k * 7}s;--dl:${-k * 6}s`);
    scenePieces(box, 24, 'twinkle', piece => { piece.classList.add('dd-grit'); piece.style.setProperty('--y', sceneRand(56, 96).toFixed(0) + '%'); }, [1.5, 4]);
  },

  // Plains and gnolls: golden savanna. A huge low sun, acacia silhouettes, long grass rolling in the wind, dust haze and drifting seed fluff.
  goldplain(box) {
    sceneEl(box, 'gp-sky');
    sceneEl(box, 'gp-sun');
    sceneCloudsAt(box, 'gp-cloud', 2, 12, 12, 100);
    sceneLayer(box, 'gp-far', `<path d="${sceneRidge(100, 100, 66, 72, 14, false)}"/>`, '0 0 100 100');
    let trees = '';
    for (const x of [14, 38, 82]) { const h = sceneRand(16, 26); trees += `<g class="acacia"><path class="tr" d="M${x} 100Q${x - 1} ${100 - h * .6} ${x} ${100 - h}"/><ellipse cx="${x}" cy="${100 - h}" rx="${sceneRand(9, 13).toFixed(1)}" ry="2.2"/></g>`; }
    sceneLayer(box, 'gp-trees', trees, '0 0 100 100');
    sceneLayer(box, 'gp-grass far', sceneBlades(0, 100, 1.4, 5, 10), '0 0 100 100');
    sceneLayer(box, 'gp-grass near', sceneBlades(0, 100, 1.1, 9, 18), '0 0 100 100');
    sceneEl(box, 'gp-haze');
    scenePieces(box, 18, 'fall', piece => piece.classList.add('gp-fluff'), [9, 16]);
  },

  // Storms, elementals and stormcallers: a thunderhead. Dark cloud banks roll over, rain slants down, lightning flashes and forks.
  thunderhead(box) {
    const still = sceneStill();
    sceneEl(box, 'th-sky');
    for (let k = 0; k < 4; k++) sceneEl(box, 'th-bank', '', `--y:${-4 + k * 12}%;--d:${70 - k * 10}s;--dl:${-k * 18}s;--s:${(1.3 - k * .1).toFixed(2)}`);
    const bolts = sceneEl(box, 'th-bolts');
    sceneEl(box, 'th-flash');
    scenePieces(box, 70, 'fall', piece => { piece.classList.add('th-rain'); }, [.6, 1.2]);
    sceneLayer(box, 'th-sea', (x0, x1) => `<path d="${sceneRidgeAcross(x0, x1, 100, 90, 94, 6, false)}"/>`, '0 0 100 100');
    sceneLoop(box, still, async done => {
      let x = sceneRand(15, 85), y = 0, d = `M${x.toFixed(1)} 0`;
      while (y < sceneRand(55, 80)) { x += sceneRand(-6, 6); y += sceneRand(6, 12); d += `L${x.toFixed(1)} ${y.toFixed(1)}`; }
      const bolt = sceneEl(bolts, 'bolt', sceneSvg(`<path d="${d}"/>`, '0 0 100 100'));
      bolt.querySelector('svg').setAttribute('preserveAspectRatio', 'none');
      if (done) { bolt.style.opacity = .8; return; }
      const flash = box.querySelector('.th-flash');
      flash.animate([{opacity: 0}, {opacity: .55, offset: .1}, {opacity: .1, offset: .25}, {opacity: .45, offset: .4}, {opacity: 0}], {duration: 900});
      await bolt.animate([{opacity: 0}, {opacity: 1, offset: .1}, {opacity: .2, offset: .25}, {opacity: .9, offset: .4}, {opacity: 0}], {duration: 900}).finished;
      bolt.remove(); }, [2500, 7000]);
  },

  // The moon and shadow magic: a lunar surface. A bright planet hangs over cratered ridges, stars glint, fine dust drifts, a meteor streaks past.
  lunarscape(box) {
    const still = sceneStill();
    sceneEl(box, 'lu-sky');
    scenePieces(box, 80, 'twinkle', piece => { piece.classList.add('lu-star'); piece.style.setProperty('--sz', sceneRand(1.2, 3.2).toFixed(1) + 'px'); }, [2.5, 8]);
    sceneEl(box, 'lu-planet', '<i class="orb"></i><i class="cloud a"></i><i class="cloud b"></i>');
    const meteor = sceneEl(box, 'lu-meteor', '<i class="tail"></i>');
    sceneLayer(box, 'lu-ridge', `<path d="${sceneRidge(100, 100, 66, 76, 10, false)}"/>`, '0 0 100 100');
    let crat = '';
    for (let k = 0; k < 7; k++) crat += `<ellipse class="crater" cx="${sceneRand(4, 96).toFixed(1)}" cy="${sceneRand(86, 98).toFixed(1)}" rx="${sceneRand(4, 12).toFixed(1)}" ry="${sceneRand(1, 2.4).toFixed(1)}"/>`;
    sceneLayer(box, 'lu-ground', `<path class="plain" d="${sceneRidge(100, 100, 82, 88, 18, false)}"/>${crat}`, '0 0 100 100');
    scenePieces(box, 18, 'rise', piece => piece.classList.add('lu-dust'), [9, 16]);
    sceneLoop(box, still, async done => { meteor.style.cssText += `;top:${sceneRand(4, 30)}%;left:${sceneRand(30, 90)}%`; if (done) { meteor.style.opacity = 1; return; }
      await meteor.animate([{transform: 'translate(0,0)', opacity: 0}, {opacity: 1, offset: .15}, {transform: 'translate(-60vw,34vh)', opacity: 0}], {duration: 1400, easing: 'ease-in'}).finished; }, [4000, 11000]);
  }
});
