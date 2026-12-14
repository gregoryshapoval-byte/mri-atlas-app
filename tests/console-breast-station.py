"""Use the prepared runtime and CHROMIUM_PATH."""
import runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as base,h['sync_playwright']() as pw:
    browser=h['launch'](pw)
    p=browser.new_page()
    p.set_default_timeout(6000)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    url=base+'breast-station.html'
    p.goto(base+'region.html?area=breast')
    p.locator('#breastHome a[href="breast-station.html"]').click()
    p.wait_for_selector('#read')
    p.locator('a[href="#sub"]').first.click()
    p.wait_for_selector('#sub[open]')
    p.fill('#filter','Ktrans')
    assert p.locator('#modesList details:visible').count()==1
    for w,hgt in [(393,820),(320,640),(820,393)]:
        p.set_viewport_size(dict(width=w,height=hgt))
        for key in ['read','map','roi','dwi','modes','errors','sources']:
            p.goto(url+'#'+key)
            p.wait_for_selector('#'+key)
            p.eval_on_selector_all('#'+key+' details','ds=>ds.forEach(d=>d.open=true)')
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(key,w)
        p.goto(url+'#roi')
        p.wait_for_selector('#plot svg')
        assert 'III' in p.inner_text('#zoneResult')
        c=p.locator('[data-zone="0"]')
        before=c.evaluate('b=>b.style.background')
        p.click('#palette')
        assert before!=c.evaluate('b=>b.style.background') and 'III' in p.inner_text('#zoneResult')
        p.click('[data-zone="1"]')
        assert 'продолженный' in p.inner_text('#zoneResult')
        p.select_option('#threshold','100')
        assert 'Ниже порога' in p.inner_text('#zoneResult')
        p.click('#mix')
        assert 'плато' in p.inner_text('#zoneResult')
        p.click('#motion')
        assert 'не определяем' in p.inner_text('#zoneResult')
        for n in [2,3]:
            p.click('[data-zone="'+str(n)+'"]')
            assert 'не определяем' in p.inner_text('#zoneResult')
        for key in ['map','dwi','dwi']:
            if key=='map' or 'dwi' not in p.url:
                p.goto(url+'#'+key)
            else:
                p.click('#switchCase')
            frame=p.locator('#'+key+'Viewer .frame')
            frame.wait_for()
            tab=p.locator('#'+key+'Viewer .row').first
            rect=frame.bounding_box()
            if w==393: assert rect['y']<=328,(key,rect)
            for btn in tab.locator('button').all():
                btn.click()
                img=frame.locator('img')
                img.evaluate('i=>i.decode()')
                assert img.evaluate('i=>i.naturalWidth>0')
                p.locator('#'+key+'Viewer').get_by_text('Весь кадр',exact=True).click()
                assert img.evaluate('i=>i.style.transform==="none"')
                p.locator('#'+key+'Viewer').get_by_text('Приблизить область').click()
                assert frame.bounding_box()['height']==rect['height']
        assert 'fibroadenoma' in p.get_attribute('#openCase','href')
        print(w,'OK',flush=True)
    p.goto(url+'#errors')
    p.locator('#reports summary').first.click()
    p.evaluate("Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw Error()}}})")
    p.locator('#reports button').first.click()
    assert p.locator('#reports textarea').first.is_visible()
    p.goto(base+'region.html?area=breast')
    p.locator('input[type=search]').first.fill('перфузия')
    p.locator('.areaMatches a[href="breast-station.html#map"]').first.wait_for()
    assert not errors,errors
    browser.close()
