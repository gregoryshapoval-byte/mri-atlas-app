"""Integration with the prepared runtime and the native dialog stack."""
import runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=360,height=800),has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.set_default_timeout(5000)
 for width in [320,393,852]:
  p.set_viewport_size(dict(width=width,height=390 if width==852 else 820))
  p.goto(url+'region.html?area=female-pelvis')
  p.locator('.qGrid button').filter(has_text='Шейка матки').click()
  d=p.locator('.qSheet[open]')
  assert d.locator('.qTool').first.get_attribute('href').endswith('#ccGuide')
  d.locator('.atlasCiteBtn').filter(has_text='2018').first.click()
  popup=p.locator('.atlasCitation[open]')
  assert 'Международная федерация гинекологии и акушерства' in popup.inner_text()
  assert popup.locator('a').first.get_attribute('href').startswith('https://pubmed.ncbi.nlm.nih.gov/')
  assert popup.evaluate('d=>d.scrollWidth<=d.clientWidth')
  popup.locator('button').click()
  assert d.is_visible() and d.evaluate('d=>d.scrollWidth<=d.clientWidth')
  d.locator('.qTopics button').filter(has_text='Как различить').first.click()
  d.locator('.qRow a').first.click()
  p.wait_for_load_state()
  p.go_back()
  assert d.locator('.qHead strong').inner_text()=='Как различить?'
  d.locator('[aria-label="Закрыть"]').click()
  p.locator('.qAll').click()
  assert d.locator('.qChoices button').count()==13
  d.locator('.qChoices button').last.click()
  d.locator('.qBack').click()
  assert d.locator('.qChoices').is_visible()
  p.goto(url+'region.html?area=shoulder')
  p.locator('.qGrid button').first.click()
  direct=d.locator('.qFast a').filter(has_text='Расслоение')
  target=direct.get_attribute('href')
  direct.click()
  p.wait_for_load_state()
  assert p.url.endswith(target)
  p.go_back()
  assert direct.is_visible()
 assert not errors,errors
 b.close()
