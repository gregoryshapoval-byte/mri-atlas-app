"""Run with the prepared full asset directory and CHROMIUM_PATH."""
import runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
script=r"""async () => {
 const q=s=>document.querySelector(s), pattern=q('#condition306'), sel=q('#case306');
 const pick=(field,id)=>{field.value=id;field.dispatchEvent(new Event('change',{bubbles:true}))};
 const seen=new Set(), errors=[];
 let n=0,empty=0,miss=0,comparisons=0;
 for(const opt of Array.from(pattern.options)){
  if(opt.value==='all')continue;
  pick(pattern,opt.value);
  if(!sel.options.length){empty++;if(q('.brainBrief'))errors.push('stale');continue}
  for(const item of Array.from(sel.options)){
   if(seen.has(item.value))continue;
   seen.add(item.value);pick(sel,item.value);
   const frames=Array.from(document.querySelectorAll('#gallery306 .neuro-view-series button,#gbm-series button'));
   if(!frames.length)errors.push('no frames '+item.value);
   for(const btn of frames){
    btn.click();
    const img=q('.tumorShot figure img');
    if(!img||!q('.brainBrief')||!q('.brainBrief p').textContent)errors.push('missing '+item.value);
    else {try {await img.decode()} catch {errors.push('decode '+item.value)}}
    n++;
   }
   if(q('.brainBrief nav')?.childElementCount===3)comparisons++;
   if(![...document.querySelectorAll('.tumorCaseStudy h4')].some(x=>x.textContent.startsWith('Заключение')))miss++;
  }
 }
 return [seen.size,n,empty,miss,comparisons,errors]
}"""
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw);p=b.new_page(viewport=dict(width=320,height=640));issues=[]
 p.on('pageerror',lambda e:issues.append(str(e)[:120]))
 for f in sorted(h['ROOT'].glob('*.html')):
  if not any(w in f.read_text() for w in ['brain-case-viewer.js','chiari.js','neurofibromatosis.js','glioblastoma-viewer.js']):continue
  p.goto(url+f.name);p.wait_for_selector('.brainBrief',timeout=12000)
  a=p.evaluate(script);print(f.stem,a,flush=True)
  if a[-1]:issues.append(f.name)
 print('issues',issues)
 assert not issues
