if(typeof window!=='undefined'&&window===window.top&&!/\/(?:region|index|knee|knee-navigator)\.html$/.test(location.pathname))
 import('./related-entry23.js').then(m=>m.installRelated());
import {tools,essentials} from './bone-tools.js';
import {regions} from './anatomy-regions.js';

// Clip only at the boundaries between published panels. Full view fits the entire selected panel.
export function marrowViewer(host, crop, img, fit, src, error) {
  let frame, full=false, zoom=1, dx=0, dy=0, width=0, height=0;
  const key=()=> 'marrow-pose:'+location.pathname+':'+host.id+':'+img.src+':'+frame[1];
  window.addEventListener('pagehide',()=>{
    if(frame)try{sessionStorage.setItem(key(),JSON.stringify({zoom,dx,dy,full}))}catch{}
  });
  function paint() {
    if (!frame || !img.naturalWidth) return;
    const [left,right,top=0,bottom=img.naturalHeight] = frame[6] || [0,img.naturalWidth];
    const w=right-left, h=bottom-top;
    const scale=Math.min(host.clientWidth/w,host.clientHeight/h)*(full ? 1 : zoom);
    width=w*scale;
    height=h*scale;
    const offset=(length,size,focus,delta) => length<=size ? (size-length)/2
      : Math.max(size-length,Math.min(0,size/2-length*focus+delta));
    const x=offset(width,host.clientWidth,frame[2],dx);
    const y=offset(height,host.clientHeight,frame[3],dy);
    Object.assign(crop.style,{width:width+'px',height:height+'px',left:x+'px',top:y+'px'});
    Object.assign(img.style,{left:-left*scale+'px',top:-top*scale+'px',
      width:img.naturalWidth*scale+'px',height:img.naturalHeight*scale+'px'});
    host.classList.toggle('zoom',!full && (width>host.clientWidth+1 || height>host.clientHeight+1));
    fit.textContent=full?'Прицельно':'Весь кадр';
  }
  function reset() { dx=dy=0; zoom=frame[4]; paint(); }
  fit.onclick=()=>{full=!full;reset();};
  img.onload=paint;
  img.onerror=()=>{ error.hidden=false; };
  new ResizeObserver(paint).observe(host);
  let start;
  host.onpointerdown=e=>{
    if (!e.isPrimary || full) return;
    host.setPointerCapture(e.pointerId);
    start=[e.clientX-dx,e.clientY-dy];
  };
  host.onpointermove=e=>{
    if(!start || !host.hasPointerCapture(e.pointerId))return;
    dx=e.clientX-start[0];dy=e.clientY-start[1];paint();
  };
  host.onlostpointercapture=()=>{start=null;};
  return {
    load(group,f) {
      frame=f;full=false;
      img.alt=group.title+' · '+frame[1];
      img.src=src(group,f[0]);
      reset();
      try{
        const pose=JSON.parse(sessionStorage.getItem(key()));
        if(pose&&[pose.zoom,pose.dx,pose.dy].every(Number.isFinite)){
          ({zoom,dx,dy,full}=pose);paint();
        }
      }catch{}
    },
    change(factor) {
      zoom=Math.max(1,Math.min(5,(full?1:zoom)*factor));
      full=zoom===1;dx=dy=0;paint();
    }
  };
}

