import {categories} from './atlas-point-colors.js';
import {masks} from './space-masks22.js';
import {catalog,group,axisFor,shapes,anchor} from './space-geometry.js';
import {zones,caseURL,zoneExamples} from './esur-zones.js';
const params=new URLSearchParams(location.search);
const modes={spaces:'Пространства',fascia:'Фасции',peritoneum:'Брюшина',ligaments:'Связки и брыжейки',esur:'ESUR 2025'};
const color=s=>s.kind==='esur'?({a:'#50d5ff',m:'#e2a8ff',p:'#ffb668'})[s.id[0]]:
 categories[s.id==='levator'?'muscles':s.kind==='peritoneum'?'organs':s.kind].color;
const el=(tag,text)=>{const a=document.createElement(tag);if(text)a.textContent=text;return a};
const style=el('style',`
.layerStrip{display:flex;gap:5px;align-items:center;padding:2px 6px;flex:none;background:#10212c;min-width:0}
.layerStrip button,.layerDialog button,.layerDialog select,.layerDialog a{display:block;color:#bcefe7;background:#1a343f;border:1px solid #41606a;border-radius:9px;padding:7px;font:500 13px/1.3 system-ui;text-decoration:none;min-height:32px}
.layerStrip button{flex:none;padding:5px 8px}
.layerStrip .layerLegend{flex:1;min-width:0;white-space:nowrap;overflow-x:auto;scrollbar-width:none;color:#deecef;font:12px system-ui}
.layerStrip button[aria-pressed=true]{color:#10202a;background:#95e4d7}
.layerDialog{background:#10202b;color:#e3f1f5;border:1px solid #375563;border-radius:15px;width:min(92vw,480px);max-height:85dvh;overflow:auto;padding:14px;box-sizing:border-box;font:14px/1.4 system-ui;margin:auto}
.layerDialog::backdrop{background:#0009}
.layerDialog .layerHead{position:sticky;top:-14px;background:#10202b;display:flex;align-items:center;justify-content:space-between;z-index:2;padding:6px 0}
.layerDialog .layerHead button{padding:9px 14px}
.layerDialog label{display:inline-flex;gap:5px;align-items:center;padding:8px 8px 8px 0;color:#d4ede9;font-size:14px}
.layerDialog input{width:18px;height:18px;accent-color:#72dcca}
.layerDialog a,.layerDialog select,.layerDialog .layerJump{box-sizing:border-box;width:100%;margin:7px 0;white-space:normal;min-height:40px;font-size:14px}
.layerDialog p{margin:8px 0;color:#c2d5de;font-size:14px;line-height:1.45}
.layerDialog h3{margin:10px 0;font-size:16px}
.layerDialog .layerList{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}
.layerDialog .layerList button{padding:6px 1px;font-size:12px;white-space:normal}
.layerDialog .layerList button[aria-pressed=true]{background:#86e1d6;color:#102536}
`);
document.head.append(style);
function draw(ctx,box,items,names){
 const [x,y,w,h]=box;
 ctx.save();ctx.translate(x,y);ctx.scale(w/400,h/400);ctx.globalAlpha=1;
 const labels=[];
 for(const [i,s] of items.entries()){
  const xy=s.points.map(p=>p.map(t=>t*400/s.unit));
  const hue=color(s),zone=s.kind==='esur',line=['fascia','peritoneum'].includes(s.kind);
  ctx.strokeStyle=hue;ctx.fillStyle=hue;ctx.lineWidth=zone?1.1:1.7;
  ctx.setLineDash(s.point?[]:[4,3]);ctx.beginPath();
  if(s.point)ctx.arc(...xy[0],3.2,0,Math.PI*2);
  else{
   xy.forEach(([a,b],j)=>j?ctx.lineTo(a,b):ctx.moveTo(a,b));
   if(!line){ctx.closePath();ctx.globalAlpha=zone?.17:.24;ctx.fill();ctx.globalAlpha=1}
  }
  ctx.stroke();
  if(names){
   const [u,v]=xy.reduce(([a,b],[c,d])=>[a+c/xy.length,b+d/xy.length],[0,0]);
   const label=zone?({a:'П',m:'С',p:'З'})[s.id[0]]+({r:'·пр',c:'·ц',l:'·л'})[s.id[1]]:String(s.index);
   let a=Math.max(16,Math.min(384,u)),b=Math.max(10,Math.min(390,v-(s.point?13:0)));
   if(!zone){
    const hits=t=>labels.some(l=>Math.abs(l.a-a)<20&&Math.abs(l.b-t)<16);
    const free=[0,-17,17,-34,34,-51,51].map(step=>b+step).find(t=>t>=8&&t<=392&&!hits(t));
    if(free===undefined)continue;
    b=free;
   }
   if(Math.abs(b-v)>8){ctx.setLineDash([]);ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(a,b);ctx.stroke()}
   labels.push({a,b,label,hue,zone});
  }
 }
 for(const {a,b,label,hue,zone} of labels){
  ctx.fillStyle='#061320db';ctx.font='bold 11px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
  const half=ctx.measureText(label).width/2+3;
  ctx.fillRect(a-half,b-7,half*2,14);ctx.fillStyle=hue;ctx.fillText(label,a,b);
 }
 ctx.restore();
}
export function attachLayers(sex,before,redraw,seek){
 const female=sex==='female',abd=sex==='abd',initial=params.get('layers');
 const available=Object.keys(modes).filter(k=>female||k!=='esur');
 const active=new Set(initial==='esur'&&female?['esur']:initial==='spaces'?available.filter(k=>k!=='esur'):[]);
 const ids=Object.keys(masks[sex]);
 if(!abd)ids.push(...(female?['usl','round','broad','cardinal']:['pelvic','obturator','visceral','iliac','piriformis','floor','transversalis']));
 const titleFor=id=>id==='dvf'?(female?'Ректовагинальная перегородка':'Фасция Денонвилье'):catalog.get(id).name;
 const validZone=id=>female&&zones.some(z=>z[0]===id);
 let selected=validZone(params.get('zone'))?params.get('zone'):ids.includes(params.get('space262'))?params.get('space262'):'';
 let labels=true,visible=!!active.size,items=[],axis=0,frame=0,series='',serial=0;
 const bar=el('div'),dialog=el('dialog'),open=el('button','Слои'),legend=el('div'),eye=el('button'),detail=el('div');
 bar.className='layerStrip';legend.className='layerLegend';dialog.className='layerDialog';
 bar.append(open,legend,eye,dialog);before.before(bar);
 const head=el('div'),close=el('button','Готово');head.className='layerHead';head.append(el('strong','Слои на МРТ'),close);dialog.append(head);
 close.onclick=()=>dialog.close();
 function update(){
  serial++;eye.setAttribute('aria-pressed',String(visible));eye.textContent=visible?'Скрыть':'Показать';
  open.textContent=active.has('esur')?'ESUR · слои':'Слои';
  redraw();
 }
 const checks=new Map();
 function check(name,on,change){
  const l=el('label'),c=el('input');c.type='checkbox';c.checked=on;c.onchange=()=>change(c.checked);l.append(c,name);dialog.append(l);return c;
 }
 for(const key of available)checks.set(key,check(modes[key],active.has(key),on=>{
  if(on)active.add(key);else active.delete(key);
  selected='';
  visible=!!active.size;refresh();update();
 }));
 const labelsBox=check('Подписи',true,on=>{labels=on;update()});
 const pick=el('select');pick.setAttribute('aria-label','Структура или компартмент');
 pick.add(new Option('Все структуры включённых слоёв',''));
 for(const id of ids)pick.add(new Option(titleFor(id),id));
 if(female)for(const [id,title] of zones)pick.add(new Option(title,id));
 dialog.append(pick);
 const grid=el('div');grid.className='layerList';
 if(female){
  dialog.append(el('h3','Эндометриоз · ESUR 2025'),grid);
  for(const [id,title] of zones){
   const b=el('button',title.split(' ')[0]+' '+({r:'справа',c:'центр',l:'слева'})[id[1]]);
   b.dataset.zone=id;b.onclick=()=>select(id);grid.append(b);
  }
 }
 dialog.append(detail);
 dialog.append(el('p','Пунктир и заливка обозначают ориентировочную область. Кольцо — локальная метка без контура. Слой доступен на размеченных срезах T2.'));
 if(female)dialog.append(el('p','ESUR 2025 · условные зоны описания. На AX линии проходят перед шейкой или влагалищем и перед прямой кишкой. Латеральные ориентиры — стенки пузыря, края шейки и влагалища, КМС и мезоректальная фасция. На SAG и COR видна только проекция пересекаемых зон.'));
 const ref=el('a','Словарь и пути распространения');ref.href='peritoneum-spaces.html?reference=1'+(abd?'':'&sex262='+sex)+'#dictionary';dialog.append(ref);
 function select(id){
  selected=id;
  if(id)active.add(group(id));
  if(!active.size)active.add('spaces');
  visible=true;update();refresh();
 }
 pick.onchange=()=>select(pick.value);
 let generation=0;
 async function refresh(){
  const rev=++generation;
  for(const [key,c] of checks)c.checked=active.has(key);
  for(const b of grid.children)b.setAttribute('aria-pressed',String(b.dataset.zone===selected));
  pick.value=selected;detail.replaceChildren();
  const zone=zones.find(z=>z[0]===selected);
  if(!selected){
   if(active.has('esur'))detail.append(el('p','П — передний, С — средний, З — задний. Пр и л — стороны пациентки, ц — центр.'));
   detail.append(el('p',items.length?'На текущем срезе':'Выберите структуру для перехода к ориентиру.'));
   for(const id of new Set(items.map(s=>s.id))){
    const b=el('button',(items.find(s=>s.id===id)?.index&&group(id)!=='esur'?items.find(s=>s.id===id).index+' · ':'')+titleFor(id));b.className='layerJump';b.onclick=()=>select(id);detail.append(b);
   }
   return;
  }
  const info=catalog.get(selected);
  detail.append(el('h3',titleFor(selected)));
  const jump=el('button','Перейти к ориентиру на МРТ');jump.className='layerJump';
  jump.onclick=()=>{seek(selected,axis);dialog.close()};
  detail.append(jump);
  if(zone){
   detail.append(el('strong',zone[2]),el('p',zone[4]),el('p',zone[5]));
   const link=el('a','Эндометриоз · разбор компартмента →');
   link.href='endometriosis.html?tab=location&zone='+selected;detail.append(link);
   detail.append(el('p','Примеры по структуре. Сторона поражения в примере может отличаться. Паховый канал относится к внетазовым локализациям.'));
   const [{cases},{esurCases}]=await Promise.all([import('./endometriosis-cases-data.js'),import('./endo-stage5-data.js')]);
   if(rev!==generation)return;
   const names=Object.fromEntries([...cases,...esurCases].map(c=>[c.id,c.title]));
   for(const {id,label,other} of zoneExamples(zone,names)){
    if(!names[id])continue;
    const a=el('a',label+' →');
    if(other)a.style.borderColor='#bf9963';
    a.href=items.some(i=>i.id===selected)?caseURL(id,selected,series,frame):caseURL(id,selected,'629-contraste_',10);
    detail.append(a);
   }
  }else{
   for(const name of ['bounds','contents','links','tip'])if(info[name])detail.append(el('p',info[name]));
   if(female){
    const related={usl:'mc pr pl',round:'ac ar al',parametrium:'mr ml',douglas:'mc',dvf:'mc',vesicouterine:'ac',mesorectum:'pc',mrf:'pc',pararectal:'pr pl',cardinal:'mr ml'}[selected];
    if(related)for(const id of related.split(' ')){
     const a=el('a','Эндометриоз · '+catalog.get(id).name);a.href='endometriosis.html?tab=location&zone='+id;detail.append(a);
    }
   }
  }
 }
 open.onclick=()=>{refresh();dialog.showModal();dialog.scrollTop=0};
 legend.onclick=open.onclick;
 eye.onclick=()=>{if(!active.size)active.add('spaces');visible=!visible;update()};
 eye.textContent=visible?'Скрыть':'Показать';eye.setAttribute('aria-pressed',String(visible));
 if(active.has('esur'))open.textContent='ESUR · слои';
 return {
  snapshot(){return {active:[...active],selected,labels,visible}},
  restore(state){
   if(!Array.isArray(state?.active)||!state.active.every(k=>available.includes(k)))return;
   active.clear();for(const k of state.active)active.add(k);
   selected=validZone(state.selected)||ids.includes(state.selected)?state.selected:'';
   labelsBox.checked=labels=!!state.labels;
   visible=!!state.visible;update();
  },
  get serial(){return serial},
  get focus(){return visible?selected:''},
  locate(x,y){
   if(!visible||!active.has('esur')||dialog.open)return;
   for(const area of items){
    if(area.kind!=='esur'||(selected&&selected!==area.id))continue;
    const poly=new Path2D();
    area.points.forEach(([u,v],i)=>i?poly.lineTo(u,v):poly.moveTo(u,v));
    poly.closePath();
    if(document.createElement('canvas').getContext('2d').isPointInPath(poly,x*area.unit,y*area.unit)){
     select(area.id);open.onclick();detail.scrollIntoView({block:'nearest'});return;
    }
   }
  },
  paint(ctx,box,sid,f,points){
   series=sid;axis=abd?(sid==='t2'?0:-1):axisFor(sex,sid);frame=f.sourceFrame;
   items=shapes(sex,axis,frame,points,f);
   const filtered=items.filter(s=>active.has(s.kind)&&(!selected||s.id===selected));
   const numbers=new Map();
   filtered.forEach((s,i)=>{if(!numbers.has(s.id))numbers.set(s.id,numbers.size+1);s.index=numbers.get(s.id)});
   legend.textContent=!visible?(female?'Фасции · пространства · ESUR':'Фасции и пространства'):
    axis<0?'Разметка на T2':!filtered.length?'Нет разметки на срезе':!labels?'Слои без подписей':
    [...numbers].map(([id,i])=>group(id)==='esur'?catalog.get(id).name:i+' · '+titleFor(id)).join('   /   ');
   legend.scrollLeft=0;
   if(visible)draw(ctx,box,filtered,labels);
  }
 };
}
export function attachPelvis(p,sex,all){
 function indexFor(s,id){
  const plane=axisFor(sex,s.id);
  if(!id||plane<0)return -1;
  const k=group(id)==='esur'&&plane===0?10:anchor(sex,id,plane);
  const primary=s.frames.findIndex(f=>f.sourceFrame===k);
  if(primary>=0)return primary;
  const matches=s.frames.filter(f=>shapes(sex,plane,f.sourceFrame,p.ann.slice(f,s)?.points,f).some(x=>x.id===id));
  return matches.length?s.frames.indexOf(matches[Math.floor(matches.length/2)]):-1;
 }
 const jump=id=>{
  const candidates=all.filter(s=>axisFor(sex,s.id)>=0).sort((s,t)=>Number(t===p.series)-Number(s===p.series));
  for(const s of candidates){
   const index=indexFor(s,id);
   if(index<0)continue;
   if(p.series!==s){p.select.value=s.id;p.select.onchange()}
   p.move(index,false);p.reset(true);return;
  }
 };
 p.tissueLayer=attachLayers(sex,p.stage,()=>p.ann.render(),jump);
 p.layerIndex=s=>indexFor(s,p.tissueLayer.focus);
 if(params.has('layers')){p.ann.profileTransient=true;p.ann.setMode('off',false)}
 else p.ann.render();
}
