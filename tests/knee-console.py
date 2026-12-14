"""Run after preparing runtime assets. Requires Playwright and Chromium."""
import runpy
from pathlib import Path
helpers=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with helpers['serve']() as url,helpers['sync_playwright']() as pw:
 b=helpers['launch'](pw)
 p=b.new_page(viewport=dict(width=393,height=820))
 p.set_default_timeout(6500)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
 path=helpers['ROOT']/'knee-navigator.js'
 p.route('**/knee-navigator.js',lambda route:route.fulfill(content_type='application/javascript',body=path.read_text()+'\nwindow.testLibrary=library;'))
 p.goto(url+'knee-navigator.html')
 assert not errors,errors
 result=p.evaluate("""async()=>{
  const keys=new Set(testLibrary.map(c=>c.id)),bad=[],files=new Set();
  let frames=0,photos=0,report=0,conclusion=0;
  for(const c of testLibrary){
   if(c.report)report++;
   if(c.conclusion)conclusion++;
   if(!c.sign||!c.trap||!c.diff||c.peer&&!keys.has(c.peer))bad.push(c.id);
   photos+=Number(!!c.frames.length);
   for(const f of c.frames){
    const im=new Image();im.src=f.file;
    try{await im.decode()}catch{bad.push(f.file);continue}
    const W=im.naturalWidth,H=im.naturalHeight;
    const [x,y,w,h]=f.box||[0,0,W,H],[cx,cy,z]=f.zoom;
    if(x<0||y<0||w<=0||h<=0||x+w>W+1||y+h>H+1||!(cx>=0&&cx<=1&&cy>=0&&cy<=1&&z>=1))bad.push([c.id,x,y,w,h,W,H]);
    files.add(f.file);frames++;
   }
  }
  return {ids:keys.size,photos,frames,files:files.size,report,conclusion,bad}
 }""")
 print(result)
 assert result['report']==result['conclusion']==result['ids']
 assert not result['bad'] and result['ids']>=132 and result['frames']>=243
 for w,h in [(320,640),(393,820),(852,393)]:
  p.set_viewport_size(dict(width=w,height=h))
  # Start each viewport independently after testing frame restoration.
  p.evaluate("Object.keys(sessionStorage).filter(k=>k.startsWith('knee-frame:')).forEach(k=>sessionStorage.removeItem(k))")
  p.reload()
  result=p.evaluate("""async()=>{
   const $=s=>document.querySelector(s),bad=[],low=[];
   for(const c of testLibrary){
    history.replaceState(null,'','#case='+c.id);dispatchEvent(new HashChangeEvent('hashchange'));
    if(!$('.kMore button')||$('#kTitle').textContent!==c.title||$('#kReader').scrollWidth>$('#kReader').clientWidth+1)bad.push(c.id);
    const photo=$('.kPhoto');
    if(!$('.kReview:not([open])')||!$('.kReview>summary'))bad.push(c.id+' review');
    if(photo&&!$('.kTools + :is(.ka-atlas,.kPlate) :is(svg,img)'))bad.push(c.id+' diagram');
    for(const img of document.querySelectorAll('.kPlate img'))await img.decode();
    if(photo){
     const y=photo.getBoundingClientRect().top;
     if(y>=innerHeight-100)low.push([c.id,Math.round(y)]);
     if(innerWidth===393)for(const [i,f] of c.frames.entries()){
      if(i)$('[aria-label="Следующий кадр"]').click();
      const img=$('.kPhoto img');await img.decode();
      if(img.getAttribute('src')!==f.file)bad.push(c.id+' file');
      photo.click();
      if(!img.width||!img.height)bad.push(c.id+' size');
      photo.click();
     }
    }
    for(const b of document.querySelectorAll('.kTabs button')){
     b.click();
     if(!$('.kBody section:not([hidden])')||$('.kBody').scrollWidth>$('.kBody').clientWidth+1)bad.push(c.id+' '+b.innerText)
    }
   }
   return {bad,low}
  }""")
  print(w,'bad',result['bad'][:8],'low',len(result['low']),result['low'][:6])
  assert not result['bad'] and not result['low']
  p.goto(url+'region.html?area=knee')
  p.fill('#moduleSearch','')
  assert p.locator('.kQuick+details a').count()==20
  menu=p.locator('.kQuick+details')
  menu.evaluate('d=>d.open=true')
  groups=menu.locator('details > summary')
  assert groups.count()>=3
  for opened in [True,False]:
   assert groups.evaluate_all('''(nodes,opened)=>nodes.every(n=>{
    n.parentElement.open=opened;
    return n.querySelector('.brainRowText').offsetWidth>n.clientWidth/2 && n.offsetHeight<150;
   })''',opened)
  for term in ['задний корень','дефект корня','СИФК','SIFK','передняя крестообразная связка']:
   p.fill('#moduleSearch',term)
   assert '#case=' in p.locator('.areaMatches a').first.get_attribute('href'),term
  p.fill('#moduleSearch','СИФК')
  p.locator('.areaMatches a').first.click()
  p.wait_for_selector('#kReader[open]')
  p.click('[aria-label="Следующий кадр"]')
  frame=p.get_attribute('.kPhoto img','src')
  p.click('.kReview > summary')
  p.click('.kMore button')
  assert 'SIF-ON' in p.inner_text('#kTitle')
  p.click('.kHead button')
  assert p.get_attribute('.kPhoto img','src')==frame
  p.click('.kTabs button:nth-child(4)')
  assert p.locator('.kBody textarea').is_visible()
  p.click('.kBody section:nth-child(2) button')
  p.wait_for_function("document.querySelector('.kBody [role=status]').textContent.length>0")
  p.go_back(wait_until='domcontentloaded')
  assert p.input_value('#moduleSearch')=='СИФК'
  p.goto(url+'knee-navigator.html')
  p.select_option('#zone','meniscus')
  p.locator('#features summary').click()
  obs=p.locator('#observations select')
  obs.first.select_option('present')
  assert 'Совпадают все' in p.inner_text('#results')
  p.locator('#results article a').first.click()
  p.wait_for_selector('#kReader[open]')
  p.go_back()
  assert obs.first.input_value()=='present'
  obs.nth(1).select_option('present')
  assert 'Частичное совпадение' in p.inner_text('#results')
  p.fill('#query','абвгд')
  assert 'Убрать запрос' in p.inner_text('#results')
  p.click('#results button')
  assert not p.input_value('#query')
  p.click('#reset')
  assert not errors,errors[:5]
 b.close()
