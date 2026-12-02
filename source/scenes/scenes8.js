// Batch 3 of the new background scenes (sci-fi, fire, desert, harbour, caves). Same method as scenes6.js and scenes7.js; the colours
// and every animation are in scenes/scenes.css under each scene's own name. (sceneLayer, sceneRidge and sceneLoop come from scenes6.js.)
Object.assign(categoryScenes, {
  // Cyberpunk and the future: a wet neon street at night. Rain falls, signs flicker, windows blink, steam drifts up.
  neonrain(box) {
    const still = sceneStill();
    sceneEl(box, 'nr-sky');
    sceneEl(box, 'nr-haze');
    for (let layer = 0; layer < 2; layer++) {
      let city = '';
      for (let k = 0, x = -2; x < 104; k++) { const w = sceneRand(6, 13), h = sceneRand(layer ? 30 : 46, layer ? 66 : 86); city += `<rect class="b" x="${x}" y="${100 - h}" width="${w}" height="${h}"/>`;
        if (layer) for (let r = 0; r < Math.floor(h / 7); r++) for (let c = 0; c < Math.floor(w / 3); c++) if (Math.random() < .5) city += `<rect class="win w${(r + c + k) % 3}" style="--dl:${-sceneRand(0, 8).toFixed(1)}s" x="${(x + 1 + c * 3).toFixed(1)}" y="${(100 - h + 2 + r * 6).toFixed(1)}" width="1.6" height="2.4"/>`;
        x += w + sceneRand(.4, 1.6); }
      sceneLayer(box, 'nr-city ' + (layer ? 'near' : 'far'), city, '0 0 100 100');
    }
    ['a', 'b', 'c', 'd'].forEach((k, i) => sceneEl(box, 'nr-sign ' + k, '', `left:${8 + i * 24 + sceneRand(-3, 3)}%;top:${26 + (i % 2) * 14}%;--dl:${-sceneRand(0, 5).toFixed(1)}s`));
    sceneEl(box, 'nr-wet');
    scenePieces(box, 70, 'fall', piece => piece.classList.add('nr-rain'), [.7, 1.4]);
    for (let k = 0; k < 4; k++) sceneEl(box, 'nr-steam', '', `left:${10 + k * 26}%;--dl:${-k * 2}s`);
  },

  // Starships, aliens, solar systems: a jump through hyperspace. Stars streak out from the middle, a planet slides by.
  hyperspace(box) {
    const still = sceneStill();
    sceneEl(box, 'hs-void');
    sceneEl(box, 'hs-glow');
    for (let k = 0; k < 90; k++) sceneEl(box, 'hs-streak', '', `--a:${sceneRand(0, 360).toFixed(1)}deg;--d:${sceneRand(1.1, 2.6).toFixed(2)}s;--dl:${-sceneRand(0, 2.6).toFixed(2)}s;--len:${sceneRand(40, 160).toFixed(0)}px`);
    const planet = sceneEl(box, 'hs-planet', '<i class="ring"></i>');
    sceneLoop(box, still, async done => { const y = sceneRand(10, 70), s = sceneRand(.6, 1.6); planet.style.cssText += `;top:${y}%;left:0;scale:${s}`; if (done) { planet.style.opacity = 1; planet.style.transform = 'translateX(70vw)'; return; }
      await planet.animate([{transform: 'translateX(110vw)', opacity: 1}, {transform: 'translateX(-40vw)', opacity: 1}], {duration: sceneRand(14000, 22000), easing: 'linear'}).finished; }, [3000, 9000]);
  },

  // Stars, comets, asteroids, satellites and worlds: a nebula. Gas clouds drift and glow, stars twinkle, a comet crosses, a ringed planet turns slowly.
  nebula(box) {
    const still = sceneStill();
    sceneEl(box, 'nb-void');
    for (let k = 0; k < 5; k++) sceneEl(box, 'nb-cloud c' + k, '', `--x:${sceneRand(-10, 70).toFixed(0)}%;--y:${sceneRand(-5, 70).toFixed(0)}%;--s:${sceneRand(.7, 1.5).toFixed(2)};--d:${sceneRand(40, 80).toFixed(0)}s;--dl:${-sceneRand(0, 60).toFixed(0)}s`);
    scenePieces(box, 90, 'twinkle', piece => { piece.classList.add('nb-star'); piece.style.setProperty('--sz', sceneRand(1.5, 4).toFixed(1) + 'px'); }, [2.5, 8]);
    sceneEl(box, 'nb-planet', '<i class="ring back"></i><i class="orb"></i><i class="ring front"></i>');
    const comet = sceneEl(box, 'nb-comet', '<i class="tail"></i><i class="head"></i>');
    sceneLoop(box, still, async done => { comet.style.cssText += `;top:${sceneRand(4, 40)}%;left:${sceneRand(20, 70)}%`; if (done) { comet.style.opacity = 1; return; }
      await comet.animate([{transform: 'translate(0,0)', opacity: 0}, {opacity: 1, offset: .1}, {transform: 'translate(-60vw,40vh)', opacity: 0}], {duration: sceneRand(2200, 3400), easing: 'ease-in'}).finished; }, [3000, 9000]);
    sceneEl(box, 'nb-sat', sceneSvg('<rect x="22" y="18" width="16" height="10" rx="2"/><rect x="2" y="20" width="16" height="6"/><rect x="42" y="20" width="16" height="6"/>', '0 0 60 46'));
  },

  // Phoenix, volcanoes, fire magic: a volcano in the dark. Lava runs down its sides, embers rise, now and then it erupts.
  caldera(box) {
    const still = sceneStill();
    sceneEl(box, 'cd-sky');
    sceneEl(box, 'cd-glow');
    for (let k = 0; k < 4; k++) sceneEl(box, 'cd-smoke', '', `left:${40 + sceneRand(-8, 8)}%;--d:${sceneRand(9, 15).toFixed(1)}s;--dl:${-k * 3}s`);
    sceneLayer(box, 'cd-ridge', `<path d="${sceneRidge(100, 100, 56, 78, 8, false)}"/>`, '0 0 100 100');
    sceneLayer(box, 'cd-volcano', '<path class="rock" d="M-6 100L34 40L40 34L46 36L52 32L58 40L106 100Z"/><path class="lava a" d="M44 38L42 52L46 64L43 80L47 100H52L50 78L55 62L52 46L56 40Z"/><path class="lava b" d="M38 44L32 60L36 74L30 100H35L41 76L39 60L42 50Z"/><ellipse class="crater" cx="46" cy="36" rx="8" ry="2.2"/>', '0 0 100 100');
    scenePieces(box, 36, 'rise', piece => { piece.classList.add('cd-ember'); piece.style.setProperty('--x', (46 + sceneRand(-24, 24)).toFixed(0) + '%'); }, [5, 11]);
    const burst = sceneEl(box, 'cd-burst');
    sceneLoop(box, still, async done => { if (done) return;
      for (let k = 0; k < 14; k++) { const e = sceneEl(burst, 'bit'); e.style.setProperty('--dx', sceneRand(-120, 120).toFixed(0) + 'px'); e.style.setProperty('--dy', sceneRand(-260, -120).toFixed(0) + 'px'); e.animate([{transform: 'translate(0,0)', opacity: 1}, {transform: `translate(${e.style.getPropertyValue('--dx')},${e.style.getPropertyValue('--dy')})`, opacity: 1, offset: .5}, {transform: `translate(calc(${e.style.getPropertyValue('--dx')} * 1.4),60px)`, opacity: 0}], {duration: sceneRand(1600, 2600), easing: 'ease-out'}).finished.then(() => e.remove()); }
      sceneEl(box, 'cd-flash').animate([{opacity: .0}, {opacity: .6, offset: .15}, {opacity: 0}], {duration: 1800}).finished.then(() => box.querySelector('.cd-flash')?.remove());
      await sceneWait(2600); }, [4000, 10000]);
  },

  // Deserts, canyons, djinn and manticores: dunes at sunset. The sun sinks slowly in heat haze, sand blows over.
  dunes(box) {
    const still = sceneStill();
    sceneEl(box, 'dn-sky');
    sceneEl(box, 'dn-sun');
    scenePieces(box, 24, 'twinkle', piece => { piece.classList.add('dn-star'); piece.style.setProperty('--y', sceneRand(0, 30).toFixed(0) + '%'); }, [3, 8]);
    sceneLayer(box, 'dn-dunes far', `<path d="M0 100L0 60Q18 40 36 56Q58 36 78 54Q92 44 100 52L100 100Z"/>`, '0 0 100 100');
    sceneLayer(box, 'dn-dunes near', `<path d="M0 100L0 76Q24 58 46 74Q70 62 100 78L100 100Z"/>`, '0 0 100 100');
    for (let k = 0; k < 3; k++) sceneEl(box, 'dn-wind', '', `top:${58 + k * 12}%;--d:${5 + k * 1.5}s;--dl:${-k * 2}s`);
    sceneEl(box, 'dn-palm', sceneSvg('<path class="trunk" d="M20 100Q22 60 28 30"/><path class="leaf" d="M28 30Q10 24 2 36M28 30Q12 14 6 18M28 30Q30 8 40 6M28 30Q46 14 54 22M28 30Q48 28 56 40"/>', '0 0 60 100'));
    scenePieces(box, 40, 'fall', piece => piece.classList.add('dn-sand'), [4, 9]);
  },

  // Coasts, ports, pirate taverns: a harbour at dusk. A lighthouse beam sweeps the water, ships rock at anchor, lamps flicker on the quay.
  dockside(box) {
    const still = sceneStill();
    sceneEl(box, 'dk-sky');
    sceneEl(box, 'dk-moon');
    for (let k = 0; k < 3; k++) sceneEl(box, 'dk-cloud', '', `--y:${10 + k * 10}%;--d:${60 + k * 20}s;--dl:${-k * 22}s`);
    sceneEl(box, 'dk-sea');
    sceneEl(box, 'dk-light', '<i class="beam"></i><i class="tower"></i><i class="lamp"></i>');
    for (let k = 0; k < 3; k++) sceneEl(box, 'dk-ship s' + k, sceneSvg('<path class="hull" d="M2 52Q30 70 78 52L70 52Q40 62 10 52Z"/><path class="mast" d="M30 52V8M54 52V16"/><path class="sail" d="M32 10L50 26L32 44Z"/><path class="sail" d="M56 18L68 30L56 44Z"/>', '0 0 80 72'), `left:${8 + k * 32}%;--d:${3 + k}s;--dl:${-k}s;--s:${(1 - k * .15).toFixed(2)}`);
    for (let k = 0; k < 3; k++) sceneEl(box, 'dk-wave', '', `--y:${66 + k * 8}%;--d:${5 + k * 2}s;--dl:${-k * 2}s`);
    sceneLayer(box, 'dk-quay', '<path d="M0 100L0 70H100V100Z"/><path class="post" d="M6 70V56M30 70V58M54 70V56M78 70V58M96 70V56"/>', '0 0 100 100');
    for (let k = 0; k < 4; k++) sceneEl(box, 'dk-lamp', '', `left:${8 + k * 26}%;--dl:${-sceneRand(0, 3).toFixed(1)}s`);
  },

  // Caves, fungus, blight: a cavern lit from within. Mushrooms and crystals glow in turn, drops fall from the roof and ripple, spores drift.
  glowcave(box) {
    const still = sceneStill();
    sceneEl(box, 'gc-dark');
    sceneEl(box, 'gc-mist');
    sceneLayer(box, 'gc-roof', `<path d="${sceneRidge(100, 100, 6, 36, 4, true)}"/><path class="far" d="${sceneRidge(100, 100, 2, 20, 6, true)}"/>`, '0 0 100 100', 'xMidYMin');
    let floor = `<path class="ground" d="${sceneRidge(100, 100, 74, 90, 8, false)}"/>`, k2 = 0;
    for (let k = 0; k < 9; k++) { const x = 6 + k * 11 + sceneRand(-3, 3), s = sceneRand(3, 7); floor += `<g class="shroom m${k % 3}" style="--dl:${-sceneRand(0, 5).toFixed(1)}s"><rect class="st" x="${x - .6}" y="${92 - s}" width="1.2" height="${s}"/><path class="cap" d="M${x - s} ${92 - s}Q${x} ${92 - s * 2.4} ${x + s} ${92 - s}Z"/></g>`; k2++; }
    for (let k = 0; k < 5; k++) { const x = 10 + k * 20 + sceneRand(-5, 5), h = sceneRand(8, 20); floor += `<path class="crystal c${k % 2}" style="--dl:${-sceneRand(0, 4).toFixed(1)}s" d="M${x} 94L${x - 2} ${94 - h * .6}L${x} ${94 - h}L${x + 2} ${94 - h * .6}Z"/>`; }
    sceneLayer(box, 'gc-floor', floor, '0 0 100 100');
    scenePieces(box, 6, 'fall', piece => piece.classList.add('gc-drop'), [2.2, 3.6]);
    scenePieces(box, 34, 'rise', piece => piece.classList.add('gc-spore'), [8, 16]);
    const water = sceneEl(box, 'gc-water');
    sceneLoop(box, still, async done => { if (done) return; const r = sceneEl(water, 'ring', '', `left:${sceneRand(10, 90).toFixed(0)}%`); r.animate([{transform: 'scale(.2)', opacity: .7}, {transform: 'scale(3)', opacity: 0}], {duration: 2400, easing: 'ease-out'}).finished.then(() => r.remove()); await sceneWait(400); }, [800, 2600]);
  },

  // Androids, AI, technology, viruses: a data grid. Columns of code rain down, a scan line sweeps, nodes pulse and pass signals along.
  datagrid(box) {
    const still = sceneStill();
    sceneEl(box, 'dg-bg');
    sceneEl(box, 'dg-floor');
    const G = '01{}<>/ΣΞ#$%+=▲◆', rand = () => G[Math.floor(Math.random() * G.length)];
    scenePieces(box, 28, 'fall', piece => { piece.classList.add('dg-code'); piece.innerHTML = Array.from({length: 9}, rand).join('<br>'); }, [5, 11]);
    let net = '';
    const nodes = Array.from({length: 11}, () => [sceneRand(6, 94), sceneRand(10, 70)]);
    nodes.forEach(([x, y], i) => { const [x2, y2] = nodes[(i + 3) % nodes.length]; net += `<path class="link" style="--dl:${-sceneRand(0, 4).toFixed(1)}s" d="M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}"/>`; });
    nodes.forEach(([x, y], i) => net += `<circle class="node" style="--dl:${-sceneRand(0, 4).toFixed(1)}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${sceneRand(.8, 1.6).toFixed(1)}"/>`);
    sceneLayer(box, 'dg-net', net, '0 0 100 100');
    sceneEl(box, 'dg-scan');
    sceneEl(box, 'dg-ring', '<i class="r0"></i><i class="r1"></i><i class="r2"></i>');
    scenePieces(box, 24, 'twinkle', piece => piece.classList.add('dg-dot'), [2, 6]);
  }
});
