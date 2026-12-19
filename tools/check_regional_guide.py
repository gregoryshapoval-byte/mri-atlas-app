"""Run after prepare_runtime.py. ROOT and OVERLAY may override the asset directories."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse
import os
root=Path(os.getenv('ROOT',Path(__file__).resolve().parents[1]/'build/runtime-assets'))
overlay=Path(os.getenv('OVERLAY',root))
def serve(route):
    name=urlparse(route.request.url).path.lstrip('/')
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
    p.set_default_timeout(4000)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    base='http://atlas.test/region.html?area='
    p.goto(base+'abdomen')
    areas=p.evaluate("async()=> (await import('./anatomy-regions.js')).regions.map(r=>r.id)")
    assert len(areas)==19
    for width in (320,384):
        p.set_viewport_size(dict(width=width,height=780))
        total=[0,0,0]
        for area in areas:
            p.goto(base+area,wait_until='domcontentloaded')
            p.wait_for_selector('.areaGuide419 a')
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),area
            assert p.locator('.areaGuide419 a').count()==3
            p.click('.guidePair419 button:last-child')
            assert p.evaluate("document.querySelector('#guide419').scrollWidth<=document.querySelector('#guide419').clientWidth+1")
            links=p.eval_on_selector_all('.areaGuide419 a,#guide419 a','aa=>aa.map(a=>a.getAttribute("href"))')
            for link in links:
                assert any((d/urlparse(link).path).is_file() for d in (root,overlay)),link
            total[0]+=3
            total[1]+=p.locator('#guide419 h3').count()
            total[2]+=len(links)-3
            p.click('#guide419 header button')
            p.click('#openGuide419')
            assert p.locator('#guide419 input').is_visible()
            p.keyboard.press('Escape')
        print(width,total,errors,flush=True)
        assert total==[57,46,132] and not errors
    p.goto(base+'abdomen')
    p.click('.guidePair419 button:last-child')
    p.locator('#guide419 a').last.click()
    p.go_back()
    p.wait_for_selector('#guide419[data-find][open]')
    assert p.eval_on_selector('#guide419','d=>d.scrollTop')>0
    p.goto(base+'knee')
    p.locator('.qGrid button').filter(has_text='линия').first.click()
    p.click('.qSheet[open] details summary')
    p.locator('.qSheet[open] details a').first.click()
    assert 'knee-sif.html' in p.url
    p.go_back()
    p.wait_for_selector('.qSheet[open] details[open] a.qLast')
    assert not errors,errors
    b.close()
