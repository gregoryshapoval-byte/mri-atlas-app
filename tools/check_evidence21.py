"""Stage 6. Run with ATLAS_URL pointing at local MRIAtlas assets."""
import os
from playwright.sync_api import sync_playwright

base = os.getenv('ATLAS_URL', 'http://127.0.0.1:8153/').rstrip('/') + '/'
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p = browser.new_page(viewport={'width':320,'height':720}, permissions=['clipboard-read','clipboard-write'])
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
    p.goto(base+'index.html')
    paths = {}
    for q,key in [('фокальный простатит','focal-prostatitis'),('БЦЖ простатит','bcg-gp'),
                  ('гранулематозный простатит','bcg-gp'),('симптом водоворота','acute21'),('перекрут яичника','acute21')]:
        p.fill('#areaSearch', q)
        path=p.locator('#searchList252 a').first.get_attribute('href')
        assert key in path, (q,path)
        paths[key]=path
    p.fill('#areaSearch','гранулематозный прост')
    assert p.locator('#searchList252 a[href*="bcg-gp"]').count()
    p.fill('#areaSearch','qzxqzxqzx')
    assert not p.locator('#searchList252 a').count()
    p.fill('#areaSearch', '')
    p.click('#openGuide419')
    for q,key in [('после БЦЖ','bcg-gp'),('закрученная ножка','acute21')]:
        p.fill('#guide419 header input',q)
        assert p.locator('#guide419 a[href*="'+key+'"]').count(), q

    def screen(name,selector):
        box=p.locator(selector).first.bounding_box()
        print(name,width,box,flush=True)
        assert box and box['y'] < height - 100 and p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        if os.getenv('SHOTS'):
            p.screenshot(path=os.environ['SHOTS']+'/'+name+str(width)+'.png')

    for width,height in [(320,720),(393,820),(820,393)]:
        p.set_viewport_size(dict(width=width,height=height))
        p.goto(base+paths['bcg-gp'])
        img=p.locator('#real338 .primary4-viewport img')
        img.evaluate('im=>im.decode()')
        p.wait_for_timeout(350)
        screen('gp', '#real338 .primary4-viewport')
        for i in range(8):
            p.locator('#real338 .primary4-panels button').nth(i).click()
            img.evaluate('im=>im.decode()')
            assert '/gp'+('2' if i<3 else '1' if i<6 else '3')+'-' in img.get_attribute('src')
        p.locator('#real338 .primary4-panels button').nth(1).click()
        p.locator('.primary4-caption button').first.click()
        assert 'gp1-adc' in img.get_attribute('src')
        p.locator('.primary4-caption button').last.click()
        p.locator('#prostateZoom338 img').evaluate('im=>im.decode()')
        p.locator('#prostateZoom338 button').first.click()
        p.get_by_text('Рак · гистология',exact=True).click()
        p.get_by_text('После БЦЖ · биопсия',exact=True).click()
        assert 'gp1-adc' in img.get_attribute('src')
        strip=p.locator('#real338 .pcStrip')
        for tag in ['Отличия','Описание','Заключение']:
            strip.get_by_text(tag,exact=True).click()
            if tag!='Отличия':
                strip.get_by_text('Копировать шаблон',exact=True).click()
                p.wait_for_function('async t=>await navigator.clipboard.readText()===t',arg=strip.locator('textarea').input_value())
        p.goto(base+paths['acute21'])
        p.wait_for_timeout(400)
        screen('tw','#twPhoto')
        for i in range(3):
            p.locator('#twSeries button').nth(i).click()
            assert 'ABC'[i] in p.inner_text('#twCaption')
        p.click('#twSeries button:last-child')
        assert p.get_attribute('#twPhoto','viewBox')=='354 0 198 286'
        p.click('#twReport summary')
        p.click('#twCopy')
        p.wait_for_function('async t=>await navigator.clipboard.readText()===t',arg=p.input_value('#twReport textarea'))
        p.locator('#acute21 a[href*="normal-atlas"]').first.click()
        p.wait_for_selector('#ovCaseSelect',state='attached')
        p.go_back()
        p.wait_for_function("document.querySelector('#twPhoto').getAttribute('viewBox')==='354 0 198 286'")
    assert not errors,errors
    browser.close()
