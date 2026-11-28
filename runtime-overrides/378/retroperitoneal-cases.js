import {data as renal} from './renal-bosniak-data.js';
import {data as adrenal} from './adrenal-masses-data.js';

const diagrams = new Map(
  [renal, adrenal].flatMap(data => [...data.local, ...data.spread].map(feature => [feature.id, feature]))
);

export function teachingScheme(id, caption) {
  const feature = diagrams.get(id);
  if (!feature) return {src: 'abdominal-schemes/' + id + '.svg', caption};
  const folder = id.startsWith('rn-') ? 'abdomen229' : 'abdomen230';
  return {src: folder + '/' + id + '.svg', caption, legend: feature.legend};
}

export function publishedCase(page, id, title, finding, source, figure, width, height, panels, scheme) {
  return {
    title, finding, source, figure, width, height, scheme,
    file: 'renal-adrenal-mri/' + id + '.jpg', details: page + '.html#case-' + id,
    panels: panels.map(([label, box]) => ({label, box}))
  };
}
