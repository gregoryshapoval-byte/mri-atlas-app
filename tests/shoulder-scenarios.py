"""Navigation smoke tests against the prepared runtime."""
import runpy
from pathlib import Path
helpers=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with helpers['serve']() as url,helpers['sync_playwright']() as pw:
 b=helpers['launch'](pw)
 p=b.new_page(viewport=dict(width=393,height=820));p.set_default_timeout(6000);errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(url+'region.html?area=shoulder',wait_until='domcontentloaded')
 p.wait_for_selector('.shQuick .qGrid button')
 print(p.locator('#cards .brainRow[href]').count(),p.locator('.shQuick .qGrid button').count())
 for term,target in [('киста у вырезки','case=distal'),('хилл сакс','bone=hill'),('Bankart','bankart-conventional'),('банкарт','bankart-conventional')]:
  p.fill('#moduleSearch',term)
  assert target in p.locator('.areaMatches a').first.get_attribute('href')
 p.locator('.areaMatches a').first.click();p.wait_for_selector('.ls4-frame img');print(p.locator('.ls4-frame').bounding_box())
 assert 'lesion=bankart' in p.get_attribute('#ls4-model','href')
 assert 'structure=' in p.get_attribute('#ls4-normal','href')
 p.evaluate("()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.copied=t}})")
 p.click('.shBar button:nth-child(4)');p.locator('.shPanel button').first.click()
 assert p.evaluate('window.copied')==p.input_value('.shPanel textarea') and '[' in p.evaluate('window.copied')
 p.go_back(wait_until='domcontentloaded');p.wait_for_selector('.areaMatches a');assert p.input_value('#moduleSearch')=='банкарт'
 p.fill('#moduleSearch','');p.click('.shQuick .qGrid button:has-text("Нервы и кисты")');p.click('.qSheet a[href*="case=distal"]');p.wait_for_selector('.nerveWindow svg')
 print(p.url,p.locator('.nerveWindow svg').first.bounding_box())
 p.locator('.nerveWindow button',has_text='Без меток').first.click();p.locator('.nerveWindow button',has_text='Подписи').first.click();p.click('#viewer .controls button:nth-of-type(2)');p.wait_for_selector('.nerveWindow svg')
 src=p.get_attribute('#viewer .images img','src');p.click('.shBar button:nth-child(2)');assert 'надостн' in p.inner_text('.shPanel');p.click('.shBar button:first-child');assert p.get_attribute('#viewer .images img','src')==src
 p.click('.shBar button:nth-child(2)');p.click('.shPanel a');p.wait_for_selector('.nerveWindow svg')
 print(p.url);assert 'case=proximal' in p.url
 p.go_back(wait_until='domcontentloaded');p.wait_for_selector('.nerveWindow svg');assert p.get_attribute('#viewer .images img','src')==src
 p.goto(url+'shoulder-navigator.html',wait_until='domcontentloaded')
 p.wait_for_selector('#features select',state='attached')
 p.evaluate("""async()=>{const {groups}=await import('./shoulder-navigator-data.js');const items=groups.flatMap(g=>g[1]);window.mark=id=>{let s=document.querySelectorAll('#features select')[items.findIndex(i=>i[0]===id)];s.closest('details').open=true;s.value='present';s.dispatchEvent(new Event('change',{bubbles:true}))}; mark('infra')}""")
 print(p.locator('.msk-scopes button').all_text_contents(),p.inner_text('#results')[:65])
 p.locator('.msk-scopes button').filter(has_text='Манжета').first.click()
 assert 'Нет совпадений' in p.inner_text('#results')
 p.locator('#results button').first.click()
 p.locator('.msk-scopes button').filter(has_text='Нерв').first.click()
 p.locator('#results a[href*="case=distal"]').first.click();p.wait_for_selector('.nerveWindow svg')
 p.go_back(wait_until='domcontentloaded');p.wait_for_selector('#results a[href*="case=distal"]')
 assert 'подостной' in p.inner_text('.msk-active')
 p.reload(wait_until='domcontentloaded')
 p.wait_for_selector('#features select',state='attached')
 p.evaluate("""async()=>{const {groups}=await import('./shoulder-navigator-data.js');const items=groups.flatMap(g=>g[1]);for(const id of ['cyst','posterior']){
  const s=document.querySelectorAll('#features select')[items.findIndex(i=>i[0]===id)]
  s.value='present';s.dispatchEvent(new Event('change',{bubbles:true}))
 }}""")
 p.wait_for_selector('#features[data-atlas-folded]',state='attached')
 p.click('#consoleFilters button:first-child')
 p.wait_for_selector('#features')
 p.locator('.msk-scopes button').first.click()
 assert 'Частичное' in p.inner_text('#results') and 'Все выбранные' in p.inner_text('#results')
 p.click('#reset')
 assert not p.locator('.msk-active button').count()
 assert not errors,errors
 b.close()
