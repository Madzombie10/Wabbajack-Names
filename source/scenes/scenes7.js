// Batch 2 of the new background scenes (monsters and myths). Same method as scenes6.js: layers of SVG and HTML drawn here,
// colours and every animation in scenes/scenes.css under the scene's own name. (sceneLayer, sceneRidge and sceneLoop come from scenes6.js.)
Object.assign(categoryScenes, {
  // Swamp: a green dusk. Dead trees hang with moss, wisps bob over the water, ripples spread, and now and then a pair of eyes rises and watches.
  bogmire(box) {
    const still = sceneStill();
    sceneEl(box, 'bm-sky');
    scenePieces(box, 24, 'twinkle', piece => piece.classList.add('bm-fly'), [3, 8]);
    let trees = '';
    [8, 30, 62, 90].forEach((x, i) => { const h = sceneRand(55, 85); trees += `<path class="trunk" d="M${x - 2} 100L${x - 1} ${100 - h}L${x + 1} ${100 - h}L${x + 2} 100Z"/><path class="trunk" d="M${x} ${100 - h * .7}L${x + 12} ${100 - h * .9}M${x} ${100 - h * .5}L${x - 12} ${100 - h * .75}"/>`;
      for (let m = 0; m < 5; m++) trees += `<path class="moss" style="--dl:${-sceneRand(0, 4).toFixed(1)}s" d="M${x + sceneRand(-11, 11)} ${100 - h * sceneRand(.5, .9)}q-1 ${sceneRand(8, 20)} 1 ${sceneRand(14, 28)}"/>`; });
    sceneLayer(box, 'bm-trees', trees, '0 0 100 100');
    sceneEl(box, 'bm-water');
    for (let k = 0; k < 3; k++) sceneEl(box, 'bm-mist', '', `--y:${52 + k * 9}%;--d:${30 + k * 11}s;--dl:${-k * 9}s`);
    sceneLayer(box, 'bm-reeds', Array.from({length: 26}, (_, k) => `<path class="reed" style="--dl:${-sceneRand(0, 3).toFixed(1)}s" d="M${k * 4 + sceneRand(-1, 1)} 40q${sceneRand(-3, 3)} -${sceneRand(14, 34)} ${sceneRand(-4, 4)} -${sceneRand(24, 38)}"/>`).join(''), '0 0 100 40');
    for (let k = 0; k < 4; k++) sceneEl(box, 'bm-wisp', '', `left:${12 + k * 24 + sceneRand(-6, 6)}%;--y:${38 + sceneRand(0, 18)}%;--d:${sceneRand(6, 10).toFixed(1)}s;--dl:${-sceneRand(0, 8).toFixed(1)}s`);
    const rings = sceneEl(box, 'bm-rings');
    const eyes = sceneEl(box, 'bm-eyes', sceneSvg('<ellipse class="e" cx="6" cy="6" rx="4" ry="2.6"/><ellipse class="e" cx="22" cy="6" rx="4" ry="2.6"/><path class="p" d="M6 3.6v4.8M22 3.6v4.8"/>', '0 0 28 12'));
    sceneLoop(box, still, async done => { eyes.style.cssText += `;left:${sceneRand(12, 82)}%;top:${sceneRand(62, 80)}%`; if (done) { eyes.style.opacity = 1; return; }
      const r = sceneEl(rings, 'ring', '', `left:${eyes.style.left};top:${eyes.style.top}`); r.animate([{transform: 'scale(.3)', opacity: .6}, {transform: 'scale(4)', opacity: 0}], {duration: 3200, easing: 'ease-out'}).finished.then(() => r.remove());
      await eyes.animate([{opacity: 0, transform: 'translateY(6px)'}, {opacity: 1, transform: 'none', offset: .2}, {opacity: 1, offset: .55}, {opacity: .1, offset: .6}, {opacity: 1, offset: .65}, {opacity: 1, offset: .85}, {opacity: 0, transform: 'translateY(6px)'}], {duration: sceneRand(5000, 8000)}).finished; }, [2000, 6000]);
  },

  // Giants, wyverns, harpies, trolls: a high mountain pass. Clouds go through the peaks, a wyvern crosses far away, rocks tumble from the crags.
  crags(box) {
    const still = sceneStill();
    sceneEl(box, 'cg-sky');
    sceneEl(box, 'cg-sun');
    sceneLayer(box, 'cg-peaks far', `<path d="${sceneRidge(100, 100, 30, 62, 6, false)}"/>`, '0 0 100 100');
    for (let k = 0; k < 3; k++) sceneEl(box, 'cg-cloud', sceneSvg('<path d="M0 30Q8 8 26 14Q36 -2 56 8Q74 0 84 16Q100 14 100 30Q50 38 0 30Z"/>', '0 0 100 36'), `--y:${12 + k * 20}%;--d:${60 + k * 22}s;--dl:${-k * 24}s;--s:${(1 + k * .45).toFixed(2)}`);
    sceneLayer(box, 'cg-peaks mid', `<path d="${sceneRidge(100, 100, 45, 80, 9, false)}"/>`, '0 0 100 100');
    const wy = sceneEl(box, 'cg-wyvern', sceneSvg('<path d="M2 22L18 18L24 4Q30 14 40 16L60 6Q56 18 46 24L66 34Q50 34 40 30L30 40L24 28Z"/>', '0 0 66 44'));
    sceneLoop(box, still, async done => { const y = sceneRand(10, 40), dir = Math.random() < .5 ? 1 : -1, size = sceneRand(60, 120); wy.style.cssText += `;top:${y}%;left:0;width:${size}px;scale:${dir} 1`; if (done) { wy.style.opacity = 1; wy.style.transform = 'translateX(35vw)'; return; }
      wy.firstElementChild.animate([{transform: 'scaleY(1)'}, {transform: 'scaleY(.45)'}], {duration: 520, direction: 'alternate', iterations: 14});
      const [a, b] = dir > 0 ? [-20, 110] : [110, -20];
      await wy.animate([{transform: `translate(${a}vw,0)`}, {transform: `translate(${(a + b) / 2}vw,${sceneRand(-6, 8)}vh)`, offset: .5}, {transform: `translate(${b}vw,${sceneRand(-8, 4)}vh)`}], {duration: sceneRand(9000, 14000), easing: 'linear'}).finished; }, [2500, 7000]);
    sceneLayer(box, 'cg-peaks near', `<path d="${sceneRidge(100, 100, 66, 92, 7, false)}"/>`, '0 0 100 100');
    scenePieces(box, 14, 'fall', piece => piece.classList.add('cg-rock'), [3, 7]);
    scenePieces(box, 30, 'fall', piece => piece.classList.add('cg-snow'), [8, 16]);
  },

  // Ruin, wraith, folklore: a moor under a veiled moon. Pale shrouds drift low over the heather, a lantern sways on a broken arch, a crow watches.
  haunt(box) {
    const still = sceneStill();
    sceneEl(box, 'ht-sky');
    scenePieces(box, 28, 'twinkle', piece => { piece.classList.add('ht-star'); piece.style.setProperty('--y', sceneRand(0, 50).toFixed(0) + '%'); }, [3, 7]);
    sceneEl(box, 'ht-moon', '<i class="halo"></i><i class="disc"></i><i class="veil"></i>');
    sceneLayer(box, 'ht-hills', `<path d="M0 100L0 62Q20 48 40 60Q62 44 82 58Q92 52 100 60L100 100Z"/>`, '0 0 100 100');
    sceneLayer(box, 'ht-ruin', '<path d="M4 100L4 40Q4 12 22 12Q40 12 40 40L40 100L34 100L34 42Q34 20 22 20Q10 20 10 42L10 100Z"/><path d="M52 100L52 56L58 54L60 62L66 58L66 100Z"/><path d="M80 100L80 70L84 70L84 100Z"/><path d="M92 100L92 64L96 64L96 100Z"/>', '0 0 100 100', 'xMinYMax');
    sceneEl(box, 'ht-lantern', '<i class="cord"></i><i class="lamp"></i>');
    for (let k = 0; k < 5; k++) sceneEl(box, 'ht-shroud', sceneSvg('<path d="M20 4Q8 4 8 18Q8 30 2 50Q14 44 14 56Q20 46 26 56Q26 44 38 50Q32 30 32 18Q32 4 20 4Z"/><ellipse class="eye" cx="15" cy="17" rx="2" ry="3"/><ellipse class="eye" cx="25" cy="17" rx="2" ry="3"/>', '0 0 40 60'), `--y:${54 + (k % 3) * 8 + sceneRand(-3, 3)}%;--s:${sceneRand(.6, 1.2).toFixed(2)};--d:${sceneRand(40, 70).toFixed(0)}s;--dl:${-sceneRand(0, 60).toFixed(0)}s`);
    for (let k = 0; k < 3; k++) sceneEl(box, 'ht-mist', '', `--y:${64 + k * 10}%;--d:${28 + k * 12}s;--dl:${-k * 10}s`);
    const crow = sceneEl(box, 'ht-crow', sceneSvg('<path d="M4 20Q8 6 20 8Q24 2 32 6L40 4L34 10Q40 20 28 28L24 40L20 28Q10 30 4 20Z"/><circle class="eye" cx="30" cy="8" r="1.4"/>', '0 0 44 44'));
    sceneLoop(box, still, async done => { if (done) { crow.style.opacity = 1; return; }
      await crow.animate([{opacity: 0}, {opacity: 1, offset: .1}, {opacity: 1, transform: 'rotate(-5deg)', offset: .5}, {opacity: 1, offset: .8}, {opacity: 0}], {duration: 10000}).finished; }, [3000, 8000]);
  },

  // Fishfolk, merfolk, islands: sunlit reef water. Light sways down through it, shoals turn and cross, a jellyfish pulses, bubbles climb.
  coral(box) {
    const still = sceneStill();
    sceneEl(box, 'cl-water');
    for (let k = 0; k < 4; k++) sceneEl(box, 'cl-ray', '', `left:${k * 26 - 4}%;--d:${7 + k * 2}s;--dl:${-k * 2.2}s;--w:${24 + k * 5}vw`);
    let reef = '';
    for (let k = 0; k < 14; k++) { const x = k * 7.4 + sceneRand(-2, 2), h = sceneRand(12, 40);
      reef += k % 2 ? `<path class="branch c${k % 3}" d="M${x} 100L${x} ${100 - h}M${x} ${100 - h * .6}L${x - 6} ${100 - h * .9}M${x} ${100 - h * .45}L${x + 6} ${100 - h * .8}"/>` : `<path class="fan c${k % 3}" d="M${x} 100Q${x - 10} ${100 - h} ${x} ${100 - h * 1.05}Q${x + 10} ${100 - h} ${x} 100Z"/>`; }
    sceneLayer(box, 'cl-reef', reef, '0 0 100 100');
    sceneLayer(box, 'cl-weed', Array.from({length: 18}, (_, k) => `<path class="weed" style="--dl:${-sceneRand(0, 4).toFixed(1)}s" d="M${k * 5.6 + sceneRand(-1, 1)} 60q-6 -${sceneRand(12, 20)} 0 -${sceneRand(24, 34)}q6 -${sceneRand(8, 14)} 0 -${sceneRand(12, 20)}"/>`).join(''), '0 0 100 60');
    const fish = sceneEl(box, 'cl-shoal', Array.from({length: 7}, (_, k) => `<i class="fish" style="--ox:${k * 9 + sceneRand(-4, 4)}px;--oy:${sceneRand(-18, 18)}px"></i>`).join(''));
    sceneLoop(box, still, async done => { const y = sceneRand(14, 62), dir = Math.random() < .5 ? 1 : -1; fish.style.cssText += `;top:${y}%;left:0;scale:${dir} 1`; if (done) { fish.style.transform = 'translateX(40vw)'; return; }
      await fish.animate([{transform: `translateX(${dir > 0 ? -25 : 112}vw)`}, {transform: `translate(${dir > 0 ? 112 : -25}vw,${sceneRand(-8, 8)}vh)`}], {duration: sceneRand(9000, 14000), easing: 'ease-in-out'}).finished; }, [1500, 5000]);
    sceneEl(box, 'cl-jelly', '<i class="bell"></i><i class="tent"></i><i class="tent t2"></i><i class="tent t3"></i>', `left:${sceneRand(58, 80).toFixed(0)}%;--d:${sceneRand(3.5, 5).toFixed(1)}s`);
    scenePieces(box, 24, 'rise', piece => piece.classList.add('cl-bubble'), [5, 10]);
  },

  // Kraken, sea serpents, leviathans: the dark deep. A wreck sleeps on the floor, tentacles coil up from the edge, a lure glows, marine snow falls.
  deepsea(box) {
    const still = sceneStill();
    sceneEl(box, 'ds-water');
    for (let k = 0; k < 3; k++) sceneEl(box, 'ds-ray', '', `left:${6 + k * 34}%;--d:${9 + k * 3}s;--dl:${-k * 3}s`);
    sceneLayer(box, 'ds-wreck', '<path d="M6 100L10 70L28 66L26 30L30 30L32 64L52 56L50 20L54 20L56 56L82 62L90 78L96 100Z"/><path class="sail" d="M30 32L48 22L48 54L32 62Z"/>', '0 0 100 100');
    for (let k = 0; k < 3; k++) sceneEl(box, 'ds-tentacle t' + k, sceneSvg('<path d="M0 0Q16 22 4 46Q-8 70 14 92Q22 104 10 120" />', '0 0 30 120'));
    const lure = sceneEl(box, 'ds-lure', '<i class="stalk"></i><i class="bulb"></i>');
    const eyes = sceneEl(box, 'ds-eyes', sceneSvg('<ellipse cx="10" cy="10" rx="7" ry="4"/><ellipse cx="46" cy="10" rx="7" ry="4"/>', '0 0 56 20'));
    sceneLoop(box, still, async done => { eyes.style.cssText += `;left:${sceneRand(10, 70)}%;top:${sceneRand(20, 55)}%`; if (done) { eyes.style.opacity = .8; return; }
      await eyes.animate([{opacity: 0, transform: 'scale(.6)'}, {opacity: .9, transform: 'scale(1)', offset: .3}, {opacity: .9, offset: .7}, {opacity: 0, transform: 'scale(1.1)'}], {duration: sceneRand(6000, 9000)}).finished; }, [4000, 10000]);
    scenePieces(box, 40, 'fall', piece => piece.classList.add('ds-snow'), [10, 20]);
    scenePieces(box, 14, 'rise', piece => piece.classList.add('ds-bubble'), [6, 11]);
  },

  // Norse, shieldmaidens, glaciers: a frozen fjord at night. Green light waves across the sky, a longship slides past, snow falls, torches burn on the shore.
  fjord(box) {
    const still = sceneStill();
    sceneEl(box, 'fj-sky');
    scenePieces(box, 34, 'twinkle', piece => { piece.classList.add('fj-star'); piece.style.setProperty('--y', sceneRand(0, 45).toFixed(0) + '%'); }, [3, 8]);
    for (let k = 0; k < 3; k++) sceneEl(box, 'fj-aurora a' + k, '', `--d:${11 + k * 5}s;--dl:${-k * 4}s`);
    sceneLayer(box, 'fj-peaks', `<path d="${sceneRidge(100, 100, 34, 60, 8, false)}"/>`, '0 0 100 100');
    sceneEl(box, 'fj-sea');
    const ship = sceneEl(box, 'fj-ship', sceneSvg('<path class="hull" d="M2 22Q10 38 40 38Q70 38 78 22L74 22Q60 30 40 30Q20 30 6 22Z"/><path class="mast" d="M40 4V30"/><path class="sail" d="M40 6L66 12L40 24Z"/><path class="prow" d="M2 22Q-2 10 6 4Q4 14 8 22Z"/>', '-4 0 84 44'));
    sceneLoop(box, still, async done => { ship.style.cssText += ';left:0'; if (done) { ship.style.transform = 'translateX(52vw)'; return; }
      ship.firstElementChild.animate([{transform: 'translateY(-3px) rotate(-1.5deg)'}, {transform: 'translateY(3px) rotate(1.5deg)'}], {duration: 2600, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out'});
      await ship.animate([{transform: 'translateX(-30vw)'}, {transform: 'translateX(115vw)'}], {duration: 38000, easing: 'linear'}).finished; }, [500, 4000]);
    sceneLayer(box, 'fj-shore', `<path d="M0 100L0 70Q30 60 50 74Q74 62 100 70L100 100Z"/><g class="torch"><path d="M12 70L12 56"/><path class="f" d="M12 56Q8 50 12 44Q16 50 12 56Z"/></g><g class="torch"><path d="M88 70L88 54"/><path class="f" d="M88 54Q84 48 88 42Q92 48 88 54Z"/></g>`, '0 0 100 100');
    scenePieces(box, 60, 'fall', piece => piece.classList.add('fj-snow'), [7, 14]);
  },

  // Eastern dragons and the lands they watch over: a misty mountain dawn. A long dragon winds through the clouds, lanterns drift up, clouds roll.
  skydragon(box) {
    const still = sceneStill();
    sceneEl(box, 'sd-sky');
    sceneEl(box, 'sd-sun');
    sceneLayer(box, 'sd-peaks far', `<path d="M0 100L0 60Q6 40 12 58Q22 20 34 56Q46 36 56 60Q70 24 82 58Q92 44 100 60L100 100Z"/>`, '0 0 100 100');
    for (let k = 0; k < 4; k++) sceneEl(box, 'sd-cloud', sceneSvg('<path d="M0 32Q4 14 18 20Q26 4 42 14Q58 2 70 18Q92 10 100 32Q50 40 0 32Z"/>', '0 0 100 40'), `--y:${14 + k * 15}%;--d:${50 + k * 16}s;--dl:${-k * 20}s;--s:${(1 + k * .3).toFixed(2)}`);
    sceneLayer(box, 'sd-peaks near', `<path d="M0 100L0 76Q10 58 22 74Q34 50 48 76Q62 56 74 74Q88 60 100 76L100 100Z"/>`, '0 0 100 100');
    // The dragon: a chain of scale-discs following a long wave across the sky, with a horned head in front.
    const dragon = sceneEl(box, 'sd-dragon');
    const SEG = 30, make = i => { const s = sceneEl(dragon, i === 0 ? 'seg head' : 'seg', i === 0 ? sceneSvg('<path d="M4 14Q10 2 26 4L38 0L32 10L40 14L30 20Q14 26 4 14Z"/><path class="horn" d="M20 4L24 -6L28 4Z"/><circle class="eye" cx="24" cy="10" r="1.6"/>', '0 0 42 28') : '');
      s.style.setProperty('--i', i); return s; };
    const parts = Array.from({length: SEG}, (_, i) => make(i));
    const place = (t) => parts.forEach((p, i) => { const u = t - i * .035, x = u * 130 - 15, y = 34 + Math.sin(u * 9) * 9 + Math.sin(u * 3.7) * 6; p.style.transform = `translate(${x}vw,${y}vh) scale(${(1 - i / SEG * .6).toFixed(2)})`; });
    if (still) place(.5); else sceneRepeat(box, async () => {
      const dur = sceneRand(20000, 26000);
      parts.forEach((p, i) => { const frames = Array.from({length: 41}, (_, f) => { const u = f / 40 - i * .035, x = u * 130 - 15, y = 34 + Math.sin(u * 9) * 9 + Math.sin(u * 3.7) * 6; return {transform: `translate(${x}vw,${y}vh) scale(${(1 - i / SEG * .6).toFixed(2)})`}; }); p.animate(frames, {duration: dur, easing: 'linear'}); });
      await sceneWait(dur + 9000); });
    scenePieces(box, 14, 'rise', piece => piece.classList.add('sd-lantern'), [10, 20]);
  },

  // Eldritch beings and other dimensions: a rift in the void. Rings turn around a hole in the sky, watching eyes open in the dark, fragments drift in.
  voidrift(box) {
    const still = sceneStill();
    sceneEl(box, 'vr-void');
    scenePieces(box, 40, 'twinkle', piece => { piece.classList.add('vr-star'); piece.style.setProperty('--y', sceneRand(0, 100).toFixed(0) + '%'); }, [3, 9]);
    sceneEl(box, 'vr-rift', '<i class="ring r0"></i><i class="ring r1"></i><i class="ring r2"></i><i class="core"></i>');
    for (let k = 0; k < 4; k++) sceneEl(box, 'vr-tendril t' + k, sceneSvg('<path d="M10 0Q30 30 8 60Q-8 90 20 120Q34 140 14 170" />', '0 0 40 170'));
    scenePieces(box, 16, 'rise', piece => piece.classList.add('vr-shard'), [8, 16]);
    const eyes = Array.from({length: 4}, () => sceneEl(box, 'vr-eye', sceneSvg('<path class="lid" d="M0 12Q20 -6 40 12Q20 30 0 12Z"/><circle class="iris" cx="20" cy="12" r="6"/><circle cx="20" cy="12" r="2.4"/>', '0 0 40 24')));
    eyes.forEach((eye, i) => sceneLoop(box, still, async done => { eye.style.cssText += `;left:${sceneRand(5, 85)}%;top:${sceneRand(8, 85)}%;scale:${sceneRand(.6, 1.6).toFixed(2)}`; if (done) { eye.style.opacity = i % 2 ? .8 : 0; return; }
      await eye.animate([{opacity: 0, transform: 'scaleY(.1)'}, {opacity: 1, transform: 'scaleY(1)', offset: .2}, {opacity: 1, offset: .7}, {opacity: 0, transform: 'scaleY(.1)'}], {duration: sceneRand(4000, 8000)}).finished; }, [800 + i * 1500, 6000]));
  }
});
