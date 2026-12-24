import {categories as atlasColors} from './atlas-point-colors.js';
import {bursaPaths} from './elbow-bursa-paths.js';
import {createBursaMenu} from './hip-bursa-menu.js';

const filter=1198;
const bursae={
 2387:{name:'Подкожная сумка локтевого отростка',short:'Под кожей',color:atlasColors.bursae.color,aliases:'локтевая подкожная olecranon'},
 2388:{name:'Внутрисухожильная сумка трицепса',short:'В толще сухожилия',color:atlasColors.bursae.color,aliases:'локтевая внутрисухожильная трехглавая'},
 2389:{name:'Подсухожильная сумка трицепса',short:'Под сухожил.',color:atlasColors.bursae.color,aliases:'подсухожильная сумка трехглавой мышцы плеча'},
 2390:{name:'Двуглаволучевая сумка',short:'Двуглаво- лучевая',color:atlasColors.bursae.color,aliases:'бицепс бицепиторадиальная bicipitoradial'},
 2391:{name:'Межкостная локтевая сумка',short:'Межкостная',color:atlasColors.bursae.color,aliases:'межкостная сумка локтя'}
};
const menu=[
 [1198,'hipBursa','Сумки локтя'],[1194,'ligament'],[14621,'medialElbow','Медиальный комплекс'],[14622,'lateralElbow','Латеральный комплекс'],
 [1195,'muscle','Мышцы и сухожилия'],[1202,'nerve'],[1193,'joint'],[15423,'ring'],
 [1189,'bone'],[1190,'humerus'],[1191,'radius'],[1192,'ulna'],
 [1196,'fascia','Фасции и апоневрозы'],[1197,'layers'],[1199,'vessel'],[1200,'vein'],[1201,'node','Лимфатические узлы'],[1188,'elbow']
];

// Joint lines only exist in coronal/sagittal images. Bundle landmarks are PD-only.
function alternative(layer,box,parent,el){
 const v=layer.v;
 if(layer.structureCache.has(parent))return false;
 const joint=parent===1193;
 if(!joint&&parent!==14621&&parent!==14622)return false;
 const target=joint?v.series.id.replace(/^642/,'643'):v.series.id.replace(/_$/,'_dpfs');
 const series=layer.data.seriesIndex.find(s=>s.id===target);
 const candidates=series?.frames.flatMap((f,index)=>{
  const a=layer.slice(f,series);
  const items=(joint?a.regions||[]:a.points).filter(p=>p.filter===parent);
  return items.length?[{index,items}]:[];
 });
 if(!candidates?.length)return false;
 const {index,items}=candidates[Math.floor(candidates.length/2)];
 box.append(el('p',joint?'На аксиальных срезах нет разметки суставных щелей.':'Пучки в этой плоскости размечены на PD-SPIR.','hipBursaTip'));
 const jump=el('button','Показать · '+series.title+' · срез '+(index+1),'groupOpen hipLabrumJump');
 jump.onclick=()=>{
  layer.exitLandmark();
  layer.data.bursaMenu.isolate(layer,false);
  v.select.value=series.id;v.select.onchange();
  layer.active().add(parent);
  for(const p of items)layer.hiddenStructures.delete(p.structure);
  layer.setMode('labels',true);v.move(index);
  layer.selected=null;
  if(!joint){v.focusedStructure=layer.selected=items[0].structure;v.focusAnatomyPoint()}
  layer.filtersUI();layer.render();layer.controls.close();
 };
 box.append(jump);return true;
}

export function addElbowBursae(data){
 const groups=data.filters['elbow-mri-3d'];
 for(const [order,[id,key,name]] of menu.entries()){
  const item=groups.find(f=>f.id===id);
  if(item){item.menuGlyph=key;item.menuOrder=order;if(name)item.name=name}
 }
 groups.sort((a,b)=>(a.menuOrder??99)-(b.menuOrder??99));
 data.masksInPoints=true;
 data.structureNotes??={};data.searchAliases??={};
 data.structureLinks??={};
 for(const [id,key,title] of [[2387,'olecranon','Локтевой бурсит'],[2390,'biceps-bursa','Двуглаволучевой бурсит']]){
  const links=data.structureLinks[id]??=[];
  const url='elbow-clinical.html?pattern240='+key;
  if(!links.some(l=>l.url===url))links.push({url,title:title+' · МР-пример ↗'});
 }
 for(const [id,b] of Object.entries(bursae)){
  data.searchAliases[id]=b.aliases;
  data.structureNotes[id]='≈ Проекция сумки. Ширина условная, наличие жидкости по ленте не оценивают.';
 }
 for(const s of data.seriesIndex.filter(s=>s.group==='multiplanar')){
  const frames=data.seriesSlices[s.id]??={};
  for(const f of s.frames){
   if(f.width!==640||f.height!==670)continue;
   for(const p of data.slices[f.annotation]?.points||[]){
    const b=bursae[p.structure],vertices=bursaPaths[s.id]?.[f.annotation+'/'+p.structure];
    if(p.filter!==filter||!b||!vertices||vertices[1][0]!==p.x||vertices[1][1]!==p.y)continue;
    Object.assign(p,{name:b.name,shortName:'≈ '+b.short,color:b.color,preserveColor:true,approximate:true,category:'bursae'});
    const slice=frames[f.annotation]??={points:[]};
    slice.regions??=[];
    if(!slice.regions.some(r=>r.structure===p.structure))
     slice.regions.push({...p,vertices,kind:'bursa',closed:false,width:7,labelAnchor:true});
   }
  }
 }
 data.bursaMenu=createBursaMenu(data,bursae,filter,{
  title:'Сумки локтя',hash:'#elbow-bursae',alternative,
  chapters:[['Локтевой отросток и трицепс',[2387,2388,2389]],['Передний отдел',[2390,2391]]],
  planeName:{642:'Акс',643:'Кор',644:'Саг'}
 });
}
