// Reuse the existing reviewed evidence catalogue, without a separate main-menu entry.
import {levels,references,sections} from './shoulder-visibility-data.js';
function node(tag,text){const n=document.createElement(tag);if(text)n.textContent=text;return n;}
export function shoulderVisibilityDetails(id){
 const group=sections[id];if(!group)return null;
 const box=node('details');box.id='visibility-'+id;box.className='shoulder-case shoulder-visibility-inline';
 box.append(node('summary','Ограничения нативной МРТ · '+group.title));
 for(const row of group.rows){
  const article=node('article');article.className='visibility-row';
  article.append(node('h3',row.name),node('p',levels[row.level]+' · '+row.sign));
  if(row.limit)article.append(node('p',row.limit));box.append(article);
 }
 if(group.note)box.append(node('p',group.note));
 const sources=node('details');sources.append(node('summary','Источники'));
 for(const key of group.refs){const [label,url]=references[key];const a=node('a',label);a.href=url;const p=node('p');p.append(a);sources.append(p);}
 box.append(sources);return box;
}
function reveal(){
 const target=document.getElementById(location.hash.slice(1));
 if(target?.classList.contains('shoulder-visibility-inline')){target.open=true;target.scrollIntoView?.({block:'start'});}
}
if(typeof document!=='undefined'){
 const style=node('style',`
 [data-shoulder-visibility]{width:min(100%,960px);margin:12px auto;box-sizing:border-box;padding:0 12px}
 .shoulder-visibility-inline{box-sizing:border-box;padding:12px;border:1px solid #36515e;border-radius:10px;background:#162632;color:#dce8ef;margin:10px 0;line-height:1.5;overflow-wrap:anywhere}
 .shoulder-visibility-inline summary{cursor:pointer;font-weight:600;color:#b9e4dd}
 .shoulder-visibility-inline article{padding:8px 0;border-bottom:1px solid #36515e}
 .shoulder-visibility-inline h3{font-size:1rem;margin:6px 0}
 .shoulder-visibility-inline p{margin:6px 0}
 .shoulder-visibility-inline a{color:#91d8c9}
 `);document.head.append(style);
 for(const host of document.querySelectorAll('[data-shoulder-visibility]')){
  for(const id of host.dataset.shoulderVisibility.split(' ')){const box=shoulderVisibilityDetails(id);if(box)host.append(box);}
 }
 window.addEventListener('hashchange',reveal);reveal();
}
