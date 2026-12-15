"""Quick findings, saved tiles, nine search entry points, direct series, reporting and return. Run after prepare_runtime."""
import runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw);p=b.new_page();p.set_default_timeout(12000)
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.copied=t}})")
 p.goto(url+'region.html?area=brain')
 p.wait_for_selector('#brainStart .qGrid button')
 tiles=p.locator('#brainStart .qGrid > *')
 assert tiles.count()==12
 base=url+'region.html?area=brain'
 def save_settings():
  p.locator('#brainStart .qHead button').last.click()
 def close():
  p.locator('.qSheet [aria-label="Закрыть"]').click()
 def fresh():
  p.reload();p.wait_for_selector('#brainStart')
 def pick(text):
  p.locator('.qSheet').get_by_text(text,exact=True).first.click()
 for width,height in [(320,640),(393,820),(852,393)]:
  p.set_viewport_size(dict(width=width,height=height))
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  assert tiles.evaluate_all("ts=>ts.every(t=>t.clientHeight>=44&&t.scrollWidth<=t.clientWidth+1)")
  tiles.nth(2).click()
  assert p.locator('.qSheet .qPhoto img').count()==10
  assert p.locator('.qSheet').evaluate('d=>d.scrollWidth<=d.clientWidth+1')
  close()
 p.set_viewport_size(dict(width=360,height=800))
 for n in [6,9,12]:
  save_settings();pick(str(n));close();fresh();assert tiles.count()==n
 save_settings();p.locator('.qRow button[aria-label^="Ниже"]').first.click()
 close();fresh();assert 'DWI' in tiles.first.inner_text()
 tiles.first.scroll_into_view_if_needed()
 r=tiles.first.bounding_box();p.mouse.move(r['x']+15,r['y']+15);p.mouse.down();p.wait_for_timeout(680);p.mouse.up()
 pick('Перифокальный отёк');fresh();assert 'Отёк' in tiles.first.inner_text()
 tiles.nth(2).click();p.locator('.qSheet .qRow button').first.click();p.locator('.qSheet .qBody button').first.click()
 fresh();assert tiles.first.get_attribute('href')=='small-vessel.html?case306=cmb1'
 tiles.first.click();p.wait_for_selector('.brainBrief');assert p.input_value('#case306')=='cmb1'
 p.goto(base)
 p.locator('.qHead button').first.click();fresh()
 assert not tiles.first.is_visible()
 save_settings();pick('Вернуть стандартные 12 кнопок');fresh()
 assert tiles.first.is_visible() and 'Белое' in tiles.first.inner_text()
 pairs={}
 for i in range(12):
  tiles.nth(i).click()
  p.locator('.qPhoto img').evaluate_all('images=>Promise.all(images.map(i=>i.decode()))')
  pairs.update(p.locator('.qSheet .qRow a').evaluate_all('as=>as.map(a=>[a.href,a.querySelector("img").src])'))
  close()
 assert len(pairs)>=65
 tiles.nth(2).click()
 p.locator('.qSheet .qRow a').nth(2).click()
 p.wait_for_selector('.brainBrief')
 assert p.input_value('#case306')=='series-ccm4'
 p.goto(base)
 # Preserve the historical nine search destinations, including the exact series.
 links=[url+v for v in ['chiari.html?case306=chiari-1','csf-disorders.html?case306=aqueduct1','csf-disorders.html?case306=nph','vascular-malformations.html?case306=series-ccm2&panel306=2','stroke.html?case306=series-watershed&panel306=3','nvc310.html?case306=v-indentation','glioblastoma.html?case306=gbm-henriksen-fig10','small-vessel.html?case306=dwmh2','glioma-followup.html?case306=pseudo&panel306=2']]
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
