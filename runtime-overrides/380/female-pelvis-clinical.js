import {cysts, tracks, landmarks, landmarkUrl} from './female-pelvis-clinical-data.js';
import {media} from './female-pelvis-clinical-media.js';
import {mountVaginal,catalog} from './vaginal-stage10.js';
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

let vaginal;
function showCyst(id){vaginal?.show(id);}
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

// Keep archived fragment links, direct the visible menu to the active galleries.
const primary={
 adenomyosis:'adenomyosis.html?caseAdeno=diffuse',fibroids:'fibroids.html?caseMyoma=typical',
 anomalies:'mullerian-anomalies.html?anomaly=septate',prolapse:'pelvic-prolapse.html?floorCase=cystocele&frame=1',
 cervix:'female-post-treatment.html?postCase=residual&frame=2'
};
const archive=create('details');archive.id='previousStudies';
archive.append(create('summary','Дополнительные примеры из прежних подборок'));
byId('studies').append(archive);
for(const [id,section] of Object.entries(tracks)){
  const entry=document.querySelector('main nav a[href="#'+id+'"]');
  if(entry&&primary[id])entry.href=primary[id]+'&pelvisOrigin=female';
  const container=create('section');
  container.id=id;
  container.className='study';
  container.append(create('h2',section.title),create('p',section.intro));
  if(id==='anomalies')container.append(link('Полный атлас аномалий · измерения и МР-примеры','mullerian-anomalies.html'));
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
  archive.append(container);
}

for(const item of landmarks)byId('anatomy-links').append(link(item[0],landmarkUrl(item)));
vaginal=mountVaginal();
function openTarget(){
  const id=location.hash.slice(1);
  if(id&&archive.contains(byId(id)))archive.open=true;
  const target=catalog.some(c=>c.id===id)?id:null;
  if(target)showCyst(target);
  if(target)byId('cysts').scrollIntoView();
  else if(id)byId(id)?.scrollIntoView();
}
window.addEventListener('hashchange',openTarget);
if(location.hash){const id=location.hash.slice(1);
  if(id&&archive.contains(byId(id)))archive.open=true;if(catalog.some(c=>c.id===id))byId('cysts').scrollIntoView();else byId(id)?.scrollIntoView();}
