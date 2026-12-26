import {installFields} from './ankle-fields.js';
import {levels,normalURL} from './ankle-guide.js';
const params=new URLSearchParams(location.search);
const origin={};
for(const name of ['ankleModule','ankleCase','shot'])if(params.has(name))origin[name]=params.get(name);
const groupNames={atfl:'Связки · оба прикрепления',ach:'Сухожилия',upper:'Удерживатели',soleus:'Мышцы',superficial:'Нервы',midFacet:'Кости и фасция',anterior:'Завороты и сумки · проекции'};
export function footAtlas(labels){
 installFields(labels);
 labels.footModes=labels.masksInPoints=true;
 for(const slice of Object.values(labels.slices)){
  slice.points=slice.points.filter(p=>!(p.structure===277&&p.x<0));
 }
 const guide=document.createElement('details');
 guide.className='footLevels';
 const title=document.createElement('summary');
 title.textContent='Ориентиры и прикрепления';
 guide.append(title);
 const delta=document.createElement('a');
 delta.href='ankle-ligaments.html?case274=deltoid-normal#deltoid3d';
 delta.textContent='Дельтовидная связка · 3D и разрывы ↗';
 guide.append(delta);
 let group;
 for(const [key,[frame,id,name,note]] of Object.entries(levels)){
  if(groupNames[key]){
   group=document.createElement('details');
   const head=document.createElement('summary');head.textContent=groupNames[key];
   group.append(head);guide.append(group);
  }
  const link=document.createElement('a');
  link.href=normalURL(key,origin);
  link.textContent=name+' · '+(frame<46?'акс.':frame<78?'саг.':'кор.')+' '+frame;
  group.append(link);
  if(note){const text=document.createElement('small');text.textContent=note;group.append(text)}
  if(id===Number(params.get('structure'))&&frame===Number(params.get('frame'))){
   title.textContent='Ориентир · '+(id>=144301?'≈ ':'')+name;
   if(note){const text=document.createElement('p');text.textContent=note;title.after(text)}
  }
 }
 const hint=document.createElement('p');
 hint.textContent='На 1,5 Т прослеживайте пучок на соседних срезах в двух плоскостях. Точка отмечает ориентир. Пунктир у нерва — область поиска, не граница ствола. Границы энтезиса не сегментированы. ≈ обозначает ожидаемую проекцию.';
 guide.append(hint);
 const ref=document.createElement('a');ref.href='https://pmc.ncbi.nlm.nih.gov/articles/PMC6319113/';ref.textContent='Анатомия связок · обзор МРТ';guide.append(ref);
 document.querySelector('#viewers').before(guide);
}
export function footPoint(slice,id){
 const region=slice?.regions?.find(r=>r.structure===id);
 if(!region)return slice?.points.find(p=>p.structure===id);
 const [x,y]=region.vertices[Math.floor(region.vertices.length/2)];
 return {...region,x,y};
}

// T1/PD share the union of tissue extents with adjacent slices and a margin.
const bounds=[[155,315,207,276],[155,313,209,278],[157,312,208,279],[158,310,210,281],[159,308,212,283],[159,305,216,286],[159,302,220,290],[154,298,228,294],[154,296,231,297],[154,293,234,301],[154,290,236,304],[154,285,237,309],[154,282,237,313],[154,277,237,318],[154,271,236,325],[154,263,236,334],[154,250,236,348],[154,239,233,360],[155,223,229,378],[155,202,228,400],[155,185,227,419],[155,164,228,441],[155,149,230,458],[155,133,232,475],[159,113,230,497],[156,92,234,520],[154,65,238,549],[152,39,240,576],[151,16,242,599],[150,2,248,613],[149,0,256,615],[146,0,263,615],[130,0,282,615],[119,0,295,615],[110,0,305,615],[104,0,312,615],[100,0,316,615],[98,0,318,615],[97,0,318,615],[97,0,317,614],[97,0,313,612],[99,0,308,609],[102,4,296,602],[110,26,280,575],[117,73,236,521],[4,408,163,101],[0,404,214,112],[0,401,254,121],[0,399,281,126],[0,396,309,132],[0,392,332,138],[0,364,347,168],[0,49,445,483],[0,47,465,487],[0,46,478,489],[0,46,488,493],[0,46,495,497],[0,47,502,498],[0,48,504,498],[0,48,504,501],[0,48,504,501],[0,48,504,501],[0,49,504,500],[0,40,504,509],[0,40,504,508],[0,40,504,508],[0,40,504,507],[0,40,504,506],[0,48,504,495],[0,46,504,513],[0,46,497,513],[0,46,486,513],[0,47,472,478],[0,47,463,466],[0,47,449,465],[0,62,429,448],[0,213,409,293],[76,397,355,178],[73,394,359,183],[68,391,364,187],[65,387,367,192],[63,384,368,195],[62,381,369,198],[62,378,368,208],[62,374,366,216],[62,371,365,221],[67,366,358,227],[70,363,353,231],[70,358,350,236],[70,353,349,241],[71,347,345,247],[73,342,341,253],[75,337,338,258],[76,332,335,263],[79,328,330,266],[82,323,325,272],[84,318,321,277],[85,312,318,283],[86,307,317,288],[87,304,316,291],[87,299,316,296],[88,293,315,303],[88,286,315,310],[90,280,312,316],[91,271,311,323],[92,264,309,331],[93,247,308,348],[95,229,306,366],[96,202,306,392],[99,177,305,417],[100,133,307,461],[104,9,304,585],[105,0,303,594],[107,0,301,595],[109,0,299,595],[91,0,316,596],[91,0,315,597],[91,0,313,599],[120,0,283,599],[123,0,283,601],[127,0,280,601],[130,0,278,605],[130,0,278,605],[130,0,278,610],[129,0,279,610],[129,0,277,611],[129,0,274,611],[130,0,270,611],[130,0,264,611],[51,0,336,611],[51,0,399,609],[51,0,399,608],[62,0,388,607],[64,0,300,606],[134,0,227,605],[136,0,219,603],[138,0,213,600],[141,0,206,598],[145,0,199,594],[150,0,191,589],[156,0,183,581],[163,69,172,502]];
// One field of view per stack, including the peripheral slices.
export function installFootBounds(seriesList){
 for(const series of seriesList){
  const boxes=series.frames.map(f=>bounds[f.sourceFrame-1]);
  if(!boxes.length||boxes.some(b=>!b))continue;
  const left=Math.min(...boxes.map(b=>b[0])),top=Math.min(...boxes.map(b=>b[1]));
  const right=Math.max(...boxes.map(b=>b[0]+b[2])),bottom=Math.max(...boxes.map(b=>b[1]+b[3]));
  series.fitBounds=[left,top,right-left,bottom-top];
 }
}
