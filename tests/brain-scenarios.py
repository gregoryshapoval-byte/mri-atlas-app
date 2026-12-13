"""Nine entry points, direct series, reporting and return. Run after prepare_runtime."""
import runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw);p=b.new_page();p.set_default_timeout(12000)
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.copied=t}})")
 p.goto(url+'region.html?area=brain')
 p.wait_for_selector('#brainStart a')
 links=p.locator('#brainStart a').evaluate_all('as=>as.map(a=>a.href)')
 assert len(links)==9
 for index,q in enumerate(['киари','расширение желудочков','НТГ','кавернома','ограничение диффузии','контакт и компрессия','глиобластома','очаги белого вещества','псевдопрогрессирование']):
  p.fill('#moduleSearch',q)
  assert links[index] in p.locator('.areaMatches a').evaluate_all('as=>as.map(a=>a.href)'),q
 p.fill('#moduleSearch','')
 for n,href in enumerate(links):
  p.goto(href);p.wait_for_selector('.brainBrief');p.wait_for_timeout(200)
  assert p.input_value('#case306')==p.evaluate("new URL(location.href).searchParams.get('case306')")
  for w,y in [(320,640),(393,820),(852,393)]:
   p.set_viewport_size(dict(width=w,height=y));p.wait_for_timeout(120)
   geo=p.evaluate("""()=>[document.documentElement.scrollWidth,...['.brainBrief','.tumorShot figure'].map(s=>Math.round(document.querySelector(s).getBoundingClientRect().top+scrollY))]""")
   print(n,w,geo,flush=True)
   if geo[0]>w+1 or geo[2]>=y-96 or geo[1]>=y:errors.append([n,w,geo])
   for i in [1,2]:
    p.locator('.brainBrief nav button').nth(i).evaluate('b=>b.click()')
    assert p.locator('.brainReading[open]').count()
    p.locator('.brainReading button').last.evaluate('b=>b.click()')
    assert p.evaluate("window.copied===document.querySelector('.brainReading textarea').value&&copied.includes('___')")
    p.keyboard.press('Escape')
   p.locator('.brainBrief nav button').first.evaluate('b=>b.click()')
   p.wait_for_selector('.deskBack')
   p.locator('.deskBack').first.evaluate('b=>b.click()')
   assert p.url==href
  if n==4:
   assert 'DWI' in p.inner_text('.tumorShot figcaption')
   p.locator('.neuro-view-series button').nth(3).evaluate("b=>b.click()")
   assert 'ADC' in p.inner_text('.tumorShot figcaption')
   p.locator('.tumorShortcuts a[href*="returnCase"]').first.click()
   p.wait_for_selector('a[href*="panel306"]')
   p.locator('a[href*="panel306"]').first.click();p.wait_for_selector('.brainBrief')
   assert 'ADC' in p.inner_text('.tumorShot figcaption')
 print('issues',errors);assert not errors
