"""Run after prepare_runtime with CHROMIUM set. No network or Android SDK needed."""
import hashlib
import json
import os
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit

from playwright.sync_api import sync_playwright

repo = Path(__file__).resolve().parents[1]
assets = repo / 'build/runtime-assets'
base = 'https://appassets.androidplatform.net/assets/'
activity = repo / 'app/src/main/java/ru/grigory/shoulderatlas/MainActivity.java'
config = json.loads((repo / 'release-inputs/current.json').read_text())
assert hashlib.sha256(activity.read_bytes()).hexdigest() == config['activity_source_sha256']
# Exercise the exact program submitted to evaluateJavascript by Android.
body = activity.read_text().split('void onBackPressed()', 1)[1]
back = json.loads(re.search(r'web\.evaluateJavascript\(("[^"]+")', body).group(1))
errors = []


def offline(route):
    url = route.request.url
    path = (assets / unquote(urlsplit(url).path.removeprefix('/assets/'))).resolve()
    if url.startswith(base) and path.is_relative_to(assets) and path.is_file():
        return route.fulfill(path=path)
    errors.append(url)
    route.abort()


def measure_menus(page):
    page.goto(base + 'index.html')
    page.locator('.areaGrid a.areaCard').first.wait_for()
    targets = page.locator('.areaGrid a.areaCard').evaluate_all("links=>links.map(a=>a.href)")
    assert len(set(targets)) == 18
    sizes = []
    for url in targets:
        page.goto(url)
        page.locator('.qGrid,.boneTasks').first.wait_for()
        scripts = page.evaluate("""()=>performance.getEntriesByType('resource')
            .map(r=>new URL(r.name).pathname.split('/').pop()).filter(name=>name.endsWith('.js'))""")
        size = sum((assets / name).stat().st_size for name in set(scripts))
        sizes.append(size)
        print(url.split('area=')[-1], len(set(scripts)), size)
    print('Mean JS bytes per empty menu', round(sum(sizes) / len(sizes)))


def check_personal(page):
    page.goto(base + 'region.html?area=knee')
    page.locator('.qGrid').wait_for()
    target = 'knee.html#rampClassification335'
    page.evaluate("""id=>{
        for(const k of ['favorites','recent'])localStorage.setItem('atlas-'+k+'-v1',JSON.stringify([id]));
        sessionStorage.setItem('atlas-frame-v1:'+id,JSON.stringify({frame:2}));
    }""", target)
    menu = page.locator('.personalMenu')
    menu.locator('summary').first.click()
    for i in [0, 1]:
        btn = menu.locator('.areaShortcuts button').nth(i)
        btn.click()
        page.locator('.areaMatches a[href="knee.html?frame=2#rampClassification335"]').wait_for()
        assert not page.evaluate("performance.getEntriesByType('resource').some(e=>e.name.endsWith('search252-catalog.js'))")
        btn.click()
        assert not page.locator('.areaMatches a').count()
    page.locator('#moduleSearch').evaluate("""input=>{
        for(const text of ['киста','разрыв','']){
            input.value=text;
            input.dispatchEvent(new Event('input'));
        }
    }""")
    page.evaluate("async()=>{await import('./search252-catalog.js')}")
    assert not page.locator('.areaMatches a').count()
    page.locator('#moduleSearch').fill('киста')
    page.locator('.areaMatches a').first.wait_for()


