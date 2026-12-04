import {cases as sourceCases} from './meniscus266-data.js';
import {frameNotes,caseLinks,selectCases} from './meniscus-revision.js';
// PD FS first; preserve all original cases, labels and stable identifiers.
const priority=f=>f.label.includes('PD FS')?0:1;
const cases=sourceCases.map(c=>({...c,frames:[...c.frames].sort((a,b)=>priority(a)-priority(b))})).sort((a,b)=>Math.min(...a.frames.map(priority))-Math.min(...b.frames.map(priority)));
const $=s=>document.querySelector(s),gallery=$('#gallery266');
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
let visible=cases,frames=[],index=0,lastFocus;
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

function showCase() {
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
 for(const f of c.frames){const figure=make('figure'),button=make('button');figure.dataset.frameFile=f.file;button.type='button';button.className='image266';button.setAttribute('aria-label','Увеличить: '+c.title+' · '+f.label);const img=make('img');img.src=f.path||'meniscus266/'+f.file;img.alt=c.title+' · '+f.label;img.loading='lazy';button.append(img);button.onclick=()=>open(c.id,f.file,button);const caption=make('figcaption');caption.append(make('b',f.label),make('p',frameNotes[f.file]));figure.append(button,caption);grid.append(figure);}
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
 if(c.ramp335||c.id==='ramp'){const link=make('a','Ramp на 3D-модели →');link.href='knee-model.html?tear=ramp';actions.append(link);}
 section.append(grid,signs,actions,source);gallery.append(section);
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
