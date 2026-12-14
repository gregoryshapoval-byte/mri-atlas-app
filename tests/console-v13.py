"""Smoke test of primary case layouts using the prepared assets."""
from pathlib import Path
import runpy
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
from console_routes import routes
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=393,height=820));p.set_default_timeout(10000)
 errors=[]
 p.on('pageerror',lambda e: errors.append((path,str(e)[:100])))
 for path in routes:
  try:
   p.goto(url+path+'.html',wait_until='domcontentloaded')
   p.wait_for_selector('.review13',state='visible',timeout=3000)
   intro=p.locator('button.intro14:visible')
   if intro.count():
    intro.click()
    assert not p.locator('[data-intro14]').count()
    intro.click()
    assert p.locator('[data-intro14]').count()
   for w,y in [(393,820),(320,700),(852,393)]:
    p.set_viewport_size(dict(width=w,height=y))
    results=p.evaluate("""()=>{const bars=[...document.querySelectorAll('button.review13')].filter(n=>n.offsetWidth);
      const issues=[];
      for(const b of bars){
       if(b.getAttribute('aria-expanded')!=='false'||b.offsetWidth>innerWidth+2||b.offsetHeight<44)issues.push('button');
       const count=()=>document.querySelectorAll('[data-compact13]').length;
       const n=count();b.click();
       if(count()>=n||b.getAttribute('aria-expanded')!=='true')issues.push('expand');
       b.click();if(count()!==n)issues.push('collapse');
      }
      return [bars.length,issues,document.documentElement.scrollWidth-innerWidth];
    }""")
    if results[1] or not results[0] or results[2]>2:errors.append((path,w,results))
   print(path,results[0])
  except Exception as e:errors.append((path,str(e)[:85]))
 b.close()
 print('Checked',len(routes),'pages. Errors',errors)
 assert not errors
