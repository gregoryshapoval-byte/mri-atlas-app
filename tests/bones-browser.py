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
        visit_routes(page, base)
        gallery(page, base)
        assert not errors, errors
        print(width, 'PASS: 24 round trips, gallery, 72 panels, 31 originals')
        page.close()
    browser.close()
    server.shutdown()
