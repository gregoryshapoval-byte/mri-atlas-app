"""User journeys and filter regression. Uses prepared runtime assets."""
import runpy
from pathlib import Path
helpers=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with helpers['serve']() as url,helpers['sync_playwright']() as pw:
 b=helpers['launch'](pw)
 p=b.new_page(viewport=dict(width=393,height=820));p.set_default_timeout(6500)
 errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(url+'region.html?area=wrist',wait_until='domcontentloaded')
 for term,target in [('TFCC','tfcc-normal.html#disc'),('фовеа','clinical.html#fovea'),('центральный дефект','clinical.html#central'),('локтевая боль','navigator.html#ulnar')]:
  p.fill('#moduleSearch',term);assert target in p.locator('.areaMatches a').first.get_attribute('href')
 p.locator('.areaMatches a').first.click();p.wait_for_selector('#nav-list article')
 assert p.input_value('#nav-location')=='Локтевая сторона'
 p.get_by_role('link',name='Диск',exact=True).click()
 p.wait_for_selector('.tfcc-frame')
 def frame():return p.locator('.tfcc-frame:visible image').first.get_attribute('href')
 before=frame()
 p.locator('.tfcc-gallery-bar button').nth(1).click()
 print('frames',before,frame(),p.inner_text('.tfcc-gallery-bar'))
 assert before!=frame()
 src=frame()
 p.click('.wBar button:nth-child(2)')
 assert p.locator('.wPanel img').count()==2
 assert p.evaluate('''async()=>{for(const i of document.querySelectorAll('.wPanel img'))await i.decode();return true}''')
 print('compare',p.locator('.wPanel a').all_text_contents()[:4])
 p.locator('.wPanel a').first.click()
 p.wait_for_selector('.wBar[data-case=fovea]')
 p.select_option('.tfcc-gallery select','1.5')
 assert '1,5 Т' in p.inner_text('.tfcc-method-note')
 p.click('.tfcc-gallery-bar button:nth-of-type(2)')
 p.evaluate("()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.copied=t}})")
 p.click('.wBar button:nth-child(4)')
 p.locator('.wPanel button').first.click()
 assert p.evaluate('window.copied')==p.input_value('.wPanel textarea')
 assert '[' in p.evaluate('window.copied')
 p.go_back(wait_until='domcontentloaded');p.wait_for_selector('.wBar[data-case=central]')
 assert frame()==src
 p.go_back(wait_until='domcontentloaded');p.wait_for_selector('#nav-list article')
 assert p.input_value('#nav-location')=='Локтевая сторона'
 print('restored',src)
 p.fill('#nav-search','zzzzzzz')
 p.locator('#nav-list button').first.click()
 assert not p.input_value('#nav-location')
 p.evaluate("""async()=>{
  const {wristFields}=await import('./msk-navigator-console.js')
  const s=document.querySelectorAll('.navigator-observation select')
  window.mark=id=>{const f=s[wristFields.findIndex(x=>x.id===id)];f.value='present';f.dispatchEvent(new Event('change',{bubbles:true}))}
  mark('tfcc-central');mark('tfcc-thin');mark('tfcc-foveal')
 }""")
 p.wait_for_selector('[data-atlas-folded]',state='attached')
 p.click('#consoleFilters button:first-child')
 assert p.locator('.msk-active button').count()==3
 p.click('#nav-reset')
 p.evaluate("""async()=>{
  const {features,entries}=await import('./wrist-navigator-index.js')
  for(const name of features){
   const f=document.querySelector('#nav-feature');f.value=name;f.dispatchEvent(new Event('change',{bubbles:true}))
   for(const a of document.querySelectorAll('.nav-result')){
    const id=decodeURIComponent(a.id.slice(6))
    if(!entries.find(x=>x.id===id)?.features.includes(name))throw Error(name+' '+id)
   }
  }
 }""")
 p.goto(url+'wrist-tfcc-normal.html#disc',wait_until='domcontentloaded');p.wait_for_selector('.wBar')
 p.click('#markers');p.click('#markers')
 p.click('#next');p.wait_for_selector('.wBar[data-case=styloid]')
 p.click('.wLinks a');p.wait_for_selector('#viewers svg, #viewers img, #viewers canvas')
 print('anatomy',p.url)
 assert not errors,errors
 b.close()
