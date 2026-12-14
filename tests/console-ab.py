"""Cross-page frame switching with independent viewports on prepared runtime assets."""
import runpy,sys,os
from pathlib import Path
from console_routes import routes
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
extra=['knee-navigator#case=meniscus-ramp','wrist-nerve-atlas','biceps-elbow','orads-mri','prostate-adt','prostate-comparisons','morton-neuroma','breast-birads','dural-av-fistula','knee-tissues','knee-nerves','knee-arthritis','knee-bursae','acl-postop','shoulder-hill-sachs','foot-stress','pelvis-stress','shoulder-arthritis','patellofemoral']
with h['serve']() as url,h['sync_playwright']() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport=dict(width=393,height=820));p.set_default_timeout(10000);p.set_default_navigation_timeout(35000)
 errors=[]
 p.on('pageerror',lambda e: errors.append((path,str(e)[:100])))
 rows=sys.argv[1:] or routes+extra
 for i,path in enumerate(rows):
  try:
   page,_,anchor=path.partition('#')
   p.goto(url+page+'.html#'+anchor,wait_until='domcontentloaded')
   row=p.locator('atlas-ab:visible').first
   row.wait_for()
   p.wait_for_timeout(120)
   def click(text):
    p.locator('atlas-pair').get_by_role('button',name=text,exact=True).click()
   def check():
    im=p.locator('atlas-pair img:visible')
    im.wait_for()
    im.evaluate('(n)=>n.decode()')
    assert im.evaluate('''n=>{
     const r=n.getBoundingClientRect(),box=n.parentElement.getBoundingClientRect();
     return getComputedStyle(n).transform!=='none'&&r.width>40&&
       r.left<=box.left+2&&r.right>=box.right-2&&r.top<=box.top+2&&r.bottom>=box.bottom-2;
    }''')
    return im.get_attribute('src')
   if not i:
    row.get_by_text('На весь экран').click()
    start=check()
    click('Закрыть')
    row.get_by_text('Запомнить А').click()
   row.get_by_text('Выбрать Б').click()
   second=check()
   click('+')
   click('А')
   assert check()==start
   assert p.locator('atlas-pair .scale button').nth(1).inner_text()=='100%'
   click('Б')
   assert check()==second
   click('140%')
   click('Закрыть')
   assert not p.locator('atlas-pair dialog:visible').count()
   print(path,'OK',flush=True)
  except Exception as e:
   errors.append((path,str(e)[:150]));print(errors[-1],flush=True)
 row.get_by_role('button',name='Сбросить пару').click()
 assert not p.evaluate("sessionStorage.getItem('atlas-pair-v1')")
 b.close()
 print(len(rows),errors)
 assert not errors
