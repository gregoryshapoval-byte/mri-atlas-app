"""Measure local browser navigation and live JS heap. No patient data is collected."""
import os, json
from playwright.sync_api import sync_playwright
base=os.getenv('ATLAS_URL','http://127.0.0.1:8153/').rstrip('/')+'/'
pages=['knee-sif.html','morton-neuroma.html','index.html','region.html?area=brain','brain-infections.html?condition306=abscess#neuro306','prostate-cancer.html?case338=bcg-gp#real338','orads-mri.html?acute21=1#acute21','spine-guide.html?post21=disc#postop']
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for i in range(int(os.getenv('RUNS','3'))):
        for name in pages:
            p=b.new_page(viewport=dict(width=393,height=820))
            errors=[]
            p.on('pageerror',lambda e: errors.append(str(e)))
            p.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
            c=p.context.new_cdp_session(p)
            p.goto(base+name,timeout=90000)
            p.wait_for_timeout(300)
            row=p.evaluate("""()=>{
              const nav=performance.getEntriesByType('navigation')[0],r=performance.getEntriesByType('resource');
              return {ready:Math.round(nav.domContentLoadedEventEnd),load:Math.round(nav.loadEventEnd),
                bytes:r.reduce((s,e)=>s+e.decodedBodySize,0),requests:r.length,
                nodes:document.querySelectorAll('*').length, images:r.filter(e=>e.initiatorType==='img').length}
            }""")
            c.send('HeapProfiler.collectGarbage')
            row['heap']=c.send('Runtime.getHeapUsage')['usedSize']
            if name=='index.html':
                row['queries']=p.evaluate("""()=>{
                  const input=document.querySelector('#areaSearch');
                  return ['перекрут придатков','PI-RADS','эндометриоз','эпидуральный абсцесс','Шизас','БЦЖ простатит'].map(q=>{
                    const t=performance.now();input.value=q;input.dispatchEvent(new Event('input',{bubbles:true}));
                    return Math.round((performance.now()-t)*10)/10;
                  });
                }""")
            print(json.dumps(dict(page=name,run=i,**row,errors=errors)),flush=True)
            p.close()
            assert not errors,errors
    b.close()
