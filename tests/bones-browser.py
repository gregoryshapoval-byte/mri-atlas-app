"""Run after prepare_runtime.py with Playwright and optional CHROMIUM_PATH."""
import os
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1] / 'build/runtime-assets'
regions = 'spine shoulder elbow wrist knee hip male-pelvis female-pelvis foot upper-limb lower-limb pelvis'.split()


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def visit_routes(page, base):
    for area in regions:
        menu = 'region.html?area=' + area
        origin = 'from=' + area
        if area.endswith('-pelvis'):
            origin = 'from=pelvis&pelvisOrigin=' + area.split('-')[0]
        page.goto(base + menu)
        for name, back in [('marrow', '#backRegion'), ('lesions', '#originBack')]:
            url = f'bone-{name}.html?{origin}'
            entry = page.locator(f'a[href="{url}"]')
            entry.evaluate('a=>{const d=a.closest("details"); if(d)d.open=true}')
            entry.click()
            page.wait_for_url(base + url)
            assert page.locator(back).get_attribute('href') == menu, area
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), url
            if name == 'lesions':
                assert page.locator('#marrowLink').get_attribute('href') == 'bone-marrow.html?' + origin
            if area == 'knee':
                assert page.locator('#photos272').count() == 1
            page.locator(back).click()
            page.wait_for_url(base + menu)


def gallery(page, base):
    page.goto(base + 'bone-lesions.html#b282photos')
    page.locator('#b282gallery').evaluate('d=>d.open=true')
    status = page.locator('#b282count')
    assert status.inner_text() == 'Разборов 31 из 31 · кадров 72 · КТ × 13 · МРТ × 59'
    page.locator('#b282search').fill('zzzzz')
    assert status.inner_text() == 'Разборов 0 из 31 · кадров 0'
    page.locator('#b282reset').click()
    page.evaluate("""async () => {
      const {boneCases} = await import('./bone282-data.js');
      for(const item of boneCases) {
        const article = document.getElementById('b282-'+item.id);
        const details = article.querySelector('details');
        details.open = true;
        const summary = details.querySelector('summary').textContent;
        for(const m of ['КТ','МРТ']) {
          const n = item.panels.filter(p=>p.modality===m).length;
          if(n ? !summary.includes(m+' × '+n) : summary.includes(m)) throw Error(item.id);
        }
        const buttons = [...details.querySelectorAll('button')];
        const files = [...item.panels.map(p=>p.src), item.original];
        if (files.length !== buttons.length) throw Error(item.id);
        for(const [i,button] of buttons.entries()) {
          button.click();
          const img = document.querySelector('#b282zoomImage');
          await img.decode();
          if (!img.closest('dialog').open || img.getAttribute('src')!==files[i] ||
              document.documentElement.scrollWidth>innerWidth) throw Error(files[i]);
          document.querySelector('#b282close').click();
        }
        details.open = false;
      }
    }""")
    assert page.locator('#b282cases .pelvic-case-scheme').count() >= 4
    page.locator('#b282group').select_option('spine')
    assert 'Разборов 14 из 31 · кадров 37' in status.inner_text()


def visit_bones(page, base):
    menu = 'region.html?area=bones'
    area = 'Кости и костный мозг'
    page.goto(base + 'index.html')
    card = page.locator('#areas a[data-area="bones"]')
    card.locator('img').evaluate('img=>img.decode()')
    assert card.locator('h3').inner_text() == area
    card.click()
    page.wait_for_url(base + menu)
    assert page.locator('#heading').inner_text() == area
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    targets = page.locator('#cards a').evaluate_all("els=>els.map(e=>e.getAttribute('href'))")
    assert len(set(targets)) == len(targets) == 41
    for target, selector in zip(targets[:4], ['#featureTitle', '#b282quick', '#b282photos', '#management']):
        page.locator(f'#cards a[href="{target}"]').click()
        page.wait_for_url(base + target)
        page.locator(selector).wait_for(state='attached')
        if '#' in target:
            assert page.locator(selector).is_visible(), target
        if selector == '#b282quick':
            page.locator('#marrowLink').click()
            page.wait_for_url(base + 'bone-marrow.html?from=bones')
        page.locator('#originBack, #backRegion').click()
        page.wait_for_url(base + menu)
    page.locator('#cards summary').first.click()
    query = page.locator('#moduleSearch')
    query.fill('реконверсия')
    page.locator('#cards a[href*="focus252=red"]').click()
    page.locator('#featureTitle:visible').wait_for()
    assert 'реконверсия' in page.locator('#featureTitle').inner_text().lower()
    page.locator('#backRegion').click()
    page.wait_for_url(base + menu)
    assert query.input_value() == 'реконверсия'
    query.fill('')
    assert page.locator('#cards details').first.evaluate('d=>d.open')

    # Check every topic, including nested legacy sections.
    for target in targets[4:]:
        page.goto(base + target)
        page.wait_for_function("""() => {
          const params = new URLSearchParams(location.search);
          const btn = document.querySelector('[data-feature="'+params.get('focus252')+'"]');
          return btn?.getAttribute('aria-pressed')==='true' && btn.getClientRects().length &&
            document.getElementById(params.get('tab252')).hidden===false;
        }""")
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), target
        assert page.locator('#originBack, #backRegion').get_attribute('href') == menu

    page.goto(base + 'index.html')
    search = page.locator('#areaSearch')
    scope = page.locator('#searchArea252')
    first = page.locator('.searchCard252 a').first
    for q, region, expected in [('кости', '', menu), ('отек костного мозга', area, 'focus252=edema'),
                                ('бон-радс', area, 'tab252=management'), ('эностоз', area, 'focus252=enostosis'),
                                ('костный мозг', 'Позвоночник', 'from=spine')]:
        search.fill(q)
        scope.select_option(region)
        href = first.get_attribute('href')
        assert expected in href, (q, href)
        first.click()
        page.wait_for_url(base + href)
        if region:
            back = page.locator('#originBack, #backRegion')
            assert back.get_attribute('href') == (menu if region == area else 'region.html?area=spine')
        page.go_back()
        first.wait_for()
        assert search.input_value() == q and scope.input_value() == region
    for prefix in ['', 'from=pelvis&']:
        page.goto(base + 'bone-lesions.html?' + prefix + 'bcase282=red-marrow&pelvisOrigin=male')
        page.locator('#b282-red-marrow details[open]').wait_for()
        assert page.locator('#originBack').get_attribute('href') == 'region.html?area=male-pelvis'
        page.locator('#marrowLink').click()
        page.locator('#backRegion').click()
        page.wait_for_url(base + 'region.html?area=male-pelvis')
    print(page.viewport_size, 'PASS: 41 menu links, search state, presacral return')


ThreadingHTTPServer.request_queue_size = 64
with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(root))) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}/'
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for width, height in [(360, 800), (852, 393)]:
        page = browser.new_page(viewport=dict(width=width, height=height), is_mobile=True, has_touch=True)
        page.set_default_timeout(6000)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
        visit_bones(page, base)
        visit_routes(page, base)
        gallery(page, base)
        assert not errors, errors
        print(width, 'PASS: 24 round trips, gallery, 72 panels, 31 originals')
        page.close()
    browser.close()
    server.shutdown()
