"""After preparing the APK runtime. Uses the same local server as console-v12."""
import runpy,os,json
from pathlib import Path
helpers=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
routes={
 'cuff':'cuff-stage3-data','biceps-tendon':'biceps-stage6-data',
 'shoulder-labrum':'labrum267-data','shoulder-stage7':'shoulder-stage7-data',
 'shoulder-stage8':'shoulder-stage8-data','shoulder-stage9':'shoulder-stage9-data',
 'shoulder-instability':'shoulder-instability-stage5'}
with helpers['serve']() as url, helpers['sync_playwright']() as pw:
 b=helpers['launch'](pw)
 p=b.new_page(viewport=dict(width=393,height=820))
 p.set_default_timeout(10000)
 errors=[];rows=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
 for route,data in routes.items():
  p.goto(url+route+'.html',wait_until='domcontentloaded')
  p.wait_for_selector('.shBar')
  for w,h in [(393,820),(320,640),(852,393)]:
   p.set_viewport_size(dict(width=w,height=h))
   checks=p.evaluate("""async ([route,data])=>{
    const {cases}=await import('./'+data+'.js');
    const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
    const out=[],cuff=route==='cuff',bone=route==='shoulder-instability',labrum=route==='shoulder-labrum';
    const img=()=>$('.ls4-frame img,#cs3-image,#viewer .images img,.inst5-images img');
    const sizes=()=>[document.documentElement.scrollWidth,...all('.shBar,.shBrief,.shPanel').filter(e=>e.offsetWidth).map(e=>innerWidth+e.scrollWidth-e.clientWidth)];
    let prev=null;
    for(const c of cases){
     const bad=[],check=(v,t)=>{if(!v)bad.push(t)};
     if(labrum){
      $('#ls4-mode').value='all';$('#ls4-group').value='all';$('#ls4-mode').onchange();
      $('#ls4-case').value=c.id;$('#ls4-case').onchange();
     }else if(bone)all('.inst5-nav button')[cases.indexOf(c)].click();
     else{
      if(prev!==c.group){
       const g=all(cuff?'#cs3-groups button':'#groups button');
       const match=all(cuff?'#cs3-cases button':'#choices button').some(b=>b.textContent===c.title);
       if(cuff)g[['supra','infra','subscap','teres','layers','measure','muscle'].indexOf(c.group)].click();else if(!match)for(const button of g){
        button.click();
        if(all(cuff?'#cs3-cases button':'#choices button').some(b=>b.textContent===c.title))break;
       }
       prev=c.group;
      }
      const option=all(cuff?'#cs3-cases button':'#choices button').find(b=>b.textContent===c.title);
      if(!option){out.push({id:c.id,bad:['choice']});continue}
      option.click();
     }
     check($('.shBar').dataset.case===c.id,'id');
     check(all('.shBrief p').length===3&&!/undefined/.test($('.shBrief').textContent),'brief');
     check(!$('.shPick').open,'selection');
     scrollTo(0,0);
     if(c.group==='nerve')for(let i=0;i<60&&!$('.nerveWindow svg');i++)await new Promise(r=>setTimeout(r,25));
     const pic=c.group==='nerve'?$('.nerveWindow svg'):img();
     const y=pic?Math.round(pic.getBoundingClientRect().top):null;
     check(!c.frames.length||y!==null&&y<innerHeight-80,'position');
     check(sizes().every(x=>x<=innerWidth+2),'overflow');
     for(const i of [1,2,3,0]){
      all('.shBar button')[i].click();
      if(!i)continue;
      const panel=$('.shPanel');
      check(panel.offsetHeight>0&&panel.getBoundingClientRect().top<innerHeight,'jump');
      check(sizes().every(x=>x<=innerWidth+2),'overflow'+i);
      if(i===1)check(panel.querySelector('a'),'peer');
      if(i>1){
       const example=panel.querySelector('p')?.textContent;
       check(example&&example.length>5&&!/undefined/.test(example),'report');
       check(panel.querySelector('textarea').value.includes('['),'blank');
      }
     }
     if(innerWidth===393){
      for(const [i,f] of c.frames.entries()){
       if(i){
        const next=cuff?$('#cs3-next'):labrum?$('.ls4-buttons button:nth-of-type(2)'):bone?all('.inst5-viewer button').find(b=>b.innerText==='›'):all('#viewer .controls button').find(b=>b.innerText==='→');
        if(!next){bad.push('next');break}
        next.click();
       }
       const im=img();
       const expected=new URL(labrum?'labrum267/'+f.file:f.src,location.href).href;
       if(im?.src!==expected){bad.push('frame'+i);break}
       try{await im.decode()}catch{bad.push('decode'+i)}
       check(im.naturalWidth&&im.clientWidth,'size');
      }
     }
     out.push({id:c.id,y,bad,frames:c.frames.length,nerve:c.group==='nerve'});
    }
    return out;
   }""",[route,data])
   bad=[(r['id'],r['bad']) for r in checks if r['bad']]
   low=[(r['id'],r.get('y')) for r in checks if r.get('frames') and (r.get('y') or 0)>h-80]
   print(route,w,len(checks),sum(r.get('frames',0) for r in checks),'errors',bad[:4],'low',len(low),low[:3])
   rows.extend(dict(r,route=route,width=w) for r in checks)
 print('Browser errors',errors[:4])
 if os.getenv('SH_LOG'):Path(os.environ['SH_LOG']).write_text(json.dumps(rows,ensure_ascii=False))
 assert not errors and all(not row['bad'] for row in rows)
 b.close()
