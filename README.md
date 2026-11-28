# srpski-vokativ

Vokativ (5. padež) ličnih imena na srpskom jeziku, za pozdrave u mejlovima, porukama, aplikacijama i botovima.

```
Milica → Milice      Maja → Majo         Miloš → Milošu
Petar → Petre        Vuk → Vuče          Marko → Marko
Милица → Милице      Огњен → Огњене      Miloš Petrović → Milošu Petroviću
```

- latinica i ćirilica (vraća u istom pismu)
- čuva velika slova (`MILICA` → `MILICE`)
- ime i prezime, dvostruka imena (`Milica-Maja` → `Milice-Majo`)
- žensko prezime se ne menja (`Milica Petrović` → `Milice Petrović`)
- bez zavisnosti, radi u pregledaču i u Node.js, sa TypeScript tipovima

## Instalacija

```bash
npm install srpski-vokativ
```

## Upotreba

```js
import vokativ, { pozdrav } from 'srpski-vokativ';

vokativ('Milica');                          // 'Milice'
vokativ('Miloš Petrović');                  // 'Milošu Petroviću'
vokativ('Miloš Petrović', { samoIme: true }); // 'Milošu'
vokativ('Маја');                            // 'Мајо'

pozdrav('Ljubica');                         // 'Zdravo, Ljubice'
pozdrav('Petar', 'Poštovani');              // 'Poštovani, Petre'
```

CommonJS:

```js
const vokativ = require('srpski-vokativ');
vokativ('Ognjen'); // 'Ognjene'
```

## Pravila

| Ime | Pravilo | Primer |
|---|---|---|
| na **-ica** | -ica → -ice | Milica → Milice, Ivica → Ivice |
| dvosložna na **-a** sa dugim akcentom (lista) | -a → -o | Maja → Majo, Nada → Nado, Vera → Vero |
| ostala na **-a, -o, -e, -i, -u** | bez promene | Ana, Jelena, Nikola, Marko, Đorđe |
| žensko na suglasnik (lista) | bez promene | Ines, Karmen |
| na **j, lj, nj, ć, đ, š, ž, č, dž** | + u | Miloš → Milošu, Andrej → Andreju |
| na **k, g, h, c** | palatalizacija + e | Vuk → Vuče |
| nepostojano a (lista) | Petar → Petre | Aleksandar → Aleksandre |
| ostala na suglasnik | + e | Milan → Milane, Vladimir → Vladimire |
| prezime na **-ić** uz muško ime | + u | Miloš Petrović → Milošu Petroviću |

Neispravan ulaz (prazno, brojevi, mejl adresa) vraća se nepromenjen, pa je bezbedno pozvati funkciju na bilo kom imenu iz baze.

Našli ste ime koje se pogrešno menja? Otvorite [issue](https://github.com/tashatoshic18/srpski-vokativ/issues) ili pošaljite pull request sa testom.

---

## English

Vocative case for Serbian personal names, for greetings in emails, chat bots and apps. Serbian addresses people in the vocative (`Zdravo, Milice`, not `Zdravo, Milica`), and getting it wrong reads as machine-written.

- Latin and Cyrillic script, returns the same script
- keeps letter case, handles first + last name and double names
- female surnames stay unchanged, male `-ić` surnames take `-u`
- zero dependencies, ESM + CommonJS, TypeScript types

```js
import { vocative } from 'srpski-vokativ';
vocative('Milica');  // 'Milice'
vocative('Miloš');   // 'Milošu'
```

## Licenca / License

MIT
