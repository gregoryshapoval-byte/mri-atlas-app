"""Check rendered pixels, zoom and pan on the prepared local runtime (Playwright and Pillow)."""
from io import BytesIO
import os
from pathlib import Path
from urllib.parse import urlsplit
from PIL import Image, ImageStat
from playwright.sync_api import sync_playwright

root = Path(os.environ.get('ATLAS_RUNTIME', Path(__file__).resolve().parents[1]/'build/runtime-assets')).resolve()
base = 'https://atlas.test/'


def serve(route):
    path = (root / urlsplit(route.request.url).path.lstrip('/')).resolve()
    if root in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.fulfill(status=404, body='')


def check_view(page, scale, point=None):
    dialog = page.locator('dialog[open]')
    pan = dialog.locator('[aria-label="Просмотр снимка"]')
    pan.locator('img').evaluate('img=>img.decode()')
    dialog.locator(f'[data-mag="{scale}"]').click()
    metrics = pan.evaluate("""(pan,point)=>{
        const frame=pan.firstElementChild, box=frame.getBoundingClientRect();
        const view=pan.getBoundingClientRect(), img=frame.querySelector('img').getBoundingClientRect();
        const [x,y]=point||[.5,.5];
        return [box.width/view.width,view.width,view.height,
            box.left+box.width*x-view.left,box.top+box.height*y-view.top,
            Math.max(img.left-box.left,img.top-box.top,box.right-img.right,box.bottom-img.bottom),
            pan.scrollLeft,pan.scrollTop];
    }""",point)
    factor, width, height, x, y, gap, left, top = metrics
    assert abs(factor-scale)<.02 and gap<2 and width>250 and height>100, metrics
    if scale==1:
        assert left==top==0, metrics
    else:
        assert 0<x<width and 0<y<height, metrics
    # Inspect the displayed frame, not just the decoded source behind a crop.
    if page.viewport_size['height']>=700:
        with Image.open(BytesIO(pan.screenshot())) as shot:
            assert max(ImageStat.Stat(shot).stddev[:3])>5, (page.url,metrics)
    assert dialog.evaluate('d=>d.scrollWidth<=d.clientWidth+1'), page.url


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page = browser.new_page(viewport=dict(width=393,height=820))
    page.route('**/*', serve)
    page.set_default_timeout(12000)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(base+'osteonecrosis.html?guide419=stages275#stages275')
    page.wait_for_selector('#stages275 a')
    shots=page.locator('#photos275 .a274-image')
    assert shots.count()==23
    for i,button in enumerate(shots.all()):
        button.click()
        check_view(page,1)
        check_view(page,2)
        check_view(page,3)
        page.locator('dialog[open] .a274-close').click()
        print('ARCO gallery',i+1,flush=True)
    for name in ['hip-arthritis','hip-impingement','hip-nerves','hip-stress','hip-tendons',
                 'ankle-ligaments','ankle-tendons','talar-olt','ankle-impingement','heel-pain']:
        page.goto(base+name+'.html')
        page.wait_for_selector('main .a274-image',state='attached')
        page.evaluate("document.querySelectorAll('main details').forEach(d=>d.open=true)")
        page.locator('main .a274-image:visible').first.click()
        check_view(page,2)
        page.keyboard.press('Escape')
        print(name,flush=True)
    for w,h in [(393,820),(320,740),(820,393)]:
        page.set_viewport_size(dict(width=w,height=h))
        page.goto(base+'hip-soft.html?case421=sci#sci')
        page.locator('#box [data-panel-frame]').click()
        for scale in [2,3]:
            page.locator(f'dialog[open] [data-mag="{scale}"]').click()
            for i,point in enumerate([[.21,.55],[.17,.67],[.29,.59]]):
                page.locator('dialog[open] .panel421 button').nth(i).click()
                assert page.locator(f'dialog[open] [data-mag="{scale}"]').get_attribute('aria-pressed')=='true'
                check_view(page,scale,point)
        if w==393:
            # Rotate with the first panel still enlarged. Do not reclick the zoom button.
            page.locator('dialog[open] .panel421 button').first.click()
            page.set_viewport_size(dict(width=820,height=393))
            page.wait_for_function('''()=>{
                const pan=document.querySelector('dialog[open] [aria-label="Просмотр снимка"]');
                const r=pan.firstElementChild.getBoundingClientRect(),v=pan.getBoundingClientRect();
                return v.width>700&&Math.abs(r.left+r.width*.21-v.left-v.width/2)<3&&
                    Math.abs(r.top+r.height*.55-v.top-v.height/2)<3;
            }''')
            page.set_viewport_size(dict(width=w,height=h))
            page.locator('dialog[open] .panel421 button').last.click()
        check_view(page,1)
        page.keyboard.press('Escape')
        assert page.locator('#box .panel421 [aria-pressed=true]').text_content()=='3'
        print('Sciatic nerve',w,h,flush=True)
    assert not errors,errors[:5]
    browser.close()
