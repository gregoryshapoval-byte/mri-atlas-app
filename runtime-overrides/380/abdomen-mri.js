import './atlas-navigation.js';
import {categories,paintPoint} from './atlas-point-colors.js';
import {masks} from './space-masks22.js';
import {attachLayers} from './anatomy-layers.js';
const $=id=>document.getElementById(id)
// Native superior-first indices, CT sourceFrame and T2 landmarks.
const levels=[
 ['Печень · верхние отделы',0,5,21,[[74,120,'Правая доля печени'],[129,94,'Левая доля печени'],[106,133,'Нижняя полая вена'],[188,151,'Селезёнка']]],
 ['Ворота печени · селезёнка',4,9,36,[[59,121,'Печень'],[194,151,'Селезёнка'],[137,130,'Аорта'],[108,131,'Нижняя полая вена'],[96,105,'Область ворот печени']]],
 ['Надпочечники · зоны поиска',6,10,38,[[113,127,'Нижняя полая вена'],[139,133,'Аорта'],[104,144,'Зона правого надпочечника позади НПВ'],[157,132,'Зона левого надпочечника медиальнее верхнего полюса почки']]],
 ['Поджелудочная железа · сосуды',8,12,43,[[133,100,'Тело поджелудочной железы'],[157,108,'Зона хвоста железы'],[138,129,'Аорта'],[109,124,'Нижняя полая вена']]],
 ['Жёлчный пузырь · почки',11,15,51,[[74,96,'Жёлчный пузырь'],[77,159,'Правая почка'],[179,159,'Левая почка']]],
 ['Ворота почек · аорта',14,18,57,[[77,151,'Правая почка'],[173,154,'Левая почка'],[133,119,'Аорта']]],
 ['Нижние отделы почек',20,21,66,[[77,151,'Правая почка'],[174,151,'Левая почка']]]
]
const organs=[['liver','Печень'],['biliary-mrcp','МРХПГ'],['pancreas','Поджелудочная железа'],['spleen','Селезёнка'],['kidneys','Почки'],['adrenals','Надпочечники'],['retroperitoneum','Забрюшинное пространство'],['bowel79','Брюшина и кишечник']]
for(const [url,name] of organs){const a=document.createElement('a');a.href=url+'.html';a.textContent=name;$('links').append(a)}
const canvas=$('view'),ctx=canvas.getContext('2d'),key='abdMR420'
let {s=1,i=12,z=1,x=128,y=128,show=true}=JSON.parse(sessionStorage.getItem(key)||'{}')
const query=new URLSearchParams(location.search)
const route=Number(query.get('level'))
const requested=route===6?2:route>=2?route+1:route
const restore=['back_forward','reload'].includes(performance.getEntriesByType('navigation')[0]?.type)&&history.state?.abdMR79
if(restore)({s,i,x,y,z,show}=restore)
else if(query.has('level')&&levels[requested]){s=1;i=levels[requested][2];z=1;x=y=128;show=true}
else if(query.has('slice')&&/^\d+$/.test(query.get('slice'))){s=1;i=+query.get('slice');x=y=128;z=1;show=true}
const img=await Promise.all(['abd-mr0.webp','abd-mr1.webp','abd-k.png'].map(async src=>{const a=new Image();a.src=src;await a.decode();return a}))
levels.forEach(([name],j)=>$('level').add(new Option(name,j)))
$('level').add(new Option('Выбрать ориентир…',''))
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
const entry=query.get('space262');
const layered=query.has('layers')||!!entry;
if(layered&&!restore){
 s=1;i=masks.abd[entry]?.[0]?.[0]??(query.has('slice')?i:16);
 x=y=128;z=1;show=false;
}
const layers=attachLayers('abd',$('level'),draw,id=>{
 s=1;i=masks.abd[id][0][0];z=1;x=y=128;draw()
});
function target(X,Y,color,number,approximate=false){
 if(X<0||Y<0||X>=256||Y>=256)return false
 ctx.save()
 ctx.beginPath()
 ctx.arc(X,Y,approximate?4.5:3.5,0,Math.PI*2)
 if(approximate)ctx.setLineDash([4,2])
 else {ctx.fillStyle=color;ctx.fill()}
 ctx.strokeStyle='#07111d';ctx.lineWidth=1.8;ctx.stroke()
 ctx.strokeStyle=color;ctx.lineWidth=approximate?1.8:.95
 if(approximate)ctx.stroke()
 if(number){
  const y=Y+(Y<20||(approximate&&Y<236)?14:-14)
  ctx.beginPath();ctx.moveTo(X,Y+Math.sign(y-Y)*4);ctx.lineTo(X,y);ctx.stroke()
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(X,y,5.6,0,Math.PI*2);ctx.fill()
  ctx.fillStyle='#101820';ctx.font='bold 9px sans-serif';ctx.textAlign='center';ctx.fillText(number,X,y+3)
 }
 ctx.restore()
 return true
}
let persistTimer
function draw(){
 i=clamp(i,0,34+s)
 const near=levels.reduce((a,b)=>Math.abs(a[1+s]-i)<=Math.abs(b[1+s]-i)?a:b)
 const exact=near[1+s]===i
 $('level').value=exact?levels.indexOf(near):''
 $('ct').href='abdomen-ct.html?series=1-contraste_&frame='+near[3]
 $('ct').hidden=!exact
 $('pos').max=34+s;$('pos').value=i;$('num').value=(i+1)+' / '+(35+s)
 for(const [id,on] of [['t2',s],['t1',!s],['mask',show]])$(id).setAttribute('aria-pressed',String(!!on))
 $('zoom').textContent='×'+z
 const u=i%6*256,v=Math.floor(i/6)*256,r=128/z
 x=clamp(x,r,256-r);y=clamp(y,r,256-r)
 ctx.setTransform(1,0,0,1,0,0)
 ctx.drawImage(img[s],u,v,256,256,0,0,256,256)
 let msg=''
 if(!s&&show){
  const base=ctx.getImageData(0,0,256,256)
  ctx.drawImage(img[2],u,v,256,256,0,0,256,256)
  const m=ctx.getImageData(0,0,256,256).data,seen=new Set()
  for(let p=0;p<m.length;p+=4)if(m[p]){
   const right=m[p]<160;seen.add(right?'🟠 Правая почка':'🔵 Левая почка')
   ;(right?[255,150,45]:[60,175,255]).forEach((c,j)=>base.data[p+j]=base.data[p+j]*.54+c*.46)
  }
  ctx.putImageData(base,0,0);msg=[...seen].join(' · ')
 }
 layers.paint(ctx,[0,0,256,256],s?'t2':'t1',{sourceFrame:i});
 if(z>1)ctx.drawImage(canvas,x-r,y-r,2*r,2*r,0,0,256,256)
 if(s&&show&&exact){
  msg=near[4].map(([a,b,label],j)=>{
   const X=(a-x)*z+128,Y=(b-y)*z+128
   const approx=/^(Зона|Область)/.test(label)
   const color=/надпочечника|железы/.test(label)?categories.glands.color:paintPoint({name:label},[]).color
   if(target(X,Y,color,j+1,approx))return (approx?'≈ ':'')+(j+1)+' · '+label
  }).filter(Boolean).join('   ')||'Метки за краем кадра. Уменьшите масштаб.'
 }
 if(s&&show&&exact&&near===levels[2])msg+=' · Пунктирные кольца — ориентировочные зоны, контуры желез на этой серии не прослеживаются уверенно.'
 $('txt').textContent=msg||(show?'Нет точечных ориентиров на срезе.':'')
 const state={s,i,x,y,z,show,linked:layered,layers:layers.snapshot()}
 sessionStorage.setItem(key,JSON.stringify(state))
 clearTimeout(persistTimer)
 persistTimer=setTimeout(()=>history.replaceState({...history.state,abdMR79:state},''),100)
}
function change(n){if(n===s)return
 const anchors=[...levels,[null,34,35]]
 const j=anchors.findIndex(a=>a[1+s]>=i),a=anchors[Math.max(0,j-1)],b=anchors[j]
 i=j===0?b[1+n]:Math.round(a[1+n]+(i-a[1+s])*(b[1+n]-a[1+n])/(b[1+s]-a[1+s]))
 s=n;x=y=128;z=1;draw()}
$('level').onchange=e=>{if(e.target.value!==''){i=levels[e.target.value][1+s];z=1;show=true;draw()}}
$('t1').onclick=()=>change(0);$('t2').onclick=()=>change(1)
$('mask').onclick=()=>{show=!show;draw()}
$('zoom').onclick=()=>{z=z===1?2:z===2?3:1;draw()}
$('pos').oninput=e=>{i=+e.target.value;draw()}
$('prev').onclick=()=>{i--;draw()};$('next').onclick=()=>{i++;draw()}
document.addEventListener('click',e=>{
 if(e.target.closest('a'))history.replaceState({...history.state,abdMR79:{s,i,x,y,z,show,linked:layered,layers:layers.snapshot()}},'')
},true)
let drag
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,x,y,i]}
canvas.onpointermove=e=>{if(!drag)return
 const dx=drag[0]-e.clientX,dy=drag[1]-e.clientY,k=256/canvas.clientWidth/z
 if(z===1)i=drag[4]+Math.round(dy/13)
 else{x=drag[2]+dx*k;y=drag[3]+dy*k}draw()}
canvas.onlostpointercapture=()=>drag=null
if(restore?.layers)layers.restore(restore.layers);
draw()
