import {groups,scanHints} from './wrist-navigation-data.js';
const input=document.getElementById('nav-search'),list=document.getElementById('nav-list'),count=document.getElementById('nav-count');
const norm=s=>s.toLocaleLowerCase('ru').replace(/ё/g,'е');const key='wrist-navigator-stage1';
try{input.value=sessionStorage.getItem(key)||''}catch{}
function render(){
 const tokens=norm(input.value.trim()).split(/\s+/).filter(Boolean);list.replaceChildren();let total=0;
 for(const [,title,items] of groups){
  const selected=items.filter(item=>tokens.every(t=>norm(title+' '+item.label+' '+(scanHints[item.id]||'')).includes(t)));if(!selected.length)continue;
  total+=selected.length;const group=document.createElement('details'),heading=document.createElement('summary');heading.textContent=title+' · '+selected.length;group.open=tokens.length>0;group.append(heading);
  for(const item of selected){const a=document.createElement('a');a.href='wrist-clinical.html?fromWristNavigator=1#'+item.id;const label=document.createElement('strong'),hint=document.createElement('small');label.textContent=item.label;hint.textContent=scanHints[item.id]||'';a.append(label,hint);group.append(a);}
  list.append(group);
 }
 count.textContent=total?'Примеров: '+total:'Нет совпадений — измените запрос.';
 try{sessionStorage.setItem(key,input.value)}catch{}
}
input.addEventListener('input',render);render();
