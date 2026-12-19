"""Run against the local prepared atlas, e.g. python -m http.server 8153 -d build/runtime-assets."""
from playwright.sync_api import sync_playwright
import os,sys
base=os.getenv('ATLAS_URL','http://127.0.0.1:8153/')
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=b.new_page(viewport=dict(width=320,height=720),has_touch=True)
    p.set_default_timeout(12000)
    p.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.copied=t}})")
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.goto(base+'index.html')
    areas=p.locator('.areaCard').evaluate_all("aa=>aa.map(a=>a.dataset.area)")
    assert len(areas)==18
    total=0
    for i,area in enumerate(sys.argv[1:] or [*areas,'pelvis']):
        p.set_viewport_size(dict(width=[320,360,384][i%3],height=750))
        if area=='pelvis':
            p.goto(base+'region.html?area=pelvis')
        else:
            p.goto(base+'index.html',wait_until='domcontentloaded')
            p.locator('.areaCard[data-area="'+area+'"]').tap()
        p.locator('.guidePair419 button:last-child').tap()
        p.wait_for_selector('#guide419 .regionalWork')
        works=p.locator('#guide419 .regionalWork')
        for j in range(works.count()):
            w=works.nth(j)
            w.locator('[data-mode=photos]').tap()
            w.locator('.work419 .row419').first.locator('button').nth(1).tap()
            w.locator('img').evaluate('img=>img.decode()')
            w.locator('[data-mode=report]').tap()
            fields=w.locator('textarea')
            assert not fields.first.input_value()
            text=f'CHECK-{area}-{j}'
            fields.first.fill(text)
            fields.nth(-2).fill('CONTROL')
            copy=w.get_by_role('button',name='Копировать',exact=True)
            assert copy.is_disabled()
            if j==0:
                w.get_by_text('Сверить',exact=True).tap()
                dest=w.locator('xpath=following-sibling::a[1]')
                href=dest.get_attribute('href')
                dest.tap()
                frame=p.frame_locator('.reference6 iframe')
                frame.locator('body').wait_for()
                assert p.locator('.reference6 iframe').get_attribute('src').endswith(href)
                if i%2:
                    p.evaluate("document.querySelector('dialog[open] .qHead .qBack').click()")
                else:
                    p.evaluate('history.back()')
                p.wait_for_selector('.reference6',state='detached')
                assert fields.first.input_value()==text
                assert p.evaluate("t=>![JSON.stringify(history.state),JSON.stringify(localStorage),JSON.stringify(sessionStorage)].some(s=>s?.includes(t))",text)
            w.locator('input').check()
            copy.tap()
            copied=p.evaluate('window.copied')
            assert text in copied and copied.endswith('CONTROL') and copied.count('\n')==6,copied
            fields.first.fill('CHANGE')
            assert copy.is_disabled()
            assert w.evaluate("w=>w.closest('dialog').scrollWidth<=w.closest('dialog').clientWidth+1")
            w.locator('[data-mode=report]').tap()
            total+=1
        print(area,total,errors,flush=True)
    p.goto(base+'region.html?area=knee',wait_until='domcontentloaded')
    p.locator('.qGrid button').filter(has_text='линия').first.click()
    w=p.locator('.qSheet[open] .regionalWork')
    assert w.locator('[data-mode=report]').is_visible()
    assert not p.locator('.qSheet details[open]').count()
    w.locator('[data-mode=report]').click()
    w.locator('textarea').first.fill('TEST')
    w.get_by_text('Сверить',exact=True).click()
    p.locator('.qSheet details[open] a').first.click()
    p.frame_locator('.reference6 iframe').locator('body').wait_for()
    p.evaluate("document.querySelector('dialog[open] .qHead .qBack').click()")
    assert w.locator('textarea').first.input_value()=='TEST'
    assert not errors,errors
    if not sys.argv[1:]:
        assert total==45
    b.close()
