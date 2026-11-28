// srpski-vokativ: vokativ (5. padež) ličnih imena na srpskom jeziku.
// Serbian vocative case for personal names: Milica -> Milice, Maja -> Majo, Miloš -> Milošu, Petar -> Petre.
// Radi na latinici i ćirilici, čuva velika slova. Bez zavisnosti. MIT licenca.

// Interno se lj, nj i dž pišu kao jedno slovo (ǉ ǌ ǆ), da pravila i prevod ćirilica <-> latinica budu tačni.
const DIGRAF = [['lj', 'ǉ'], ['nj', 'ǌ'], ['dž', 'ǆ']];
const CIR = 'абвгдђежзијклљмнњопрстћуфхцчџш';
const LAT = ['a', 'b', 'v', 'g', 'd', 'đ', 'e', 'ž', 'z', 'i', 'j', 'k', 'l', 'ǉ', 'm', 'n', 'ǌ', 'o', 'p', 'r', 's', 't', 'ć', 'u', 'f', 'h', 'c', 'č', 'ǆ', 'š'];
const IZ_CIR = Object.fromEntries([...CIR].map((c, i) => [c, LAT[i]]));
const U_CIR = Object.fromEntries(LAT.map((l, i) => [l, CIR[i]]));
const IMA_CIRILICU = /[Ѐ-ӿ]/;

const saDigrafima = s => DIGRAF.reduce((a, [d, j]) => a.split(d).join(j), s);
const bezDigrafa = s => DIGRAF.reduce((a, [d, j]) => a.split(j).join(d), s);

// Dvosložna ženska imena i nadimci na -a sa dugouzlaznim akcentom: vokativ na -o (Maja -> Majo).
// Ostala ženska imena na -a ostaju ista (Ana, Jelena, Marija).
const ZENSKA_NA_O = new Set([
  'maja', 'nada', 'vera', 'zora', 'mara', 'dara', 'mira', 'seka', 'beba', 'goca', 'ceca', 'boba', 'gaga',
  'buba', 'zoka', 'jela', 'kosa', 'rada', 'stana', 'vida', 'cana', 'desa', 'ǉuba', 'smiǉa', 'dana',
  'mila', 'vesa', 'neda', 'zlata', 'zaga', 'koka', 'cica', 'beka'
]);

// Ženska imena na suglasnik: ne menjaju se (Ines, Karmen).
const ZENSKA_NA_SUGLASNIK = new Set([
  'ines', 'karmen', 'nives', 'miriam', 'mirjam', 'ruth', 'rut', 'doris', 'iris', 'agnes', 'ester',
  'dolores', 'kim', 'elizabet', 'margaret', 'rahel', 'judit', 'ingrid', 'astrid', 'karin', 'kristin',
  'šarlot', 'ivon', 'nikol', 'izabel', 'mišel', 'žaklin', 'ǆesika', 'ǆulijet'
]);

// Nepostojano a: Petar -> Petre (a ne Petare).
const NEPOSTOJANO_A = { petar: 'petre', aleksandar: 'aleksandre', dimitar: 'dimitre' };

const PALATAL = /(j|ǉ|ǌ|ć|đ|š|ž|č|ǆ)$/;
const PALATALIZACIJA = { k: 'č', g: 'ž', h: 'š', c: 'č' };

// Vokativ jedne reči (mala slova, latinica sa ǉ ǌ ǆ).
function pravila(l) {
  if (ZENSKA_NA_O.has(l)) return l.slice(0, -1) + 'o';           // Maja -> Majo
  if (/ica$/.test(l)) return l.slice(0, -1) + 'e';                // Milica -> Milice, Ivica -> Ivice
  if (/[aeiouy]$/.test(l)) return l;                               // Ana, Marko, Nikola, Đorđe
  if (ZENSKA_NA_SUGLASNIK.has(l)) return l;                        // Ines, Karmen
  if (NEPOSTOJANO_A[l]) return NEPOSTOJANO_A[l];                   // Petar -> Petre
  if (PALATAL.test(l)) return l + 'u';                             // Miloš -> Milošu, Andrej -> Andreju
  const p = PALATALIZACIJA[l.slice(-1)];
  if (p) return l.slice(0, -1) + p + 'e';                          // Vuk -> Vuče
  return l + 'e';                                                  // Milan -> Milane
}

// Isti oblik slova kao original: SVE VELIKO, Prvo veliko ili sve malo.
function kaoOriginal(orig, rez) {
  if (orig.length > 1 && orig === orig.toUpperCase() && orig !== orig.toLowerCase()) return rez.toUpperCase();
  if (orig[0] !== orig[0].toLowerCase()) return rez.charAt(0).toUpperCase() + rez.slice(1);
  return rez;
}

// Primeni fn na reč u internom obliku, pa vrati u pismo i slova originala.
function preko(rec, fn) {
  const cir = IMA_CIRILICU.test(rec);
  const mala = rec.toLowerCase();
  const l = cir ? [...mala].map(ch => IZ_CIR[ch] ?? ch).join('') : saDigrafima(mala);
  if (!/^[a-zčćđšžǉǌǆ]+$/.test(l)) return null;
  const r = fn(l);
  const izlaz = cir ? [...r].map(ch => U_CIR[ch] ?? ch).join('') : bezDigrafa(r);
  return kaoOriginal(rec, izlaz);
}

function imeUVokativu(rec) {
  if (rec.length < 2 || rec.length > 20) return rec;
  return preko(rec, pravila) ?? rec;
}

// Ime je jasno muško ako se završava na suglasnik (a nije žensko sa liste) ili na -o/-e.
function jeMusko(rec) {
  const mala = rec.toLowerCase();
  const l = IMA_CIRILICU.test(mala) ? [...mala].map(ch => IZ_CIR[ch] ?? ch).join('') : saDigrafima(mala);
  if (!/^[a-zčćđšžǉǌǆ]{2,}$/.test(l)) return false;
  return /[oe]$/.test(l) || (!/[aiuy]$/.test(l) && !ZENSKA_NA_SUGLASNIK.has(l));
}

/**
 * Vokativ imena: oblik za obraćanje.
 * vokativ('Milica') -> 'Milice', vokativ('Miloš Petrović') -> 'Milošu Petroviću', vokativ('Ана') -> 'Ана'
 * @param {string} ime
 * @param {{ samoIme?: boolean }} [opcije]  samoIme: true vraća samo prvo ime
 * @returns {string}
 */
function vokativ(ime, opcije = {}) {
  const s = String(ime ?? '').trim();
  if (!s) return '';
  const [prva, ...ostale] = s.split(/\s+/);
  const prvo = prva.split('-').map(imeUVokativu).join('-');
  if (opcije.samoIme) return prvo;
  // Prezime na -ić se menja samo uz muško ime (Milošu Petroviću); ženska prezimena se ne menjaju (Milice Petrović).
  const musko = jeMusko(prva.split('-')[0]);
  const prezimena = ostale.map(r => (musko && /(ić|ић)$/i.test(r)) ? (preko(r, l => l + 'u') ?? r) : r);
  return [prvo, ...prezimena].join(' ');
}

/** Engleski naziv iste funkcije. */
const vocative = vokativ;

/** Pozdrav sa imenom u vokativu: pozdrav('Milica') -> 'Zdravo, Milice'. */
function pozdrav(ime, rec = 'Zdravo') {
  const v = vokativ(ime, { samoIme: true });
  return v ? `${rec}, ${v}` : rec;
}


module.exports = vokativ;
module.exports.default = vokativ;
module.exports.vokativ = vokativ;
module.exports.vocative = vocative;
module.exports.pozdrav = pozdrav;
