import {galleryControls} from './viewer-state22.js';
import {galleryImage} from './gallery-images421.js';
import {panels} from './morton265-data.js';
const $=s=>document.querySelector(s),gallery=$('#gallery');let active='all',visible=panels,index=0,lastFocus;
const groups=[['mn','Неврома · T1 → T2 → контраст'],['bursa','Бурсит · те же контрасты'],['landmarks','Уровень среза и связка DTML']];
for(const [id,title] of groups){const section=document.createElement('section');section.dataset.caseGroup=id;const h=document.createElement('h2');h.className='caseTitle';h.textContent=title;section.append(h);const grid=document.createElement('div');grid.className='frames';for(const p of panels.filter(x=>x.group===id)){const f=document.createElement('figure');f.id=p.id;const b=document.createElement('button');b.className='imageButton';b.type='button';b.setAttribute('aria-label','Увеличить: '+p.title);const img=document.createElement('img');galleryImage(img,'morton265/'+p.file);img.alt=p.title+'. '+p.sign;b.append(img);b.onclick=()=>open(p.id,b);const cap=document.createElement('figcaption');for(const [tag,text] of [['small',p.title],['strong',p.sign],['p',p.caption]]){const n=document.createElement(tag);n.textContent=text;cap.append(n);}f.append(b,cap);grid.append(f);}section.append(grid);gallery.append(section);}
function filter(group){active=group;visible=panels.filter(p=>group==='all'||p.group===group);for(const s of gallery.children)s.hidden=group!=='all'&&s.dataset.caseGroup!==group;for(const b of document.querySelectorAll('[data-group]'))b.setAttribute('aria-pressed',String(b.dataset.group===group));}
for(const b of document.querySelectorAll('[data-group]'))b.onclick=()=>filter(b.dataset.group);
const magnify=galleryControls($('.zoomScroll'),$('#scale'));
function paint(paging=false){const p=visible[index];$('#zoomTitle').textContent=p.title;const img=document.createElement('img');img.id='zoomImage';img.alt=p.sign;img.src='morton265/'+p.file;
 $('#zoomImage').replaceWith(img);magnify(p.id,img,img,undefined,paging);$('#zoomCaption').textContent=p.sign+'. '+p.caption;$('#zoom').scrollTop=0;$('#previous').disabled=index===0;$('#next').disabled=index===visible.length-1;}
function open(id,button){index=visible.findIndex(p=>p.id===id);if(index<0)return;lastFocus=button;$('#zoom').showModal();paint();$('#closeZoom').focus();}
$('#closeZoom').onclick=()=>$('#zoom').close();$('#zoom').addEventListener('close',()=>lastFocus?.focus({preventScroll:true}));$('#previous').onclick=()=>{if(index>0){index--;paint(true);}};$('#next').onclick=()=>{if(index<visible.length-1){index++;paint(true);}};
$('#zoom').addEventListener('keydown',e=>{if(e.target.type==='range')return;if(e.key==='ArrowLeft')$('#previous').click();if(e.key==='ArrowRight')$('#next').click();});
$('#report').addEventListener('toggle',async()=>{
 const example=$('#mortonExample');
 if(!$('#report').open||example.childElementCount)return;
 const {pageExamples,displayExamples}=await import('./report-forms18.js');
 displayExamples(example,pageExamples('morton-neuroma'));
});
const p=new URLSearchParams(location.search),caseId=p.get('case252');if(caseId&&panels.some(x=>x.id===caseId)){filter('all');document.getElementById(caseId).scrollIntoView({block:'center'});}if(location.hash==='#compare')$('#compare').scrollIntoView();
