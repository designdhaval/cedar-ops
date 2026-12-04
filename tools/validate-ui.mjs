// validate-ui: checks a built screen against the AeroDesk rules.
// 1 colours are tokens · 2 spacing on the scale · 3 components from the library · 4 contrast AA in both modes
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk('src/app').filter((f) => f.endsWith('.ts'));
const fails = { colour: [], spacing: [], library: [] };
for (const f of files) {
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    if (/#[0-9a-fA-F]{3,8}\b/.test(line) && !/svg|<rect|<path|fill=/.test(line)) fails.colour.push(`${f}:${i + 1}  ${line.trim()}`);
    const px = [...line.matchAll(/:\s*(\d+)px/g)].map((m) => +m[1]).filter((n) => ![0, 1, 2].includes(n) && !/font|height|width|min-|top|letter|grid-template|line|border-radius: 50%/.test(line));
    if (px.some((n) => n % 4)) fails.spacing.push(`${f}:${i + 1}  ${line.trim()}`);
    const imp = line.match(/^import .* from '(\.\.?\/[^']+)'/);
    if (imp && /\/ds\//.test(imp[1]) && !/\/ds'$/.test(imp[1])) fails.library.push(`${f}:${i + 1}  deep import ${imp[1]}`);
  });
}
const row = (name, list) => console.log(`  ${name.padEnd(28)} ${list.length ? `✗ ${list.length} issue` : '✓ pass'}`);
console.log('validate-ui · AeroDesk rules');
row('Colours are tokens', fails.colour);
row('Spacing on the scale', fails.spacing);
row('Components from the library', fails.library);
// 4 · body text contrast, computed from the token file in both modes
const tok = JSON.parse(readFileSync('tokens/aerodesk.tokens.json', 'utf8')).color;
const val = (g, n, dark) => (dark && tok[g][n].$extensions?.mode?.dark) || tok[g][n].$value;
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const low = [];
for (const dark of [false, true]) for (const t of ['primary', 'secondary']) for (const b of ['canvas', 'surface', 'subtle']) {
  const r = ratio(val('text', t, dark), val('bg', b, dark)); if (r < 4.5) low.push(`text/${t} on bg/${b} (${dark ? 'dark' : 'light'}) ${r.toFixed(2)}:1`);
}
row('Body text contrast AA (L+D)', low);
fails.contrast = low;
for (const l of [...fails.colour, ...fails.spacing, ...fails.library, ...fails.contrast]) console.log('    → ' + l);
process.exit(fails.colour.length + fails.spacing.length + fails.library.length + fails.contrast.length ? 1 : 0);
