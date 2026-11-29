import {appendPelvicDiagram} from './pelvic-case-diagrams.js';
for(const card of document.querySelectorAll('#real305 .case305')){
  const image = Array.from(card.querySelectorAll(':scope > figure')).at(-1);
  if(appendPelvicDiagram(card,'testis',card.id.replace('case305-','')))image?.after(card.lastElementChild);
}
