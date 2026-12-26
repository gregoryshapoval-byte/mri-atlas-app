// Shared by the feature atlases and the tabbed clinical reference pages.
const byId=id=>document.getElementById(id);
export function tabKeys(tabs,activate){
 return event=>{
  const i=tabs.indexOf(event.currentTarget),n=tabs.length;
  if(i<0||!n)return;
  const key=event.key;
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(key))return;
  const next=key==='Home'?0:key==='End'?n-1:(i+(key==='ArrowLeft'?-1:1)+n)%n;
  event.preventDefault();
  activate(tabs[next],true);
 };
}
export async function copyExample(text,withFields=false){
 const fallback=byId('copyFallback'),label=byId('fallbackLabel'),status=byId('copyStatus');
 try{
  await navigator.clipboard.writeText(text);
  fallback.hidden=label.hidden=true;
  status.textContent=withFields?'Скопировано. Заполните поля в скобках.':'Скопировано';
 }catch{
  fallback.value=text;
  fallback.hidden=label.hidden=false;
  fallback.focus();fallback.select();
  status.textContent=withFields?'Выделен текст для ручного копирования.':'Выделено для ручного копирования';
 }
}
export function rows(id,items,headers){
 const host=byId(id);
 for(const row of items){
  const tr=document.createElement('tr');
  row.forEach((value,i)=>{
   const cell=document.createElement(i?'td':'th');
   if(i===0)cell.scope='row';else cell.dataset.label=headers[i];
   cell.textContent=value;tr.append(cell);
  });
  host.append(tr);
 }
}
export function showFeature(data,figures,id,withDetails=false){
 const f=data.features.find(item=>item.id===id);
 if(!f)return false;
 if(withDetails){
  byId('featureExtra').replaceChildren(...(f.extra||[]).map(([title,body])=>{
   const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p');
   s.textContent=title;p.textContent=body;d.append(s,p);return d;
  }));
 }
 byId('featureFigure').innerHTML=figures[id];
 byId('featureTitle').textContent=f.title;
 byId('featureGood').textContent=f.good;
 byId('featureTrap').textContent=f.trap;
 byId('featureLegend').replaceChildren(...f.legend.map(t=>{
  const li=document.createElement('li');li.textContent=t;return li;
 }));
 for(const b of document.querySelectorAll('[data-feature]'))b.setAttribute('aria-pressed',String(b.dataset.feature===id));
 return true;
}
