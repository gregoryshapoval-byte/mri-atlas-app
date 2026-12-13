"""Exercise the eight native viewers at phone and landscape widths."""
import runpy
from pathlib import Path
from PIL import Image
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw);p=b.new_page();p.set_default_timeout(12000);errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(url+'region.html?area=orbits')
 mods,profiles=p.evaluate("""async()=>[Object.entries((await import('./orbit-navigator-materials.js')).modules).map(([k,v])=>[k,v.topics]),(await import('./orbits-anatomy-profiles.js')).orbitProfiles]""")
 sizes={}
 def check(src):
  if src not in sizes:
   with Image.open(h['ROOT']/src) as im:im.load();sizes[src]=list(im.size)
  return sizes[src]
 for profile in profiles:
  for plane,entry in profile['planes'].items():check(entry['src'])
 print('normal',len(profiles),sum(len(t['planes']) for t in profiles),len(sizes))
 sizes.clear()
 for name,cases in mods:
  for c in cases:
   for f in c['frames']:
    assert check(f['src'])==f['size']
    for k in ['focus','panel']:
     x,y,w,yh=f[k]
     assert min(w,yh)>0 and min(x,y)>=0 and x+w<=1.00001 and y+yh<=1.00001,(name,c['id'],k,f[k])
  p.goto(url+name);p.wait_for_selector('#orbitBar')
  for w,y in [(393,820),(320,640),(852,393)]:
   p.set_viewport_size(dict(width=w,height=y))
   result=p.evaluate("""async cases=>{
    const el=s=>document.getElementById(s),sel=el('topic'),bar=el('orbitBar'),bad=[],low=[];
    for(const c of cases){
     sel.value=c.id;sel.dispatchEvent(new Event('change'));
     window.scrollTo(0,0);
     if(!el('orbitBrief').textContent.includes('Ловушка')||el('report').textContent!==c.report||el('conclusion').textContent!==c.conclusion)bad.push(c.id+' text');
     if(document.body.scrollWidth>innerWidth+1)bad.push(c.id+' overflow');
     if(!c.frames.length!==el('media').hidden)bad.push(c.id+' missing');
     if(c.frames.length&&el('viewer').getBoundingClientRect().top>innerHeight-100)low.push(c.id);
     for(const [j,f] of c.frames.entries()){
      if(j)el('next').click();
      if(el('image').getAttribute('href')!==f.src||!el('normalLink').getAttribute('href'))bad.push(c.id+' file');
      const v=el('viewer').getAttribute('viewBox');el('full').click();el('full').click();
      if(v!==el('viewer').getAttribute('viewBox'))bad.push(c.id+' view')
     }
     const frame=location.href;
     for(let i of [1,2,3]){
      bar.children[i].click();
      const d=el('orbitDetail');
      if(d.hidden||!d.textContent.includes([null,c.diff,c.report,c.conclusion][i]))bad.push(c.id+' detail '+i);
      if(i===1&&!d.querySelector('a'))bad.push(c.id+' peer');
      if(i>1&&!d.querySelector('textarea').value)bad.push(c.id+' draft');
      bar.children[0].click();
     }
     if(frame!==location.href)bad.push(c.id+' changed')
    }
    return [bad,low]
   }""",cases)
   print(name,w,len(cases),result)
   if result[0] or result[1]:errors.append((name,w,result))
 print('files',len(sizes),'errors',errors[:6]);assert not errors
