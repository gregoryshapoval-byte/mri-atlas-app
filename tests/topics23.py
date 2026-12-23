"""CHROMIUM=/path/to/chromium python tests/topics23.py after prepare_runtime.py."""
import os
from playwright.sync_api import sync_playwright, TimeoutError as PlaywrightTimeout
from pathlib import Path
from urllib.parse import unquote,urlsplit
root=Path(__file__).resolve().parents[1]/'build/runtime-assets'
base='https://appassets.androidplatform.net/assets/'
def serve(route):
 u=route.request.url
 if not u.startswith(base):return route.abort()
 f=(root/unquote(urlsplit(u).path.removeprefix('/assets/'))).resolve()
 if f.is_relative_to(root) and f.is_file():return route.fulfill(path=f)
 return route.fulfill(status=404,body='')
def init(pw):
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':354,'height':768},has_touch=True)
 p.set_default_timeout(3900);p.route('**/*',serve)
 p.on('pageerror',lambda e: print('err',e))
 return b,p

def verify(p):
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 def show(link,selector):
  p.goto(base+link);p.locator(selector).first.wait_for(state='visible')
 p.set_default_timeout(6200)
 show('region.html?area=knee','a')
 p.get_by_text('RAMP',exact=True).first.click()
 root=p.locator('.knee-ramp[open]')
 root.locator('.ka-tabs23').wait_for()
 assert root.get_attribute('data-current23')=='ramp-type1'
 seen=[];diagrams=[]
 for topic in ['ramp-type1','ramp-type2','ramp-type3a','ramp-type3b','ramp-type4a','ramp-type4b','ramp-type5','ramp','ramp-repair-followup','zip-lateral','zip-taneja']:
  if topic=='zip-lateral':show('knee-navigator.html?quickFrame=0#case=meniscus-zip-lateral','#zipKnee[open] .ka-tabs23')
  root.locator('[data-variant="'+topic+'"]').evaluate('b=>b.click()')
  assert root.get_attribute('data-current23')==topic
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
  if topic.startswith('ramp-type'):
   d=root.locator('.ka-defect').inner_html()
   assert d and d not in diagrams,(topic,d)
   diagrams.append(d)
   root.locator('.ka-mode button').first.evaluate('b=>b.click()')
   assert not root.locator('.ka-defect').inner_html()
   root.locator('.ka-mode button').last.evaluate('b=>b.click()')
   assert root.locator('.ka-defect').inner_html()==d
  if topic=='ramp-type5':assert '15-b' in root.locator('.ka-pair img').last.get_attribute('src')
  if topic=='ramp-repair-followup':assert not root.locator('.ka-mode').is_visible()
  prev=root.locator('.ka-ctrl23 button').first
  if prev.is_enabled():prev.evaluate('b=>b.click()')
  while True:
   state=root.evaluate("""async r=>{const imgs=r.querySelectorAll('.ka-pair img');await Promise.all([...imgs].map(i=>i.decode()));return [imgs[1].src,r.report23]}""")
   src,r=state
   assert src not in seen and r.get('description') and r.get('conclusion'),state
   seen.append(src)
   root.locator('.ka-axial').evaluate('b=>b.click()')
   dlg=p.locator('dialog.f18[open]')
   dlg.wait_for()
   for section in ['description','conclusion']:
    assert dlg.locator('[data-section='+section+'] p').inner_text()==r[section],(topic,section)
   assert dlg.locator('[data-differential]').count()==1
   dlg.evaluate('d=>d.close()')
   nxt=root.locator('.ka-ctrl23 button').last
   if nxt.is_disabled():break
   nxt.evaluate('b=>b.click()')
  print(topic,len(seen),flush=True)
 assert len(seen)==25 and len(diagrams)==7
 root.locator('.ka-pair .image266').last.evaluate('b=>b.click()')
 p.locator('#zoom266[open]').wait_for()
 p.locator('#prev266').click()
 assert 'fig18-a' in p.locator('#zoomImage266').get_attribute('src')
 p.locator('#close266').click()
 p.reload();root.locator('[data-variant=zip-taneja][aria-pressed=true]').wait_for()
 show('region.html?area=knee','a')
 p.get_by_text('Мениски',exact=True).first.click()
 p.locator('dialog[open] button:visible').filter(has_text='Задний рог у капсулы').last.click()
 p.locator('dialog[open] a[href*="ramp"]:visible').first.click()
 root.locator('[data-variant=ramp-type3b]').click()
 root.locator('.ka-ctrl23 button').last.evaluate('b=>b.click()')
 p.reload();root.locator('[data-variant=ramp-type3b][aria-pressed=true]').wait_for()
 assert 'fig9-b' in root.locator('.ka-pair img').last.get_attribute('src')
 p.go_back();p.locator('dialog[open] a[href*="ramp"]:visible').first.wait_for()
 print('return ok',flush=True)
 for url,key in [('knee.html?attachment=0&example=0#rampClassification335','ramp-type4b'),('knee.html?meniscus266=ramp-type1','ramp-type1'),('knee-navigator.html#case=post-ramp','ramp-repair-followup'),('knee.html#case266-ramp-type4a','ramp-type4a')]:
  show(url,'.knee-ramp[open][data-current23='+key+'] .ka-tabs23')
  print('alias',key,flush=True)
 for page in ['shoulder-instability.html?bone=hill&frame=0','perianal-cases.html?case252=aly-1&frame=0#cases']:
  show(page,'#related23');p.locator('#related23').click()
  pane=p.frame_locator('dialog[open] iframe')
  pane.locator('#parksDiagrams' if page.startswith('perianal') else '#viewport, #flat419').first.wait_for(state='attached')
  p.locator('dialog[open] > button').first.click()
  assert page.split('?')[0] in p.url
  print('mode',page,flush=True)
 show('index.html','#areaSearch')
 for term in ['рамп 3б','RAMP IIIB','RAMP тип 3b','рамп тип 3б']:
  p.locator('#areaSearch').fill(term)
  p.locator('.searchCard252 a[href*="ramp-type3b"]').first.wait_for()
  href=p.locator('.searchCard252 a').first.get_attribute('href')
  print(term,href,flush=True)
  assert 'ramp-type3b' in href
 assert not errors,errors[:4]

