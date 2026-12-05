import {projectPoint} from './brain-screen-labels.js';

// Topographic teaching zones, not volumetric bone or dural segmentation.
// Coordinates are read independently from the native T1 in each plane (half-size
// contact sheets). Sagittal data contain only the midline and left hemisphere.
export const skullSpaceGroups=[
 {id:5300,name:'Передняя черепная ямка',color:'#68D4B1',parts:[4301,4309,5310,5311,5312]},
 {id:5301,name:'Средняя черепная ямка',color:'#E4AB64',parts:[4111,4112,4114,4115,4302,4304,4310,4314,4315,4316,4317,4318,5313,5314]},
 {id:5302,name:'Задняя черепная ямка',color:'#79B8F1',parts:[4113,4116,4117,4303,4307,4308,4312,4313,5315]},
 {id:5303,name:'Внечерепные смежные пространства',color:'#C69AEF',parts:[4305,4306,4311]}
];
export const skullSpaceParents=new Map(skullSpaceGroups.flatMap(g=>g.parts.map(p=>[p,g.id])));
export const skullSpaceIds=new Set(skullSpaceGroups.flatMap(g=>[g.id,...g.parts]));
export const isSkullSpaceGroup=id=>skullSpaceGroups.some(g=>g.id===id);
export const skullSpaceGroupFor=id=>skullSpaceParents.get(id);
const notes={
 5300:'Дно передней черепной ямки: глазничные части лобной кости, решётчатая пластинка, площадка и малые крылья клиновидной кости. Задняя граница — задний край малых крыльев и область передних наклонённых отростков.',
 5301:'Дно средней черепной ямки и селлярно-параселлярные ориентиры. От заднего края малых крыльев до верхнего края пирамид и спинки седла.',
 5302:'Задняя черепная ямка: от спинки седла и верхних краёв пирамид до затылочной кости; включает область ската, отверстий и мостомозжечковых углов.',
 5303:'Вне полости черепа: верхушки орбит, крылонёбные и подвисочные ямки. Это смежные пространства, а не части черепных ямок.'
};
// Polygons: keyframe [index, vertices]. Each polygon traces the basal
// compartment near its floor, not the entire overlying lobe. Interpolate only
// between consecutive reviewed levels; no extrapolation.
const zones={
 5300:{
  ax:[[60,[[37,105],[40,75],[85,47],[119,40],[154,48],[198,76],[203,105],[120,123]]],[65,[[44,109],[47,83],[91,53],[119,43],[149,53],[193,83],[197,109],[120,133]]],[70,[[54,101],[57,79],[98,58],[119,54],[141,60],[184,80],[187,101],[120,128]]],[75,[[90,117],[96,91],[109,75],[119,71],[130,75],[144,92],[150,117],[120,126]]]],
  cor:[[12,[[38,135],[48,118],[113,122],[120,146],[127,122],[192,118],[202,135],[192,143],[135,150],[120,159],[105,150],[48,143]]],[25,[[34,147],[48,130],[110,142],[120,151],[130,142],[192,130],[206,147],[192,157],[135,163],[120,171],[105,163],[48,157]]],[35,[[41,160],[54,147],[109,156],[120,162],[131,156],[186,147],[199,160],[184,170],[135,177],[120,180],[105,177],[54,170]]]],
  sag:[[0,[[30,120],[53,114],[79,115],[89,123],[82,133],[61,139],[32,138]]],[14,[[21,124],[46,121],[72,129],[87,138],[78,148],[45,146],[22,141]]],[28,[[18,128],[37,133],[53,145],[61,151],[53,160],[32,146],[20,141]]],[42,[[24,132],[36,135],[48,148],[51,155],[46,161],[33,147],[24,143]]]]
 },
 5301:{
  ax:[[75,[[28,112],[47,95],[76,109],[101,137],[138,137],[164,109],[193,95],[212,112],[205,171],[166,193],[139,154],[101,154],[74,193],[35,171]]],[85,[[27,132],[48,113],[77,123],[103,153],[137,153],[163,123],[192,113],[213,132],[203,192],[165,208],[138,175],[102,175],[75,208],[37,192]]],[95,[[35,128],[49,106],[76,116],[103,145],[137,145],[164,116],[191,106],[205,128],[197,168],[166,181],[137,155],[103,155],[74,181],[43,168]]],[100,[[41,132],[51,116],[72,120],[101,145],[139,145],[168,120],[189,116],[199,132],[187,149],[166,156],[139,151],[101,151],[74,156],[53,149]]]],
  cor:[[45,[[32,165],[55,158],[92,177],[110,189],[130,189],[148,177],[185,158],[208,165],[199,194],[158,202],[132,196],[108,196],[82,202],[41,194]]],[55,[[26,188],[47,177],[84,185],[110,196],[130,196],[156,185],[193,177],[214,188],[205,210],[158,217],[132,205],[108,205],[82,217],[35,210]]],[65,[[26,198],[49,188],[83,193],[110,200],[130,200],[157,193],[191,188],[214,198],[204,215],[158,221],[133,212],[107,212],[82,221],[36,215]]],[75,[[33,193],[52,185],[81,193],[107,205],[133,205],[159,193],[188,185],[207,193],[196,210],[160,215],[133,213],[107,213],[80,215],[44,210]]]],
  sag:[[7,[[78,135],[91,131],[104,141],[113,155],[104,171],[90,156],[79,146]]],[14,[[73,143],[93,137],[112,145],[124,161],[112,175],[91,170],[76,158]]],[28,[[58,152],[77,145],[105,149],[125,162],[112,175],[83,179],[60,164]]],[42,[[51,156],[66,151],[101,155],[117,169],[101,179],[75,183],[55,173]]],[55,[[55,160],[70,156],[96,164],[106,177],[92,184],[68,180],[55,173]]]]
 },
 5302:{
  ax:[[85,[[85,165],[120,150],[155,165],[177,200],[168,237],[120,260],[72,237],[63,200]]],[95,[[61,160],[120,145],[179,160],[205,200],[191,254],[120,280],[49,254],[35,200]]],[105,[[66,152],[120,136],[174,152],[205,186],[191,249],[120,267],[49,249],[35,186]]],[115,[[62,155],[120,137],[178,155],[197,187],[180,240],[120,256],[60,240],[43,187]]],[125,[[83,153],[120,143],[157,153],[166,183],[151,219],[120,230],[89,219],[74,183]]]],
  cor:[[87,[[79,190],[120,181],[161,190],[166,220],[148,240],[120,250],[92,240],[74,220]]],[95,[[59,191],[120,173],[181,191],[195,216],[174,250],[120,260],[66,250],[45,216]]],[105,[[38,184],[120,166],[202,184],[213,213],[186,247],[120,255],[54,247],[27,213]]],[125,[[34,185],[120,173],[206,185],[214,221],[179,249],[120,254],[61,249],[26,221]]],[140,[[49,187],[120,179],[191,187],[199,211],[172,235],[120,244],[68,235],[41,211]]]],
  sag:[[0,[[103,134],[137,117],[177,131],[194,166],[173,195],[140,223],[118,213],[115,175]]],[14,[[120,153],[147,134],[181,140],[211,161],[200,187],[159,207],[137,204],[130,182]]],[28,[[127,166],[151,153],[182,154],[208,169],[195,189],[162,201],[141,191],[133,177]]],[42,[[137,174],[151,166],[179,164],[196,175],[184,190],[162,194],[145,185],[140,178]]]]
 }
};
// Small structures that were absent from the previous skull-base category.
// Each triple is a visible or explicitly approximate landmark, not a traced canal.
const extra=[
 [5310,'Решётчатая пластинка',{'cor':[[23,120,166],[25,120,166],[27,120,167]],sag:[[0,45,136],[1,45,136],[2,45,136]]}],
 [5311,'Глазничные пластинки лобной кости',{'cor':[[15,72,143,168,143],[25,78,153,162,153],[35,77,166,163,166]],sag:[[21,37,138],[28,37,140],[35,38,141]]}],
 [5312,'Малые крылья клиновидной кости',{'cor':[[36,75,172,165,172],[40,75,173,165,173]],sag:[[14,80,143],[21,72,151],[28,62,153]]}],
 [5313,'Большие крылья клиновидной кости',{'ax':[[91,40,126,200,126],[95,43,129,197,129]],cor:[[45,40,196,200,196],[55,39,210,201,210]],sag:[[35,65,171],[42,69,175],[49,72,177]]}],
 [5314,'Остистое отверстие',{'ax':[[101,74,142,166,142],[102,74,143,166,143]]}],
 [5315,'Внутренний слуховой проход',{'ax':[[99,74,158,166,158],[100,73,157,167,157],[101,72,156,168,156]],cor:[[80,76,211,164,211],[82,73,212,167,212]],sag:[[28,134,180],[29,134,180],[30,134,180]]}]
];
function polygonAt(keys,n){
 if(!keys||n<keys[0][0]||n>keys.at(-1)[0])return null;
 for(let i=0;i<keys.length;i++){const [k,vertices]=keys[i];if(n===k)return vertices.map(p=>p.map(v=>v*2));if(n<k&&i){const [p,prev]=keys[i-1],t=(n-p)/(k-p);return prev.map((v,j)=>v.map((x,a)=>2*(x+(vertices[j][a]-x)*t)));}}
 return null;
}
export function skullLateral(frame,x,y){const a=frame.fieldLR;return (a?a[0]*x+a[1]*y+a[2]:x)-(frame.fieldMidline??frame.width/2);}
export function skullDetailVisible(id,active,frame,x,y){
 // Explicit part selection is bilateral; selecting a parent is comparative.
 return !active.has(skullSpaceParents.get(id)) || skullLateral(frame,x,y)>=0 || !frame.skullOverviewGroups?.includes(skullSpaceParents.get(id));
}
function clipRight(poly,frame){
 const result=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],av=skullLateral(frame,...a),bv=skullLateral(frame,...b);if(av<0)result.push(a);if((av<0)!==(bv<0)){const t=av/(av-bv);result.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]);}}return result;
}
export function withSkullBaseSpaces(data,seriesList){
 const fields={},slices={...data.slices},structureNotes={...data.structureNotes},searchAliases={...data.searchAliases};
 const oldFilters=data.filters.brain3dmri.filter(f=>f.id!==4100).map(f=>skullSpaceParents.has(f.id)?{...f,parent:skullSpaceParents.get(f.id)}:f);
 const filters=[...oldFilters,...skullSpaceGroups.map(({parts,...g})=>({...g,default:false})),...extra.map(([id,name])=>({id,name,parent:skullSpaceParents.get(id),default:false}))];
 for(const g of skullSpaceGroups){structureNotes[g.id]=notes[g.id]+' ≈ Учебная топографическая зона у основания, не точная костная сегментация.';searchAliases[g.id]=g.name+'|основание черепа|'+(g.id===5300?'ПЧЯ':g.id===5301?'СЧЯ':g.id===5302?'ЗЧЯ':'основание черепа');}
 for(const [id,name] of extra){structureNotes[id]='≈ '+name+': ожидаемое положение на общей T1; точные границы лучше оценивать на тонкосрезовой КТ/МРТ соответствующей области.';searchAliases[id]=name;}
 let marker=1980000000;
 for(const s of seriesList.filter(s=>['ax','cor','sag'].includes(s.id)))for(const [n,f] of s.frames.entries()){
  const old=slices[f.annotation]??{points:[],masks:[]},points=[...old.points];
  f.skullOverviewGroups=[];
  for(const g of skullSpaceGroups){
   const poly=polygonAt(zones[g.id]?.[s.id],n);
   if(!poly){
    if(g.id!==5303)continue;
    const candidates=old.points.filter(p=>g.parts.includes(p.filter)&&(s.id==='sag'||skullLateral(f,p.x,p.y)<0));
    for(const q of candidates){
     const r=q.filter===4311?18:12;
     const patch=[[q.x-r,q.y-r],[q.x+r,q.y-r],[q.x+r,q.y+r],[q.x-r,q.y+r]];
     const half=s.id==='sag'?patch:clipRight(patch,f);if(half.length<3)continue;
     fields[f.annotation]??=[];fields[f.annotation].push({filter:g.id,polygon:half,color:g.color});if(!f.skullOverviewGroups.includes(g.id))f.skullOverviewGroups.push(g.id);
     points.push({id:marker++,structure:g.id,filter:g.id,x:q.x,y:q.y,name:'≈ '+g.name,approximate:true,preserveColor:true,color:g.color,skullOverview:true});
    }
    continue;
   }
   const half=s.id==='sag'?poly:clipRight(poly,f);if(half.length<3)continue;
   fields[f.annotation]??=[];fields[f.annotation].push({filter:g.id,polygon:half,color:g.color});f.skullOverviewGroups.push(g.id);
   const x=half.reduce((sum,p)=>sum+p[0],0)/half.length,y=half.reduce((sum,p)=>sum+p[1],0)/half.length;
   points.push({id:marker++,structure:g.id,filter:g.id,x,y,name:'≈ '+g.name,approximate:true,preserveColor:true,color:g.color,skullOverview:true});
  }
  for(const [id,name,tracks] of extra)for(const [index,...xy] of tracks[s.id]??[])if(index===n)for(let i=0;i<xy.length;i+=2){
   const structure=800000+id*10+i/2;
   structureNotes[structure]=structureNotes[id];searchAliases[structure]=name;
   points.push({id:marker++,structure,filter:id,x:xy[i]*2,y:xy[i+1]*2,name:'≈ '+name,approximate:true,preserveColor:true,color:'#F1D6A5'});
  }
  // Keep original anatomical evidence, including point-only foramina.
  if(points.length!==old.points.length)slices[f.annotation]={...old,points};
 }
 return {...data,slices,skullSpaceFields:fields,skullSpaceIds:[...skullSpaceIds],structureNotes,searchAliases,filters:{...data.filters,brain3dmri:filters}};
}
export function drawSkullBaseSpaces(layer,frame,view,w,h){
 if(!layer.masks)return;
 for(const r of layer.data.skullSpaceFields?.[frame.annotation]??[]){
  if(!layer.active().has(r.filter))continue;
  const p=r.polygon.map(([x,y])=>projectPoint({x,y},frame,view,w,h));
  const el=document.createElementNS('http://www.w3.org/2000/svg','polygon');
  el.classList.add('skullSpaceField');el.dataset.filter=String(r.filter);
  for(const [k,v] of Object.entries({points:p.map(q=>q.sx+','+q.sy).join(' '),fill:r.color,'fill-opacity':.25,stroke:r.color,'stroke-width':1.4,'stroke-dasharray':'4 3','pointer-events':'none'}))el.setAttribute(k,String(v));
  layer.overlay.append(el);
 }
}
