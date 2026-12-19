"""Follow every curated comparison to its real viewer and verify image identity."""
import os,runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
root=Path(os.environ.get('ATLAS_RUNTIME',h['ROOT'])).resolve()
h['serve'].__wrapped__.__globals__['ROOT']=root
errors=[]
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=393,height=852),has_touch=True)
 p.set_default_timeout(5500)
 p.on('pageerror',lambda e: errors.append((p.url,str(e)[:120])))
 count=0
 for area in 'brain orbits wrist shoulder foot knee breast female-pelvis male-pelvis'.split():
  p.goto(url+'region.html?area='+area,wait_until='domcontentloaded')
  p.locator('.qGrid').wait_for()
  pairs=p.evaluate("""()=>{
    const rows=[];
    for(let i=0;i<13;i++){
      document.querySelector('.qAll').click();
      document.querySelectorAll('.qSheet .qChoices button')[i].click();
      const buttons=Array.from(document.querySelectorAll('.qSheet[open] .qCompareButton'));
      for(let j=0;j<buttons.length;j++){
       document.querySelectorAll('.qSheet[open] .qCompareButton')[j].click();
       for(const row of document.querySelectorAll('.qCompare18 .qRow'))
         rows.push([row.querySelector('a').href,row.querySelector('img').src]);
       document.querySelector('.qSheet[open] .qBack').click();
      }
      document.querySelector('dialog.qSheet').close()
    }
    return rows;
  }""")
  for target,photo in pairs:
   # Reset case state even when two anchors share a page.
   p.goto('about:blank')
   p.goto(target,wait_until='domcontentloaded')
   try:
    p.wait_for_function("""photo=>Array.from(document.images).some(im=>im.src===photo&&im.naturalWidth&&im.getClientRects().length)||Array.from(document.querySelectorAll("svg image")).some(im=>new URL(im.href.baseVal,document.baseURI).href===photo&&im.getClientRects().length&&performance.getEntriesByName(photo).some(r=>r.decodedBodySize>0))""",arg=photo,timeout=2300)
   except Exception:
    visible=p.evaluate("""()=>Array.from(document.images).filter(im=>im.getClientRects().length).slice(0,6).map(im=>im.src.split('/').pop())""")
    errors.append((target,photo,visible))
    print('mismatch',target,photo,visible,flush=True)
   count+=1
  print(area,len(pairs),flush=True)
 b.close()
 assert count==176,count
 assert not errors,errors[:5]
