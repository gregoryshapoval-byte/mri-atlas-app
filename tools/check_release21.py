"""Offline preflight on a prepared runtime. Set CHROMIUM and ATLAS_URL."""
import os
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path(os.getenv('ROOT', Path(__file__).resolve().parents[1]/'build/runtime-assets'))
base = os.getenv('ATLAS_URL','http://127.0.0.1:8153/').rstrip('/')+'/'
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p = browser.new_page(viewport=dict(width=320,height=720))
    p.set_default_timeout(60000)
    errors,requests = [],[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('request',lambda r: requests.append(r.url))
    p.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
    p.goto(base+'index.html')
    index = base+'search252-data.js'
    assert index not in requests
    paths = p.evaluate("""async()=>{
        const {regions}=await import('./anatomy-regions.js');
        const {guideRows}=await import('./guide-data419.js');
        const {directCases}=await import('./search252-core.js');
        const {regionalGuide}=await import('./regional-guide.js');
        const {catalog}=await import('./search252-catalog.js');
        const plans=regions.map(r=>regionalGuide(r.id));
        if(plans.length!==19 || plans.some(v=>!v||v.pins.length!==3))throw Error('Missing region or shortcuts');
        for(const [area,url,title] of guideRows){
            if(!directCases(title,area).some(h=>h.url===url))throw Error('Lost route '+title);
        }
        const groups=plans.flatMap(a=>a.groups);
        return {catalog:catalog.map(v=>v.url),guide:guideRows.map(g=>g[1]),
                pins:plans.flatMap(v=>v.pins.map(i=>i.url)),links:groups.flatMap(g=>g.links.map(i=>i.url))};
    }""")
    for group,urls in paths.items():
        missing=[s for s in urls if not (root/urlsplit(s).path).is_file()]
        assert not missing,missing
        print(group,len(urls),flush=True)
    assert len(set(paths['guide']))==len(paths['guide'])>=256
    assert index not in requests
    # Change query twice while the full index is pending. No stale render is allowed.
    p.evaluate("""()=>{
      const i=document.querySelector('#areaSearch');
      for(const q of ['БЦЖ простатит','перекрут придатков','']){
        i.value=q;i.dispatchEvent(new Event('input',{bubbles:true}));
        if(q && !document.querySelector('#searchList252 a'))throw Error('Shortcut unavailable');
      }
    }""")
    p.evaluate("async()=>await (await import('./search252.js')).loadFullSearch()")
    assert requests.count(index)==1 and p.is_visible('#areas') and not p.input_value('#areaSearch')
    for q,key in [('высокий транссфинктерный свищ','vo-high'),('гранулематозный простатит','bcg-gp')]:
        p.fill('#areaSearch',q)
        assert p.locator('#searchList252 a[href*="'+key+'"]').count(),q
    p.locator('#searchList252 a').first.click()
    p.wait_for_selector('#real338 .primary4-viewport img')
    p.go_back()
    p.wait_for_selector('#searchList252 a[href*="bcg-gp"]')
    assert p.input_value('#areaSearch')=='гранулематозный простатит'
    assert not errors,errors
    print('PASS deferred loading, active query, full-text matches, return')
    browser.close()
