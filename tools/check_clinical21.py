"""Re-run the stage 3 sample on a served runtime. ATLAS_URL and CHROMIUM are optional."""
import json,os
from pathlib import Path
from playwright.sync_api import sync_playwright
base=os.getenv('ATLAS_URL','http://127.0.0.1:8153/').rstrip('/')+'/'
data=json.loads((Path(__file__).resolve().parents[1]/'review/clinical-2.1.json').read_text(encoding='utf-8'))
cases=[t for a in data['areas'] for t in a['topics']]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 p=b.new_page(viewport=dict(width=360,height=780))
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(base+'index.html')
 p.evaluate("async()=>await (await import('./search252.js')).loadFullSearch()")
 groups=p.evaluate("""async()=>{
  const {regions}=await import('./anatomy-regions.js');
  const {regionalGuide}=await import('./regional-guide.js');
  const {media}=await import('./console-media.js');
  return regions.flatMap(({id})=>regionalGuide(id).groups.map(g=>({
   id,title:g.title,files:media[id+'/'+(g.key||(id==='pelvis'?g.title:''))].frames.map(f=>f.file)
  })))
 }""")
 rows=p.evaluate("""qs=>{
  const run=(i,q,sel)=>{i.value=q;i.dispatchEvent(new Event('input',{bubbles:true}));
    return [...document.querySelectorAll(sel)].slice(0,3).map(a=>a.getAttribute('href'))};
  const home=q=>run(document.querySelector('#areaSearch'),q,'#searchList252 a');
  const results=qs.map(home);home('');document.querySelector('#openGuide419').click();
  const panel=document.querySelector('#guide419 header input');
  return qs.map((q,i)=>[results[i],run(panel,q,'#guide419 a')])
 }""",[t['query'] for t in cases])
 print('Groups',len(groups),'frames',sum(len(g['files']) for g in groups))
 lost=[]
 for i,key in enumerate(['home','catalogue']):
  print(key,sum(bool(pair[i]) for pair in rows),'/',len(rows))
  for t,pair in zip(cases,rows,strict=True):
   old=[v[1] for v in t[key]][:1]
   if old!=pair[i][:1]:print(key,t['query'],old,'→',pair[i][:1])
   if old and not pair[i]:lost.append((key,t['query']))
 assert not errors and not lost,(errors,lost)
 b.close()
