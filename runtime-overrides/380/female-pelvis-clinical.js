import {cysts, tracks, landmarks, landmarkUrl} from './female-pelvis-clinical-data.js';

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

const cystSource='https://tau.amegroups.org/article/view/138726/html';
const svg=byId('cyst-map');
const locations={
  gartner:[175,104],bartholin:[231,231],skene:[103,208],diverticulum:[118,150],
  inclusion:[194,248],mullerian:[204,152],nabothian:[169,70],obstruction:[180,171],
};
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
  if(row.figure)source.append(link('Опубликованные снимки · рис. '+row.figure,cystSource+'#:~:text='+encodeURIComponent('Figure '+row.figure+' ')));
  for(const button of byId('cyst-buttons').children)button.setAttribute('aria-pressed',String(button.dataset.cyst===id));
  const [x,y]=locations[id];
  const mark=svg.querySelector('#cyst-marker');
  mark.setAttribute('cx',x);
  mark.setAttribute('cy',y);
  mark.dataset.cyst=id;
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
  for(const [caseId,title,tip,href] of section.cases){
    const block=create('article');
    block.id=id+'-'+caseId;
    block.append(create('h3',title),create('p',tip),link(href.startsWith('https:')
      ?'Открыть снимки в публикации':'Открыть случай в галерее атласа',href));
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
