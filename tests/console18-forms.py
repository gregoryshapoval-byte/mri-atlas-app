"""Real module imports, read-only examples and modal behavior on an isolated viewer shell."""
from pathlib import Path
import os,json
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]/'runtime-overrides/380'
def serve(r):
    f=base/urlparse(r.request.url).path.split('/')[-1]
    if f.suffix=='.js':
        return r.fulfill(path=f,content_type='application/javascript')
    if r.request.resource_type=='document':
        return r.fulfill(content_type='text/html',body='<meta charset=utf-8><main><h1>Проверка</h1><div id="clinicalDraft"></div></main><script type=module src="atlas-references.js"></script>')
    r.abort()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
    p=browser.new_page(has_touch=True)
    p.set_default_timeout(15000)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.route('**/*',serve)
    p.goto('https://atlas.test/prostate-cancer.html')
    p.locator('#formLink18').click()
    d=p.locator('dialog.f18[open]')
    assert not d.locator('textarea,input,[contenteditable]').count()
    assert '11 мм' in d.locator('[data-section=description]').inner_text()
    assert 'PI-RADS 4' in d.locator('[data-section=conclusion]').inner_text()
    d.locator('summary').first.click()
    d.get_by_text('Источники и редакции').click()
    popup=p.locator('dialog.atlasCitation[open]')
    assert 'PI-RADS' in popup.inner_text()
    popup.locator('button').first.click()
    assert d.is_visible()
    d.locator('.fTop button').click()
    p.goto('https://atlas.test/knee-navigator.html#case=meniscus-ramp')
    p.locator('#formLink18').click()
    assert d.locator('select').input_value()=='ramp'
    initial=d.locator('.casePair421').inner_text()
    for key,word in [('acl','частичного'),('aclall','Полный разрыв')]:
        d.locator('select').select_option(key)
        assert word in d.locator('[data-section=conclusion]').inner_text()
        assert initial!=d.locator('.casePair421').inner_text()
    p.keyboard.press('Escape')
    p.locator('#formLink18').click()
    assert initial==d.locator('.casePair421').inner_text()
    d.locator('.fTop button').click()
    for w,h in [(320,640),(360,800),(393,852),(852,393)]:
        p.set_viewport_size(dict(width=w,height=h))
        print(w,p.evaluate("""async()=>{
         const {forms,openForms,blankForm,forRegion,kneeForm}=await import('./report-forms18.js');
         if(!kneeForm('cruciate-acl-complete').conclusion.includes('полного разрыва')||
            !kneeForm('cruciate-acl-partial').conclusion.includes('частичного разрыва'))throw Error('ACL');
         const {documents}=await import('./atlas-references.js');
         const regions=['foot','brain','orbits','knee','wrist','shoulder','breast','male-pelvis','female-pelvis'];
         if(new Set(regions.flatMap(forRegion)).size!==forms.length)throw Error('missing form');
         if(forRegion('foot').length!==19||forRegion('spine').length)throw Error('scope');
         for(const f of forms){
          if(!f.doubt||!f.limit||f.refs.some(id=>!documents[id])||!blankForm(f).conclusion.startsWith('['))throw Error(f.id);
          openForms([f],null);
          const d=document.querySelector('dialog.f18[open]');
          d.querySelectorAll('details').forEach(n=>n.open=true);
          if(d.scrollWidth>d.clientWidth+1)throw Error('width '+f.id);
          for(const n of d.querySelectorAll('button,summary,textarea,a')){
           const r=n.getBoundingClientRect();
           if(r.height<44||r.left<0||r.right>innerWidth+1)throw Error(f.id+' '+n.textContent);
          }
          if(d.querySelector('textarea,input')||d.querySelector('[data-section=description] p').textContent!==f.description)throw Error(f.id);
          d.close();
         }
         return forms.length;
        }"""))
    for name in ['spine-mri','hip-mri']:
        p.goto('https://atlas.test/'+name+'.html')
        assert not p.locator('#formLink18').count()
    assert not errors,errors
    browser.close()
