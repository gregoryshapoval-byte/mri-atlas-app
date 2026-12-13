"""Run on the prepared runtime using the same browser fixtures as console-v12."""
import runpy,os,json
from pathlib import Path
helpers=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
routes={
 'prostate-cancer':'#real338 select','prostate-recurrence':'#real338 select','prostate-adt':'#real338 select',
 'virads':'.u9pick','male-urethra':'.u9pick','rectal-cancer':'#caseSelect','rectal-post-treatment':'#caseSelect',
 'perianal-cases':'#caseSelect','pilonidal-sinus':'#caseSelect270','testis-benign':'#real305 select',
 'presacral-masses':'#presacralCaseSelect','testis-benign#stage10Topics':'#stage10Topics select',
 'presacral-masses#stage10PresacralTopics':'#stage10PresacralTopics select'}
with helpers['serve']() as url,helpers['sync_playwright']() as pw:
 b=helpers['launch'](pw)
 p=b.new_page(viewport=dict(width=393,height=820));p.set_default_timeout(7000)
 errors=[];rows=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
 for route,selector in routes.items():
  path,_,anchor=route.partition('#')
  dest=anchor or ('cases' if 'rectal' in path or 'perianal' in path else '')
  p.goto(url+path+'.html?pelvisOrigin=male'+('#'+dest if dest else ''),wait_until='domcontentloaded')
  p.wait_for_selector(selector,state='attached')
  for w,h in [(393,820),(320,640),(852,393)]:
   p.set_viewport_size(dict(width=w,height=h))
   checks=p.evaluate("""async ([route,sel])=>{
    const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
    const out=[],buttons=all('#real338 [data-group]');
    for(const group of buttons.length?buttons:[null]){
     if(group)group.click();
     for(const id of [...$(sel).options].map(o=>o.value)){
      const choice=$(sel);choice.value=id;choice.dispatchEvent(new Event('change',{bubbles:true}));
      const root=all('.pcStrip').find(x=>x.offsetHeight&&x.dataset.case===id);
      if(!root){out.push({id,bad:['missing']});continue}
      const bad=[],check=(v,t)=>{if(!v)bad.push(t)};
      root.scrollIntoView({block:'start'});const body=root.querySelector('.pcBody');
      check(body.querySelectorAll('p').length===3&&!/undefined|\\[object Object\\]/.test(root.innerText),'brief');
      const pic=root.parentElement.querySelector('.primary4-viewport,.u9stage,.u9scheme,.rectal6-stage,.post7-gallery,.fistula8-viewer,.p10-viewer');
      const y=pic?Math.round(pic.getBoundingClientRect().top-root.getBoundingClientRect().top):null;
      const frame=pic?.querySelector('img')?.getAttribute('src');
      if(innerWidth===393&&frame){const im=new Image();im.src=frame;try{await im.decode()}catch{bad.push('image')}}
      for(const i of [1,2,3,0]){
       root.querySelectorAll('.pcBar button')[i].click();
       check(root.scrollWidth<=root.clientWidth+2,'overflow'+i);
       if(i)check(body.offsetHeight&&body.getBoundingClientRect().top<innerHeight&&!/undefined|\\[object Object\\]/.test(body.innerText),'jump'+i);
       if(i>1)check(body.querySelector('textarea').value.includes('[')&&body.querySelector('p')?.innerText.length>4,'text'+i);
      }
      check(frame===pic?.querySelector('img')?.getAttribute('src'),'return');
      out.push({id,kind:root.dataset.kind,bad,y,frame});
     }
    }
    return out;
   }""",[route,selector])
   bad=[(r['id'],r['bad']) for r in checks if r['bad']]
   print(route,w,len(checks),bad[:3],max((r.get('y') or 0 for r in checks),default=0),errors[:1])
   rows.extend(dict(r,route=route,width=w) for r in checks)
 if os.getenv('P_LOG'):Path(os.environ['P_LOG']).write_text(json.dumps(rows,ensure_ascii=False))
 assert not errors and all(not row['bad'] for row in rows)
 b.close()
