import {appendPelvicDiagram} from './pelvic-case-diagrams.js';
import{layouts as added}from './rectal-post-layouts338.js';
import{layouts as previous}from './case-panel-layouts.js';
export function mountReviewed(c){
 const layout=added[c.file]||previous[c.file];if(!layout)throw Error('Missing reviewed layout '+c.file);
 const root=document.createElement('div');root.className='reviewedPanels338';
 function frame(p){const f=document.createElement('span');f.className='reviewFrame338';const[x,y,w,h]=p.box;f.style.aspectRatio=w+'/'+h;const im=document.createElement('img');im.src=c.file;im.alt=p.label;Object.assign(im.style,{position:'absolute',width:layout.width/w*100+'%',height:layout.height/h*100+'%',left:-x/w*100+'%',top:-y/h*100+'%',maxWidth:'none',maxHeight:'none',objectFit:'fill'});f.append(im);return f;}
 function open(p){const host=document.getElementById('zoomImage');host.replaceChildren(frame(p));host.style.width='100%';document.getElementById('scale').value='1';document.getElementById('zoomTitle').textContent=c.title+' · '+p.label;document.getElementById('zoom').showModal();}
 for(const p of layout.panels){const fig=document.createElement('figure'),button=document.createElement('button'),cap=document.createElement('figcaption');button.type='button';button.className='imageButton';button.setAttribute('aria-label','Увеличить: '+p.label);button.append(frame(p));button.onclick=()=>open(p);cap.textContent=p.label;fig.append(button,cap);root.append(fig);}
 const original=document.createElement('details'),summary=document.createElement('summary'),button=document.createElement('button');summary.textContent='Исходная композиция целиком';button.type='button';button.className='imageButton';const p={box:[0,0,layout.width,layout.height],label:'Исходная композиция; все методы и сроки'};button.append(frame(p));button.onclick=()=>open(p);original.append(summary,button);root.append(original);
 const old=document.querySelector('#case figure');const credit=old.querySelector('figcaption').cloneNode(true);root.append(credit);old.replaceWith(root);
 appendPelvicDiagram(root,'rectal',c.id);
}