export function mountMarrow({groups,sources,src,schematic,topicId='topic'}) {
  const $ = id => document.getElementById(id);
  const origin = new URLSearchParams(location.search).get('from');
  const region = regions.find(r => r.id === origin && r.items.some(i=>i.url.startsWith('bone-marrow.html')));
  if (region) {
    $('origin').href = 'region.html?area='+region.id;
    $('origin').textContent = '‹ '+region.name;
  }

  const main=marrowViewer($('screen'),$('crop'),$('scan'),$('fit'),src,$('error'));
  const pair=marrowViewer($('second'),$('crop2'),$('scan2'),$('fit2'),src,$('error'));
  $('minus').onclick=()=>main.change(1/1.3);
  $('plus').onclick=()=>main.change(1.3);

  const page=location.pathname.split('/').pop().slice(5,-5);
  const remember=topicId==='topic' && !['ssr','protocol'].includes(page) ? tools(page) : null;
  const updateTop=essentials($(topicId));
  let group;
  function showPair() {
    const f=group.frames[$('other').selectedIndex];
    pair.load(group,f);$('note2').textContent=f[1]+' · '+f[0].split('-')[0].toUpperCase()+'. '+f[5];
  }
  // A comparison can contain panels from different published figures.
  const original=$('original');
  function syncOriginal(frame) {
    if (!original) return;
    const url=group.composite ? (group.original || src(group,frame[0])) : '';
    if (url===original.dataset.figure && group.id===original.dataset.topic) return;
    original.dataset.topic=group.id;
    original.open=false;
    original.hidden=!url;
    original.dataset.figure=url;
    const image=original.querySelector('img');
    image.removeAttribute('src');
    original.ontoggle=()=>{ if(original.open && url) image.src=url; };
  }
  function draw() {
    const i=$('frame').selectedIndex, f=group.frames[i];
    $('error').hidden=true;
    main.load(group,f);
    syncOriginal(f);
    $('series').textContent=(i+1)+' / '+group.frames.length+' · '+group.series+' · рис. '+f[0].split('-')[0].toUpperCase();
    $('note').textContent=f[5];
    schematic(group.id,i,$);
    $('other').selectedIndex=group.pairs?.[i] ?? (i===0?1:0);
    if(!$('pair').hidden)showPair();
    const url = new URL(location.href);
    url.hash=group.id+'/'+f[0];
    history.replaceState(history.state,'',url);
  }
  function selectGroup(start) {
    group=groups[$(topicId).selectedIndex];
    remember?.(group.id);
    updateTop(group);
    for(const id of ['frame','other']) {
      $(id).replaceChildren(...group.frames.map(f=>new Option(f[1],f[0])));
    }
    if(group.frames.some(f=>f[0]===start))$('frame').value=start;
    for(const key of ['pattern','pitfall','description','conclusion','legend','context','limit'])$(key).textContent=group[key];
    const [authors,doi,license,version='4.0']=sources[group.source];
    const paper=document.createElement('a'), rights=document.createElement('a');
    paper.textContent=authors;paper.href='https://doi.org/'+doi;
    rights.href='https://creativecommons.org/licenses/'+license+'/'+version+'/';
    rights.textContent='CC '+license.toUpperCase()+' '+version;
    $('credit').replaceChildren(paper,' · ',rights);
    draw();
  }
  $('compare').onclick=()=>{
    $('pair').hidden=!$('pair').hidden;
    $('compare').setAttribute('aria-pressed',String(!$('pair').hidden));
    if(!$('pair').hidden)showPair();
  };
  $('other').onchange=showPair;
  $('frame').onchange=draw;
  for(const [id,delta] of [['prev',-1],['next',1]])$(id).onclick=()=>{
    const n=group.frames.length;
    $('frame').selectedIndex=($('frame').selectedIndex+delta+n)%n;
    draw();
  };
  $(topicId).replaceChildren(...groups.map(g=>new Option(g.title,g.id)));
  $(topicId).onchange=()=>selectGroup();
  const [initial,frame]=location.hash.slice(1).split('/');
  if(groups.some(g=>g.id===initial))$(topicId).value=initial;
  selectGroup(frame);
  window.addEventListener('hashchange',()=>{
    const [id,panel]=location.hash.slice(1).split('/');
    if(!groups.some(g=>g.id===id))return;
    $(topicId).value=id;
    $(topicId).dispatchEvent(new Event('change'));
    if(panel&&group.frames.some(f=>f[0]===panel)){$('frame').value=panel;draw()}
    window.scrollTo(0,0);
  });
}
