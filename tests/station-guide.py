import runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as base,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 for organ in ['breast','prostate']:
  p=b.new_page(viewport=dict(width=393,height=852))
  p.set_default_timeout(6000)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(base+organ+'-station.html')
  assert p.locator('.guideKeys button').count()==(4 if organ=='breast' else 6)
  print(p.locator('.guideKeys button').all_inner_texts())
  for w,h in [(320,640),(393,852),(852,393)]:
   p.set_viewport_size(dict(width=w,height=h))
   for i in [0,1,2,3]:
    tab=p.locator('.clinicalMenu button').nth(i)
    tab.click()
    panel=p.locator('#clinicalBody')
    assert panel.is_visible()
    if i<2:
     assert panel.locator('summary').count()==4
     for d in panel.locator('summary').all():
      d.click()
      assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
     if i==0:
      panel.locator('button').last.click()
      assert p.inner_text('.guideKeys [aria-pressed=true]')==('PEI' if organ=='breast' else 'EI')
      continue
    elif i==2:assert panel.locator('li').count()==3
    else:
     panel.locator('summary').click()
     assert panel.locator('li:visible').count()==6
    tab.click()
   for btn in p.locator('.guideKeys button').all():
    btn.click()
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
    k=btn.inner_text()
    if k in ('PEI','EI'):
     p.click('#mapGuide figure button')
     assert 'лидирует А' in p.inner_text('#mapGuide figcaption')
     p.click('#mapGuide figure button')
     assert 'перевешивает' in p.inner_text('#mapGuide figcaption')
    if k=='Без карты':continue
    p.click('.guideAnswer a')
    if organ=='breast':
     p.wait_for_selector('#gePanes')
     assert k in p.inner_text('#gePanes'),p.inner_text('#gePanes')
     assert p.locator('#gePanes svg').count()==1
     p.click('#geMapView')
     assert p.locator('#gePanes svg').count()==4
     p.click('.geTitle a')
    else:
     p.wait_for_selector('#mapNames')
     assert p.inner_text('#mapNames [aria-pressed=true]')==k
     p.click('nav a[href="#cases"]')
  assert not errors,errors
  print(organ,'ok')
