"""Run with the prepared runtime and CHROMIUM set to the browser executable."""
from pathlib import Path
from urllib.parse import urlparse
import os
from playwright.sync_api import sync_playwright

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
    query='Седалищный нерв + эндометриоз'
    p.fill('#areaSearch',query)
    p.locator('#searchList252 a').first.click()
    p.wait_for_selector('#box .panel421')
    def check_frame(n):
        assert p.locator('#case').get_attribute('aria-pressed')=='true'
        assert p.locator('#box .panel421 [aria-pressed=true]').text_content()==str(n)
        assert p.locator('#box img').evaluate("""async img=>{
          await img.decode();
          const r=img.parentElement.getBoundingClientRect();
          return img.naturalWidth===1600 && r.width>=innerWidth-50 && r.height>180
             && getComputedStyle(img).visibility==='visible' && document.documentElement.scrollWidth<=innerWidth+1;
        }""")
    check_frame(1)
    for width in [320,393,600]:
        p.set_viewport_size(dict(width=width,height=820))
        p.locator('#box [data-panel-frame]').click()
        p.locator('dialog[open] [data-mag="2"]').click()
        p.locator('dialog[open] .panel421 button').last.click()
        p.keyboard.press('Escape')
        check_frame(3)
    compare=p.locator('main details').filter(has_text='С чем сопоставить').first
    compare.locator('summary').click()
    assert compare.locator('p:visible').count()>=2
    compare.locator('summary').click()
    check_frame(3)
    p.click('#rep')
    assert p.locator('#report [data-section=description]').is_visible()
    assert 'седалищн' in p.inner_text('#report [data-section=description]').lower()
    assert 'эндометриоз' in p.inner_text('#report [data-section=conclusion]').lower()
    assert not p.locator('#report textarea,#report input').count()
    p.click('#norm')
    assert not p.locator('#box .panel421').count()
    p.click('#case')
    check_frame(3)
    p.reload()
    p.wait_for_selector('#box .panel421')
    check_frame(3)
    p.go_back()
    assert p.input_value('#areaSearch')==query
    p.goto(base+'hip-soft.html#sci')
    p.wait_for_selector('#norm')
    assert p.locator('#norm').get_attribute('aria-pressed')=='true'
    p.route('**/endo-stage5/nerve5.jpg',lambda route:route.abort())
    p.click('#case')
    p.wait_for_function("document.querySelector('#box').textContent.includes('Снимок недоступен')")
    assert not p.locator('#box .panel421,#box [data-panel-frame]').count()
    print('Hip search, panel, zoom, report, reload, return, missing image OK')
    p.route('**/hip275/*',lambda route:route.abort())
    p.goto(base+'osteonecrosis.html?guide419=stages275#stages275')
    p.wait_for_selector('#stages275 a')
    p.wait_for_function("document.querySelectorAll('#photos275 .a274-image-error').length===document.querySelectorAll('#photos275 img').length")
    links=p.locator('#stages275 a')
    assert links.count()==5
    for link in links.all():
        target=p.locator(link.get_attribute('href'))
        p.locator('[data-filter275=pd]').click()
        link.click()
        assert target.is_visible()
        assert target.locator('.a274-image-error').first.is_visible()
    button=target.locator('.a274-image').first
    with p.expect_request('**/hip275/*'):
        button.click()
    assert target.locator('.a274-image-error').first.is_visible()
    assert not errors,errors
    print('ARCO stage links, failed images and retry OK')
    # Exercise selection callbacks for every layout without assuming that image files decoded.
    import re
    names=re.findall(r'^ "([^"]+)":',(root/'clinical-frames.js').read_text(),re.M)
    assert len(names)>150
    total=p.evaluate("""async names=>{
      const {panels,panelPicker}=await import('./clinical-frames.js');
      let total=0;
      for(const file of names){
        const list=panels(file);
        let selected=-1;
        const bar=panelPicker(list,0,i=>selected=i);
        const zoom=panelPicker(list,0,i=>bar.choosePanel(i));
        for(const [i,b] of [...zoom.querySelectorAll('button')].entries()){
          b.click();
          if(selected!==i||[bar,zoom].some(group=>
            group.querySelectorAll('[aria-pressed=true]').length!==1||
            group.querySelector('[aria-pressed=true]').textContent!==String(i+1)))throw Error(file);
          total++;
        }
      }
      return total;
    }""",names)
    print('Picker synchronization',len(names),total)
    browser.close()
