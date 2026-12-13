"""Run with Playwright against the prepared runtime."""
import runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw);p=b.new_page();errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(url+'region.html?area=female-pelvis')
 cases=p.evaluate("""async()=>{const {cases,leadingFrame}=await import('./female-pelvis-navigator-data.js');return cases.map(c=>({id:c.id,url:c.dest(leadingFrame(c)),n:c.frames.length}))}""")
 for pref in ['adeno-','myoma-','ov-','endo-','stage-cc','stage-ec','cc-','ec-','post-','vag-','floor-','anomaly-','fist-']:
  rows=[r for r in cases if r['id'].startswith(pref)]
  p.goto(url+rows[0]['url']);p.wait_for_timeout(180)
  print(pref,p.evaluate("""()=>[...document.querySelectorAll('nav,header,div')].filter(e=>e.offsetHeight&&getComputedStyle(e).position==='sticky').map(e=>[e.id,e.className,e.offsetHeight])"""))
  for w,y in [(393,820),(320,640),(852,393)]:
   p.set_viewport_size(dict(width=w,height=y))
   result=p.evaluate("""async rows=>{
   const fail=[],bad=[],base=rows[0].id.split('-')[0]+'-';
   const sel=[...document.querySelectorAll('select')].find(s=>rows.every(r=>[...s.options].some(o=>base+o.value===r.id)));
   if(!sel)return ['no selector'];
   for(const r of rows){
    sel.value=r.id.slice(base.length);sel.dispatchEvent(new Event('change',{bubbles:true}));
    const box=document.querySelector('[data-fc="'+r.id+'"]');
    if(!box?.offsetWidth){fail.push(r.id);continue}
    const buttons=box.querySelectorAll('nav button');
    for(let i of [1,2,0]){
     buttons[i].click();
     if(i===0){await import('./female-pelvis-navigator-data.js');await new Promise(resolve=>setTimeout(resolve,1));if(!box.querySelector('a'))bad.push(r.id+' peer')}
     else if(!box.querySelector('textarea')?.value)bad.push(r.id+' report');
     buttons[i].click()
    }
    if(!box.textContent.includes('Ловушка')||box.scrollWidth>box.clientWidth+2||box.getBoundingClientRect().right>innerWidth+2)bad.push(r.id+' width');
    if(!r.n&&!box.textContent.includes('Нет отдельного'))bad.push(r.id+' missing')
   }
   return [rows.length,fail,bad]}""",rows)
   print(w,result)
   if(len(result)!=3 or result[1] or result[2]):errors.append((pref,w,result))
 print('errors',errors[:10]);assert not errors
