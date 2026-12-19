"""Offline regression for comparison and reporting in all regional menus."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import os
root=Path(os.getenv('ROOT',Path(__file__).resolve().parents[1]/'build/runtime-assets'))
overlay=Path(os.getenv('OVERLAY',root))
def serve(route):
    name=urlparse(route.request.url).path.lstrip('/')
    if not name:
        route.fulfill(content_type='text/html',body="""<meta charset=utf-8><main></main>
        <script type=module>
        import {mountGuide} from './guide-panel419.js';
        import {regions} from './anatomy-regions.js';
        window.areas=regions.map(r=>r.id);
        mountGuide(document.querySelector('main'),location.search.slice(1));
        </script>""")
        return
    for base in (overlay,root):
        path=(base/name).resolve()
        if base.resolve() in path.parents and path.is_file():
            route.fulfill(path=path)
            return
    route.fulfill(status=404,body='')
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=b.new_page(viewport=dict(width=320,height=720))
    p.route('**/*',serve)
    p.set_default_timeout(60000)
    p.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.copied=t}})")
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    base='http://atlas.test/?'
    p.goto(base+'brain')
    counts=[0,0]
    for area in p.evaluate('areas'):
        p.goto(base+area)
        p.click('.guidePair419 button:last-child')
        p.wait_for_selector('.regionalWork')
        n=p.evaluate(r"""async()=>{
         let total=0;
         for(const wrap of document.querySelectorAll('.regionalWork')){
          const photo=wrap.querySelector('[data-mode=photos]'),report=wrap.querySelector('[data-mode=report]');
          photo.click();
          for(let i=0;i<100&&!wrap.querySelector('img');i++)await new Promise(r=>setTimeout(r,20));
          const buttons=wrap.querySelectorAll('.row419:first-child button');
          if(buttons.length<2)throw Error('Missing frames');
          for(const btn of buttons){
           btn.click();
           const img=wrap.querySelector('img');await img.decode();
           await new Promise(r=>requestAnimationFrame(r));
           if(!img.naturalWidth||!img.clientWidth)throw Error(img.src);
           const view=wrap.querySelector('.viewport419'),film=wrap.querySelector('.film419');
           const entry=wrap.querySelector('[data-frame]');
           const focus=wrap.querySelector('[data-scale="0"]'),whole=wrap.querySelector('[data-scale="1"]');
           const bounds=()=>[view.clientWidth,view.clientHeight,view.offsetTop].join('/');
           const initial=bounds();
           const center=()=>[view.scrollLeft,view.scrollTop,film.offsetWidth,film.offsetHeight].join('/');
           const prior=center();
           if(!whole||whole.textContent!=='Весь кадр')throw Error('Missing whole image');
           if(focus&&entry.dataset.zoom!=='0')throw Error('Missing initial focus');
           whole.click();
           if(view.scrollHeight>view.clientHeight+1||view.scrollWidth>view.clientWidth+1)throw Error('Full frame clipped '+img.src);
           if(focus)focus.click();
           if(prior!==center()||bounds()!==initial)throw Error('Unstable field of view '+img.src+' '+prior+' → '+center()+' '+initial+' → '+bounds());
           total++;
          }
          report.click();
          const fields=wrap.querySelectorAll('textarea'),copy=wrap.querySelector('.work419 > div:last-child .row419 button');
          if(fields.length<5||[...fields].some(f=>f.value)||!copy.disabled)throw Error('Unsafe default');
          const set=(el,text)=>{el.value=text;el.dispatchEvent(new Event('input'))};
          set(fields[0],'TEST-1');set(fields[fields.length-2],'TEST-2');
          if(!copy.disabled)throw Error('Missing review');
          wrap.querySelector('input').click();copy.click();
          if(!window.copied?.includes('TEST-1')||!window.copied.includes('TEST-2')||window.copied.split('\n').length!==7)throw Error(window.copied);
          window.copied=null;
          set(fields[0],'CHANGED');
          if(!copy.disabled)throw Error('Review not reset');
          photo.click();report.click();
          if(fields[0].value!=='CHANGED')throw Error('Lost draft');
          const d=wrap.closest('dialog');
          if(d.scrollWidth>d.clientWidth+1)throw Error('Overflow');
          report.click();
         }
         return [document.querySelectorAll('.regionalWork').length,total];
        }""")
        print(area,n,errors,flush=True)
        counts=[x+y for x,y in zip(counts,n)]
    assert counts==[46,152] and not errors,(counts,errors)
    p.goto('http://atlas.test/region.html?area=knee',wait_until='domcontentloaded')
    p.click('.guidePair419 button:last-child')
    p.locator('[data-mode=photos]').first.click()
    p.get_by_role('button',name='SIFK',exact=True).click()
    p.locator('[data-scale="2"]').click()
    size="v=>[v.scrollWidth,v.scrollHeight,v.scrollLeft,v.scrollTop]"
    p.wait_for_function("document.querySelector('.work419 img')?.naturalWidth>0")
    previous=p.eval_on_selector('.viewport419',size)
    p.locator('.work419 a').click(timeout=60000)
    p.go_back(wait_until='domcontentloaded',timeout=60000)
    p.wait_for_selector('#guide419[open] [data-frame="1"][data-zoom="2"] img',timeout=60000)
    p.wait_for_function("document.querySelector('.work419 img')?.naturalWidth>0")
    p.wait_for_timeout(150)
    restored=p.eval_on_selector('.viewport419',size)
    print('SIFK',previous,restored,errors,flush=True)
    assert previous==restored and not errors
    b.close()
