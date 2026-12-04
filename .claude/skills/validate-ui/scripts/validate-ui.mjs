// validate-ui · four checks against the AeroDesk rules. The script counts; Claude explains.
// Usage: node .claude/skills/validate-ui/scripts/validate-ui.mjs [--a11y http://localhost:6006]
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOTS = ['src/app', 'projects/aero-ui/src/lib'];
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = ROOTS.flatMap(walk).filter((f) => /\.(ts|scss|css|html)$/.test(f) && !f.endsWith('.stories.ts'));
const found = { colours: [], spacing: [], imports: [], a11y: [] };

const RAW_COLOUR = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/;
const SPACING = /\b(padding|margin|gap|row-gap|column-gap)(-(top|right|bottom|left|inline|block))?\s*:\s*([^;}"`]+)/g;
const ALLOWED_IMPORT = /^(@angular\/|rxjs|aero-ui$|\.)/;

for (const f of files) {
  const inLib = f.startsWith('projects/');
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    const at = `${f}:${i + 1}`;
    // 1 · no raw colours: only var(--…) tokens
    if (RAW_COLOUR.test(line)) found.colours.push(`${at}  ${line.trim()}`);
    // 2 · spacing from the scale: 0 and 1px allowed, everything else must be var(--space-…)
    for (const m of line.matchAll(SPACING)) {
      const bad = m[4].split(/\s+/).filter((v) => /^-?\d+(\.\d+)?(px|rem|em)$/.test(v) && !/^0(px)?$|^1px$/.test(v));
      if (bad.length) found.spacing.push(`${at}  ${m[0].trim()}`);
    }
    // 3 · imports: UI comes from aero-ui (the library itself may only use Angular)
    const imp = line.match(/^\s*import\s.*from\s+['"]([^'"]+)['"]/);
    if (imp) {
      const src = imp[1];
      const ok = inLib ? /^(@angular\/|\.)/.test(src) : ALLOWED_IMPORT.test(src) && !src.includes('projects/');
      if (!ok) found.imports.push(`${at}  import from '${src}'`);
    }
  });
}

// 4 · accessibility: axe on every Storybook story, light and dark
const sbArg = process.argv.indexOf('--a11y');
let stories = 0;
if (sbArg > -1) {
  const sb = process.argv[sbArg + 1] || 'http://localhost:6006';
  const { chromium } = await import('playwright');
  const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
  const idx = await (await fetch(`${sb}/index.json`)).json();
  const ids = Object.values(idx.entries).filter((e) => e.type === 'story').map((e) => e.id);
  stories = ids.length;
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const theme of ['light', 'dark']) for (const id of ids) {
    await page.goto(`${sb}/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    await page.addScriptTag({ content: axe });
    const v = await page.evaluate(async () => (await axe.run('#storybook-root')).violations.map((x) => `${x.id} (${x.nodes.length})`));
    for (const x of v) found.a11y.push(`${id} · ${theme}  ${x}`);
  }
  await browser.close();
}

const row = (name, list, extra = '') => console.log(`  ${name.padEnd(30)} ${list.length ? `✗ ${list.length} found` : '✓ pass'}${extra}`);
console.log('validate-ui · AeroDesk rules');
row('1 No raw colours', found.colours);
row('2 Spacing from the scale', found.spacing);
row('3 UI imports from aero-ui', found.imports);
if (sbArg > -1) row('4 Accessibility, light + dark', found.a11y, `  (${stories} stories × 2)`);
else console.log('  4 Accessibility, light + dark   – skipped (pass --a11y <storybook url>)');
for (const [k, list] of Object.entries(found)) for (const l of list) console.log(`    ${k.padEnd(8)} → ${l}`);
process.exit(Object.values(found).some((l) => l.length) ? 1 : 0);
