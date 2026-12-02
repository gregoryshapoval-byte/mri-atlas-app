import { levels, labrumVisibility } from './shoulder-visibility-data.js';
import {mghlGeometry,mghlStyle} from './mghl177.js';
import {clockLayout,comparisonGroups,shortNames} from './labrum-ux175.js';
import {cases,labralPoint,labrumParts,labrumMesh,recessClock,recessMRI,recessSources,bufordClock,bufordMRI,bufordSources,mghlPath,isNormalVariant,remainingGaps as gapAnalysis,extraMRI,extraClock,concise,expandedSources,capsuleMesh,capsulePoint,additions} from './labrum-expanded174.js';
import {clockGuide,clockContext,clockReferences,clockSummary} from './labrum-clock170.js';
import {mriContext,mriAssessment,mriSources} from './labrum-mri169.js';
import * as T from 'three';import {OrbitControls} from './vendor/OrbitControls.js';
import {renderShoulderOnDemand} from './shoulder-render.js';
import {sources,rim,inArc,surfaceMesh,surfacePoint,arcWeight} from './labrum-data.js';
const $=s=>document.querySelector(s),host=$('#canvas');const requested=new URLSearchParams(location.search).get('lesion');let selected=cases.some(c=>c.id===requested)?requested:'bankart',compare=false,headPreference=false,headOverride=null,activeComparison=null;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.05,120);let renderer;
try{renderer=new T.WebGLRenderer({antialias:true,alpha:true});}catch(e){$('#failure').hidden=false;throw e;}
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setClearColor(0x000000,0);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;host.append(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.minDistance=3;controls.maxDistance=45;controls.target.set(.2,.2,0);
scene.add(new T.HemisphereLight(0xd6edff,0x343b41,2.4));for(const[p,intensity]of [[[10,8,-6],3],[[-6,4,8],2]]){const l=new T.DirectionalLight(0xffffff,intensity);l.position.set(...p);scene.add(l)}
const model=new T.Group(),clockGroup=new T.Group(),headGroup=new T.Group();scene.add(model,clockGroup,headGroup);
const mat=(color,opacity=1)=>new T.MeshStandardMaterial({color,roughness:.5,metalness:.025,side:T.DoubleSide,transparent:opacity<1,opacity,depthWrite:opacity>=1});
const colors={labrum:'#5abfb9',tear:'#ef8876',bone:'#c5bda4',cartilage:'#6bb6d3',biceps:'#d9b777',periosteum:'#bccbda',cleft:'#a9e5f1'};
function mesh(data,color,group=model,opacity=1){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(data.positions,3));g.setIndex(data.indices);g.computeVertexNormals();const m=new T.Mesh(g,mat(color,opacity));group.add(m);return m;}
function tube(points,radius,color,group=model){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)),false,'centripetal'),g=new T.TubeGeometry(curve,64,radius,12,false),m=new T.Mesh(g,mat(color));m.userData.biceps=true;group.add(m);return m;}
function patch(a,b,r0,r1,point,steps=72,widthSteps=8){const positions=[],indices=[];for(let i=0;i<=steps;i++){const h=a+(b-a)*i/steps;for(let j=0;j<=widthSteps;j++)positions.push(...point(h,r0+(r1-r0)*j/widthSteps));}for(let i=0;i<steps;i++)for(let j=0;j<widthSteps;j++){const a=i*(widthSteps+1)+j,b=a+1,c=a+widthSteps+1,d=c+1;indices.push(a,c,b,b,c,d)}return{positions,indices};}
function dispose(group){for(const c of [...group.children]){c.traverse(m=>{m.geometry?.dispose();if(Array.isArray(m.material))m.material.forEach(x=>x.dispose());else m.material?.dispose()});group.remove(c)}}
const head=new T.Mesh(new T.SphereGeometry(2.55,48,32),mat('#d0c6ad',.12));head.position.set(3.75,-.05,0);headGroup.add(head);headGroup.visible=false;
const clockLine=[];for(let i=0;i<180;i++)clockLine.push(new T.Vector3(...rim(i/180*12,1.32,.6)));clockGroup.add(new T.LineLoop(new T.BufferGeometry().setFromPoints(clockLine),new T.LineBasicMaterial({color:'#718f9d',transparent:true,opacity:.5})));
const clockLabels=[];for(let h=1;h<=12;h++){const line=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(...rim(h,1.28,.6)),new T.Vector3(...rim(h,1.36,.6))]),new T.LineBasicMaterial({color:h%3?'#8babb9':'#d6e3e8',transparent:true,opacity:.8}));clockGroup.add(line);const el=document.createElement('span');el.className='clockLabel'+(h%3?'':' cardinal');el.textContent=displayHour(h);el.dataset.hour=h;$('#clockLabels').append(el);clockLabels.push({h,el,point:new T.Vector3(...rim(h,1.46,.6))})}
const leaderSVG=document.createElementNS('http://www.w3.org/2000/svg','svg');leaderSVG.classList.add('labelLeaders');$('#anatomyLabels').append(leaderSVG);
const anatomyLabels=[];function label(name,point,priority=false){const el=document.createElement('span');el.className='anatomyLabel';el.textContent=name;$('#anatomyLabels').append(el);anatomyLabels.push({el,name,priority,width:el.offsetWidth,point:new T.Vector3(...point)})}
let current=cases.find(c=>c.id===selected);
function rebuild(){invalidate();applyHead();current=cases.find(c=>c.id===(compare?'normal':selected));dispose(model);$('#anatomyLabels').replaceChildren(leaderSVG);anatomyLabels.length=0;
 mesh(surfaceMesh(current),colors.bone);mesh(surfaceMesh(current,true),colors.cartilage);
 // Bony neck supports the articular face without covering it in lateral view.
 mesh(patch(0,12,0,1,(h,t)=>rim(h,.78+.22*t-(current.kind==='bone'?.18*arcWeight(h,current.hours)*t:0),-1.15+1.35*t)),colors.bone);
 const back=new T.Mesh(new T.SphereGeometry(1,48,24),mat(colors.bone));back.position.set(-1.12,0,0);back.scale.set(.22,2.05,1.45);model.add(back);
 if(current.kind==='bone'){
  const point=(h,r)=>{const p=surfacePoint(h,r);return labralPoint(h,[p[0],r],current)};
  mesh(patch(3,6,.82,1,point),colors.bone);mesh(patch(3,6,.82,1,(h,r)=>{const p=point(h,r);p[0]+=.065;return p}),colors.cartilage);
  mesh(patch(3,6,0,1,(h,t)=>{const p=point(h,.82);p[0]-=.25*t;return p}),colors.bone);label('Костно-лабральный фрагмент',point(4.5,.95));
 }
 if(current.kind==='cartilage')mesh(patch(3,5,.64,.93,(h,r)=>{const p=surfacePoint(h,r,false);p[0]+=.012;return p}), '#bb917c');
 for(const part of labrumParts(current)){const m=mesh(labrumMesh(part,current),part.affected?colors.tear:colors.labrum);m.userData.part=part;}
 if(['buford','cord'].includes(selected)){const cord=['buford','cord'].includes(current.kind),g=mghlGeometry(cord),mg=new T.Mesh(g,mat(mghlStyle.color));mg.name='MGHL';model.add(mg);label(cord?'Шнуровидная MGHL':'MGHL · тонкая лента',mghlPath(cord)[2]);if(current.kind==='buford')label('Нет передневерхней губы',rim(2,1.04,.55));}
 if(['hagl','gagl'].includes(selected)){const kind=['hagl','gagl'].includes(current.kind)?current.kind:'normal';const cap=mesh(capsuleMesh(kind),'#d7ac69',model,.42);cap.name='IGHL-capsule';const start=kind==='gagl'?.20:0,end=kind==='hagl'?.75:1,points=Array.from({length:25},(_,i)=>capsulePoint(4.2,start+(end-start)*i/24)),band=tube(points,.10,'#d7ac69');band.userData.biceps=false;band.name='IGHL-band';if(kind!=='normal'){const edge=tube(Array.from({length:25},(_,i)=>capsulePoint(3.1+2.2*i/24,kind==='hagl'?.76:.19)),.045,colors.tear);edge.userData.biceps=false;edge.name='IGHL-torn-edge';}label('Нижний плечелопаточный комплекс',capsulePoint(4.5,.42));if(kind!=='normal')label(kind==='hagl'?'Отрыв у плечевой кости':'Отрыв у гленоида',capsulePoint(4.2,kind==='hagl'?.86:.09));}
 if(current.kind==='cyst'){const group=new T.Group();group.name='paralabral-cyst';model.add(group);for(const[p,scale]of [[[-1.15,1.1,2.15],[.65,.60,.52]],[[-1.45,.8,2.45],[.50,.45,.45]],[[-.85,1.4,1.9],[.4,.42,.4]]]){const m=new T.Mesh(new T.SphereGeometry(1,32,20),mat('#66bad8',.75));m.position.set(...p);m.scale.set(...scale);group.add(m)}const nerve=tube([[-1.6,2.7,2.0],[-1.9,1.8,2.6],[-1.8,.65,2.85],[-1.4,-.25,3.0]],.055,'#edda61');nerve.userData.biceps=false;nerve.name='suprascapular-nerve';label('Надлопаточный нерв',[-1.9,1.8,2.6]);label('Паралабральная киста',[-1.15,1.1,2.15]);const channel=tube([rim(10.7,1,.3),[-.3,1.9,1.7],[-.85,1.4,1.9]],.04,'#66bad8');channel.userData.biceps=false;channel.name='cyst-channel';const muscle=new T.Mesh(new T.SphereGeometry(1,32,20),mat('#ac8bd4',.30));muscle.position.set(-1.6,-.7,3.15);muscle.scale.set(.6,.95,1.25);muscle.name='possible-denervation';muscle.visible=$('#denervation').checked;model.add(muscle);if(muscle.visible)label('Возможная денервация · условно',[-1.6,-.7,3.15]);}
 $('#denervationControl').hidden=current.kind!=='cyst';
 if(current.kind==='foramen'){const f=mesh(patch(1,3,.92,1.07,(h,r)=>{const p=surfacePoint(h,r,true);p[0]+=.025;return p}),colors.cleft,model,.7);f.name='sublabral-foramen';label('Губа сохранена над щелью',labralPoint(2,[.85,1.025],current));}
 if(current.kind==='kim'){const f=mesh(patch(7,9,.97,1.01,(h,r)=>rim(h,r,.29)),colors.tear,model,.75);f.name='kim-deep-cleft';}
 // Fluid in detachment clefts is an illustrative aid, not simulated MR signal.
 if(current.kind==='recess'){const fluid=mesh(patch(11,13,.905,1.045,(h,r)=>{const p=surfacePoint(h,r,true);p[0]+=.02+.07*arcWeight(h,current.hours)*Math.max(0,(1.055-r)/.15);return p}),colors.cleft,model,.8);fluid.name='sublabral-recess';label('Сублабральная борозда · норма',labralPoint(12,[.30,.94],current));label('Бицепитальный якорь сохранён',[.67,2.67,0]);}
 if(['avulsion','small-gap','superior-detachment','combined','cyst'].includes(current.kind))mesh(patch(...current.hours,.92,1.08,(h,r)=>{const p=surfacePoint(h,r,true);p[0]+=.018;return p}),colors.cleft,model,.7);
 const sleeve=new T.Group();sleeve.name='periosteum';model.add(sleeve);
 const sleeveData={positions:[],indices:[]};for(let i=0;i<144;i++){const a=i/12,b=(i+1)/12;if(current.kind==='buford'&&a>=1&&b<=3)continue;const broken=current.periosteum==='ruptured'&&inArc((a+b)/2,current.periosteumHours||current.hours);for(const [t0,t1]of broken?[[0,.30],[.74,1]]:[[0,1]]){const data=patch(a,b,t0,t1,(h,t)=>{const root=rim(h,1.19,-1.06),end=labralPoint(h,[.25,1.12],current);return root.map((v,i)=>v+(end[i]-v)*t)},2,2),offset=sleeveData.positions.length/3;sleeveData.positions.push(...data.positions);sleeveData.indices.push(...data.indices.map(i=>i+offset));}}mesh(sleeveData,colors.periosteum,sleeve,.4);
 sleeve.visible=$('#periosteum').checked;
 const anchorShift=current.anchor==='detached'?.58:0,anchor=[.67+anchorShift,2.67,0];
 const bicepsPoints=[anchor,[1.4+anchorShift*.5,3.10,0],[2.6,3.22,-.08],[3.7,2.7,-.45],[4.5,1.4,-.9]];tube(bicepsPoints,current.anchor==='split'?.085:.13,colors.biceps);
 if(current.anchor==='split'){const fragment=labralPoint(12,[.68,.98],current,true);tube([fragment,[1.8,2.95,.1],[2.6,3.12,.03],[3.7,2.7,-.45]],.065,colors.tear);}
 label('Длинная головка бицепса',bicepsPoints[2]);
 if(current.hours&&!isNormalVariant(current)){const h=(current.hours[0]+current.hours[1])/2;label(current.kind.startsWith('bucket')?'Смещённый фрагмент':'Зона повреждения',labralPoint(h,[.85,1.025],current,current.kind.startsWith('bucket')))}
 const priorityNames={buford:['Шнуровидная MGHL','Нет передневерхней губы'],cord:['Шнуровидная MGHL'],cyst:['Надлопаточный нерв','Паралабральная киста'],foramen:['Губа сохранена над щелью'],recess:['Сублабральная борозда · норма'],hagl:['Отрыв у плечевой кости'],gagl:['Отрыв у гленоида'],bony:['Костно-лабральный фрагмент']};
 for(const l of anatomyLabels)if((priorityNames[current.id]||[]).includes(l.name))l.priority=true;
 if(['slap2','slap4','combined'].includes(current.id))label(current.id==='slap4'?'Разрыв продолжается в бицепс':'Отрыв бицепитального якоря',current.id==='slap4'?bicepsPoints[1]:anchor,true);
 if(['slap1','slap3'].includes(current.id))label(current.id==='slap1'?'Разволокнение свободного края':'Смещённая «ручка лейки»',labralPoint(12,[.70,.98],current,current.id==='slap3'),true);
 if(current.id==='perthes')label('Надкостничный мостик сохранён',rim(4.5,1.13,.05),true);
 if(current.id==='alpsa')label('Губа смещена медиально',labralPoint(4.5,[.7,1.04],current),true);
 if(current.id==='bankart'||current.id==='reverse')label('Отрыв губы',labralPoint(current.id==='bankart'?4.5:7.5,[.7,1.025],current),true);
 if(current.id==='glad')label('Дефект прилежащего хряща',surfacePoint(4,.8,true),true);
 if(current.id==='kim')label('Глубокая отслойка · см. сечение',rim(8,.99,.35),true);
 if(current.id==='polpsa')label('Задний комплекс медиализован',labralPoint(7.5,[.7,1.04],current),true);
 if(current.id==='meniscoid')label('Нависающий свободный край',labralPoint(12,[.24,.9],current),true);
 $('#hillLink').href='shoulder-hill-sachs.html?case='+(selected==='reverse'?'reverse':'hill');$('#recessGuide').hidden=current.kind!=='recess';$('#bufordGuide').hidden=current.kind!=='buford';const locationGuide=extraClock[current.id]||(current.kind==='buford'?bufordClock:current.kind==='recess'?recessClock:clockGuide[current.id]);$('#typicalHours').textContent=locationGuide.typical;$('#notTypicalHours').textContent=locationGuide.notTypical;$('#extensionHours').textContent=locationGuide.extension;const shown=cases.find(c=>c.id===selected);$('#title').textContent=compare?(selected==='recess'?'Норма · без заданной борозды':'Норма · сравнение'):shown.name;$('#description').textContent=current.note;$('#sector').textContent=current.kind==='buford'?'ВАРИАНТ АНАТОМИИ · 1–3 ЧАСА':current.kind==='recess'?'ВАРИАНТ НОРМЫ · 11–1 ЧАС':current.hours?'ПРИМЕР · '+formatHours(current.hours)+' ЧАСОВ':'ПРАВОЕ ПЛЕЧО · НОРМА';$('#periosteumStatus').textContent='Надкостница: '+(current.periosteum==='ruptured'?'разрыв':'сохранена');$('#anchorStatus').textContent='Якорь бицепса: '+({intact:'сохранён',detached:'отрыв',split:'разрыв в сухожилие'}[current.anchor]);$('#mr').textContent=current.mr;const assessment=extraMRI[current.id]||(current.kind==='buford'?bufordMRI:current.kind==='recess'?recessMRI:mriAssessment[current.id]);const visibility=labrumVisibility[current.id];$('#mriAssessment').dataset.level=visibility.level;$('#mriLevel').textContent=levels[visibility.level];$('#mriVisible').textContent=visibility.sign;$('#mriLimit').textContent=visibility.limit;$('#mriContext').textContent=mriContext.note;$('#report').textContent=assessment.report;$('#compare').setAttribute('aria-pressed',String(compare));$('#compare').textContent=isNormalVariant(cases.find(c=>c.id===selected))&&selected!=='recess'&&selected!=='buford'?(compare?'К варианту':'Обычная анатомия'):selected==='buford'?(compare?'К Буфорду':'Обычная анатомия'):selected==='recess'?(compare?'К борозде':'Без борозды'):(compare?'К повреждению':'С нормой');$('#compare').disabled=selected==='normal';const brief=concise[current.id];$('#fullDescription').textContent=current.note;$('#sector').textContent=current.hours?'Сектор '+formatHours(current.hours)+' ч':brief[0];$('#description').textContent=brief[1];$('#mriSummary').textContent='Нативная МРТ 1,5 Т · '+levels[visibility.level];$('#mriSummary').dataset.level=visibility.level;$('#title').textContent=current.name;$('#modeLabel').textContent=compare?'Сравнение · норма':current.id==='normal'?'Норма':isNormalVariant(current)?'Вариант анатомии':'Учебная модель повреждения';$('#modeLabel').dataset.mode=compare||current.id==='normal'?'normal':isNormalVariant(current)?'variant':'lesion';$('#showSection').hidden=current.id!=='kim';updateComparisons();drawSection();updateLabels();document.dispatchEvent(new CustomEvent('shoulder-model-case',{detail:current.id}));}
