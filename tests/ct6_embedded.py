"""Run against private staged assets after prepare_runtime, without importing a ZIP."""
from pathlib import Path
import os, sys, tempfile
from urllib.parse import urlsplit,unquote
from playwright.sync_api import sync_playwright
base='https://appassets.androidplatform.net/assets/'
root=Path(__file__).resolve().parents[1]/'build/runtime-assets'
def serve(route):
    u=route.request.url
    if not u.startswith(base):
        return route.abort()
    f=(root/unquote(urlsplit(u).path.removeprefix('/assets/'))).resolve()
    if not f.is_relative_to(root) or not f.is_file():
        return route.fulfill(status=404,body='')
    return route.fulfill(path=f)
def show(p,path):
    p.goto(base+path)
def loaded(p):
    p.wait_for_function("""()=>document.querySelector('#photo').hasAttribute('data-frame')
    && document.querySelector('#slice').naturalWidth>0""")
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=browser.new_page(viewport={'width':360,'height':800},has_touch=True)
    p.route('**/*',serve)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.set_default_timeout(12000)

    show(p,'ct6.html')
    p.wait_for_selector('#list a')
    assert p.locator('#list a').first.get_attribute('href')=='ct6.html?area=face'
    assert p.locator('#list a[href="#transfer"]').count()==5
    p.locator('#list a').first.click()
    loaded(p)
    assert p.locator('#category option').count()==22
    p.reload();loaded(p)
    assert p.locator('#category option').count()==22
    p.locator('#frame').evaluate('e=>{e.value=71;e.oninput({target:e})}')
    loaded(p)
    assert p.locator('#dots button').count()==42
    p.locator('#dots button[aria-label="Медиальная крыловидная мышца"]').evaluate('e=>e.click()')
    p.click('#checkPoint')
    p.wait_for_function("()=>[...document.querySelectorAll('#refCheck img')].every(i=>i.naturalWidth===560)")
    p.click('#refClose')
    p.click('#reviewLayer');loaded(p)
    assert p.locator('#dots button').count()==3
    p.click('#reviewLayer');loaded(p)
    p.click('#marks');p.fill('#query','языкоглоточный');p.locator('#results button').first.click();loaded(p)
    assert 'Языкоглоточный' in p.inner_text('#caption')
    p.click('#clearFocus');p.click('#windows button:last-child');loaded(p)
    assert p.locator('#overlay').is_visible()
    print('Face cold start, R3, MRIAtlas controls OK',errors,flush=True)
    assert not errors
    browser.close()
