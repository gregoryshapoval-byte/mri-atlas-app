import {cysts, tracks, landmarks, landmarkUrl} from './female-pelvis-clinical-data.js';
import {media} from './female-pelvis-clinical-media.js';
import {drawScheme} from './female-pelvis-clinical-schemes.js';

const byId = id => document.getElementById(id);
const create = (tag, text) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
};
function link(text, href) {
  const a = create('a',text);
  a.href = href;
  return a;
}

function showMedia(container, id) {
  const example = media[id];
  const photo = create('figure');
  photo.className = 'clinical-image';
  const image = create('img');
  image.src = example.image;
  image.alt = example.caption;
  image.loading = id === 'gartner' ? 'eager' : 'lazy';
  image.decoding = 'async';
  image.width = example.width;
  image.height = example.height;
  const caption = create('figcaption', example.caption + ' ');
  caption.append(link(example.credit, example.url), ' · ', link(example.license, example.licenseUrl));
  if (example.change) caption.append(' · ' + example.change);
  photo.append(image, caption);
  container.append(photo);
  container.append(drawScheme(id));
  if (example.related) container.append(link(example.related.title, example.related.url));
}

let selected;
function showCyst(id) {
  const row=cysts.find(entry=>entry.id===id);
  if(!row)return;
  selected=id;
  byId('cyst-name').textContent=row.title;
  byId('cyst-where').textContent=row.where;
  byId('cyst-check').textContent=row.check;
  const source=byId('cyst-image');
  source.replaceChildren();
  showMedia(source, id);
  for(const button of byId('cyst-buttons').children)button.setAttribute('aria-pressed',String(button.dataset.cyst===id));
}
for(const row of cysts){
  const button=create('button',row.title);
  button.type='button';
  button.dataset.cyst=row.id;
  button.addEventListener('click',()=>showCyst(row.id));
  byId('cyst-buttons').append(button);
  const tr=create('tr');
  const th=create('th',row.title);
  th.scope='row';
  tr.append(th,create('td',row.where),create('td',row.check));
  byId('cyst-table').append(tr);
}

for(const [id,section] of Object.entries(tracks)){
  const container=create('section');
  container.id=id;
  container.className='study';
  container.append(create('h2',section.title),create('p',section.intro));
  if(id==='fibroids')container.append(link('Полный атлас миом · FIGO и атипичные узлы','fibroids.html'));
  if(id==='adenomyosis')container.append(link('Полный атлас аденомиоза · 19 клинических карточек','adenomyosis.html'));
  for(const [caseId,title,tip,href] of section.cases){
    const block=create('article');
    block.id=id+'-'+caseId;
    block.append(create('h3', title), create('p', tip));
    showMedia(block, block.id);
    if (href) block.append(link('Открыть случай в галерее атласа', href));
    container.append(block);
  }
  byId('studies').append(container);
}

for(const item of landmarks)byId('anatomy-links').append(link(item[0],landmarkUrl(item)));
function openTarget(){
  const id=location.hash.slice(1);
  const target=cysts.some(c=>c.id===id)?id:selected||'gartner';
  showCyst(target);
  if(id===target)byId('cysts').scrollIntoView();
  else if(id)byId(id)?.scrollIntoView();
}
window.addEventListener('hashchange',openTarget);
openTarget();
