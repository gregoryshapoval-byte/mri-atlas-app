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
  ax:[[60,[[39,97],[45,75],[85,48],[122,43],[122,112],[81,108],[48,101]]],[65,[[44,96],[52,76],[91,54],[122,48],[122,121],[79,115],[52,102]]],[70,[[59,93],[79,87],[99,65],[122,55],[122,120],[84,116],[60,104]]],[75,[[94,110],[103,90],[112,75],[122,75],[122,120],[108,120],[97,116]]]],
  cor:[[12,[[40,130],[49,118],[95,123],[122,138],[122,150],[82,141],[49,140]]],[25,[[36,142],[48,129],[93,132],[122,146],[122,160],[77,150],[47,148]]],[35,[[41,147],[55,140],[97,149],[122,154],[122,166],[77,158],[53,154]]]],
  sag:[[0,[[30,120],[53,114],[79,115],[87,123],[82,133],[61,135],[32,134]]],[14,[[21,118],[46,117],[71,124],[82,132],[78,137],[45,133],[23,128]]],[21,[[17,111],[34,112],[53,122],[65,133],[60,138],[37,128],[20,121]]],[28,[[19,106],[35,111],[46,119],[53,128],[49,135],[32,126],[20,117]]],[35,[[23,108],[37,113],[49,125],[51,132],[46,137],[32,127],[24,119]]],[42,[[28,108],[39,113],[46,124],[48,131],[43,134],[34,126],[29,116]]]]
 },
 5301:{
  ax:[[75,[[28,111],[47,96],[76,109],[101,137],[123,136],[123,153],[76,184],[36,165]]],[85,[[28,132],[48,113],[77,123],[99,148],[115,147],[98,165],[79,189],[38,190]]],[95,[[35,130],[49,110],[75,120],[98,145],[111,145],[91,154],[74,172],[43,168]]],[100,[[42,130],[52,118],[72,121],[95,142],[104,144],[93,147],[73,153],[53,147]]]],
  cor:[[45,[[34,165],[55,158],[84,176],[100,185],[103,189],[93,193],[60,199],[41,192]]],[55,[[28,188],[47,176],[75,185],[87,193],[83,200],[72,204],[47,211],[36,205]]],[65,[[29,194],[50,183],[75,190],[86,197],[83,203],[71,208],[48,211],[37,208]]],[75,[[35,185],[52,180],[78,190],[88,194],[83,198],[70,201],[48,205],[40,200]]]],
  sag:[[7,[[78,126],[91,128],[102,138],[105,145],[99,151],[88,145],[80,136]]],[14,[[73,131],[92,130],[110,138],[120,149],[113,157],[92,155],[76,144]]],[21,[[62,132],[78,128],[101,133],[119,144],[111,155],[86,157],[66,148]]],[28,[[57,137],[75,131],[104,139],[122,149],[110,161],[82,163],[60,151]]],[35,[[53,140],[69,135],[96,139],[116,148],[105,162],[78,164],[57,153]]],[42,[[51,140],[66,136],[98,141],[115,152],[102,165],[75,166],[55,155]]],[49,[[67,133],[83,130],[101,136],[119,146],[109,160],[88,163],[72,149]]],[55,[[83,127],[96,122],[111,127],[121,139],[110,149],[94,149],[85,140]]]]
 },
 5302:{
  ax:[[85,[[103,151],[120,145],[123,148],[123,218],[112,223],[98,213],[87,190],[91,168]]],[90,[[97,153],[117,146],[123,147],[123,245],[108,245],[83,229],[69,201],[78,177]]],[95,[[74,160],[117,151],[123,147],[123,275],[101,273],[53,246],[39,208],[49,182]]],[100,[[70,157],[117,150],[123,145],[123,277],[92,269],[46,246],[36,211],[48,181]]],[105,[[72,155],[117,143],[123,143],[123,267],[99,263],[48,244],[38,209],[52,176]]],[115,[[81,164],[117,151],[123,151],[123,255],[92,252],[55,230],[44,204],[60,183]]],[125,[[92,168],[117,154],[123,154],[123,220],[109,222],[88,208],[78,188],[82,175]]]],
  cor:[[87,[[84,193],[114,181],[123,181],[123,234],[108,239],[93,230],[82,215],[79,201]]],[95,[[65,193],[110,173],[123,172],[123,252],[103,250],[75,243],[51,221],[55,207]]],[105,[[40,198],[111,172],[123,170],[123,250],[91,250],[57,244],[32,220],[34,206]]],[125,[[43,193],[110,179],[123,179],[123,247],[95,250],[61,243],[32,220],[34,204]]],[140,[[53,190],[110,179],[123,179],[123,238],[90,239],[68,235],[44,213],[46,203]]]],
  sag:[[0,[[105,137],[138,120],[176,135],[191,167],[171,194],[140,216],[120,208],[116,174]]],[14,[[125,154],[147,136],[181,141],[208,162],[198,185],[159,202],[140,199],[132,180]]],[28,[[129,165],[151,155],[181,155],[205,170],[193,188],[163,197],[143,189],[135,177]]],[42,[[143,174],[152,167],[178,165],[193,175],[184,187],[163,191],[148,184],[144,178]]]]
 }
};
// Small structures that were absent from the previous skull-base category.
// Each triple is a visible or explicitly approximate landmark, not a traced canal.
const extra=[
 [5310,'Решётчатая пластинка',{'cor':[[23,120,166],[25,120,166],[27,120,167]],sag:[[0,45,136],[1,45,136],[2,45,136]]}],
 [5311,'Глазничные пластинки лобной кости',{'cor':[[15,72,143,168,143],[25,78,153,162,153],[35,77,166,163,166]],sag:[[21,37,122],[28,37,121],[35,38,125]]}],
 [5312,'Малые крылья клиновидной кости',{'cor':[[36,75,172,165,172],[40,75,173,165,173]],sag:[[14,80,135],[21,72,140],[28,62,145]]}],
 [5313,'Большие крылья клиновидной кости',{'ax':[[91,40,126,200,126],[95,43,129,197,129]],cor:[[45,40,196,200,196],[55,39,210,201,210]],sag:[[35,65,159],[42,69,162],[49,72,154]]}],
 [5314,'Остистое отверстие',{'ax':[[101,74,142,166,142],[102,74,143,166,143]]}],
 [5315,'Внутренний слуховой проход',{'ax':[[99,68,166,172,166],[100,72,168,168,168],[101,77,170,163,170]],cor:[[79,69,205,171,205],[80,71,206,169,206],[81,73,206,167,206]],sag:[[26,126,170],[27,126,170],[28,126,170]]}]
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
function clipPlane(poly,signed){
 const result=[];for(let i=0;i<poly.length;i++){
  const a=poly[i],b=poly[(i+1)%poly.length],av=signed(...a),bv=signed(...b);
  if(av>=0)result.push(a);
  if((av>=0)!==(bv>=0)){const t=av/(av-bv);result.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]);}
 }
 return result;
}
function clipRight(poly,frame){return clipPlane(poly,(x,y)=>-skullLateral(frame,x,y));}
function separateFossae(poly,plane,n,id){
 // Native axial petrous edge runs obliquely from the parasellar midline
 // toward the posterolateral temporal bone. Use a shared boundary, with a
 // one-pixel neutral seam, rather than overlapping two tinted regions.
 if(plane==='ax'&&n>=85&&n<=100){
  if(id===5301)return clipPlane(poly,(x,y)=>503-x-y);
  if(id===5302)return clipPlane(poly,(x,y)=>x+y-505);
 }
 // On near-midline sagittal views the anterior/middle transition moves
 // anteriorly with lateral position. Review the lesser-wing transition.
 if(plane==='sag'&&n>=7&&n<=21){
  const x=2*(n<=14?81-(n-7)*3/7:78-(n-14)*14/7);
  if(id===5300)return clipPlane(poly,(px)=>x-1-px);
  if(id===5301)return clipPlane(poly,(px)=>px-x-1);
 }
 return poly;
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
   const separated=separateFossae(poly,s.id,n,g.id);
   const half=s.id==='sag'?separated:clipRight(separated,f);if(half.length<3)continue;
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
  for(const [k,v] of Object.entries({points:p.map(q=>q.sx+','+q.sy).join(' '),fill:r.color,'fill-opacity':frame.src.includes('/sag-')?.06:.25,stroke:r.color,'stroke-width':1.4,'stroke-dasharray':'4 3','pointer-events':'none'}))el.setAttribute(k,String(v));
  layer.overlay.append(el);
 }
}
