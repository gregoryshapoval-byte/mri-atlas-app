"""Run with the prepared runtime and CHROMIUM set to the browser executable."""
from pathlib import Path
from urllib.parse import urlparse
import os
from playwright.sync_api import sync_playwright, expect

root = Path(os.environ.get('ATLAS_RUNTIME', Path(__file__).resolve().parents[1]/'build/runtime-assets')).resolve()
base = 'https://atlas.test/'
def serve(route):
    path=(root/urlparse(route.request.url).path.lstrip('/')).resolve()
    if root in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.fulfill(status=404,body='')

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
    p=browser.new_page(viewport=dict(width=360,height=800))
    p.set_default_timeout(12000)
    p.route('**/*',serve)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.goto(base+'index.html')
    p.wait_for_selector('.findingPicker21')
    rows=p.evaluate("""async()=> (await import('./finding-search.js')).combinations.map(r=>r.slice(0,4))""")
    def select_pair(scope,a,b):
        p.locator('.findingPicker21 summary').click()
        if scope:
            p.select_option('.findingPicker21 select',scope)
        for label in [a,b]:
            p.locator('.choices21').get_by_role('button',name=label,exact=True).click()
        p.click('.submit21')
    select_pair('hip','Седалищный нерв','Эндометриоз')
    link=p.locator('#searchList252 a').first
    assert link.get_attribute('href')=='hip-soft.html?case421=sci#sci'
    link.click()
    p.go_back()
    assert link.get_attribute('href')=='hip-soft.html?case421=sci#sci'
    p.click('#clearSearch252')
    p.locator('.findingPicker21 summary').click()
    p.select_option('.findingPicker21 select','knee')
    p.fill('.findingPicker21 input','ACL')
    p.locator('.choices21').get_by_role('button',name='ПКС',exact=True).click()
    p.locator('.choices21').get_by_role('button',name='Нарушение непрерывности',exact=True).click()
    p.click('.submit21')
    assert p.locator('#searchList252 a .findingCue421').count()==2
    for title in ['Частичный разрыв ПКС','Полный разрыв ПКС']:
        assert title in p.locator('#searchList252').inner_text()
    p.set_viewport_size(dict(width=393,height=820))
    for index,label in enumerate(['Повреждение переднемедиального пучка','Полное прерывание волокон ПКС']):
        results=p.locator('#searchList252 a')
        expect(results.nth(index).locator('.findingCue421')).to_be_in_viewport()
        results.nth(index).click()
        frame=p.locator('img[alt*="'+label+'"]').first
        expect(frame).to_be_in_viewport(timeout=12000)
        frame.evaluate('img=>img.decode()')
        conclusion=p.get_by_role('button',name='Заключение',exact=True).first
        conclusion.click()
        expect(conclusion).to_have_attribute('aria-pressed','true')
        p.go_back()
        expect(results).to_have_count(2)
    for query in ['ПКС нарушение непрерывности не выявлено','ПКС без нарушения непрерывности']:
        p.fill('#areaSearch',query)
        assert not p.locator('#searchList252 a').count()
        assert 'отрицание' in p.locator('body').inner_text()
    for area,url,title,signs in rows:
        p.fill('#areaSearch',' + '.join(reversed(signs)))
        assert p.locator('#searchList252 a').filter(has_text=title).locator('.findingCue421').count(),title
    p.fill('#areaSearch','Яичник + T1↑ + T2↓')
    p.select_option('#searchArea252',label='Головной мозг')
    assert not p.locator('#searchList252 a').count()
    p.select_option('#searchArea252','')
    assert 'ovcase=endo' in link.get_attribute('href')
    p.fill('#areaSearch','После БЦЖ + без ограничения диффузии')
    assert not p.locator('#searchList252 a').count()
    for query in ['T1↑ + T2↓','после операции + ограничение диффузии','жировое образование + перегородки']:
        p.fill('#areaSearch',query)
        assert not p.locator('#searchList252 a').count(),query
        assert 'Уточните контекст' in p.locator('body').inner_text()
    p.fill('#areaSearch','простата + ограничение диффузии')
    assert 'bcg-gp' not in p.locator('#searchList252').inner_html()
    p.fill('#areaSearch','ARCO')
    assert 'osteonecrosis' in link.get_attribute('href')
    print('Home',len(rows),flush=True)
    for area in dict.fromkeys(r[0] for r in rows):
        p.goto(base+'region.html?area='+area)
        local=[r for r in rows if r[0]==area]
        a,b=local[0][3][:2]
        select_pair('',a,b)
        assert p.locator('.areaMatches a,#cards a').count(),area
        for _,url,title,signs in local:
            p.fill('#moduleSearch',' + '.join(signs))
            assert p.locator('.areaMatches a,#cards a').filter(has_text=title).locator('.findingCue421').count(),(title,area)
        for w,h in [(320,740),(393,820),(820,393)]:
            p.set_viewport_size(dict(width=w,height=h))
            p.locator('.findingPicker21').evaluate('d=>d.open=true')
            p.wait_for_function('document.querySelector(".findingPicker21 button[aria-pressed=true]")')
            assert p.locator('.findingPicker21').evaluate('d=>d.scrollWidth<=d.clientWidth+1'),(area,w)
        p.fill('#moduleSearch','Без признака + отёк')
        assert not p.locator('.areaMatches a,#cards a').count()
        p.fill('#moduleSearch','')
        print(area,len(local),flush=True)
    # Wait for the module to finish rendering, including its shadow DOM.
    for marker,selector in [('guide419=texture419','dialog[open]'),('guide419=tab-signs','#tab-signs[aria-selected=true]')]:
        url=next(r[1] for r in rows if marker in r[1])
        p.goto(base+url)
        target=p.locator(selector).first
        target.wait_for(state='visible')
        expect(target).to_be_in_viewport()
        if marker.endswith('texture419'):
            assert target.locator('header select').input_value()=='texture'
    browser.close()
    assert not errors,errors[:5]
