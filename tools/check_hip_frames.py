"""Check rendered crops, including ARCO via its catalogue link, against prepared assets."""
import os
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = (Path(__file__).resolve().parents[1] / 'build/runtime-assets').resolve()

def serve(route):
    path = (root / urlsplit(route.request.url).path.lstrip('/')).resolve()
    if root in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.fulfill(status=404, body='')

visible = """async img => {
    await img.decode();
    const box = img.parentElement.getBoundingClientRect(), r = img.getBoundingClientRect();
    return img.checkVisibility({visibilityProperty:true,opacityProperty:true}) &&
        box.width > 0 && box.height > 0 &&
        r.right > box.left && r.left < box.right && r.bottom > box.top && r.top < box.bottom;
}"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page = browser.new_page(viewport={'width':393, 'height':820})
    page.route('**/*', serve)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    for name in ['osteonecrosis.html?guide419=stages275#stages275', 'hip-arthritis.html',
                 'hip-impingement.html', 'hip-nerves.html', 'hip-stress.html', 'hip-tendons.html']:
        page.goto('https://atlas.test/' + name)
        images = page.locator('main .a274-frame img')
        images.first.wait_for(state='attached')
        page.evaluate("document.querySelectorAll('main details').forEach(d=>d.open=true)")
        for img in images.all():
            assert img.evaluate(visible), (name, img.get_attribute('alt'))
        print(name, images.count(), flush=True)
        if name.startswith('osteonecrosis'):
            links = page.locator('#stages275 a')
            assert links.count() == 5
            for link in links.all():
                stage = page.locator(link.get_attribute('href'))
                link.evaluate('a=>a.click()')
                stage.locator('.a274-image').first.evaluate('b=>b.click()')
                zoom = page.locator('dialog[open] .a274-frame img')
                assert zoom.evaluate(visible), link.inner_text()
                page.keyboard.press('Escape')
    assert not errors, errors
    browser.close()