function sideSign(){return $('#shoulder-side').value==='right'?-1:1;}
function displayHour(h){return ((sideSign()*h)%12+12)%12||12;}
function formatHours(range){const order=$('#shoulder-side').value==='right'?[...range].reverse():range;return order.map(displayHour).join('–')}
const svgEl=(name,attrs={})=>{const e=document.createElementNS('http://www.w3.org/2000/svg',name);for(const[k,v]of Object.entries(attrs))e.setAttribute(k,v);return e};
function drawSection(){
 const capsView=['hagl','gagl'].includes(selected),h=capsView?4.2:current.hours?(current.hours[0]+current.hours[1])/2:4,sx=capsView?50:70,ox=capsView?45:115;$('#sectionTitle').textContent=capsView?'Через передний пучок нижней суставно-плечевой связки (IGHL) · сечение учебной модели, не МР-изображение':'На '+displayHour(h)+' ч · пересечение поверхности 3D-модели, не МР-изображение';
 const svg=$('#section');svg.replaceChildren();const radial=new T.Vector3(...rim(h,1,0)).normalize();radial.z*=sideSign();const normal=new T.Vector3(0,-radial.z,radial.y),segments=[];
 model.updateMatrixWorld(true);
 model.traverse(m=>{if(!m.isMesh||m.userData.biceps||!m.visible||!m.parent.visible)return;const attr=m.geometry.attributes.position,idx=m.geometry.index;for(let i=0;i<idx.count;i+=3){const points=[0,1,2].map(n=>new T.Vector3().fromBufferAttribute(attr,idx.getX(i+n)).applyMatrix4(m.matrixWorld)),ds=points.map(p=>p.dot(normal)),hits=[];if(ds.every(d=>Math.abs(d)<1e-7))continue;
  for(let j=0;j<3;j++){const k=(j+1)%3;if(Math.abs(ds[j])<1e-7)hits.push(points[j]);else if(ds[j]*ds[k]<0)hits.push(points[j].clone().lerp(points[k],ds[j]/(ds[j]-ds[k])));}
  if(hits.length<2)continue;const mid=hits[0].clone().add(hits[1]).multiplyScalar(.5),r=mid.dot(radial);if(r<.5||r>3.6||mid.x>(capsView?4.4:2.2))continue;
  segments.push({points:hits.slice(0,2).map(p=>[ox+p.x*sx,180-p.dot(radial)*48]),color:m.material.color.getStyle()});
 }});
 for(const seg of segments)svg.append(svgEl('line',{x1:seg.points[0][0],y1:seg.points[0][1],x2:seg.points[1][0],y2:seg.points[1][1],stroke:seg.color,'stroke-width':1.3,'stroke-linecap':'round'}));
 if(current.kind==='recess'){const q=labralPoint(12,[.24,.90],current),v=surfacePoint(12,.90,true),x=115+(q[0]+v[0])*35,y=180-q[1]*48;svg.append(svgEl('line',{x1:x,y1:y,x2:210,y2:100,stroke:'#a5f1e5','stroke-width':1.2}));const t=svgEl('text',{x:213,y:103,fill:'#a5f1e5','font-size':10});t.textContent='Борозда под губой';svg.append(t);}
 for(const[x,y,text]of [[12,16,'Медиально · шейка'],[204,16,'Латерально · сустав']]){const t=svgEl('text',{x,y,fill:'#bcd1db','font-size':9});t.textContent=text;svg.append(t);}
}

