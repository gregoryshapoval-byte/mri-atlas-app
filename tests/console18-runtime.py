"""Full prepared assets. Can also run on an extracted unsigned APK."""
import os,runpy,json
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
root=Path(os.environ.get('ATLAS_RUNTIME',h['ROOT'])).resolve()
h['serve'].__wrapped__.__globals__['ROOT']=root
areas='brain orbits wrist shoulder foot knee breast female-pelvis male-pelvis'.split()
errors=[]
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=360,height=800),has_touch=True,permissions=['clipboard-write','clipboard-read'])
 p.on('pageerror',lambda e: errors.append((p.url,str(e)[:160])))
 p.set_default_timeout(5000)
 comparisons=photos=0
 for area in areas:
  home=url+'region.html?area='+area
  p.goto(home,wait_until='domcontentloaded')
  p.locator('.qGrid').wait_for()
  d=p.locator('.qSheet[open]')
  n=0
  before=photos
  for i in range(13):
   p.locator('.qAll').click()
   d.locator('.qChoices button').nth(i).click()
   compare=d.locator('.qCompareButton')
   labels=compare.all_text_contents()
   assert len(set(labels))==len(labels) and set(labels)<={'Норма / Патология','С чем перепутать?'},(area,i,labels)
   if labels:n+=1
   for mode in labels:
    d.get_by_text(mode,exact=True).click()
    items=d.locator('.qCompare18 .qRow')
    size=items.count()
    assert 2<=size<=3,(area,i,size)
    assert len(set(items.locator('a').evaluate_all('aa=>aa.map(a=>a.href)')))==size
    for j in range(size):
     img=items.nth(j).locator('.qPhoto img')
     assert img.evaluate('async n=>{await n.decode();return n.naturalWidth>0}'),(area,i,j)
     items.nth(j).locator('button[aria-pressed]').click()
     assert d.locator('.qZoom18 img').get_attribute('src')==img.get_attribute('src')
     photos+=1
    assert d.evaluate('el=>el.scrollWidth<=el.clientWidth+1'),(area,i)
    if n==1 and mode==labels[0]:
     link=items.first.locator('a')
     dest=link.evaluate('a=>a.href')
     link.click()
     p.wait_for_url(dest,wait_until='domcontentloaded')
     p.wait_for_timeout(350)
     p.go_back(wait_until='domcontentloaded')
     d.locator('.qCompare18 .qLast').wait_for()
    d.locator('.qBack').click()
   d.locator('[aria-label="Закрыть"]').first.click()
  print(area,n,flush=True)
  expected={'brain':14,'orbits':21,'wrist':25,'shoulder':23,'foot':20,'knee':17,'breast':15,'female-pelvis':23,'male-pelvis':18}
  assert photos-before==expected[area],(area,n,photos-before)
  comparisons+=n
 print(comparisons,'groups',photos,'previews',flush=True)
 b.close()
 assert not errors,errors[:6]
