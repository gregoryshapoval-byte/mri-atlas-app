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
        p.select_option('#caseChoice',index=3)
        p.locator('#caseViewer .row').first.locator('button').last.click()
        frame=p.locator('#caseViewer img').get_attribute('src')
        assert 'adc' in frame
        p.click('#caseWrite')
        p.wait_for_selector('#geReport')
        assert p.is_disabled('#writeCopy')
        p.select_option('#wrSide',index=1)
        p.select_option('#wrShape',index=1)
        assert not any(c.isdigit() for c in p.inner_text('#writePreview'))
        p.select_option('#wrClock',index=9)
        p.select_option('#wrDepth',index=2)
        p.fill('#wrDistance','4')
        p.fill('#wrX','12,5')
        p.fill('#wrY','8')
        p.fill('#wrZ','-1')
        assert p.is_disabled('#writeCopy')
        p.fill('#wrZ','')
        p.select_option('#wrEarly',index=3)
        p.select_option('#wrLate',index=2)
        body=p.inner_text('#writePreview')
        for part in ['на 9 ч','средней трети','4 см','12,5 × 8 мм','быстрое','плато']:
            assert part in body,body
        assert 'BI-RADS' not in body
        p.evaluate("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>window.copied=t}})")
        p.click('#writeCopy')
        assert p.evaluate('window.copied')==body
        p.evaluate("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error()}}})")
        p.click('#writeCopy')
        assert p.input_value('#writeManual')==body
        for kind,index in [('mass',1),('bpe',0),('nme',2),('limited',1)]:
            p.select_option('#writeType',kind)
            if kind=='bpe':
                p.select_option('#wrLevel',index=3)
                p.select_option('#wrSym',index=1)
                assert 'умеренное, симметричное' in p.inner_text('#writePreview')
            if kind=='nme':
                p.select_option('#wrSide',index=2)
                p.select_option('#wrSpread',index=3)
                p.select_option('#wrPattern',index=4)
                assert 'сегментарное' in p.inner_text('#writePreview')
                assert 'мм' not in p.inner_text('#writePreview')
            if kind=='limited':
                p.select_option('#wrCause',index=1)
                p.select_option('#wrImpact',index=1)
                assert 'смещения' in p.inner_text('#writePreview')
                assert not p.locator('#wrLate').count()
            answers=p.locator('#writeQuiz button')
            answers.nth((index+1)%3).click()
            assert 'Проверь ещё раз' in p.inner_text('#writeQuiz')
            answers.nth(index).click()
            assert 'Верно.' in p.inner_text('#writeQuiz')
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        p.click('#writeQuiz a')
        p.wait_for_selector('#geCases')
        assert p.locator('#caseViewer img').get_attribute('src')==frame
    p.goto(base+'breast-station.html#ge')
    p.click('#geTasks button:last-child')
    p.click('#geWrite')
    p.wait_for_selector('#geReport')
    p.click('#writeBack')
    p.wait_for_selector('#ge')
    p.goto(base+'breast-station.html#errors')
    p.click('#errorWrite')
    assert p.input_value('#writeType')=='limited'
    assert not errors,errors
    browser.close()
    print('Clinical comparison OK')
