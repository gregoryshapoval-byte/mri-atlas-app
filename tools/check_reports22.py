"""Direct stage buttons, compact width and worksheet fallback."""
from pathlib import Path
from urllib.parse import urlparse
import os
from playwright.sync_api import sync_playwright
root=Path(os.environ.get('ATLAS_RUNTIME',Path(__file__).resolve().parents[1]/'build/runtime-assets')).resolve()
base='https://atlas.test/'
def serve(route):
    f=(root/urlparse(route.request.url).path.lstrip('/')).resolve()
    if root in f.parents and f.is_file():route.fulfill(path=f)
    else:route.fulfill(status=404,body='')
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
    p=b.new_page(viewport=dict(width=320,height=700))
    p.set_default_timeout(12000)
    p.route('**/*',serve)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.goto(base+'osteonecrosis.html')
    for photo,expected in zip(['chen4','chen5','arco3a','arco3b','chen7','chen6'],['v22-135','v22-136','v22-137','collapse','v22-138','arco-no-depth']):
        p.locator('#case275-'+photo+' > button').filter(has_text='Описание и заключение').click()
        dlg=p.locator('dialog.f18[open]')
        dlg.wait_for()
        assert dlg.locator('.casePair421').get_attribute('data-example')==expected,photo
        assert dlg.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        dlg.evaluate('e=>e.close()')
    for page in ['brain-infections','prostate-cancer','breast-mri','stroke','cervical-cancer']:
        p.goto(base+page+'.html')
        p.wait_for_selector('#reportCards [data-worksheets22]',state='attached')
        assert p.evaluate("""()=>{const more=document.querySelector('[data-worksheets22]');return !more.open&&more.querySelector('.reportText')!==null}""")
        p.locator('#reportCards > button').evaluate('e=>e.click()')
        dlg=p.locator('dialog.f18[open]')
        dlg.wait_for()
        assert not dlg.locator('input,textarea').count()
        pair=dlg.locator('.casePair421')
        first=pair.inner_text()
        dlg.get_by_role('button',name='Далее',exact=True).click()
        assert pair.inner_text()!=first
        dlg.get_by_role('button',name='Назад',exact=True).click()
        assert pair.inner_text()==first
        assert dlg.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        print(page,'OK')
    assert not errors,errors
    b.close()
