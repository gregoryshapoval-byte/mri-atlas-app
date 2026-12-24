import {faceCategory} from './atlas-point-colors.js';
import {media,labels} from './ct-face-private.js';
import {modules} from './ct6-modules.js';
import {indexModule} from './ct6-store.js';
const icons='base bones orbits sinonasal ear jaw tooth tongue throat neck parotid soft muscles cervical spinal nerves artery vein lymph space additional'.split(' ');
let pending;
export async function loadFace(suffix){
 const model=await (pending??=prepare());
 return suffix==='-labels.json'?model.annotations:model.manifest;
}
async function prepare(){
 const module=modules.find(m=>m.id==='face'),imageAt=await indexModule(module,media);
 const series=[],slices={},review={},structures=new Map(),fields=[];
 const filters=labels.groups.map((name,i)=>({name,id:9300+i,default:true,atlasIcon:icons[i]}));
 const groups=[
  ['Череп и позвоночник','bones',[0,1,4,14]],
  ['Орбиты, нос и пазухи','orbits',[2,3]],
  ['Челюсти и полость рта','jaw',[5,6,7]],
  ['Глотка, гортань и железы','throat',[8,9,10]],
  ['Мышцы и пространства','muscles',[11,12,13,19,20]],
  ['Сосуды, нервы и лимфоузлы','vessels',[15,16,17,18]]
 ];
 groups.forEach(([name,atlasIcon,children],i)=>{
  const id=9400+i;
  for(const child of children)filters[child].parent=id;
  filters.push({id,name,atlasIcon,default:true});
 });
 let id=0;
 labels.frames.forEach((rows,i)=>{
  const key='face'+(i+1);
  slices[key]={points:[],masks:[]};review[key]={points:[],masks:[]};
  for(const [x,y,name,g,,reason,source,tag] of rows){
   const identity=g+'|'+name;
   if(!structures.has(identity))structures.set(identity,100000+structures.size);
   const note=reason?'Требует проверки. '+reason:source==='track'?'Восстановлено по соседним срезам.':'Перенесено со снимка экрана.';
   (reason?review:slices)[key].points.push({x:x+.5,y:y+.5,name,id:++id,filter:filters[g].id,structure:structures.get(identity),category:faceCategory(g,name),approximate:!!(reason||tag||source==='track'),segmentNote:filters[g].name+' · '+note+(tag?' Ориентировочная локализация.':'')});
  }
 });
 for(const w of [0,1])module.series.forEach(([plane,count],s)=>{
  const base=s?'cor':'ax';
  const frames=Array.from({length:count},(_,i)=>{
   const n=i+1+(s?module.series[0][1]:0),[jpg,png]=imageAt(s,i,w);
   fields[n]??=URL.createObjectURL(png);
   return {src:URL.createObjectURL(jpg),width:560,height:512,sourceFrame:n,annotation:'face'+n,field:fields[n]};
  });
  series.push({id:base+(w?'-bone':''),sourceSeries:base,module:'ct-face',group:'multiplanar',plane,title:(s?'Кор.':'Акс.')+' · '+module.windows[w],frames});
 });
 return {manifest:{modality:'CT',series},annotations:{slices,review,filters:{'ct-face':filters},masksInPoints:true,maskOpacity:.65,faceUI:{attach}}};
}
function attach(v){
 const a=v.ann,bar=document.createElement('div');
 bar.className='faceTools';
 a.modeBar.after(bar);
 function button(title,fn){
  const b=document.createElement('button');b.textContent=title;b.onclick=fn;bar.append(b);return b;
 }
 const mask=button('Маска',()=>{
  a.masks=!a.on||!a.masks;a.on=true;
  if(!a.masks&&!a.names&&!a.markers)a.markers=true;
  a.syncSwitches();a.render();
 });
 const fields=button('Только поля',()=>{
  a.names=a.markers=false;a.on=a.masks=true;a.selected=null;a.syncSwitches();a.render();
 });
 const check=button('Спорные',()=>{
  a.check=!a.check;a.selected=null;a.labelPage=0;a.on=a.markers=true;
  a.controls.querySelector('.search').value='';a.cacheSeries=null;a.filterPath=[];a.filtersUI();a.controls.querySelector('.search').dispatchEvent(new Event('input'));
  a.syncSwitches();a.render();
 });
 button('Сверить',()=>{location.href='ct6.html?area=face&n='+v.series.frames[v.index].sourceFrame+'&w='+Number(v.series.id.endsWith('-bone'))});
 a.refreshFace=()=>{
  mask.setAttribute('aria-pressed',String(a.on&&a.masks));
  fields.setAttribute('aria-pressed',String(a.on&&a.masks&&!a.names&&!a.markers));
  check.setAttribute('aria-pressed',String(!!a.check));
  check.textContent=(a.check?'Спорные ✓ ':'Спорные ')+a.data.review[v.series.frames[v.index].annotation].points.length;
 };
 a.refreshFace();
}
