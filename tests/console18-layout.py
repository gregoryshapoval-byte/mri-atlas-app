"""Measure nine real first screens and ensure the old report targets remain usable."""
import os,runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
h['serve'].__wrapped__.__globals__['ROOT']=Path(os.environ.get('ATLAS_RUNTIME',h['ROOT'])).resolve()
errors=[]
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=360,height=800),has_touch=True)
 p.set_default_timeout(3700)
 p.on('pageerror',lambda e: errors.append(str(e)[:140]))
 for area in 'brain orbits wrist shoulder foot knee breast female-pelvis male-pelvis'.split():
  p.goto(url+'region.html?area='+area,wait_until='domcontentloaded')
  p.locator('.qGrid').wait_for()
  p.wait_for_timeout(120)
  for w,y in [(320,640),(360,800),(393,852),(852,393)]:
   p.set_viewport_size(dict(width=w,height=y))
   bottom,issues=p.evaluate("""()=>{
    const buttons=[...document.querySelectorAll('.menuHeader a,.menuMain > .areaShortcuts button,.consoleRoutes summary,.qGrid>*,.qHead button,.qAll,#breastSchool a,.kTop a,.fpDirect a')].filter(n=>n.offsetWidth);
    const bad=buttons.filter(n=>{const r=n.getBoundingClientRect();return r.height<44||r.left< -1||r.right>innerWidth+1||n.scrollWidth>n.clientWidth+1}).map(n=>n.textContent);
    return [document.querySelector('.qGrid').getBoundingClientRect().bottom,bad]
   }""")
   if issues:errors.append((area,w,issues))
   if w==360:
    print(area,round(bottom),flush=True)
    assert bottom<=y
  assert p.locator('header a[href="index.html"]').count()==1
  assert p.locator('.menuMain > .areaShortcuts button:visible').count()==2
  p.locator('.menuMain > .areaShortcuts button').nth(1).click()
  p.locator('.menuMain > .areaShortcuts button').last.click()
  p.locator('.consoleRoutes summary').filter(has_text='Описания').click()
  p.locator('.consoleRoutes button').click()
  p.locator('.f18[open] .fTop button').click()
  if area=='breast':assert p.locator('a[href="breast-mri.html#breastClock"]').count()==1
 for name,target in {'breast-mri':'report','rectal-cancer':'report','prostate-recurrence':'report','orads-mri':'report280','knee-sif':'reports325','cartilage':'reports326','prostate-cancer':None,'cervical-cancer':None,'virads':None,'endometrial-cancer':None}.items():
  p.goto(url+name+'.html',wait_until='domcontentloaded')
  p.locator('#atlasTasks').wait_for()
  p.wait_for_timeout(200)
  nav=p.locator('#atlasTasks')
  if not p.locator('#formLink18').count():
   print('no form on',name);continue
  assert nav.locator('#formLink18').count()==1,name
  assert nav.get_by_text('Шаблон',exact=False).count()==1,name
  for w in [320,360,393,852]:
   p.set_viewport_size(dict(width=w,height=760))
   bad=nav.evaluate("""n=>[...n.children].filter(b=>b.offsetHeight<44||b.scrollWidth>b.clientWidth+1||b.getBoundingClientRect().right>innerWidth+1).map(b=>b.textContent)""")
   if bad:errors.append((name,w,bad))
  nav.locator('#formLink18').click()
  d=p.locator('.f18[open]')
  if target:
   d.get_by_text('Все шаблоны раздела',exact=True).click()
   p.wait_for_timeout(260)
   if not p.locator('#'+target).is_visible():errors.append((name,target))
  else:d.locator('.fTop button').click()
  print(name,'checked',flush=True)
 b.close()
 assert not errors,errors[:10]
