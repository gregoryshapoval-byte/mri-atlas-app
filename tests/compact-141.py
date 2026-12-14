"""Measure actual text within the A/B control at mobile widths."""
from pathlib import Path
import runpy
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as base,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page()
 p.goto(base+'liver-lesions.html',wait_until='domcontentloaded')
 ref=p.locator('atlas-ab:visible .ref:visible').first
 ref.wait_for(timeout=8000)
 for w in [320,393,852]:
  p.set_viewport_size(dict(width=w,height=393 if w==852 else 740))
  stats=ref.evaluate("""async el=>{
   const {gallery}=await import('./comparison-frames.js'),{pairCaption}=await import('./diagnostic-pairs.js');
   const original=el.textContent,items=Object.values(gallery).flatMap(Object.values),bad=[];
   let max=0;
   for(const [title] of items){
    el.textContent='А/Б · '+pairCaption(title);
    max=Math.max(max,el.offsetHeight);
    if(el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1||el.offsetHeight>90)bad.push(title);
   }
   el.textContent=original;
   return [items.length,max,bad]
  }""")
  print(w,stats)
  assert stats[0]>=221 and not stats[2]
 ref.click()
 assert ref.get_attribute('title')[6:] in p.locator('atlas-pair .name').inner_text()
 b.close()
