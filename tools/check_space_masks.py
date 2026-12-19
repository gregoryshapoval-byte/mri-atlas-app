"""Run against the prepared assets served over HTTP, passing their base URL."""
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(**({'executable_path':sys.argv[2]} if len(sys.argv)>2 else {}))
    page = browser.new_page(viewport={'width':360,'height':800})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: errors.append(r.url) if r.status>=400 else None)
    for sex, count, distinct in [('',102,69),('male',108,57),('female',114,63)]:
        page.goto(sys.argv[1].rstrip('/')+'/peritoneum-spaces.html'+('?pelvisOrigin='+sex if sex else ''))
        page.wait_for_selector('#current canvas')
        result = page.evaluate("""async ()=>{
          let hits=0
          const seen=new Set(), q=s=>document.querySelector('#current '+s)
          for(const level of document.querySelectorAll('#levelmap button')){
            level.click()
            for(const key of document.querySelectorAll('#current .keys button')){
              key.click()
              for(const btn of q('.mrbar').nextElementSibling.children){
                btn.click()
                const p=q('.mrfield polygon'), id=key.dataset.space
                for(let j=0;j<200&&p.style.display==='none';j++)await new Promise(r=>setTimeout(r,10))
                if(p.style.display==='none'||q('select').value!==id||!q('.mrscroll ~ a[href]')||p.points.length<3)throw Error(id)
                seen.add(id+btn.textContent)
                hits++
              }
            }
            const [mr,scheme,mask,zoom]=q('.mrbar').children
            mask.click()
            if(q('.mrfield svg').style.visibility!=='hidden')throw Error('mask')
            mask.click();zoom.click();zoom.click();scheme.click();mr.click()
            if(document.documentElement.scrollWidth>360)throw Error('overflow')
          }
          return [hits,seen.size]
        }""")
        print(sex or 'abdomen', result, flush=True)
        assert result==[count,distinct] and page.locator('.mask-link').count()==distinct//3
        page.locator('#showAll').click()
        page.wait_for_function("""()=>document.querySelectorAll('#allLevels canvas').length===6 &&
          [...document.querySelectorAll('#allLevels .mrfield polygon')].every(p=>p.style.display!=='none')""")
        page.locator('#showAll').click()
        if sex:
            page.select_option('#sex','female' if sex=='male' else 'male')
            page.wait_for_selector('#current .mrfield polygon')
    assert not errors, errors
    browser.close()
