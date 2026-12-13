"""Navigator, separate dAVF viewer and manual comparison."""
import runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw);p=b.new_page(viewport=dict(width=393,height=820));p.set_default_timeout(20000)
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(url+'brain-oncology247.html');p.wait_for_selector('#field327-loc',state='attached')
 def choose(key,value):
  p.evaluate("""([k,v])=>{const s=document.querySelector('#field327-'+k);s.value=v;s.dispatchEvent(new Event('change'))}""",[key,value])
 p.evaluate("document.querySelector('#filters332').open=true")
 choose('loc','deep');choose('comp','extra');choose('enhance','ring')
 assert p.evaluate("document.querySelector('#filters332').open")
 choose('comp','intra')
 assert not p.evaluate("document.querySelector('#filters332').open")
 assert p.locator('#results327 .candidate').count()>0
 p.evaluate("document.querySelector('#filters332').open=true")
 choose('enhance','uniform')
 assert p.evaluate("document.querySelector('#filters332').open")
 p.reload();assert p.input_value('#field327-enhance')=='uniform'
 p.locator('#reset327').evaluate('b=>b.click()');assert not p.input_value('#field327-enhance')
 print('filters OK',flush=True)
 p.goto(url+'dural-av-fistula.html');p.wait_for_selector('.shuntBrief')
 p.check('#showDsa')
 for button in p.locator('#gallery .neuro-view-series button').all():
  button.evaluate('b=>b.click()');p.locator('#gallery figure img').first.evaluate('img=>img.decode()')
 for w,y in [(320,640),(393,820),(852,393)]:
  p.set_viewport_size(dict(width=w,height=y))
  print('davf',w,p.evaluate("()=>[document.documentElement.scrollWidth,document.querySelector('#gallery figure').offsetTop]"),flush=True)
 p.click('[data-branch="spine"]');assert not p.locator('.shuntBrief').count()
 p.click('[data-branch="brain"]');p.wait_for_selector('.shuntBrief')
 p.goto(url+'brain-cortical330.html')
 p.locator('.brainBrief button').first.click()
 assert p.locator('.deskPair figure').count()==2
 p.locator('.brainReading select').select_option(index=1)
 p.keyboard.press('Escape')
 p.goto(url+'brain-cysts.html?case306=epid-dwi')
 p.locator('.brainBrief nav button').last.click()
 assert 'всей серии' in p.inner_text('.brainReading')
 p.locator('.brainReading a').click();p.wait_for_selector('.brainBrief')
 assert p.input_value('#case306')=='stage7-epid' and 'panel306=2' in p.url
 print('issues',errors);assert not errors
