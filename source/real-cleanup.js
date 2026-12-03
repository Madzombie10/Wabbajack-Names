// Corrections to the real-name lists, applied when the lists are built (tests/tools/build-lazy.js runs this just
// before the app's cleanup.js); the app receives the lists already corrected. Moved here from the app's cleanup.js.
// ---------- Real names: specific corrections ----------
(() => {
  const real = catalog['Real Names'];
  // These corrections are applied at build time; in the app the lists arrive already corrected (real-names.js).
  if (!real.Afghanistan?.male) return;
  const list = (country, pool) => real[country][pool];
  const drop = (country, pool, name) => {
    const l = list(country, pool), i = l.indexOf(name);
    if (i < 0) { console.warn(`cleanup: ${country} ${pool} has no "${name}"`); return; }
    l.splice(i, 1);
  };
  const add = (country, pool, name) => { const l = list(country, pool); if (!l.includes(name)) l.push(name); };
  const swap = (country, pool, from, to) => { drop(country, pool, from); add(country, pool, to); };
  const move = (country, from, to, name) => { drop(country, from, name); add(country, to, name); };

  // Typos.
  swap('Hungary', 'female', 'lldikó', 'Ildikó');          // started with a lower-case L instead of a capital I
  swap('India', 'maleLast', 'daLuz', 'da Luz');            // the Goan surname is written as two words
  swap('Pakistan', 'maleLast', 'uz Zaman', 'Zaman');       // a fragment of a longer name, not a surname on its own
  drop('Pakistan', 'maleLast', 'ud-Din');                  // likewise a fragment ("-ud-Din" ends names such as Moin-ud-Din)
  drop('Afghanistan', 'maleLast', 'ud-Din');
  drop('Slovakia', 'femaleLast', 'Jašicová-Schwarzbacherová-Halinárová'); // one person's triple-barrelled name
  drop('China', 'maleLast', 'A');                          // not a surname in use; a romanisation slip
  for (const pool of ['maleLast', 'femaleLast']) swap('South Korea', pool, 'U', 'Woo'); // 우 is written Woo in South Korea

  // Names filed under the wrong gender (these lists came from sports rosters, where a few slipped across).
  move('Congo', 'female', 'male', 'Stefan');
  move('Ecuador', 'female', 'male', 'Dominic');
  move('Indonesia', 'male', 'female', 'Ethel');
  move('Indonesia', 'female', 'male', 'Alvin');
  move('Kenya', 'female', 'male', 'Leonidas');
  move('Nepal', 'male', 'female', 'Alice');
  move('Panama', 'male', 'female', 'Matilde');
  move('Philippines', 'female', 'male', 'Ian');
  move('Saint Kitts and Nevis', 'female', 'male', 'Virgil');
  move('Saint Lucia', 'female', 'male', 'Julien');
  move('Mali', 'male', 'female', 'Sara');

  // Surnames in the wrong gendered form.
  swap('Estonia', 'femaleLast', 'Novikov', 'Novikova');
  swap('Moldova', 'femaleLast', 'Tregubov', 'Tregubova');
  swap('Moldova', 'femaleLast', 'Emilianov', 'Emilianova');
  drop('Lithuania', 'femaleLast', 'Tobias');               // a man's first name, not a woman's surname

  // Russian and Greek letters that look like English ones had crept into a few names ("Аlex" began with a
  // Russian А). They look right but break search, so swap them for the real English letters.
  const lookalikes = {'А': 'A', 'В': 'B', 'Е': 'E', 'К': 'K', 'М': 'M', 'Н': 'H', 'О': 'O', 'Р': 'P', 'С': 'C', 'Т': 'T', 'Х': 'X',
    'а': 'a', 'е': 'e', 'о': 'o', 'р': 'p', 'с': 'c', 'у': 'y', 'х': 'x', 'і': 'i', 'ϊ': 'i'};
  const pattern = new RegExp('[' + Object.keys(lookalikes).join('') + ']', 'g');
  for (const entry of Object.values(real)) for (const [pool, names] of Object.entries(entry)) {
    if (!Array.isArray(names)) continue;
    // Repair the lookalike letters, then drop repeats that differ only in capitals ("DoDoo" after "Dodoo").
    const seen = new Set();
    entry[pool] = names.map(n => /[A-Za-z]/.test(n) ? n.replace(pattern, c => lookalikes[c]) : n)
      .filter(n => { const k = n.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
  }
})();
