import {cases as sourceCases} from './meniscus266-data.js';
import {frameNotes,caseLinks,selectCases} from './meniscus-revision.js';
// PD FS first; preserve all original cases, labels and stable identifiers.
const priority=f=>f.label.includes('PD FS')?0:1;
const cases=sourceCases.map(c=>({...c,frames:[...c.frames].sort((a,b)=>priority(a)-priority(b))})).sort((a,b)=>Math.min(...a.frames.map(priority))-Math.min(...b.frames.map(priority)));
const $=s=>document.querySelector(s),gallery=$('#gallery266');
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
let visible=cases,frames=[],index=0,lastFocus;
document.addEventListener('knee-zoom-origin',event=>{lastFocus=event.target});
const params = new URLSearchParams(location.search);
const target = params.get('meniscus266') ?? location.hash.replace(/^#case266-/, '');
const rampReference = $('#rampClassification335');
const zipReference = $('#zipKnee');
const archivedRampCase = cases.find(c => c.id === target && c.ramp335);
const galleryCases = cases.filter(c => !c.ramp335 || c === archivedRampCase);
const state={group:'all',sequence:'all',query:''};
let selectedCase = target;
const chooserLabel = make('label', 'Клинический пример', 'knee-case-choice');
const chooser = make('select');
chooser.id = 'knee-meniscus-case';
chooserLabel.append(chooser);
gallery.before(chooserLabel);

import {data as guideData} from './meniscus-data.js';
const models={
 horizontal:['horizontal','lateral'],longitudinal:['long','medial'],radial:['radial','lateral'],
 'vertical-flap':['flap','lateral'],'horizontal-flap':['flap','medial'],
 'bucket-handle':['bucket','lateral'],'posterior-root-three-planes':['root','medial'],
 ramp:['ramp','medial']
};
const modelBox=make('div',null,'knee-demo');
let supportsPreview;
function preview(id){
 if(modelBox.isConnected && modelBox.dataset.caseId===id)return;
 modelBox.dataset.caseId=id;

 const pair=models[id];
 modelBox.replaceChildren();
 modelBox.remove();
 if(!pair)return;
 const [tear,side]=pair;
 const href='knee-model.html?tear='+tear+'&side='+side;
 const a=make('a','3D · '+(side==='lateral'?'латеральный':'медиальный')+' мениск · открыть');
 a.href=href;
 const frame=make('iframe');
 frame.title='Учебная модель · '+cases.find(c=>c.id===id).title;
 if(supportsPreview===undefined){
  const gl=document.createElement('canvas').getContext('webgl2');
  supportsPreview=Boolean(gl);
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
 }
 frame.loading='lazy';
 if(supportsPreview)frame.src=href+'&preview=1';
 const note=make('small',tear==='flap'?'Общая модель косого лоскута. Направление смещения сверяйте по МРТ.':'Учебная модель формы повреждения. Положение и размер условны.');
 modelBox.append(a,supportsPreview?frame:make('small','Для вращения модели требуется WebGL 2. МР-срезы доступны ниже.'),note);
 document.getElementById('case266-'+id).querySelector('.frames266').before(modelBox);
}
// Normalized centre and magnification on the original, uncropped MRI panel.
const focus={
 'ssr-fig5-a':[.73,.46,1.48],'ssr-fig5-b':[.76,.49,1.56],'ssr-fig5-c':[.34,.69,1.46],
 'fig3-a':[.62,.56,1.91],'fig3-b':[.26,.69,1.72],
 'fig5-a':[.66,.56,2.01],'fig5-b':[.69,.55,2.1],'fig5-c':[.69,.52,1.93],
 'fig7-a':[.70,.57,2.25],'fig7-b':[.72,.59,2.05],
 'fig9-a':[.65,.55,1.75],'fig9-b':[.33,.65,1.61],
 'fig11-a':[.67,.55,2.18],'fig11-b':[.32,.68,1.84],
 'fig13-a':[.65,.57,1.94],'fig13-b':[.31,.69,1.65],
 'fig15-a':[.50,.54,1.35],'fig15-b':[.66,.57,2.15],
 'fig18-a':[.68,.51,1.62],'fig18-b':[.33,.66,1.66],
 'pitfalls-fig20-a':[.15,.57,1.9],
 'ssr-fig10-a':[.78,.48,1.55],'ssr-fig10-b':[.22,.47,1.55],
 'ssr-fig14-a':[.68,.52,1.38],'ssr-fig14-b':[.69,.51,1.38],
 'ssr-fig15-a':[.55,.47,1.6],'ssr-fig15-b':[.63,.43,1.5],
 'ssr-fig3-a':[.41,.48,1.5],'ssr-fig3-b':[.44,.55,1.48],
 'ssr-fig18-a':[.36,.51,1.16],
 'ssr-fig11-a':[.69,.54,1.55],'ssr-fig11-b':[.66,.53,1.48],
 'ssr-fig12-a':[.55,.59,1.43],'ssr-fig12-b':[.21,.63,1.53],'ssr-fig12-c':[.23,.54,1.45],
 'ssr-fig16-a':[.48,.57,1.47],'ssr-fig16-b':[.55,.46,1.3],'ssr-fig16-c':[.67,.47,1.36],
 'ssr-fig19-a':[.76,.55,1.66],'ssr-fig19-b':[.76,.55,1.66],'ssr-fig20-a':[.72,.59,1.72],'ssr-fig20-b':[.69,.61,1.7],
 'fig17-a':[.69,.56,1.59],'fig17-b':[.67,.54,1.62],
 'pitfalls-fig13-a':[.42,.51,1.53],'pitfalls-fig19-a':[.64,.6,1.5],'pitfalls-fig19-b':[.63,.56,1.51],
 'fig19-a':[.5,.57,1.55],'fig19-b':[.65,.53,1.5],
 'fig20-a':[.64,.57,1.5],'fig20-b':[.63,.53,1.6],'fig20-c':[.65,.63,1.55]
};
function applyFocus(figure,button,img,file){
 const profile=focus[file.replace(/\.jpg$/,'')];
 if(!profile)return;
 const [x,y,z]=profile;
 button.classList.add('knee-focus');
 const toggle=make('button','Весь кадр','knee-fit');
 toggle.type='button';
 let full=false;
 function render(){
  const w=button.clientWidth,h=button.clientHeight;
  if(!w||!h||!img.naturalWidth)return;
  const scale=Math.min(w/img.naturalWidth,h/img.naturalHeight)*z;
  const shift=(size,span,centre)=>Math.max(-Math.max(0,span-size)/2,Math.min(Math.max(0,span-size)/2,(.5-centre)*span));
  img.style.transform=full?'none':'translate('+shift(w,img.naturalWidth*scale,x)+'px,'+shift(h,img.naturalHeight*scale,y)+'px) scale('+z+')';
  toggle.textContent=full?'Приблизить область':'Весь кадр';
 }
 toggle.onclick=()=>{full=!full;render()};
 button.after(toggle);
 img.addEventListener('load',render);
 new ResizeObserver(render).observe(button);
}
const reports={
 horizontal:'Горизонтальный разрыв латерального мениска. Уточните отдел, поверхность выхода и наличие параменисковой кисты.',
 longitudinal:'Продольный разрыв заднего рога медиального мениска. Проверьте периферические прикрепления и положение фрагмента.',
 radial:'Радиальный разрыв латерального мениска на границе переднего рога и тела. Укажите глубину дефекта от свободного края.',
 'partial-thickness':'Укажите поверхность выхода линии и сохранённую часть мениска. При сомнении опишите сигнал и контур без категоричного вывода о разрыве.',
 'root-avulsion':'Отрыв корня медиального мениска у тибиального прикрепления. Уточните, есть ли костный фрагмент и смещение.',
 'posterior-root-three-planes':'Разрыв заднего корня медиального мениска. Отдельно оцените экструзию и субхондральную кость.',
 extrusion:'Тело медиального мениска смещено за край плато на … мм. Измерьте на корональном срезе по краю плато без остеофитов.',
 'vertical-flap':'Лоскутный разрыв латерального мениска. Проследите фрагмент от тела к переднему рогу и уточните положение свободного края.',
 'horizontal-flap':'Разрыв тела медиального мениска со смещением нижнего лоскута в менискотибиальный карман.',
 'bucket-handle':'Продольный разрыв латерального мениска со смещением фрагмента в межмыщелковую вырезку по типу «ручки лейки».',
 'transverse-ligament':'У переднего рога прослеживается поперечная связка колена. Псевдощель у её прикрепления оцените на соседних срезах.',
 meniscofemoral:'Проследите менискобедренную связку до заднего рога латерального мениска. Уточните, продолжается ли линия в ткань мениска.',
 'flipped-posterior-horn':'Задний рог латерального мениска смещён кпереди. Сопоставьте его положение с объёмом ткани в заднем отделе.'
};
function addGuide(section,c){
 if(!reports[c.id])return;
 const feature=caseLinks[c.id]?.[1]??(c.id==='posterior-root-three-planes'?'root':null);
 if(feature && feature!=='signal'){
  const pic=make('img',null,'knee-diagram');
  pic.src='meniscus/'+feature+'.svg';pic.loading='lazy';
  pic.alt='Условная схема · '+feature;
  const topic=[...guideData.features,...guideData.roots,...guideData.mimics].find(t=>t.id===feature);
  const caption=make('p',topic?.legend.map((t,i)=>(i+1)+'. '+t).join(' '),'context266');
  section.querySelector('.frames266').after(pic,caption);
 }
 const box=make('div',null,'knee-report');
 box.append(make('strong','Пример формулировки и проверка'),make('p',reports[c.id]));
 const a=make('a','Норма · выбрать структуру и плоскость');
 a.href='knee-mri.html?map=1&structure='+({'horizontal-flap':1708,longitudinal:1710,'partial-thickness':1708,'posterior-root-three-planes':1710,'root-avulsion':1708,extrusion:1708,radial:1704,'transverse-ligament':1704,meniscofemoral:1705,'flipped-posterior-horn':1705}[c.id]||1703);
 box.append(a);
 section.querySelector('.signs266').after(box);
}

function showCase() {
 preview(selectedCase);
 for (const c of galleryCases) document.getElementById('case266-'+c.id).hidden = c.id !== selectedCase;
}
chooser.onchange = () => {
 selectedCase = chooser.value;
 showCase();
 const url = new URL(location.href);
 url.searchParams.set('meniscus266', selectedCase);
 url.hash = '';
 history.replaceState(history.state, '', url);
};
const rebuild=()=>frames=visible.flatMap(c=>c.frames.map(f=>({...f,case:c})));
for(const c of galleryCases){
 const section=make('article',null,'case266');section.id='case266-'+c.id;section.dataset.group266=c.group;if(c.source==='taneja2021')section.classList.add('case335');
 section.append(make('h3',c.title),make('p',c.context,'context266'));
 const grid=make('div',null,'frames266');
 for(const f of c.frames){const figure=make('figure'),button=make('button');figure.dataset.frameFile=f.file;button.type='button';button.className='image266';button.setAttribute('aria-label','Увеличить: '+c.title+' · '+f.label);const img=make('img');img.src=f.path||'meniscus266/'+f.file;img.alt=c.title+' · '+f.label;img.loading='lazy';button.append(img);button.onclick=()=>open(c.id,f.file,button);const caption=make('figcaption');caption.append(make('b',f.label),make('p',frameNotes[f.file]));figure.append(button,caption);applyFocus(figure,button,img,f.file);grid.append(figure);}
 const signs=make('div',null,'signs266');for(const [label,value]of [['Искать',c.sign],['Ловушка',c.trap]]){const p=make('p');p.append(make('b',label+': '),document.createTextNode(value));signs.append(p);}
 const source=make('small',c.credit||((c.source==='ssr'?'Nguyen et al., 2026 · SSR':'Bolog, Andreisek, 2016')+' · CC BY 4.0'),'credit266');
 const actions=make('div',null,'caseActions266');
 const route=caseLinks[c.id];
 for(const [label,report] of [['Схема и признаки',false],['Шаблон описания',true]]){
  if(!route||(report&&route[2]===null))continue;
  const b=make('button',label);b.type='button';b.onclick=()=>{
   const legacy=$('#legacy266');legacy.open=true;
   const tab=report?'report':route[0];$('[data-tab="'+tab+'"]').click();
   let target;
   if(report)target=$('#reportCards').children[route[2]];
   else{const feature=$('[data-feature="'+route[1]+'"]');feature.click();target=$('[data-title="'+tab+'"]');}
   target?.scrollIntoView({block:'start'});if(target){target.tabIndex=-1;target.focus({preventScroll:true});}
  };actions.append(b);
 }
 if(c.id==='zip-lateral') {const link=make('a','Норма и варианты ZIP →');link.href='#zipKnee';actions.append(link);}
 if(c.ramp335||c.id==='ramp'){
  const n={'ramp-type2':1,'ramp-type3a':2,'ramp-type3b':3,'ramp-type4a':4,'ramp-type4b':0,'ramp-type5':5}[c.id];
  const pair=make('a',n===undefined?'Норма и примеры RAMP →':'Сравнить с нормой →');
  pair.href='knee.html?attachment=0&example='+(n??0)+'#rampClassification335';
  actions.append(pair);
  const link=make('a','Ramp на 3D-модели →');link.href='knee-model.html?tear=ramp';actions.append(link);}
 section.append(grid,signs,actions,source);addGuide(section,c);gallery.append(section);
}
function openRamp() {
 rampReference.open = true;
 rampReference.scrollIntoView({block:'start'});
}
function filter() {
 visible = selectCases(galleryCases, state);
 if (!visible.some(c => c.id === selectedCase)) selectedCase = visible[0]?.id;
 chooser.replaceChildren(...visible.map(c => new Option(c.title, c.id)));
 chooser.value = selectedCase ?? '';
 chooser.disabled = !visible.length;
 for (const c of galleryCases) {
  const match = visible.find(item => item.id === c.id);
  const node = document.getElementById('case266-'+c.id);
  for (const fig of node.querySelectorAll('[data-frame-file]')) {
   fig.hidden = !match?.frames.some(frame => frame.file === fig.dataset.frameFile);
  }
 }
 for (const b of document.querySelectorAll('[data-filter266]')) {
  b.setAttribute('aria-pressed',String(b.dataset.filter266 === state.group));
 }
 showCase();
 rebuild();
 $('#count266').textContent = visible.length+' разборов · '+frames.length+' МР-кадров';
 $('#empty266').hidden = visible.length > 0;
}
for (const b of document.querySelectorAll('[data-filter266]')) {
 b.onclick = () => {
  state.group = b.dataset.filter266;
  if (state.group === 'ramp') openRamp();
  filter();
 };
}
$('#query266').addEventListener('input',e=>{state.query=e.target.value;filter();});
$('#sequence266').addEventListener('change',e=>{state.sequence=e.target.value;filter();});
$('#reset266').onclick=()=>{state.group='all';state.sequence='all';state.query='';$('#query266').value='';$('#sequence266').value='all';filter();};
function paint(){const f=frames[index];$('#zoomTitle266').textContent=f.case.title+' · '+f.label;$('#zoomImage266').src=f.path||'meniscus266/'+f.file;$('#zoomImage266').alt=f.case.title+' · '+f.label;$('#zoomText266').textContent=frameNotes[f.file]+' '+f.case.sign+' '+f.case.trap;$('#scale266').value=100;$('#zoomImage266').style.width='100%';$('#prev266').disabled=index===0;$('#next266').disabled=index===frames.length-1;$('#position266').textContent=(index+1)+' / '+frames.length;$('#zoom266 .zoomscroll266').scrollTo(0,0);}
function open(id,file,button){index=frames.findIndex(f=>f.case.id===id&&f.file===file);if(index<0)return;lastFocus=button;paint();$('#zoom266').showModal();$('#close266').focus();}
$('#close266').onclick=()=>$('#zoom266').close();$('#zoom266').addEventListener('close',()=>lastFocus?.focus());
$('#prev266').onclick=()=>{if(index>0){index--;paint();}};$('#next266').onclick=()=>{if(index<frames.length-1){index++;paint();}};
$('#scale266').oninput=e=>$('#zoomImage266').style.width=e.target.value+'%';
$('#zoom266').addEventListener('keydown',e=>{if(e.target.type==='range')return;if(e.key==='ArrowLeft'){$('#prev266').click();e.preventDefault();}if(e.key==='ArrowRight'){$('#next266').click();e.preventDefault();}});
for (const button of document.querySelectorAll('[data-ramp-zoom], [data-meniscus-zoom]')) {
 button.onclick = () => {
  const img = button.querySelector('img');
  lastFocus = button;
  $('#zoomTitle266').textContent = button.getAttribute('aria-label').replace('Увеличить ', '');
  $('#zoomImage266').src = img.src;
  $('#zoomImage266').alt = img.alt;
  $('#zoomText266').textContent = button.nextElementSibling.textContent;
  $('#scale266').value = 100;
  $('#zoomImage266').style.width = '100%';
  $('#prev266').disabled = $('#next266').disabled = true;
  $('#position266').textContent = '';
  $('#zoom266 .zoomscroll266').scrollTo(0,0);
  $('#zoom266').showModal();
  $('#close266').focus();
 };
}

const originals=$('#originals266');for(const c of galleryCases){const p=make('p'),a=make('a',c.title+' · оригинальный рисунок');a.href=c.originalPath||'meniscus266/'+c.original;p.append(a);originals.append(p);}
if (archivedRampCase || target === 'ramp') state.group = 'ramp';
filter();
if (location.hash === '#rampClassification335' || target === 'ramp' || target === 'ramp-15t') openRamp();
else if (location.hash === '#zipKnee') { zipReference.open = true; zipReference.scrollIntoView({block:'start'}); }
else if (target) document.getElementById('case266-'+target)?.scrollIntoView({block:'start'});
window.addEventListener('hashchange', () => {
 if (location.hash === '#rampClassification335') openRamp();
 else if (location.hash === '#zipKnee') { zipReference.open = true; zipReference.scrollIntoView({block:'start'}); }
 else {
  const linkedCase = location.hash.replace(/^#case266-/, '');
  if (galleryCases.some(c => c.id === linkedCase)) {
   state.group = 'all';
   selectedCase = linkedCase;
   filter();
   document.getElementById('case266-'+linkedCase)?.scrollIntoView({block:'start'});
  }
 }
});
document.documentElement.dataset.meniscus266='ready';
