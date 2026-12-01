#!/usr/bin/env node
/**
 * Generates src/icons.css — only the Font Awesome icons this project actually uses,
 * rendered as inline SVG masks (no webfonts, no 80 kB of unused icon rules).
 *
 * Usage:  npm run icons
 * Source: @fortawesome/fontawesome-free (devDependency, metadata + svgs folders)
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const SRC = 'src';
const OUT = 'src/icons.css';
const FA = 'node_modules/@fortawesome/fontawesome-free';

// ---------------------------------------------------------------- collect class names
function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, files);
    else if (['.html', '.ts'].includes(extname(full))) files.push(full);
  }
  return files;
}

const STYLE_TOKENS = new Set(['fa', 'fas', 'far', 'fab', 'fa-solid', 'fa-regular', 'fa-brands']);
const used = new Map(); // icon name -> wantsBrands

for (const file of walk(SRC)) {
  const text = readFileSync(file, 'utf8');
  for (const match of text.matchAll(/\b(fa|fas|far|fab|fa-solid|fa-regular|fa-brands)-([a-z0-9]+(?:-[a-z0-9]+)*)/g)) {
    const [token, prefix, name] = match;
    if (STYLE_TOKENS.has(token)) continue;
    used.set(name, prefix === 'fab' || prefix === 'fa-brands' ? true : used.get(name) ?? false);
  }
}

// ---------------------------------------------------------------- resolve aliases
const families = JSON.parse(readFileSync(join(FA, 'metadata/icon-families.json'), 'utf8'));
const byName = new Map();
for (const [canonical, entry] of Object.entries(families)) {
  byName.set(canonical, { canonical, entry });
  for (const alias of entry.aliases?.names ?? []) byName.set(alias, { canonical, entry });
}

function svgFor(name, brands) {
  const hit = byName.get(name);
  if (!hit) return null;
  const dir = join(FA, 'svgs', brands ? 'brands' : 'solid', `${hit.canonical}.svg`);
  if (existsSync(dir)) return readFileSync(dir, 'utf8');
  const groups = hit.entry.svgs ?? {};
  const group = groups[brands ? 'brands' : 'classic'] ?? groups.classic ?? groups.brands;
  if (!group) return null;
  const style = Object.values(group).find((s) => s?.raw);
  return style ? style.raw : null;
}

// ---------------------------------------------------------------- emit css
function toDataUri(svg) {
  const viewBox = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const body = svg
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<\?xml[^>]*>/g, '')
    .replace(/<svg[^>]*>/, '')
    .replace(/<\/svg>/, '')
    .replace(/\sfill="[^"]*"/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const uri = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${viewBox[1]} ${viewBox[2]}'%3E${body
    .replace(/</g, '%3C')
    .replace(/>/g, '%3E')
    .replace(/"/g, "'")
    .replace(/#/g, '%23')}%3C/svg%3E")`;
  return { uri, ratio: Number((viewBox[1] / viewBox[2]).toFixed(4)) };
}

const rules = [];
const missing = [];
for (const [name, wantsBrands] of [...used].sort(([a], [b]) => a.localeCompare(b))) {
  const svg = svgFor(name, wantsBrands) ?? svgFor(name, !wantsBrands);
  if (!svg) {
    missing.push(name);
    continue;
  }
  const { uri, ratio } = toDataUri(svg);
  rules.push(`.fa-${name}{--fa-w:${ratio}em;--fa-image:${uri}}`);
}
if (missing.length) {
  console.error(`⚠ icons missing from Font Awesome (check the names): ${missing.join(', ')}`);
}

const base = `/* =============================================================================
   GENERATED FILE — do not edit by hand. Run \`npm run icons\` to regenerate.
   Only the icons used in this project, as inline SVG masks: no webfont download.
   ============================================================================= */

.fa, .fas, .fa-solid, .far, .fa-regular, .fab, .fa-brands {
  display: inline-block;
  width: var(--fa-w, 1em);
  height: 1em;
  vertical-align: -0.125em;
  background-color: currentColor;
  -webkit-mask-image: var(--fa-image);
  mask-image: var(--fa-image);
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: contain;
  mask-size: contain;
}
.fa::before, .fas::before, .fa-solid::before, .far::before, .fa-regular::before, .fab::before, .fa-brands::before {
  content: none;
}

`;

writeFileSync(OUT, base + rules.join('\n') + '\n');
console.log(`icons.css: ${rules.length} icons, ${(statSync(OUT).size / 1024).toFixed(1)} kB`);
if (missing.length) process.exitCode = 1;
