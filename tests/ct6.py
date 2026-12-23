"""Run after prepare_runtime, passing a private MRIAtlas-CT6.zip as argv[1].
No source media are copied into assets or test fixtures.
"""
from pathlib import Path
import os, sys, tempfile
from urllib.parse import urlsplit,unquote
from playwright.sync_api import sync_playwright
base='https://appassets.androidplatform.net/assets/'
root=Path(__file__).resolve().parents[1]/'build/runtime-assets'
package=Path(sys.argv[1]).resolve()
assert package.is_file()
def serve(route):
    u=route.request.url
    if not u.startswith(base):
        return route.abort()
    f=(root/unquote(urlsplit(u).path.removeprefix('/assets/'))).resolve()
    if not f.is_relative_to(root) or not f.is_file():
        return route.fulfill(status=404,body='')
    return route.fulfill(path=f)
def show(p,path):
    p.goto(base+path)
def loaded(p):
    p.wait_for_function("""()=>document.querySelector('#photo').hasAttribute('data-frame')
    && document.querySelector('#slice').naturalWidth>0""")
def snap(p,key):
    if os.getenv('CT6_CAPTURE'):
        p.screenshot(path=os.path.join(os.environ['CT6_CAPTURE'],key+'.png'))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=browser.new_page(viewport={'width':360,'height':800},has_touch=True)
    p.route('**/*',serve)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.set_default_timeout(12000)
    show(p,'index.html')
    p.wait_for_selector('a[href="ct6.html"]')
    snap(p,'ctHome')
    p.locator('a[href="ct6.html"]').first.click()
    p.wait_for_function("()=>typeof document.getElementById('file')?.onchange==='function'")
    p.locator('#file').set_input_files({'name':'test.zip','mimeType':'application/zip','buffer':b'broken'})
    p.wait_for_function("()=>document.getElementById('message').textContent.includes('не совпадает')")
    with p.expect_file_chooser() as picker:
        p.locator('#install').click()
    picker.value.set_files(package)
    p.wait_for_selector('#remove')
    p.reload()
    p.wait_for_selector('#remove')
    snap(p,'ctModules')
    print('Import and reload OK',flush=True)
    data=p.evaluate("""async()=>{
      const {database,run,indexModule}=await import('./ct6-store.js');
      const {modules,sourceIndex}=await import('./ct6-modules.js');
      const {points}=await import('./ct6-marks.js');
      const db=await database(),totals=[];
      for(const m of modules){
        let n=0,marks=0;
        const images=await indexModule(m,await run(db,s=>s.get(m.id)));
        const visited=new Set(),masks=new Set();
        for(const [series,frame,arr] of points[m.id]){
          if(!m.series[series]||frame>=m.series[series][1]||arr.some(([x,y,name])=>x<=0||x>=100||y<=0||y>=100||!name))throw Error(m.id);
          marks+=arr.length;
        }
        for(const [s,desc] of m.series.entries()){
          for(let j=0;j<desc[1];j++){
            for(let w=0;w<(m.windows&&!desc[3]?2:1);w++){
              const {jpeg,mask}=sourceIndex(m,s,j,w);
              const [pic,color]=images(s,j,w);
              if(visited.has(jpeg))throw Error('repeated source index');
              visited.add(jpeg);
              const image=await createImageBitmap(pic);
              if(image.width<250||image.height<250)throw Error('thumbnail');
              if(color&&!masks.has(mask)){
                const layer=await createImageBitmap(color);
                if(layer.width!==image.width||layer.height!==image.height)throw Error('mask size');
                masks.add(mask);layer.close();
              }
              image.close();n++;
            }
          }
        }
        totals.push([m.id,n,masks.size,marks]);
      }
      const face=await run(db,s=>s.get('facePoints'));
      if(face){
        const groups=new Set(),review=new Set();
        let main=0,flagged=0;
        for(const row of face.frames){
          if(!row.some(a=>!a[5]))throw Error('Empty frame');
          for(const [x,y,t,g,color,why] of row){
            if(!(x>=0&&x<560&&y>=0&&y<512&&t&&face.groups[g]&&/^#[a-f0-9]{6}$/i.test(color)))throw Error('Bad point');
            (why?review:groups).add(g);
            if(why)flagged++;else main++;
          }
        }
        const r3=face.revision===3,updated=face.revision===2||r3;
        if(updated){
          const recovered=face.frames.flat().filter(a=>a[6]==='track');
          if(recovered.length!==246||recovered.filter(a=>!a[5]).length!==(r3?151:179))throw Error('Incorrect recovery counts');
        }
        if(main!==(r3?7509:updated?7554:7088)||flagged!==(r3?585:updated?548:815)||groups.size!==20)throw Error('Incorrect layer');
        totals[0][3]=main+flagged;
      }
      return totals;
    }""")
    print(data,flush=True)
    assert [row[1:3] for row in data]==[[420,210],[174,87],[259,0],[1462,0],[330,0],[636,0]]
    if data[0][3]>26:
        show(p,'ct6.html?area=face')
        loaded(p)
        r3=(root/"ct-face-private.js").exists() or data[0][3]==8094
        revised=r3 or data[0][3]==8102
        if r3:
            p.locator('#plane').select_option(index=0)
            p.locator('#frame').evaluate('e=>{e.value=71;e.oninput({target:e})}')
            loaded(p)
            p.locator('#dots button[aria-label="Медиальная крыловидная мышца"]').evaluate('e=>e.click()')
            p.click('#checkPoint')
            p.wait_for_function("()=>[...document.querySelectorAll('#refCheck img')].every(i=>i.naturalWidth===560)")
            assert '№72' in p.inner_text('#ref0 output')
            p.click('#ref0 [data-step="1"]')
            assert '№73' in p.inner_text('#ref0 output')
            p.click('#refWindow')
            p.click('#refReset')
            assert '№72' in p.inner_text('#ref0 output')
            p.click('#refClose')
            assert p.input_value('#frame')=='71'
        assert p.locator('#category option').count()==(22 if revised else 21)
        if revised:
            for count in ((151,95) if r3 else (179,67)):
                p.locator('#category').select_option(value='-2')
                loaded(p)
                assert str(count) in p.locator('#category option:checked').inner_text()
                assert 'По соседним срезам' in p.locator('#caption').text_content()
                p.locator('#reviewLayer').click()
                loaded(p)
        p.locator('#category').select_option(label='Нервы и узлы')
        loaded(p)
        p.reload()
        loaded(p)
        assert p.locator('#category option:checked').inner_text()=='Нервы и узлы'
        p.locator('#marks').click()
        p.locator('#query').fill('языкоглоточный')
        p.locator('#results button').first.click()
        loaded(p)
        was=p.locator('#photo').get_attribute('data-frame')
        p.locator('#focusNext').click()
        loaded(p)
        assert p.locator('#photo').get_attribute('data-frame')!=was
        assert 'Языкоглоточный' in p.locator('#caption').text_content()
        p.locator('#clearFocus').click()
        p.locator('#reviewLayer').click()
        loaded(p)
        assert p.locator('#caption small').count()==1
        p.locator('#reviewLayer').click()
        loaded(p)
        print('Face annotations, review, filtering and lookup OK',flush=True)
    for id,_,_,_ in data:
        show(p,'ct6.html?area='+id)
        loaded(p)
        assert p.locator('#dots button').count()>0
        p.locator('#marks').click()
        p.locator('#results button').last.click()
        loaded(p)
        assert p.locator('#dots button[aria-pressed=true]').count()==1
        for index in range(p.locator('#plane option').count()):
            p.locator('#plane').select_option(index=index)
            loaded(p)
            if p.locator('#windows').is_visible():
                for button in p.locator('#windows button').all():
                    old=p.locator('#frame').input_value()
                    button.click()
                    loaded(p)
                    assert old==p.locator('#frame').input_value()
            p.locator('#frame').evaluate('e=>{e.value=e.max;e.oninput({target:e})}')
            loaded(p)
            assert p.locator('#next').is_disabled()
            p.locator('#prev').click()
            loaded(p)
        p.locator('#plane').select_option(index=0)
        p.locator('#jump').click()
        loaded(p)
        old=p.locator('#frame').input_value()
        p.reload()
        loaded(p)
        assert p.locator('#frame').input_value()==old
        if id in ['face','shoulder','elbow','knee']:
            p.locator('#compare').click()
            p.wait_for_function("()=>document.querySelector('#mrImage')?.naturalWidth>0")
            p.locator('#mrNext').click()
            assert p.locator('#frame').input_value()==old
            snap(p,'compare-'+id)
            p.locator('#closeMR').click()
        for w,h in [(320,720),(852,393),(360,800)]:
            p.set_viewport_size(dict(width=w,height=h))
            p.wait_for_timeout(70)
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth && document.querySelector('#canvas').clientHeight>100"),(id,w)
        print(id,'controls OK',flush=True)
    for area,id in [('knee','knee'),('shoulder','shoulder'),('elbow','elbow'),('orbits','face'),('face-neck','face')]:
        show(p,'region.html?area='+area)
        p.locator('a[href="'+("ct-face.html" if id=="face" else "ct6.html?area="+id)+'"]').first.click()
        if id=='face':p.wait_for_selector('.screenLabels circle')
        else:loaded(p)
        show(p,('face-neck' if id=='face' else id)+'-mri.html')
        p.locator('.viewerSets a[href="'+("ct-face.html" if id=="face" else "ct6.html?area="+id)+'"]').wait_for()
        snap(p,'ctmri-'+id)
    show(p,'index.html')
    for id,q in [('chest','КТ грудной клетки'),('face','КТ орбит'),('heart','КТ сердца'),('shoulder','КТ плеча'),('elbow','КТ локтя'),('knee','КТ колена')]:
        p.locator('#areaSearch').fill(q)
        p.locator('#searchList252 a[href*="'+("ct-face.html" if id=="face" else "ct6.html?area="+id)+'"]').first.wait_for()
    show(p,'ct6.html')
    p.on('dialog',lambda dialog:dialog.accept())
    p.locator('#remove').click()
    p.wait_for_function("()=>document.querySelectorAll('#list a[href=\"#transfer\"]').length>=5 && document.querySelector('#remove').hidden")
    assert not errors,errors
    print('Navigation, global search and deletion OK')
    browser.close()
