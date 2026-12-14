"""Clinical comparison and reporting in the prepared runtime."""
import runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as base,h['sync_playwright']() as pw:
    browser=h['launch'](pw)
    p=browser.new_page()
    p.set_default_timeout(6000)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.goto(base+'breast-station.html#geCases')
    for w,hgt in [(320,640),(393,820),(820,393)]:
        p.set_viewport_size(dict(width=w,height=hgt))
        for i in range(7):
            p.select_option('#caseChoice',index=i)
            assert p.locator('#casePeer option').count()==6
            assert p.locator('#casePair .pairRow').count()==3
            assert 'Ограничение' in p.inner_text('#caseNotes')
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        p.select_option('#casePeer','fibro')
        p.click('#peerOpen')
        assert p.locator('#caseChoice').evaluate('e=>e.selectedIndex')==3
        assert 'снижения ИКД нет' in p.inner_text('#casePair')
        p.click('#sameCurve summary')
        for idx,term in enumerate(['аденозе','1,11','сегментарном']):
            p.locator('#curveOptions button').nth(idx).click()
            assert term in p.inner_text('#curveLesson')
    assert not errors,errors
    browser.close()
    print('Clinical comparison OK')
