// Orthographic medial view. x posterior, y distal, z medial. Schematic units.
const normal='deltoid-normal', surface='deltoid-superficial-partial', deep='deltoid-deep-partial';
const bands=[
 ['Большеберцово-ладьевидный','Передний бугорок медиальной лодыжки → кпереди и книзу, к ладьевидной кости.',9826,[23,118,74],'#5ed8ff',[146,83,39, 93,111,44, 44,159,24, 8,19]],
 ['Большеберцово-пружинный','Передний бугорок → верхнемедиальная часть подошвенной пяточно-ладьевидной связки. Серой дугой показана сама связка.',1746,[29,119,68],'#4de2b6',[152,89,41,123,136,47,105,171,32,8,19]],
 ['Большеберцово-пяточный','Задняя часть переднего бугорка → почти вертикально вниз, к опоре таранной кости на пяточной кости.',9825,[20,122,74],'#ffbc59',[161,92,42,158,138,48,162,174,35,8,15]],
 ['Задний поверхностный большеберцово-таранный','От области межбугорковой борозды к медиальному бугорку заднего отростка таранной кости. Вариабелен.',9827,[20,124,74],'#ff8996',[172,93,40,204,119,43,229,148,19,7,12]],
 ['Передний глубокий большеберцово-таранный','Глубокая поверхность переднего бугорка → медиальная поверхность таранной кости у перехода тела в шейку. Вариабелен.',9829,[20,120,74],'#c1a0ff',[152,100,29,136,118,31,115,137,19,9,16]],
 ['Задний глубокий большеберцово-таранный','Межбугорковая борозда и задний бугорок → заднемедиальная поверхность тела таранной кости.',9827,[20,124,74],'#ff80d4',[175,98,28,186,123,30,198,149,18,17,31]]
];
// Rounded cross sections from lateral to medial, with a separate sustentaculum.
const bones=[
 [13,[[135,-16],[195,-16],[195,36],[218,67],[211,80],[125,80],[115,68],[134,36]]],
 [12,[[108,191],[165,175],[214,170],[247,144],[292,137],[311,166],[305,223],[285,232],[198,211],[118,220]]],
 [17,[[51,140],[63,115],[105,117],[127,85],[199,84],[214,106],[218,130],[240,147],[214,165],[170,160],[142,154],[120,170],[91,161],[68,172]]],
 [22,[[11,131],[52,120],[47,147],[64,179],[29,193],[9,183]]],
 [34,[[131,177],[146,166],[180,168],[185,183],[165,197],[128,195]]],
 [38,[[143,-22],[183,-22],[181,43],[194,72],[190,103],[180,109],[166,104],[151,114],[139,101],[133,77]]]
];
function paint(canvas,angle,tilt,layer,selected){
 const g=canvas.getContext('2d'),hits=[];
 g.setTransform(3,0,0,3,0,0);g.clearRect(0,0,320,240);
 const project=(x,y,z)=>{
   const u=x-160,v=y-120,w=z-10;
   return [160+u*Math.cos(angle)+w*Math.sin(angle),120+v*Math.cos(tilt)+(w*Math.cos(angle)-u*Math.sin(angle))*Math.sin(tilt)];
 };
 for(const [front,points] of bones){
   const cx=points.reduce((s,p)=>s+p[0],0)/points.length,cy=points.reduce((s,p)=>s+p[1],0)/points.length;
   for(let j=0;j<=22;j++){
     const a=j/22*Math.PI,r=.75+.25*Math.sin(a),z=front-(front===38?12:front===34?11:22)*(1+Math.cos(a));
     const pts=points.map(([x,y])=>project(cx+(x-cx)*r,cy+(y-cy)*r,z));
     const mid=i=>pts[i].map((v,k)=>(v+pts[(i+1)%pts.length][k])/2);
     g.beginPath();g.moveTo(...mid(pts.length-1));pts.forEach((p,i)=>g.quadraticCurveTo(...p,...mid(i)));g.closePath();
     const [x,y]=project(cx,cy,z),grad=g.createLinearGradient(x-20,y-30,x+15,y+36);
     grad.addColorStop(0,'#f1e7d2');grad.addColorStop(1,'#96897b');g.fillStyle=grad;g.fill();
     g.fillStyle='rgba(20,33,45,'+(.56*(1-j/22))+')';g.fill();
   }
 }
 function ribbon([x,y,z,m,n,o,u,v,w,start,end],color,index){
   function line(t,k){
     const f=1-t,dx=f*(m-x)+t*(u-m),dy=f*(n-y)+t*(v-n),d=k*(start*f+end*t)/Math.hypot(dx,dy);
     return project(f*f*x+2*f*t*m+t*t*u+d*dy,f*f*y+2*f*t*n+t*t*v-d*dx,f*f*z+2*f*t*o+t*t*w);
   }
   for(let i=0;i<14;i++){
     g.beginPath();
     for(let j=0;j<=20;j++)g.lineTo(...line(j/20,i/14-.5));
     for(let j=20;j>=0;j--)g.lineTo(...line(j/20,(i+1)/14-.5));
     g.closePath();g.fillStyle=g.strokeStyle=color;g.lineWidth=.65;g.fill();g.stroke();
     g.fillStyle='rgba(10,22,34,'+(.06+.36*Math.abs(i-6)/7+(i%2)*.09)+')';g.fill();
   }
   if(index==null)return;
   for(let j=3;j<=20;j++)hits.push([...line(j/20,0),index]);
   if(index===selected)for(const t of [0,1]){
     g.beginPath();g.arc(...line(t,0),4,0,7);g.fillStyle='#102536';g.fill();g.strokeStyle='white';g.lineWidth=1.5;g.stroke();
   }
 }
 ribbon([45,174,25,94,180,31,153,172,34,11,8],'#bac9d3');
 const order=[4,5,0,1,2,3].filter(i=>!layer||layer===(i<4?1:2));
 for(const i of order.sort((a,b)=>(a===selected)-(b===selected))){
   g.globalAlpha=selected<0||selected===i?1:.32;
   ribbon(bands[i][5],bands[i][4],i);
 }
 g.globalAlpha=1;
 function label(text,x,y,z){
   g.font='bold 11px system-ui';g.textAlign='center';g.fillStyle='#102434';g.strokeStyle='#fff9';g.lineWidth=2;
   g.strokeText(text,...project(x,y,z));g.fillText(text,...project(x,y,z));
 }
 label('Большеберцовая',163,26,35);label('Пяточная',242,199,13);
 label('Таранная',92,151,17);label('Ладьевидная',45,183,22);
 return hits;
}
export function deltoidModel(id,shots,show){
 const root=document.createElement('section');
 root.className='d3';
 root.innerHTML=`<strong>Дельтовидная связка · 3D</strong>
 <div class="layers"></div><div class="scene">
 <canvas width="960" height="720" aria-label="Медиальный вид. Выберите пучок кнопкой под схемой"></canvas>
 <small>← Перед</small><small>Зад →</small></div>
 <div class="rotate"><span>Вращайте пальцем</span></div>
 <div class="bands"></div><div class="detail" aria-live="polite"></div>
 <div class="atlas"></div><div class="cases"></div>`;
 const q=s=>root.querySelector(s),canvas=q('canvas');
 let angle=0,tilt=0,layer=id===normal?0:id===deep?2:1,selected=id===surface?1:-1,hits=[];
 const restore=/^#delta-([0-5])-([01])$/.exec(location.hash);
 if(restore || location.hash==='#deltoid3d'){
   if(restore){selected=+restore[1];layer=selected<4?1:2;}
   requestAnimationFrame(()=>{
     if(!root.isConnected)return;
     if(restore)shots.dispatchEvent(new CustomEvent('ankle-frame',{detail:+restore[2]}));
     root.scrollIntoView({block:'start'});
   });
 }
 function button(place,text,fn,active){
   const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;
   if(active!=null)b.setAttribute('aria-pressed',String(active));
   q(place).append(b);return b;
 }
 function draw(){hits=paint(canvas,angle,tilt,layer,selected)}
 function select(i){selected=selected===i?-1:i;render()}
 function render(){
   for(const name of ['layers','bands','detail','atlas','cases'])q('.'+name).replaceChildren();
   ['Все','Поверхностный','Глубокий'].forEach((name,i)=>button('.layers',name,()=>{layer=i;selected=-1;render()},layer===i));
   ['Ладьевидный','Пружинный','Пяточный','Задний пов.','Передний глуб.','Задний глуб.'].forEach((name,i)=>{
     if(layer&&layer!==(i<4?1:2))return;
     const b=button('.bands',name,()=>select(i),selected===i);
     b.style.setProperty('--band',bands[i][4]);b.title=bands[i][0];
   });
   const info=q('.detail'),row=bands[selected];
   if(row){
     const [title,path,structure,frames,color]=row;
     const name=document.createElement('strong');name.textContent=title;name.style.color=color;
     info.append(name,document.createElement('br'),path);
     const note=document.createElement('div');
     note.textContent=selected===1?'Атлас · метка на пяточно-ладьевидной связке, куда вплетается пучок.':
       selected===3||selected===5?'Атлас · задние большеберцово-таранные волокна без разделения слоёв.':'Атлас анатомии · метка пучка';
     info.append(note);
     frames.forEach((frame,i)=>{
       const a=document.createElement('a');
       a.textContent=['Акс.','Кор.','Саг.'][i]+' '+frame;
       const update=()=>{
         const shot=Number(shots.querySelector('figure:not([hidden])')?.id.split('-')[1])||0;
         a.href='foot-mri.html?'+new URLSearchParams({ankleModule:'ankle-ligaments',ankleCase:id,shot,delta:selected+'-'+shot,series:[541,543,542][i]+'-contraste_dp',frame,structure});
       };
       update();a.onclick=update;q('.atlas').append(a);
     });
   }else info.textContent=layer===2?'На МР-примере повреждён глубокий слой. Отдельный пучок не уточнён.':'Выберите пучок, чтобы увидеть его прикрепления и открыть срезы атласа. Границы пучков условны.';
   const hint=document.createElement('div');
   hint.textContent=selected>=4?'На МРТ подтверждён частичный разрыв глубокого слоя без уточнения пучка.':selected>=0&&selected!==1?'Отдельного примера разрыва этого пучка нет. Ниже — другие повреждения.':'';
   if(hint.textContent)info.append(hint);
   for(const [target,label] of [[normal,'Норма'],[surface,'Разрыв · поверхн. слой'],[deep,'Разрыв · глубокий слой']]){
     button('.cases',label,()=>target===id?shots.scrollIntoView({block:'start'}):show(target),target===id);
   }
   draw();
 }
 button('.rotate','Сброс вида',()=>{angle=tilt=0;draw()});
 let drag;
 canvas.onpointerdown=e=>{
   drag=[e.clientX,e.clientY,angle,tilt];canvas.setPointerCapture(e.pointerId);
 };
 canvas.onpointermove=e=>{
   if(!drag)return;
   angle=Math.max(-.94,Math.min(.94,drag[2]+(e.clientX-drag[0])*.009));
   tilt=Math.max(-.48,Math.min(.48,drag[3]+(e.clientY-drag[1])*.007));draw();
 };
 canvas.onpointercancel=()=>drag=null;
 canvas.onpointerup=e=>{
   if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6){
     const r=canvas.getBoundingClientRect();let best=14,idx=-1;
     for(const [x,y,i] of hits){
       const d=Math.hypot(x-(e.clientX-r.left)*320/r.width,y-(e.clientY-r.top)*240/r.height);
       if(d<best){best=d;idx=i}
     }
     if(idx>=0)select(idx);
   }
   drag=null;
 };
 render();return root;
}
