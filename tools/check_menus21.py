"""Regression for all region menus. Works offline on the prepared runtime."""
import os
from pathlib import Path
from urllib.parse import unquote,urlsplit
from playwright.sync_api import sync_playwright

root=(Path(__file__).resolve().parents[1]/'build/runtime-assets').resolve()
base='https://appassets.androidplatform.net/assets/'
def serve(route):
    path=unquote(urlsplit(route.request.url).path)
    f=(root/path.removeprefix('/assets/')).resolve()
    if not f.is_relative_to(root) or not f.is_file():
        route.fulfill(status=404,body='')
    else:
        route.fulfill(path=f)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=browser.new_page(viewport=dict(width=320,height=740))
    p.route('**/*',serve)
    p.set_default_timeout(120000)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
    p.goto(base+'index.html')
    ids=p.evaluate("async()=> (await import('./anatomy-regions.js')).regions.map(r=>r.id)")
    assert len(ids)==19
    total=0
    for area in reversed(ids):
        print('Checking',area,flush=True)
        p.goto(base+'region.html?area='+area)
        result=p.evaluate("""async area=>{
          const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
          const {regions}=await import('./anatomy-regions.js');
          const {regionalGuide}=await import('./regional-guide.js');
          const check=(v,m)=>{if(!v)throw Error(area+' '+m)};
          check($('.compactRegion18 #heading')&&!$('.sectionCard'),'header/cards');
          check($('.areaShortcuts')&&all('.areaGuide419 a').length===3,'personal/pins');
          check(all('.brainRow img').every(i=>i.src.startsWith('data:image/svg+xml')),'icons');
          const links=()=>new Set(all('main a[href]').filter(a=>!a.closest('[data-repeat21],.qGrid[hidden]')).map(a=>a.getAttribute('href')));
          const before=links();
          for(const a of all('main a[data-repeat21]'))check(before.has(a.getAttribute('href')),'missing '+a.href);
          const fold=$('.atlasQuick .qHead button');
          if(fold){
           fold.click();
           for(const a of all('#cards a.brainRow[href]'))check(links().has(a.getAttribute('href')),'lost on fold '+a.href);
           fold.click();
          }
          if(area==='pelvis'||area==='temporal-bone'){
           for(const item of regions.find(r=>r.id===area).items)check(before.has(item.url),item.url);
          }
          for(const d of all('#cards details'))d.open=true;
          const input=$('#moduleSearch');
          const query=q=>{input.value=q;input.dispatchEvent(new Event('input',{bubbles:true}))};
          const term=area==='pelvis'?'Прямая кишка':area==='temporal-bone'?'Лабиринт':area==='bones'?'перелом':$('.areaGuide419 a').textContent;
          for(const pin of all('.areaGuide419 a')){
           query(pin.textContent);
           check(all('.areaMatches a,#cards a').some(a=>a.href===pin.href),'pin '+pin.textContent);
           check($('#noModules').hidden,'empty '+pin.textContent);
          }
          query(term);
          const hit=!!$('.areaMatches a,#cards a');
          check(hit,'search '+term);
          query('');
          $('.guidePair419 button:last-child').click();
          const groups=all('#guide419 .regionalWork');
          check(groups.length===regionalGuide(area).groups.length,'work groups');
          const select=$('.findingJump21');
          if(groups.length>1){
            select.value=String(groups.length-1);select.dispatchEvent(new Event('change'));
            check(document.activeElement===all('#guide419 h3').at(-1),'jump');
          }
          for(const g of groups){
           await g.querySelector('[data-mode=photos]').onclick();
           check(g.querySelector('.viewport419 img'),'viewer');
           await g.querySelector('[data-mode=report]').onclick();
           const pair=g.querySelector('.casePair421');
           check(pair?.offsetHeight&&!g.querySelector('textarea,[contenteditable]'),'read-only example');
           for(const key of ['description','conclusion']){
            check(pair.querySelector('[data-section='+key+'] p')?.textContent.trim(),key);
           }
           await g.querySelector('[data-mode=report]').onclick();
          }
          return [groups.length,term,hit,before.size];
        }""",area)
        total+=result[0]
        for width in (320,384,393,820):
            p.set_viewport_size(dict(width=width,height=393 if width==820 else 820))
            assert p.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('#guide419').scrollWidth<=document.querySelector('#guide419').clientWidth+1"),area
        p.evaluate("""()=>{document.querySelector('#guide419').close();for(const d of document.querySelectorAll('#cards details'))d.open=true}""")
        for width in (820,393,384,320):
            p.set_viewport_size(dict(width=width,height=393 if width==820 else 820))
            assert p.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+1"),area
        print(area,result,flush=True)
    assert total==46 and not errors,(total,errors)
    print('PASS',len(ids),total)
    browser.close()
