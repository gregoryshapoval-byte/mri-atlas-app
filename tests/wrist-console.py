"""Run after preparing the runtime, with Playwright and Chromium."""
import json,os,runpy
from pathlib import Path
helpers=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with helpers['serve']() as url,helpers['sync_playwright']() as pw:
 b=helpers['launch'](pw)
 p=b.new_page(viewport=dict(width=393,height=820))
 p.set_default_timeout(9000)
 errors=[];rows=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
 for route in ['clinical','tfcc-normal','druj','interosseous','instability','tendon-atlas','nerve-atlas','bone-atlas','cartilage-atlas','arthritis-atlas','mass-atlas']:
  p.goto(url+'wrist-'+route+'.html',wait_until='domcontentloaded')
  p.wait_for_selector('.wBar')
  for w,h in [(393,820),(320,640),(852,393)]:
   p.set_viewport_size(dict(width=w,height=h))
   checks=p.evaluate("""async route=>{
    const {entries}=await import('./wrist-navigator-index.js');
    const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
    const clinical=route==='clinical',anatomy=route==='tfcc-normal';
    const cases=clinical?(await import('./wrist-navigation-data.js')).groups.flatMap(g=>g[2]):all('#topic option').map(x=>({id:x.value}));
    const out=[];
    for(const c of cases){
     const bad=[],check=(v,t)=>{if(!v)bad.push(t)};
     const row=entries.find(x=>x.id==='wrist-'+route+'.html#'+c.id);
     history.replaceState(null,'','#'+c.id);window.dispatchEvent(new Event('hashchange'));
     await new Promise(resolve=>requestAnimationFrame(resolve));
     check($('.wBar').dataset.case===c.id,'id');
     check(all('.wBrief p').length===3&&!/undefined/.test($('.wBrief').textContent),'brief');
     const im=()=>clinical?all('.tfcc-frame').find(x=>x.getBoundingClientRect().width):$('#reference')||$('#mri')||$('#viewer');
     const filter=$('.tfcc-gallery select');
     if(filter){filter.value='all';filter.onchange()}
     scrollTo(0,0);
     const y=Math.round(im()?.getBoundingClientRect().top??-1);
     check(y>=0&&y<innerHeight-60,'position');
     check(document.documentElement.scrollWidth<=innerWidth+2,'overflow');
     for(const i of [1,2,3,0]){
      all('.wBar button')[i].click();
      if(!i)continue;
      const panel=$('.wPanel');
      check(panel.offsetHeight>0&&panel.getBoundingClientRect().top<innerHeight,'jump');
      check(!/undefined/.test(panel.innerText)&&panel.querySelector('p')?.innerText.length>4,'text'+i);
      if(i===1)check(panel.querySelector('a'),'peer');
      if(i>1&&!anatomy)check(panel.querySelector('textarea').value.includes('['),'blank');
     }
     let sources=[];
     if(innerWidth===393){
      const frames=clinical?all('.tfcc-frame').length:row.frames.length;
      for(let i=0;i<frames;i++){
       if(i)(clinical?$('.tfcc-gallery-bar button:nth-of-type(2)'):$('#next')).click();
       const src=(clinical?im().querySelector('image'):$('#image')).getAttribute('href');
       sources.push(src);
       const image=new Image();image.src=src;
       try{await image.decode()}catch{bad.push('decode'+i)}
       check(image.naturalWidth,'size');
      }
      if(row)check(JSON.stringify(sources.slice().sort())===JSON.stringify(row.frames.map(f=>f.src).sort()),'index');
     }
     out.push({id:c.id,y,bad,sources});
    }
    return out;
   }""",route)
   bad=[(r['id'],r['bad']) for r in checks if r['bad']]
   low=[r for r in checks if r['y']<0 or r['y']>h-65]
   print(route,w,len(checks),sum(len(r['sources']) for r in checks),'errors',bad[:4],'low',len(low),max(r['y'] for r in checks))
   rows.extend(dict(r,route=route,width=w) for r in checks)
 print('Browser errors',errors[:4])
 if os.getenv('W_LOG'):Path(os.environ['W_LOG']).write_text(json.dumps(rows,ensure_ascii=False))
 assert not errors and all(not row['bad'] for row in rows)
 b.close()
