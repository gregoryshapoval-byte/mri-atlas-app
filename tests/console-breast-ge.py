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
    p.goto(base+'breast-station.html')
    p.click('.geStart')
    p.wait_for_selector('#ge')
    p.click("#geTasks button:nth-child(4)")
    assert "чёрные" in p.inner_text("#geBrief")
    p.click("#geModes button:last-child")
    p.click(".geTitle a")
    p.click(".geStart")
    assert p.is_visible("#geBrief summary") and "чёрные" in p.inner_text("#geBrief")
    p.click("#geModes button:first-child")
    p.click("#geTasks button:nth-child(3)")
    for w,hgt in [(393,820),(320,640),(820,393)]:
        p.set_viewport_size(dict(width=w,height=hgt))
        for button in p.locator('#geTabs button').all():
            button.click()
            assert p.locator('#gePanes svg').count()==4
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        p.click('#geReset')
        p.click('#geCompute')
        assert '1.86' in p.inner_text('#geResult')
        p.select_option('#geZone',index=2)
        assert 'SER —' in p.inner_text('#geResult')
        p.press('#gePre','ArrowRight')
        assert p.is_disabled('#geCompute')
        assert 'Compute' in p.text_content('#gePanes')
        p.press('#gePre','Home')
        p.press('#geIn','End')
        assert p.is_disabled('#geCompute')
        p.click('#geReset')
    p.locator('#geTabs button').nth(1).click()
    p.click('#geRock')
    p.click('#gePlay')
    p.wait_for_function("document.querySelector('#geReadout').textContent.includes('6/8')")
    p.click('.geTitle a')
    p.wait_for_selector('#read')
    assert 'Phase' in p.text_content('#gePlay')
    assert not errors,errors
    browser.close()
    print('GE OK')
