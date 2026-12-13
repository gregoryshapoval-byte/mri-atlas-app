import {shoulderConsole} from './shoulder-console.js';
import {cases} from './cuff-stage3-data.js';
const root=document.querySelector('#cuff-stage3');
const $=s=>root.querySelector(s);
const groups=[['supra','Надостное'],['infra','Подостное'],['subscap','Подлопаточное'],['teres','Малая круглая'],['layers','Деламинация / переход'],['measure','Ретракция'],['muscle','Мышцы / атрофия']];
const params=new URLSearchParams(location.search);
let current=cases.find(c=>c.id===params.get('cuffCase'))||cases[0],frame=Number(params.get('cuffFrame'))||0,zoom=false;
const btn=(text,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.addEventListener('click',fn);return b};
function save(){
 const url=new URL(location.href);url.searchParams.set('cuffCase',current.id);url.searchParams.set('cuffFrame',String(frame));history.replaceState(null,'',url);
}
function select(c){current=c;frame=0;zoom=false;render();save()}
function move(delta){frame=Math.min(current.frames.length-1,Math.max(0,frame+delta));zoom=false;renderFrame();save()}
function normalTarget(){
 const selected=current.frames[frame];if(selected?.normalTarget)return selected.normalTarget;
 const cap=selected?.caption||'';
 if(cap.includes('Кососагиттальная')&&current.group==='subscap')return cap.includes('T1')?['657-contraste_',69,146203]:['657-contraste_dp',53,9318];
 if(cap.includes('Кососагиттальная')&&current.group==='teres')return ['657-contraste_dp',55,9354];
 return current.normal;
}
function renderFrame(){
 const list=current.frames;frame=Math.min(Math.max(frame,0),Math.max(0,list.length-1));const f=list[frame];
 shoulderConsole('cuff',current,cases,f);
 const image=$('#cs3-image');image.hidden=!f;$('#cs3-empty').hidden=!!f;
 if(f){image.src=f.src;image.alt=f.caption;$('#cs3-caption').textContent=f.caption}
 else{image.removeAttribute('src');image.alt='';$('#cs3-caption').textContent='Только учебный разбор; реального кадра нет.'}
 $('#cs3-count').textContent=f?(frame+1)+' / '+list.length:'Нет снимка';
 $('#cs3-prev').disabled=!f||frame===0;$('#cs3-next').disabled=!f||frame>=list.length-1;$('#cs3-zoom').disabled=!f;
 $('#cs3-zoom').textContent=zoom?'Уменьшить':'Увеличить';image.classList.toggle('zoomed',zoom);
 const [series,index,structure]=normalTarget();
 $('#cs3-normal').href='shoulder-mri.html?'+new URLSearchParams({series,frame:String(index),structure:String(structure)});
 $('#cs3-normal').textContent='Норма · контрольный срез ↗';
 const source=$('#cs3-source');source.textContent=f?.source||current.source;
 const sourceUrl=f?.url||current.sourceUrl;if(sourceUrl){const a=document.createElement('a');a.href=sourceUrl;a.textContent=' · публикация';source.append(a)}
 if(f?.licenseUrl){const a=document.createElement('a');a.href=f.licenseUrl;a.textContent=' · лицензия';source.append(a)}

}
function scheme(){
 const target=$('#cs3-scheme');target.replaceChildren();
 const id=current.scheme;
 let svg;
 if(id==='anatomy'||id==='teres-tear'){
  // Axial schematic, not a patient image. Small round tendon drawn separately inferiorly.
  const selected=current.group==='subscap'?'#edb876':current.group==='infra'?'#edb876':'#56788f';
  const posterior=current.group==='infra'?'#edb876':'#7298ab';
  const teres=current.group==='teres'?'#edb876':'#7298ab';
  target.innerHTML='<svg viewBox="0 0 350 235" role="img" aria-label="Условное расположение сухожилий вокруг головки"><text x="175" y="20" fill="#b9cad8" text-anchor="middle" font-size="13">Спереди</text><ellipse cx="205" cy="110" rx="73" ry="66" fill="#a9b6c1"/><path d="M18 44 Q95 34 160 61 L168 73 Q95 65 18 76Z" fill="'+(current.group==='subscap'?selected:'#7298ab')+'"/><text x="17" y="35" fill="#e3edf7" font-size="12">Подлопаточное</text><path d="M18 143 Q100 148 174 157 L180 170 Q95 176 18 163Z" fill="'+posterior+'"/><text x="17" y="137" fill="#e3edf7" font-size="12">Подостное</text><path d="M18 188 Q78 181 113 183 '+(id==='teres-tear'?'L113 196 Q65 202 18 207Z M137 181 Q157 180 180 171 L188 184 Q163 195 137 195Z':'Q152 181 180 171 L188 184 Q100 211 18 207Z')+'" fill="'+teres+'"/><text x="17" y="224" fill="#e3edf7" font-size="12">Малая круглая · ниже</text><text x="205" y="115" text-anchor="middle" fill="#172333" font-size="13">Головка</text><text x="305" y="225" text-anchor="middle" fill="#b9cad8" font-size="12">Сзади</text></svg>';
  svg=target.querySelector('svg');
 }else if(Number.isInteger(id)){
  const selector=document.querySelector('[data-pattern="'+id+'"]');selector?.click();
  svg=document.querySelector('#patternfigure svg');
 }else if(typeof id==='string'){
  if(id.startsWith('patte')){document.querySelector('[data-patte="'+id.slice(5)+'"]')?.click();svg=document.querySelector('#pattefigure svg')}
  else if(id.startsWith('fat')){document.querySelector('[data-fat="'+id.slice(3)+'"]')?.click();svg=document.querySelector('#fatfigure svg')}
  else svg=document.querySelector('[data-zoom="'+id+'"] svg');
 }
 if(svg){if(!target.contains(svg))target.append(svg.cloneNode(true));$('#cs3-scheme-block').hidden=false}
 else $('#cs3-scheme-block').hidden=true;
}
function render(){
 $('#cs3-groups').replaceChildren(...groups.map(([id,label])=>{let b=btn(label,()=>select(cases.find(c=>c.group===id)));b.setAttribute('aria-pressed',String(current.group===id));return b}));
 $('#cs3-cases').replaceChildren(...cases.filter(c=>c.group===current.group).map(c=>{let b=btn(c.title,()=>select(c));b.setAttribute('aria-pressed',String(current===c));return b}));
 $('#cs3-title').textContent=current.title;$('#cs3-vis').textContent=current.visibility;
 $('#cs3-tip').textContent=current.tip;$('#cs3-description').textContent=current.description;$('#cs3-conclusion').textContent=current.conclusion;
 renderFrame();scheme();
}
$('#cs3-prev').addEventListener('click',()=>move(-1));$('#cs3-next').addEventListener('click',()=>move(1));
$('#cs3-zoom').addEventListener('click',()=>{zoom=!zoom;renderFrame()});
let x=null;
$('#cs3-picture').addEventListener('touchstart',e=>{x=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
$('#cs3-picture').addEventListener('touchend',e=>{if(x!==null&&!zoom){const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>45)move(d<0?1:-1)}x=null},{passive:true});
$('#cs3-picture').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}});
const old=document.querySelector('#cs3-old');
function openOld(){
 const hash=location.hash.slice(1);const dest=document.getElementById(hash);
 if(dest&&old.contains(dest)){old.open=true;requestAnimationFrame(()=>dest.scrollIntoView({block:'start'}))}
 else if(params.has('case279')||location.search.includes('focus'))old.open=true;
}
window.addEventListener('hashchange',openOld);openOld();render();
