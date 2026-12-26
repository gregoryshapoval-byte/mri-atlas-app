import {masks} from './space-masks22.js';
import {spaces} from './peritoneum262-data.js';
import {zones,territory} from './esur-zones.js';
export const catalog=new Map(spaces.map(s=>[s.id,s]));
for(const [id,name] of [['usl','Крестцово-маточная связка'],['round','Круглая связка матки'],['broad','Широкая связка матки'],['cardinal','Кардинальный комплекс'],['pelvic','Париетальная фасция таза'],['obturator','Запирательная фасция'],['visceral','Висцеральная фасция таза'],['iliac','Подвздошная фасция'],['piriformis','Фасция грушевидной мышцы'],['floor','Фасция диафрагмы таза']])
 catalog.set(id,{id,name,kind:['usl','round','cardinal','broad'].includes(id)?'ligaments':'fascia'});
for(const [id,name] of zones)catalog.set(id,{id,name,kind:'esur'});
export const group=id=>{
 const k=catalog.get(id)?.kind;
 return k==='sub'?'ligaments':['esur','peritoneum','fascia','ligaments'].includes(k)?k:'spaces';
};
export function axisFor(sex,sid){
 const i=['312','313','314','629','630','631'].findIndex(x=>sid===x+'-contraste_');
 return i<0||(sex==='female')!==(i>=3)?-1:i%3;
}
export function anchor(sex,id,axis){
 const k=masks[sex][id]?.[axis]?.[0];
 return k==null?null:k+(sex==='male'?[0,65,145][axis]:0);
}
// Native T2 only. Each row describes a local search area at a specific
// source index. Never extend a mask to the neighboring series or T1.
function abdomen(k,add){
 // Right perirenal bed, superior-to-inferior. Local coordinates in 150×150.
 const row={
  10:[42,82,60,98],11:[40,81,61,100],12:[39,80,62,102],13:[38,80,62,103],
  14:[36,79,61,102],15:[35,79,60,102],16:[34,78,59,101],17:[33,78,59,101],
  18:[32,77,59,101],19:[32,77,58,100],20:[32,78,57,99],21:[32,78,55,98],
  22:[32,78,53,97],23:[33,79,51,96],24:[34,80,49,94],25:[35,81,48,93]
 }[k];
 if(row){
  const [l,t,r,b]=row,m=(l+r)/2;
  add('prs',[[l,t+7],[l+5,t+2],[m,t],[r-2,t+1],[r,t+8],[r-4,b-4],[m-4,b],[l+1,b-2]]);
  add('renal-fascia',[[l-1,t+6],[l+5,t+1],[m,t-1],[r-1,t]]);
  add('pps',[[l,b-2],[m-4,b+1],[r-4,b-3],[m,b+3],[l+3,b+2]]);
  add('transversalis',[[l-8,b-4],[l-3,b+1],[m,b+6]]);
  add('lateroconal',[[l-10,t+4],[l-5,t+7],[l-2,t+12]]);
  if(k<=16)add('morison',[[l-3,t+7],[l+1,t+1],[m,t-3],[l+4,t+1],[l,t+5]]);
 }
 // Contralateral renal landmarks, independently placed on the left.
 const left={8:[87,79,107,99],9:[86,79,109,101],10:[85,78,111,102],11:[85,78,112,102],
 12:[85,78,113,102],13:[86,78,113,102],14:[87,78,113,101],15:[88,79,114,101],
 16:[89,79,115,101],17:[89,78,115,101],18:[90,78,115,100],19:[91,78,114,100],
 20:[92,78,113,99],21:[93,79,112,98],22:[94,80,111,96]}[k];
 if(left){
  const [l,t,r,b]=left,m=(l+r)/2;
  add('prs',[[l,t+3],[m,t],[r-3,t+4],[r,t+12],[r-3,b-1],[m,b],[l+2,b-6]],150,true);
  add('renal-fascia',[[l,t+2],[m-1,t-1],[r-4,t+2],[r+1,t+8]],150,true);
 }
 // Paracolic recesses. Display only the part next to the colon.
 const gutters={21:[28,67,124,66],22:[29,68,124,65],23:[30,69,123,66],24:[31,70,122,68],
 25:[31,71,121,68],26:[32,71,120,67],27:[32,70,119,67],28:[31,69,118,68],
 29:[31,68,117,69],30:[31,67,116,69],31:[32,66,115,70],32:[32,67,114,71]}[k];
 if(gutters){
  const [x,y,u,v]=gutters;
  add('gutter-r',[[x,y],[x+1,y+7],[x+4,y+12],[x,y+10],[x-2,y+5]]);
  add('gutter-l',[[u,v],[u+2,v+6],[u,v+12],[u+4,v+7],[u+3,v+2]]);
 }
 const front=[null,null,[38,66,60,48],[33,62,58,45],[29,61,57,42],[26,60,56,40],[24,60,55,39],[23,59,55,38],[22,58,54,38],[22,57,54,37],[21,56,55,37],[21,55,54,37],[21,54,53,37],[21,54,52,37],[22,54,51,37],[22,55,50,37],[23,56,49,38],[24,57,48,39],[25,58,47,40],[26,58,46,41]][k];
 if(front){
  const [x,y,u,v]=front;
  add('peritoneum',[[x,y],[x+6,y-9],[u-9,v+3],[u,v]]);
  if(k<8)add('right-subphrenic',[[x+5,y-6],[u-9,v+3],[u,v],[u-8,v+6],[x+7,y-5]]);
 }
}
const pointIDs={3824:'douglas',3816:'vesicouterine',3825:'rectovesical',3733:'retzius',3722:'ischioanal',3723:'ischioanal',3476:'parametrium',3489:'usl',3484:'round',162103:'broad',162104:'broad',162105:'cardinal',162106:'cardinal',162110:'dvf',2104:'dvf',2120:'presacral-fascia',2121:'rsf',2101:'visceral',2107:'pelvic',2109:'obturator',2111:'piriformis',2079:'iliac',2112:'floor',2122:'floor',2083:'transversalis',3747:'mesentery',3741:'mesentery'};
function pelvis(sex,axis,k,add){
 const female=sex==='female';
 if(axis===1){
  // Folds above the bladder and posterior cul-de-sac, sagittal T2.
  const row=(female?{
   30:[32,72,61,73,78,68],31:[32,72,60,74,79,68],32:[31,72,59,75,78,68],
   33:[31,72,57,76,77,68],34:[30,73,56,76,75,68],35:[30,73,55,76,73,68],
   36:[29,73,54,76,72,67],37:[29,73,54,75],38:[30,73,55,74],39:[31,73,56,75],
   40:[32,72,58,76],41:[33,72,59,77],42:[35,72,59,78]
  }:{
   66:[33,42,74,35],67:[33,42,74,34],68:[34,42,73,34],69:[34,42,72,33],
   70:[35,41,71,33],71:[36,40,70,33],72:[36,39,70,33],73:[37,40,70,34],
   74:[38,40,69,34],75:[39,41,68,35],76:[40,42,68,35],77:[42,42,68,36],78:[44,43,69,37]
  })[k];
  if(row){
   const [x,y,u,v,a,b]=row;
   add('peritoneum',[[x,y-2],[(x+u)/2,y+1],[u,v]]);
   if(a)add('douglas',[[a-5,b-2],[a,b+1],[a+5,b-4],[a,b+3]]);
   if(female&&k>=32&&k<=38)add('vesicouterine',[[x+3,y-1],[(x+u)/2,y+1],[u-2,v],[u-7,v+1]]);
  }
  const septum=(female?{33:[65,74,55,102],34:[64,73,55,103],35:[63,72,55,103],36:[63,72,54,104],37:[62,73,54,103]}:
    {68:[77,43,66,79],69:[77,43,66,80],70:[76,43,66,81],71:[76,43,65,81],72:[75,43,65,81],73:[74,43,65,80],74:[74,42,65,79],75:[74,42,65,78]})[k];
  if(septum){
   const [x,y,u,v]=septum;add('dvf',[[x,y],[u+2,(y+v)/2],[u,v]]);
  }
 }
 if(axis===2){
  const dome=(female?{
   49:[54,75,95,76],50:[52,74,98,75],51:[49,74,101,75],52:[47,74,103,75],
   53:[46,74,104,76],54:[45,73,105,77],55:[44,72,104,79],56:[46,72,102,81]
  }:{
   170:[58,84,86,86],171:[57,84,87,86],172:[56,84,88,85],173:[55,84,89,85],
   174:[54,83,90,84],175:[53,83,91,84],176:[53,82,92,83],177:[52,82,93,82],
   178:[51,81,94,81],179:[50,81,95,81],180:[49,80,96,81],181:[49,79,97,81],
   182:[48,79,98,81],183:[48,78,98,81],184:[48,78,97,81],185:[49,78,96,81]
  })[k];
  if(dome){
   const [x,y,u,v]=dome;
   add('peritoneum',[[x,y+3],[x+5,y],[(x+u)/2,y],[u-4,v],[u,v+3]]);
   if(female&&k>=50)add('vesicouterine',[[66,y-2],[76,y],[84,v-2],[78,v+1],[71,y+1]]);
  }
 }
 // Posterior and lateral mesorectal margins, not an outline of the rectal lumen.
 const rect=axis===0?(female?{
  7:[52,101,79,104],8:[52,100,77,104],9:[53,99,74,103],10:[55,97,72,101],
  11:[56,95,70,98],12:[57,93,68,95],13:[58,91,67,92],14:[60,90,66,87],15:[62,88,65,83]
 }:{
  4:[48,101,99,129],5:[48,100,98,129],6:[48,100,97,128],7:[48,100,96,128],
  8:[49,99,95,127],9:[49,99,94,126],10:[50,98,93,125],11:[50,98,92,124],12:[51,97,91,123],
  13:[52,96,90,122],14:[52,96,89,121],15:[53,95,88,120],16:[54,94,87,119],17:[55,93,86,117],
  18:[56,92,84,115],19:[57,91,82,113],20:[58,90,81,111],21:[58,89,80,109],22:[59,88,79,106],
  23:[60,87,78,104],24:[60,86,77,102],25:[61,85,76,100],26:[62,84,76,98]
 })[k]:null;
 if(rect){
  const [l,r,t,b]=rect,m=(l+r)/2;
  add('mrf',[[l,t],[l+1,b-9],[l+7,b-3],[m,b],[r-7,b-3],[r-1,b-9],[r,t]]);
  add('mesorectum',[[l+1,t+2],[l+6,t+1],[l+5,b-10],[m-4,b-2],[l+4,b-7]]);
  add('retrorectal',[[m-12,b-2],[m,b+1],[m+12,b-2],[m+5,b+3],[m-6,b+3]]);
  add('pararectal',[[l-4,t],[l-1,t+1],[l,b-9],[l-4,b-13]]);
 }
}
export function shapes(sex,axis,k,points=[],frame={}){
 if(axis<0||axis>2||(sex==='abd'&&axis!==0))return [];
 const out=[],seen=new Set();
 const add=(id,vertices,unit=150,bilateral=false)=>{
  if(!bilateral&&seen.has(id))return;
  out.push({id,points:vertices,kind:group(id),unit});seen.add(id);
 };
 for(const [id,row] of Object.entries(masks[sex])){
  if(anchor(sex,id,axis)!==k)continue;
  const xy=row[axis][1].split(' ').map(pair=>pair.split(',').map(Number));
  if(sex==='abd')for(const pt of xy)pt[1]+=32;
  if(['fascia','peritoneum'].includes(group(id)))xy.splice(Math.ceil(xy.length/2)+1);
  add(id,xy,sex==='abd'?256:200);
 }
 if(sex==='abd')abdomen(k,add);
 else{
  pelvis(sex,axis,k,add);
  for(const p of points){
   const id=pointIDs[p.structure];
   if(!id||seen.has(id)||!frame.width||!frame.height)continue;
   const x=p.x*150/frame.width,y=p.y*150/frame.height;
   if(x<0||x>150||y<0||y>150)continue;
   out.push({id,kind:group(id),points:[[x,y]],unit:150,point:true});
  }
  if(sex==='female')out.push(...territory(axis,k));
 }
 return out;
}
