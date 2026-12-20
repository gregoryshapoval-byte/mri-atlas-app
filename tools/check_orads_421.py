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
    p.goto(base+'orads-mri.html')
    p.wait_for_selector('#ov-pattern',state='attached',timeout=3000)
    def choose(key,value):
        p.select_option('#ov-'+key,value,force=True)
    for k,v in [('context','routine'),('adequate','yes'),('origin','adnexal'),('implants','no'),('pattern','hem'),('menopause','pre'),('size','le3')]:
        choose(k,v)
    for field,value,score,criterion in [('size','le3',1,'luteum'),('size','gt3','',''),('wall','none',2,'blood'),('wall','smooth',3,'bloodWall'),('menopause','post',3,'bloodWall'),('wall','unknown',0,'incomplete'),('pattern','endo',2,'endo'),('pattern','endoMulti',3,'multi')]:
        choose(field,value)
        assert p.locator('#ovResult').get_attribute('data-score')==str(score),p.locator('#ovResult').text_content()
        if criterion:
            p.locator('#ovResultActions button').first.evaluate('b=>b.click()')
            assert p.input_value('#ovCriterion')==criterion,(criterion,p.input_value('#ovCriterion'))
            p.locator('#ovGuideContent summary').evaluate('b=>b.click()')
            report=p.locator('#ovGuideContent .ovWorked').text_content()
            assert 'O-RADS MRI '+str(score) in report,report
            if criterion in ['blood','bloodWall','luteum']: assert 'геморраги' in report.lower()
            if criterion=='multi': assert 'многокамерная эндометриома' in report.lower() and 'Связанный МР-пример' not in p.locator('#ovGuideContent').text_content()
    for query in ['эндометриома','эндометриоидная киста']:
        p.locator('#ovFilter').evaluate('(e,q)=>{e.value=q;e.dispatchEvent(new Event("input"))}',query)
        assert p.locator('#ov-endo').count()
        p.locator('#ov-endo button').filter(has_text='Описание').first.evaluate('b=>b.click()')
        assert 'Описание по кадрам' in p.locator('#ov-endo').text_content()
    print('O-RADS MRI OK',errors)
    browser.close()
    assert not errors,errors[:5]
