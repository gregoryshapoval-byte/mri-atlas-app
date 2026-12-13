import assert from 'node:assert/strict';
import {regions} from '../build/runtime-assets/anatomy-regions.js';
import {homeIcon} from '../build/runtime-assets/home-icons.js';

const visible = regions.filter(r => !r.hiddenFromHome);
const icons = visible.map(({id}) => {
  const src = homeIcon(id);
  assert.ok(src?.startsWith('data:image/svg+xml,'), id);
  const svg = decodeURIComponent(src);
  assert.match(svg, /viewBox="0 0 48 48"/, id);
  assert.match(svg, /stroke-width="2.4"/, id);
  assert.match(svg, /<path d="M/, id);
  return svg;
});
assert.equal(new Set(icons).size, visible.length);
console.log(icons.length, 'distinct home pictograms');
