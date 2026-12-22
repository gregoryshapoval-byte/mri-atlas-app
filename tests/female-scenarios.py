"""Direct routes, clinical pairs, frame persistence and navigator return."""
from pathlib import Path
import runpy
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 for width,height in [(393,820),(320,640),(852,393)]:
  p=b.new_page(viewport=dict(width=width,height=height));p.set_default_timeout(9000)
  errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
  menu=url+'region.html?area=female-pelvis'
  p.goto(menu)
  tiles=p.locator('.pelvicStart .qGrid button')
  tiles.first.wait_for()
  assert tiles.count()==12
  paths=[]
  for slot,target in [(1,'caseAdeno=diffuse'),(0,'caseMyoma=typical'),(4,'ovcase=endo'),(9,'endocase=esur-rectum'),(3,'ucase281=cc-6'),(11,'postCase=cuff-recurrence')]:
   tiles.nth(slot).click()
   paths.append(p.locator(f'.qSheet a[href*="{target}&"]').first.evaluate('a=>a.href'))
   p.locator('.qSheet [aria-label="Закрыть"]').click()
  for term,part in [('узел миометрия','caseMyoma=typical'),('аденомиома','adenomyoma'),('высокий сигнал на T1','ovcase=endo'),('изменение параметрия','cc-6'),('рак шейки матки','cc-6'),('киста скина','skene'),('пролапс','floorCase'),('вульва','bartholin'),('рецидив в культе','cuff-recurrence')]:
   p.fill('#moduleSearch',term);u=p.locator('.areaMatches a').first.get_attribute('href')
   assert part in u,(term,u)
  print(width,'search')
  for path,id in zip(paths+ [url+'adenomyosis.html?caseAdeno=adenomyoma',url+'female-pelvis-clinical.html?vagcase=skene#cysts'],['adeno-diffuse','myoma-typical','ov-endo','endo-esur-rectum','stage-cc-6','post-cuff-recurrence','adeno-adenomyoma','vag-skene']):
   p.goto(path);panel=p.locator('[data-fc="'+id+'"]');panel.wait_for();p.wait_for_timeout(200)
   top,y,visible=p.evaluate("""id=>{const el=document.querySelector('[data-fc="'+id+'"]'),r=el.getBoundingClientRect(),im=el.nextElementSibling.querySelector('img'),t=im?.getBoundingClientRect();return [Math.round(r.top),Math.round(t?.top),el.contains(document.elementFromPoint(r.left+18,r.top+12))]}""",id)
   print(width,id,top,y,visible)
   if not visible or y>=height:errors.append((id,top,y,visible))
   src=panel.evaluate("e=>e.nextElementSibling.querySelector('img').src")
   if id=='vag-skene':
    p.locator('#vDiff').click()
    assert 'Дивертикул' in p.locator('#vCompare').inner_text()
    p.locator('#vDiff').click()
    p.locator('#formLink18').click()
    assert 'Скина' in p.locator('dialog.f18[open] [data-section=conclusion]').inner_text()
    assert not p.locator('textarea').count()
    p.locator('dialog.f18[open] .fTop button').click()
    assert panel.evaluate("e=>e.nextElementSibling.querySelector('img').src")==src
    continue
   for i in [0,1,2]:
    panel.locator('nav button').nth(i+1).click()
    if not i:panel.locator('a').first.wait_for()
    else:assert panel.locator('textarea').input_value()
    panel.locator('button').first.click()
   assert panel.evaluate("e=>e.nextElementSibling.querySelector('img').src")==src
  p.goto(url+'female-pelvis-navigator.html')
  p.locator('[data-filter="myometrium"]').evaluate('e=>e.click()')
  p.fill('#query','аденомиоз');p.wait_for_selector('#results article')
  p.locator('#results article a').filter(has_text='Открыть случай').first.click()
  p.wait_for_selector("#returnNavigator14",state="attached")
  p.wait_for_selector("button.intro14")
  if p.locator("#returnNavigator14[data-intro14]").count():p.locator("button.intro14").first.click()
  p.locator('#returnNavigator14').click();p.wait_for_selector('#results article')
  assert p.input_value('#query')==''
  assert p.locator('[data-filter="myometrium"]').get_attribute('aria-pressed')=='true'
  p.locator('#reset').click()
  p.fill('#query','')
  for token in ['adnexal','ovary','t2']:
   p.locator('[data-filter="'+token+'"]').evaluate('e=>e.click()')
  p.wait_for_selector('#filters[data-atlas-folded]',state='attached')
  p.locator('#consoleFilters button').first.click()
  p.fill('#query','zzzzzz');p.locator('#results button').first.click()
  assert p.locator('#results article').count()
  print(width,'errors',errors);p.close()
  assert not errors