def groups_test(p):
 p.goto(base+'index.html')
 groups=p.evaluate("""async()=>{const {groups}=await import('./groups23.js');return groups}""")
 areas=list(dict.fromkeys(g[0] for g in groups))
 assert len(areas)==19
 for area in areas:
  seen=set()
  for a,title,links in groups:
   if a!=area:continue
   for label,url in links:
    page=url.split('?')[0].split('#')[0]
    if page in seen or page in ['knee-navigator.html','region.html','knee.html'] or '-mri.html?series' in url:continue
    seen.add(page)
    p.goto(base+url)
    # The optional module is dynamically imported, sometimes after window.load.
    try:
     p.wait_for_function("document.documentElement.dataset.related23==='1' || !!document.querySelector('dialog[open]')",timeout=1800)
    except PlaywrightTimeout:
     continue
    # Related links mount on the next animation frame. A route change can
    # replace the button between a locator count and a second lookup.
    opened=p.evaluate("""async()=>{
      await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())));
      const b=document.querySelector('#related23');
      if(!b || !b.checkVisibility({visibilityProperty:true}) ||
         b.innerText!=='По теме' || document.querySelector('dialog[open]'))return false;
      b.click();
      return true;
    }""")
    if not opened:continue
    links_in_sheet=p.locator('dialog[open][aria-label="По теме"] section a')
    link=links_in_sheet.first
    link.wait_for(state='visible')
    print(area,links_in_sheet.count(),url,flush=True)
    href=link.get_attribute('href')
    assert (root/urlsplit(href).path).is_file(),href
    before=p.url
    link.click()
    p.wait_for_url(lambda target:target!=before and target.startswith(base) and
                   urlsplit(target).path.endswith('.html'),wait_until='domcontentloaded')
    break
   else:continue
   break
  else:raise AssertionError(area)

def profiles_test(p):
 for n,url in enumerate(['knee-sif.html?guide=sifk&frame=1#ligGuide','cruciate-ligaments.html?guide=acl-partial#ligGuide','collateral-ligaments.html?guide=mcl-edema#ligGuide','cartilage.html?guide=signal#ligGuide']):
  p.goto(base+url);p.wait_for_selector('#lgCase')
  result=p.evaluate("""async()=>{
  let failed=[],seen=0;
  let sel=document.querySelector('#ligGuide select');
  for(const opt of sel.options){
   sel.value=opt.value;sel.dispatchEvent(new Event('change'));
   const total=document.querySelectorAll('#ligGuide [data-panel]').length||1;
   for(let i=0;i<total;i++){
    document.querySelectorAll('#ligGuide [data-panel]')[i]?.click();
    const root=document.querySelector('#ligGuide'),r=root.report23;
    await Promise.all([...root.querySelectorAll('.lgPhoto img')].map(img=>img.decode()));
    seen++;if(!r?.description||!r.conclusion||!r.comparisonId||root.dataset.frame!=i)failed.push([opt.value,i])
   }
  }return [sel.length,seen,failed.slice(0,20),failed.length]
  }""")
  assert result[-1]==0,result
  assert result[:2]==[[20,58],[9,14],[15,25],[15,27]][n],result
  print(url,result[:2],flush=True)

with sync_playwright() as pw:
 b,p=init(pw)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(base+'index.html')
 result=p.evaluate("""async()=>{const {groups}=await import('./groups23.js');const {related,routeKey}=await import('./related23.js');let s=new Set(),m=[];for(const g of groups)for(const [,u] of g[2]){s.add(u);if(!related(u).includes(g))m.push([g[0],u])}return [s.size,m.length,m.slice(0,4)]}""")
 assert result[1]==0,result
 print("Group destinations",result[0],flush=True)

 verify(p)
 profiles_test(p)
 groups_test(p)
 p.wait_for_load_state('networkidle',timeout=20000)
 p.unroute_all(behavior='wait')
 p.close()
 b.close()
 assert not errors,errors[:5]
 print('PASS')
