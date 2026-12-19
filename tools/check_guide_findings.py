"""Isolated test of offline catalogue and direct search. Requires Playwright."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os, shutil
root = Path(__file__).resolve().parents[1] / 'runtime-overrides/380'
if not root.is_dir():
    root = Path(__file__).parent
html = """<meta charset=utf-8><body style="margin:0"><main></main>
<script type=module>
import {mountGuide} from './guide-panel419.js';
import {guideRows} from './guide-data419.js';
import {directCases} from './search252-core.js';
window.rows=guideRows;window.direct=directCases;
mountGuide(document.querySelector('main'),location.search.slice(1));
</script>"""
def serve(route):
    name = route.request.url.split('/')[-1].split('?')[0]
    if name.endswith('.js'):
        route.fulfill(path=root/name, content_type='text/javascript')
    else:
        route.fulfill(body=html if not name else 'target', content_type='text/html')

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
    for width in (320,384):
        page=browser.new_page(viewport=dict(width=width,height=680))
        page.set_default_timeout(3000)
        page.route('**/*',serve)
        page.goto('http://atlas.test/')
        page.click('#openGuide419')
        field=page.locator('#guide419 input')
        links=page.locator('#guide419 a')
        assert page.evaluate("""() => {
          const urls=[...document.querySelectorAll('#guide419 a')].map(a=>a.getAttribute('href'));
          return urls.length===rows.length && rows.every(r=>urls.includes(r[1]));
        }""")
        for q,title in [('киста почки','Bosniak'),('киста яичника','O-RADS'),('миома на ножке','FIGO'),
                        ('стеноз позвоночного канала','Schizas'),('пирадс4','Периферическая'),
                        ('разрыв ТФХК','ТФХК'),('отёк замыкательных пластинок','Modic'),
                        ('дефект хряща колена','Хрящ'),('немассовое контрастирование','NME'),
                        ('перианальный свищ','Parks'),('бирадс 4а','BI-RADS 4A')]:
            field.fill(q)
            assert title in links.first.inner_text(),q
            assert links.first.get_attribute('href')==page.evaluate('q=>direct(q)[0].url',q)
            assert page.eval_on_selector('#guide419','d=>d.scrollWidth<=d.clientWidth')
            if q=='пирадс4': assert 'Переходная' in links.nth(1).inner_text()
            if q=='перианальный свищ': assert 'St James' in links.nth(1).inner_text()
        links.first.click()
        page.go_back()
        field.wait_for()
        assert field.input_value()=='бирадс 4а'
        field.fill('')
        assert links.first.inner_text()=='BI-RADS 4A'
        links.nth(100).evaluate("a=>a.scrollIntoView({block:'center'})")
        y=page.eval_on_selector('#guide419','d=>d.scrollTop')
        links.nth(100).click()
        page.go_back()
        field.wait_for()
        assert y>0 and abs(page.eval_on_selector('#guide419','d=>d.scrollTop')-y)<2
        page.goto('http://atlas.test/?male-pelvis')
        page.click('#openGuide419')
        field.fill('перианальный свищ')
        assert 'Parks' in links.first.inner_text()
        field.fill('киста яичника')
        assert links.count()==0
        page.click('#guide419 section button')
        assert 'O-RADS' in links.first.inner_text()
        print(width,'OK', page.evaluate('rows.length'))
        page.close()
    browser.close()
