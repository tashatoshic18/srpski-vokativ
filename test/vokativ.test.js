import { test } from 'node:test';
import assert from 'node:assert/strict';
import vokativ, { vocative, pozdrav } from '../src/index.js';

const slucajevi = [
  // ženska na -ica
  ['Milica', 'Milice'], ['Jovanica', 'Jovanice'], ['Ljubica', 'Ljubice'],
  // dvosložna na -a sa vokativom na -o
  ['Maja', 'Majo'], ['Nada', 'Nado'], ['Vera', 'Vero'], ['Ljuba', 'Ljubo'], ['Smilja', 'Smiljo'],
  // ženska na -a bez promene
  ['Ana', 'Ana'], ['Jelena', 'Jelena'], ['Marija', 'Marija'], ['Ivana', 'Ivana'], ['Snežana', 'Snežana'],
  // ženska na suglasnik
  ['Ines', 'Ines'], ['Karmen', 'Karmen'],
  // muška na samoglasnik
  ['Marko', 'Marko'], ['Nikola', 'Nikola'], ['Luka', 'Luka'], ['Đorđe', 'Đorđe'], ['Saša', 'Saša'],
  // muška na -ica
  ['Ivica', 'Ivice'], ['Perica', 'Perice'],
  // muška na palatal
  ['Miloš', 'Milošu'], ['Uroš', 'Urošu'], ['Andrej', 'Andreju'], ['Đuro', 'Đuro'], ['Vukašin', 'Vukašine'],
  ['Branislav', 'Branislave'], ['Mihajlo', 'Mihajlo'], ['Ognjen', 'Ognjene'],
  // nepostojano a
  ['Petar', 'Petre'], ['Aleksandar', 'Aleksandre'],
  // palatalizacija
  ['Vuk', 'Vuče'], ['Mirko', 'Mirko'],
  // opšte pravilo
  ['Milan', 'Milane'], ['Stefan', 'Stefane'], ['Nenad', 'Nenade'], ['Vladimir', 'Vladimire'], ['Lazar', 'Lazare'],
];

test('latinica', () => {
  for (const [ime, ocekivano] of slucajevi) assert.equal(vokativ(ime), ocekivano, ime);
});

test('ćirilica', () => {
  assert.equal(vokativ('Милица'), 'Милице');
  assert.equal(vokativ('Маја'), 'Мајо');
  assert.equal(vokativ('Милош'), 'Милошу');
  assert.equal(vokativ('Петар'), 'Петре');
  assert.equal(vokativ('Љубица'), 'Љубице');
  assert.equal(vokativ('Огњен'), 'Огњене');
  assert.equal(vokativ('Вук'), 'Вуче');
  assert.equal(vokativ('Ана'), 'Ана');
});

test('velika i mala slova', () => {
  assert.equal(vokativ('MILICA'), 'MILICE');
  assert.equal(vokativ('milan'), 'milane');
  assert.equal(vokativ('МИЛОШ'), 'МИЛОШУ');
});

test('ime i prezime', () => {
  assert.equal(vokativ('Miloš Petrović'), 'Milošu Petroviću');
  assert.equal(vokativ('Marko Marković'), 'Marko Markoviću');
  assert.equal(vokativ('Milica Petrović'), 'Milice Petrović');
  assert.equal(vokativ('Ines Jović'), 'Ines Jović');
  assert.equal(vokativ('Милош Петровић'), 'Милошу Петровићу');
  assert.equal(vokativ('Milan Jovanov'), 'Milane Jovanov');
  assert.equal(vokativ('Miloš Petrović', { samoIme: true }), 'Milošu');
});

test('dvostruko ime', () => {
  assert.equal(vokativ('Ana-Marija'), 'Ana-Marija');
  assert.equal(vokativ('Milica-Maja'), 'Milice-Majo');
});

test('nevažeći ulaz ostaje isti', () => {
  assert.equal(vokativ(''), '');
  assert.equal(vokativ(null), '');
  assert.equal(vokativ(undefined), '');
  assert.equal(vokativ('   '), '');
  assert.equal(vokativ('J'), 'J');
  assert.equal(vokativ('user123'), 'user123');
  assert.equal(vokativ('ana@mail.com'), 'ana@mail.com');
});

test('pozdrav i engleski naziv', () => {
  assert.equal(pozdrav('Milica'), 'Zdravo, Milice');
  assert.equal(pozdrav('Miloš Petrović', 'Poštovani'), 'Poštovani, Milošu');
  assert.equal(pozdrav(''), 'Zdravo');
  assert.equal(vocative('Maja'), 'Majo');
});
