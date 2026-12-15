"""Known disease, observed mass, compartments and exact return from anatomy."""
import runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 for w,y in [(393,820),(320,640),(852,393)]:
  p=b.new_page(viewport=dict(width=w,height=y));p.set_default_timeout(12000)
  errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
  menu=url+'region.html?area=orbits'
  p.goto(menu);p.wait_for_selector('#orbitStart')
  assert p.locator('#orbitStart .qGrid button').count()==12
  assert p.locator('#cards a[href^="orbits-optic.html"]').count()==0
  p.locator('#orbitStart .qGrid button').first.click();p.locator('.qSheet a[href*="topic=optic-neuritis"]').first.click();p.wait_for_selector('#orbitBar')
  assert 'optic-neuritis' in p.url and 'frame=2' in p.url
  print(w,'neuritis',p.locator('#viewer').bounding_box())
  if not p.locator('#orbitCompare').is_visible():p.locator('button.review13:visible').first.click()
  p.locator('#orbitCompare').click()
  assert 'perineuritis' in p.locator('#orbitDetail a').first.get_attribute('href')
  p.locator('#orbitBar button').nth(2).click()
  p.evaluate("Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>window.testCopy=text}})")
  p.locator('#orbitDetail').get_by_text('Копировать шаблон',exact=True).click()
  assert p.evaluate('window.testCopy')==p.input_value('#orbitDetail textarea')
  assert 'frame=2' in p.url
  p.locator('#orbitBar button').first.click();p.locator('#next').click()
  p.locator('#normalLink').click()
  p.locator('a[href*="optic-neuritis"][href*="frame=3"]').first.click()
  p.wait_for_selector('#orbitBar');assert 'frame=3' in p.url
  p.goto(menu);p.wait_for_selector('#orbitStart')
  p.fill('#moduleSearch','zzzzzz')
  assert not p.locator('.areaMatches a').count()
  p.fill('#moduleSearch','невринома')
  p.locator('.areaMatches a[href*="topic=schwannoma"]').first.click()
  p.locator('#orbitBar button').last.click()
  assert p.input_value('#orbitDetail textarea')
  p.goto(menu)
  for term,part in [('неврит','optic-neuritis'),('периневрит','perineuritis'),('миозит','myositis'),('лимфома','lymphoma'),('абсцесс','abscess'),('ретробульбарное образование','pattern=cone')]:
   p.fill('#moduleSearch',term);dest=p.locator('.areaMatches a').first.get_attribute('href')
   assert part in dest,(term,dest)
  p.locator('.areaMatches a').first.click();p.wait_for_selector('#coneGuide')
  assert p.locator('#coneGuide image').count()==2
  assert p.evaluate('document.body.scrollWidth<=innerWidth+1')
  p.locator('#result button').first.click();assert 'компартмент' in p.locator('#result textarea').input_value()
  p.locator('#coneGuide a').first.click();p.wait_for_selector('#orbitBrief');assert 'topic=cvm' in p.url
  p.locator('header a[href*="pattern=cone"]').click();p.wait_for_selector('#coneGuide')
  p.locator('#coneGuide a').last.click();p.wait_for_selector('#orbitBrief');assert 'topic=pleomorphic' in p.url
  p.locator('header a[href*="pattern=cone"]').click();p.wait_for_selector('#coneGuide')
  p.get_by_text('Сбросить условия',exact=True).click();assert not p.input_value('#compartment')
  p.locator('.navigator-mode button').last.click()
  assert p.locator('.navigator-catalog details a').count()==97
  p.goto(url+'orbits-anatomy.html');p.fill('#orbitSearch','конус')
  p.wait_for_selector('#orbitGroups a[href*="orbit=5823"]')
  print(w,'OK',errors);assert not errors;p.close()
