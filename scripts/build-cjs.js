// Pravi CommonJS verziju (dist/index.cjs) iz src/index.js, za require().
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../src/index.js', import.meta.url), 'utf8');
const cjs = src
  .replace(/^export function (\w+)/gm, 'function $1')
  .replace(/^export const (\w+) = /gm, 'const $1 = ')
  .replace(/^export default \w+;\s*$/m, '')
  + '\nmodule.exports = vokativ;\nmodule.exports.default = vokativ;\nmodule.exports.vokativ = vokativ;\nmodule.exports.vocative = vocative;\nmodule.exports.pozdrav = pozdrav;\n';
fs.mkdirSync(new URL('../dist/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('../dist/index.cjs', import.meta.url), cjs);
console.log('dist/index.cjs napravljen');