def check_case(page):
    page.goto(base + 'region.html?area=breast')
    page.locator('.qGrid button').filter(has_text='Узел').first.click()
    sheet = page.locator('.qSheet[open]')
    sheet.locator('.qCompareButton').first.click()
    sheet.locator('.caseSwitch button').nth(1).click()
    assert page.evaluate(back)
    sheet.locator('[data-mode=photos]').click()
    image = sheet.locator('.viewport419 img')
    image.evaluate('img=>img.decode()')
    src = image.get_attribute('src')
    page.evaluate("""async()=>{const {showReference}=await import('./atlas-references.js');
      showReference(['fibReview'],document.activeElement)}""")
    page.locator('dialog.atlasCitation[open]').wait_for()
    assert page.evaluate(back)
    assert sheet.is_visible() and image.get_attribute('src') == src
    # Emulate an older report with an in-memory draft. Only its embedded reference closes.
    image.evaluate("img=>{img.dataset.draft='';img.clearDraft=()=>{}}")
    sheet.locator('a.caseLink').click()
    frame = page.frame_locator('.reference6 iframe')
    frame.locator('body').wait_for()
    page.wait_for_function("()=>typeof document.querySelector('.reference6 iframe').contentWindow.consumeAtlasBack==='function'")
    frame.locator('body').evaluate("""async()=>{const {showReference}=await import('./atlas-references.js');
       showReference(['fibReview'],document.activeElement)}""")
    assert page.evaluate(back)
    assert frame.locator('dialog[open]').count() == 0
    assert page.evaluate(back)
    page.wait_for_function('()=>!history.state?.reference6')
    assert image.is_visible() and image.get_attribute('src') == src
    assert page.evaluate(back)
    assert not sheet.is_visible() and not page.evaluate(back)


def check_guide(page):
    page.goto(base + 'region.html?area=knee')
    page.locator('.findingPicker21>summary').click()
    page.locator('[data-case-index]').click()
    guide = page.locator('#guide419[open]')
    block = guide.locator('.regionalWork').first
    block.locator('[data-mode=photos]').click()
    image = block.locator('.viewport419 img')
    image.evaluate('img=>img.decode()')
    src = image.get_attribute('src')
    block.locator('a.caseLink').click()
    page.wait_for_url(lambda url: 'region.html' not in url)
    page.go_back()
    image.wait_for()
    assert image.get_attribute('src') == src
    assert page.evaluate(back)
    assert not guide.is_visible() and page.locator('.qGrid').is_visible()
    assert not page.evaluate('history.state?.guide419')


def check_ct(ctx):
    windows = []
    for area in ['orbits', 'face-neck']:
        page = ctx.new_page()
        page.goto(base + 'region.html?area=' + area)
        page.locator('.methodCT').click()
        page.locator('.screenLabels circle[stroke]').first.wait_for(state='attached')
        windows.append((area, page))
    for area, page in windows:
        page.locator('.fullscreenButton').first.click()
        page.set_viewport_size({'width': 820, 'height': 390})
        assert page.locator('.fullscreenViewer').count() == 1
        assert page.evaluate(back)
        assert not page.locator('.fullscreenViewer').count() and not page.evaluate(back)
        page.set_viewport_size({'width': 390, 'height': 800})
        page.locator(f'a[href="region.html?area={area}"]').first.click()
        page.wait_for_url(base + 'region.html?area=' + area)
        page.locator('.qGrid').wait_for()
        page.close()
    page = ctx.new_page()
    page.goto(base + 'region.html?area=knee')
    page.locator('.methodCT').click()
    page.wait_for_url(base + 'ct6.html?area=knee')
    page.locator('a#home[href="region.html?area=knee"]').click()
    page.wait_for_url(base + 'region.html?area=knee')
    page.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'), args=['--no-sandbox'])
    context = browser.new_context(viewport={'width': 390, 'height': 800}, has_touch=True, is_mobile=True)
    context.set_default_timeout(12000)
    context.route('**/*', offline)
    context.on('page', lambda p: p.on('pageerror', lambda e: errors.append(str(e))))
    tab = context.new_page()
    measure_menus(tab)
    check_case(tab)
    check_guide(tab)
    check_personal(tab)
    check_ct(context)
    context.close()
    browser.close()
    assert not errors, errors[:5]
    print('PASS favorites, recent, search, nested Back, guide, image, two CT windows, rotation, CT package entry')
