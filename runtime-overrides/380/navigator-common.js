// Shared console navigator: observations are not probabilities or diagnostic criteria.
export const Observation=Object.freeze({unknown:'unknown',present:'present',absent:'absent'});
export function compareObservations(positive=[],negative=[],present=[],absent=[]){
 const pos=new Set(positive),neg=new Set(negative),yes=new Set(present),no=new Set(absent),matched=[],different=[],unknown=[];
 for(const id of new Set([...yes,...no])){
  const p=pos.has(id),n=neg.has(id),y=yes.has(id),a=no.has(id);
  if(p===n||y===a)unknown.push(id);
  else if(p===y)matched.push(id);
  else different.push(id);
 }
 return {matched,different,unknown,rank:different.length?3:unknown.length?(matched.length?1:2):0};
}
export function observationSelect(label,value,onChange){
 const wrap=document.createElement('label');wrap.className='navigator-observation';
 const title=document.createElement('span');title.textContent=label;
 const select=document.createElement('select');select.setAttribute('aria-label',label);
 for(const [id,text] of [['unknown','Не оценено'],['present','Есть'],['absent','Нет']])select.add(new Option(text,id));
 select.value=value;select.onchange=()=>onChange(select.value);wrap.append(title,select);return {wrap,select};
}
export function installNavigatorMode(anchor,{key,onChange,catalog=false}={}){
 if(!anchor)return {get catalog(){return false},set(){}};
 if(!document.querySelector('link[data-navigator-common]')){
  const css=document.createElement('link');css.rel='stylesheet';css.href='navigator-common.css';css.dataset.navigatorCommon='1';document.head.append(css);
 }
 const root=document.createElement('div');root.className='navigator-mode';root.setAttribute('role','group');root.setAttribute('aria-label','Режим навигатора');
 const quick=document.createElement('button'),all=document.createElement('button');
 quick.type=all.type='button';quick.textContent='Быстрая диагностика';all.textContent='Расширенный каталог';root.append(quick,all);anchor.before(root);
 let current=catalog;try{current=sessionStorage.getItem('navigator-mode:'+key)==='catalog'||catalog}catch{}
 function set(value,notify=true){current=!!value;root.dataset.mode=current?'catalog':'quick';quick.setAttribute('aria-pressed',String(!current));all.setAttribute('aria-pressed',String(current));try{sessionStorage.setItem('navigator-mode:'+key,current?'catalog':'quick')}catch{}if(notify)onChange?.(current);}
 quick.onclick=()=>set(false);all.onclick=()=>set(true);set(current,false);return {get catalog(){return current},set};
}
