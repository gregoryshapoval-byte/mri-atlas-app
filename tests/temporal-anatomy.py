"""Offline regression for the four temporal bone viewers, after prepare_runtime.
Use CHROMIUM=/path/to/chromium python tests/temporal-anatomy.py with Playwright.
"""
import json, os, hashlib
from pathlib import Path
from urllib.parse import urlsplit, unquote
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1] / 'build/runtime-assets'
base = 'https://appassets.androidplatform.net/assets/'

def serve(route):
    req = route.request.url
    if not req.startswith(base):
        return route.abort()
    f = (root / unquote(urlsplit(req).path.removeprefix('/assets/'))).resolve()
    if not f.is_relative_to(root) or not f.is_file():
        return route.fulfill(status=404, body='')
    return route.fulfill(path=f)

def read(m, what):
    return json.loads((root / f'temporal-bone-{m}-{what}.json').read_text())

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p = browser.new_page(viewport={'width':360,'height':800}, has_touch=True)
    p.route('**/*', serve)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.set_default_timeout(6200)
    for m, n, expected in [('ct',105,2196),('fiesta',55,37),('t1',94,233),('ciss',266,461)]:
        frames = [f for s in read(m,'data')['series'] for f in s['frames']]
        labels = read(m,'labels')['slices']
        assert len(frames)==len(labels)==n
        points = []
        for f in frames:
            assert hashlib.sha256((root/f['src']).read_bytes()).hexdigest()==f['sha256']
            for q in labels[f['annotation']]['points']:
                assert 0<=q['x']<f['width'] and 0<=q['y']<f['height']
                assert not any(bad in q['name'] for bad in ['(желе)','тимпанумum'])
                points.append(q)
        assert len(points)==len({q['id'] for q in points})==expected
        if m=='ct':
            assert {int(k) for k,t in labels.items() if any(q['structure']==7132 for q in t['points'])}=={16,17,18,73,74,75,76,77}
            assert all(q.get('approximate') for q in points if q['structure'] in (739001,739002,739003))
        if m=='fiesta':
            assert {k for k,t in labels.items() if any(q['structure']==920000 for q in t['points'])}=={f'ax-{j}' for j in range(45,53)}
            for j in (16,17,18):
                q = {p['structure']:p for p in labels[f'obl-{j}']['points']}
                assert len(q)==4 and all(pt['approximate'] for pt in q.values())
                assert q[920006]['x']<q[920009]['x'] and q[920007]['x']<q[920008]['x']
                assert q[920006]['y']<q[920007]['y'] and q[920009]['y']<q[920008]['y']
        p.goto(base+'temporal-bone-'+m+'.html')
        p.wait_for_selector('.screenLabels g[data-structure]', state='attached')
        if m=='ciss':
            # Decode real PNGs in Chromium. Canvas roundoff can affect low-alpha RGB.
            result = p.evaluate("""async labels=>{
              const classes=new Map(), vol={}, errors=[];
              for(const t of Object.values(labels))for(const p of t.points)
                classes.set(p.filter,p.color.slice(1).match(/../g).map(x=>parseInt(x,16)));
              let hits=0,masks=0;
              for(const [k,t] of Object.entries(labels)){
                if(!t.masks.length){if(t.points.length)throw Error(k);continue}
                const img=new Image();img.src=t.masks[0].src;await img.decode();masks++;
                const c=document.createElement('canvas'),g=c.getContext('2d');
                c.width=img.width;c.height=img.height;g.drawImage(img,0,0);
                const buf=g.getImageData(0,0,c.width,c.height).data, ids=vol[k]=new Uint8Array(buf.length/4);
                for(let i=0;i<buf.length;i+=4)if(buf[i+3]){
                  for(const [v,col] of classes)if(col.every((n,j)=>Math.abs(n-buf[i+j])<=3))ids[i/4]=v;
                  if(!ids[i/4])throw Error('unknown colour '+k);
                }
                for(const p of t.points){
                  if(ids[Math.floor(p.y)*c.width+Math.floor(p.x)]!==p.filter)errors.push(k);
                  hits++;
                }
              }
              const list=(plane,n)=>Array.from({length:n},(_,i)=>vol[plane+String(i).padStart(3,'0')]);
              const ax=list('ax-',119),cor=list('cor-',152),sag=list('sag-',133);
              let mismatched=0;
              for(let z=0;z<83;z++)for(let y=0;y<89;y++)for(let x=0;x<94;x++){
                const v=ax[z+36]?.[y*94+x]||0;
                if(v!==(cor[151-y]?.[(82-z)*94+x]||0)||v!==(sag[39+x]?.[(82-z)*89+y]||0))mismatched++;
              }
              return [hits,masks,errors,mismatched]
            }""",labels)
            assert result==[461,210,[],0],result
        print(m,n,expected,'OK',flush=True)

    for w,h in [(320,720),(360,800),(393,820),(852,393)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.goto(base+'temporal-bone-ct.html?series=ax&frame=31')
        p.wait_for_selector('.screenLabels[data-frame$="031.jpg"]')
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        for group in ('overview','facial','middle','inner','all'):
            p.locator('.tbPresets [data-group="'+group+'"]').tap()
            p.wait_for_function("document.querySelector('.screenLabels g circle')!==null")
            assert p.evaluate("[...document.querySelectorAll('.tbPresets button')].every(b=>b.scrollWidth<=b.clientWidth+1)")
        p.locator('.slice').evaluate('e=>{e.value=30;e.oninput()}')
        p.wait_for_selector('.screenLabels[data-frame$="031.jpg"]')
        p.locator('g[data-structure="7176"] circle').first.evaluate("n=>n.dispatchEvent(new MouseEvent('click',{bubbles:true}))")
        p.locator('.tbRelated button').filter(has_text='Барабанный каналец').first.click()
        assert 'Барабанный каналец' in p.locator('.pointPopup strong').inner_text()
        p.locator('.anatomyMenuButton').click()
        p.locator('.anatomyDrawer .search').fill('F1')
        p.locator('.searchResults button').first.click()
        p.wait_for_selector('.screenLabels[data-frame$="016.jpg"]')
        assert 'лабиринтный' in p.locator('.pointPopup strong').inner_text().lower()
        print('CT viewport',w,'OK',flush=True)
    shapes = {}
    for page in ['endolymphatic-sac-tumor','temporal-bone','temporal-bone-infection','facial-nerve-temporal']:
        p.goto(base+page+'.html')
        p.wait_for_selector('.tb-scheme-board svg', state='attached')
        if page=='endolymphatic-sac-tumor':
            keys=p.locator('#vestibular-aqueduct .tb-scheme').evaluate_all('nodes=>nodes.map(n=>n.dataset.scheme)')
            assert keys==['superior','aqueduct','canal+vestibule','cochlearAqueduct'],keys
        for key,shape in p.locator('[data-scheme$="+erosion"]').evaluate_all("""ns=>ns.map(n=>[n.dataset.scheme,n.querySelector('svg>g:nth-child(2)>g:last-of-type').innerHTML])"""):
            shapes.setdefault(key,[]).append(shape)
    assert sum(map(len,shapes.values()))==8 and len({v[0] for v in shapes.values()})==5
    assert not errors,errors
    print('Schemes OK')
    browser.close()