const groups=new Map();for(const c of cases){const key=c.id==='normal'||isNormalVariant(c)?'Норма и варианты':(['hagl','gagl'].includes(c.id)?'Капсула и связки':(['reverse','kim','polpsa','cyst'].includes(c.id)?'Задние повреждения и киста':(c.id.startsWith('slap')||c.id==='combined'?'Верхние и сочетанные разрывы':'Передние повреждения')));if(!groups.has(key)){const group=document.createElement('optgroup');group.label=key;groups.set(key,group);$('#lesion').append(group)}const o=document.createElement('option');o.value=c.id;o.textContent=c.name;groups.get(key).append(o)}$('#lesion').value=selected;$('#lesion').onchange=e=>chooseCase(e.target.value);$('#compare').onclick=()=>{compare=!compare;rebuild()};
$('#denervation').onchange=rebuild;$('#clock').onchange=e=>{clockGroup.visible=e.target.checked;invalidate()};$('#names').onchange=()=>invalidate();$('#head').onchange=e=>{headOverride=e.target.checked;if(!['hagl','gagl'].includes(selected))headPreference=e.target.checked;applyHead();invalidate()};$('#periosteum').onchange=e=>{invalidate();model.getObjectByName('periosteum').visible=e.target.checked};function applyClockSide(){
 const side=$('#shoulder-side').value;
 const right=side==='right';
 const anterior=right?'9':'3';
 const posterior=right?'3':'9';
 model.scale.z=clockGroup.scale.z=headGroup.scale.z=sideSign();
 $('#sideBadge').textContent=right?'ПРАВОЕ':'ЛЕВОЕ';
 $('#sideCaption').textContent=(right?'Правое':'Левое')+' плечо · вид на суставную впадину';
 $('#sideAnterior').textContent=anterior+' — передний край';
 $('#sidePosterior').textContent=posterior+' — задний край';
 $('#clockContext').textContent='Шкала модели: '+(right?'правое плечо, 9 — перед, 3 — зад.':'левое плечо, 3 — перед, 9 — зад.')+' 12 — верх, 6 — низ. Справочная таблица ниже использует другую конвенцию: '+clockContext;
 for(const label of clockLabels)label.el.textContent=displayHour(label.h);
}
$('#shoulder-side').onchange=()=>{
 applyClockSide();
 rebuild();
 frame(document.querySelector('[data-view][aria-pressed="true"]')?.dataset.view||current.view||'oblique');
};
applyClockSide();
for(const row of clockSummary){const tr=document.createElement('tr');for(const value of row){const td=document.createElement('td');td.textContent=value;tr.append(td)}$('#clockTable tbody').append(tr)}for(const s of clockReferences){const a=document.createElement('a');a.href=s.url;a.textContent=s.name;$('#clockSources').append(a)}for(const s of mriSources){const a=document.createElement('a');a.href=s.url;a.textContent=s.name;$('#mriSources').append(a)}for(const s of [...sources,...recessSources,...bufordSources,...expandedSources]){const a=document.createElement('a');a.href=s.url;a.textContent=s.name;$('#sources').append(a)}
const views={posterior:[-.35,.15,1],lateral:[1,0,0],oblique:[1,.24,.38],anterior:[.24,.12,-1],superior:[.2,1,.1]};
function frame(view='oblique'){const direction=new T.Vector3(...views[view]).multiply(new T.Vector3(1,1,sideSign())).normalize(),center=new T.Vector3(.55,.15,0),halfH=4.0,halfW=3.5;const tangent=Math.tan(T.MathUtils.degToRad(camera.fov/2)),distance=Math.max(halfH/(tangent*Math.max(.35,(host.clientHeight-145)/host.clientHeight)),halfW/(tangent*camera.aspect*.86));camera.position.copy(center).addScaledVector(direction,distance);camera.up.set(0,1,0);controls.target.copy(center);controls.update();invalidate();for(const b of document.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===view));}
for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>frame(b.dataset.view);$('#reset').onclick=()=>frame();
function updateLabels(){
 const w=host.clientWidth,h=host.clientHeight,occupied=[];leaderSVG.replaceChildren();leaderSVG.setAttribute('viewBox',`0 0 ${w} ${h}`);
 const projected=clockLabels.map(l=>{const p=l.point.clone().multiply(new T.Vector3(1,1,sideSign())).project(camera);return{hour:l.h,x:(p.x+1)*w/2,y:(1-p.y)*h/2,z:p.z}}),layout=clockLayout(projected);
 const line=(ax,ay,x,y,color='#9dbac5')=>leaderSVG.append(svgEl('line',{x1:ax,y1:ay,x2:x,y2:y,stroke:color,'stroke-width':1,'stroke-opacity':.7}));
 for(const l of clockLabels){const p=layout.points.find(p=>p.hour===l.h);l.el.hidden=!$('#clock').checked;l.el.style.left=p.x+'px';l.el.style.top=p.y+'px';l.el.classList.toggle('affected',!isNormalVariant(current)&&inArc(l.h,current.hours));l.el.classList.toggle('normalVariant',isNormalVariant(current)&&inArc(l.h,current.hours));if(!l.el.hidden){occupied.push({x:p.x,y:p.y,w:28,h:26,clock:true});}}
 for(const l of [...anatomyLabels].sort((a,b)=>Number(b.priority)-Number(a.priority))){const p=l.point.clone().multiply(new T.Vector3(1,1,sideSign())).project(camera),ax=(p.x+1)*w/2,ay=(1-p.y)*h/2;if(!$('#names').checked){l.el.hidden=true;continue;}l.el.hidden=false;l.el.classList.toggle('keyLabel',l.priority);l.el.style.maxWidth=l.priority?Math.max(100,Math.min(220,w-96))+'px':'';const box=l.el.getBoundingClientRect(),lw=box.width||l.width,lh=box.height||20;let position=null;
 if($('#names').checked&&l.priority){const shift=Math.max(0,Math.min(90,(w-lw)/2-12));search:for(const allowClockOverlap of [false,true])for(const y of Array.from({length:Math.max(1,Math.ceil((h-160)/8))},(_,i)=>h-94-i*8)){for(const x of [w/2,w/2-shift,w/2+shift]){if(y<74||y>h-86)continue;if(occupied.some(q=>(!allowClockOverlap||!q.clock)&&Math.abs(q.x-x)<(q.w+lw)/2+5&&Math.abs(q.y-y)<(q.h+lh)/2+4))continue;position={x,y};break search;}}}
 if($('#names').checked&&!l.priority&&p.z>-1&&p.z<1)for(const[dx,dy]of[[-75,-20],[75,-20],[-65,25],[65,25],[0,32],[0,-38],[-85,-45],[85,-45]]){const x=ax+dx,y=ay+dy;if(x-lw/2<42||x+lw/2>w-42||y<74||y>h-86)continue;if(occupied.some(q=>Math.abs(q.x-x)<(q.w+lw)/2+4&&Math.abs(q.y-y)<(q.h+lh)/2+3))continue;position={x,y};break;}
 l.el.hidden=!position;if(!position)continue;l.el.style.left=position.x+'px';l.el.style.top=position.y+'px';occupied.push({x:position.x,y:position.y,w:lw,h:lh});if(p.z>-1&&p.z<1){line(ax,ay,position.x,position.y,l.priority?'#9fe8d7':'#b1c8d0');if(l.priority)leaderSVG.append(svgEl('circle',{cx:ax,cy:ay,r:2.7,fill:'#a5f1e5',stroke:'#10212b','stroke-width':1}));}
 }
}
function applyHead(){const on=headOverride??(headPreference||['hagl','gagl'].includes(selected));$('#head').checked=on;headGroup.visible=on;}
function chooseCase(id,preserveView=false,preserveGroup=false){if(!cases.some(c=>c.id===id))return;selected=id;compare=false;headOverride=null;if(!preserveGroup)activeComparison=null;$('#lesion').value=id;rebuild();if(!preserveView)frame(current.view||'oblique');}
function updateComparisons(){if(!activeComparison)activeComparison=comparisonGroups.find(g=>g.cases.includes(selected))?.id||comparisonGroups[0].id;$('#comparisonGroup').value=activeComparison;const group=comparisonGroups.find(g=>g.id===activeComparison);$('#comparisonChoices').replaceChildren();for(const id of group.cases){const b=document.createElement('button');b.textContent=shortNames[id];b.dataset.peer=id;b.setAttribute('aria-pressed',String(!compare&&current.id===id));b.onclick=()=>chooseCase(id,true,true);$('#comparisonChoices').append(b)}$('#comparisonHint').textContent='Один ракурс · переключайте варианты';}
for(const g of comparisonGroups){const o=document.createElement('option');o.value=g.id;o.textContent=g.label;$('#comparisonGroup').append(o)}
$('#comparisonGroup').onchange=e=>{activeComparison=e.target.value;const g=comparisonGroups.find(g=>g.id===activeComparison);if(!g.cases.includes(selected))chooseCase(g.cases[0],true,true);else updateComparisons()};
$('#showSection').onclick=()=>{$('#sectionDetails').open=true;$('#sectionDetails').scrollIntoView({block:'nearest',behavior:'smooth'})};

for(const item of gapAnalysis){const row=document.createElement('article');const title=document.createElement('strong');title.textContent=item.priority+' · '+item.name;const p=document.createElement('p');p.textContent=item.why;const a=document.createElement('a');a.href=item.url;a.textContent='Источник ↗';row.append(title,p,a);$('#gapList').append(row)}
for(const b of document.querySelectorAll('[data-case]'))b.onclick=()=>{chooseCase(b.dataset.case);if(selected==='recess')$('#sectionDetails').open=true};
const invalidate=renderShoulderOnDemand(host,controls,()=>{renderer.render(scene,camera);updateLabels()});
let first=true;new ResizeObserver(()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);invalidate();if(first){first=false;frame(current.view||'oblique')}}).observe(host);
rebuild();document.body.dataset.ready='true';window.labrum3D={scene,camera,renderer,controls,model,clockGroup,get lesion(){return current},get selected(){return selected},frame};
