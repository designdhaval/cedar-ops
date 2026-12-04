// Style Dictionary v5 · turns the Figma token JSON (DTCG) into CSS custom properties
import StyleDictionary from 'style-dictionary';

const css = (destination, selector, filter) => ({
  transformGroup: 'css',
  buildPath: 'src/styles/',
  files: [{ destination, format: 'css/variables', filter, options: { outputReferences: true, selector } }],
});

// Light: primitives + spacing/radius + light semantic tokens, on :root
const light = new StyleDictionary({
  source: ['tokens/figma/primitives.json', 'tokens/figma/dimensions.json', 'tokens/figma/light.json'],
  platforms: { css: css('tokens.css', ':root') },
});

// Dark: only the semantic colours switch, under [data-theme='dark']
const dark = new StyleDictionary({
  include: ['tokens/figma/primitives.json'],
  source: ['tokens/figma/dark.json'],
  log: { warnings: 'disabled' }, // primitives live in tokens.css
  platforms: { css: css('tokens-dark.css', "[data-theme='dark']", (t) => t.isSource) },
});

await light.buildAllPlatforms();
await dark.buildAllPlatforms();
console.log('✔︎ src/styles/tokens-dark.css');
