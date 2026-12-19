"""Use CHROMIUM to point at a local Chromium executable after prepare_runtime.py.
Pass optional URL fragments to rerun specific entries. Without arguments, test the full directory and region menus.
"""
from playwright.async_api import async_playwright
from pathlib import Path
import asyncio,json,os,sys
from urllib.parse import urlparse,parse_qs
root=Path(__file__).resolve().parents[1]/'build/runtime-assets'
async def main():
 failures=[]
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu','--no-sandbox'])
  ctx=await b.new_context(viewport=dict(width=360,height=780));page=await ctx.new_page()
  async def serve(route):
   path=(root/urlparse(route.request.url).path.lstrip('/')).resolve()
   if root in path.parents and path.is_file():await route.fulfill(path=path)
   else:await route.fulfill(status=404,body='')
  base='http://127.0.0.1:8137/'
  await b.contexts[0].route('**/*',serve)
  page.on("pageerror",lambda e:failures.append(("index.html",str(e)[:130])))
  page.set_default_timeout(60000)
  await page.goto(base+'index.html')
  await page.locator('#openGuide419').click()
  urls=await page.locator('#guide419 a').evaluate_all("aa=>aa.map(a=>a.getAttribute('href'))")
  print('INDEX',len(urls),flush=True)
  assert len(urls)==len(set(urls)) and len(urls)>=170
  if len(sys.argv)>1:urls=[x for x in urls if any(t in x for t in sys.argv[1:])]
  else:urls+=['shoulder.html']+['region.html?area='+k for k in await page.evaluate("async()=> (await import('./anatomy-regions.js')).regions.map(r=>r.id)")]
  await page.close()
  async def worker():
   p=await page.context.new_page();errors=[]
   p.on('pageerror',lambda e:errors.append(str(e)[:100]))
   p.on('response',lambda r:errors.append(r.url) if r.status==404 else None)
   count=0
   while urls:
    if count and count%20==0:
     await p.goto('about:blank')
     if hasattr(p,'request_gc'):await p.request_gc()
    count+=1
    url=urls.pop();errors.clear()
    try:
     await p.goto(base+url,timeout=60000)
     target=parse_qs(urlparse(url).query).get('guide419',[''])[0]
     if target:
      selector='dialog[open][aria-label="МРТ и схемы"]' if target=='texture419' else '#'+target
      await p.locator(selector).first.wait_for(state='visible',timeout=15000)
     await p.wait_for_timeout(650)
     if target and target!='texture419':
      # A viewer can briefly display its default tab before re-rendering the requested block.
      await p.wait_for_function('''id=>{
       const el=document.getElementById(id);
       if(!el||el.getAttribute('aria-selected')==='false')return false;
       const box=el.getBoundingClientRect();
       return box.height>=1 && box.top>=-70 && box.top<innerHeight-14;
      }''',arg=target,timeout=12000)
     result=await p.evaluate("""async initial=>{
      const q=new URLSearchParams(initial.split('#')[0].split('?')[1]),key=q.get('guide419'),id=q.get('area');
      if(id){
       const region=(await import('./anatomy-regions.js')).regions.find(r=>r.id===id);
       const links=[...document.links].map(a=>a.getAttribute('href'));
       const missing=region.items.filter(x=>!links.includes(x.url)).map(x=>x.url);
       return [!!document.querySelector('#openGuide419'),document.querySelectorAll('.sectionCard').length,missing,document.documentElement.scrollWidth];
      }
      const node=key==='texture419'?[...document.body.children].find(x=>x.shadowRoot?.querySelector('dialog[open]'))?.shadowRoot.querySelector('dialog'):document.getElementById(key);
      const named=location.hash==='#deltoid3d'?document.querySelector('.d3'):location.pathname.endsWith('hip-soft.html')?document.querySelector('#caption'):location.pathname.endsWith('spine-guide.html')?document.querySelector('#topic'):null;
      const el=node||named||document.querySelector('#flat419');
      const box=el?.getBoundingClientRect();
      return [document.documentElement.scrollWidth,key||'',el? [Math.round(box.top),Math.round(box.height),el.getAttribute('aria-selected'),el.innerText.slice(0,39)]:null,!!document.querySelector('#flat419'),document.querySelector('#flat419 img')?.naturalWidth,document.body.innerText.trim().length]
     }""",url)
     if errors:failures.append((url,errors.copy()))
     if url.startswith('region.html'):
      if not result[0] or result[3]>361 or (result[1] and 'area=pelvis' not in url):failures.append((url,result))
      if url.split('=')[-1] in ('abdomen','face-neck','upper-limb','lower-limb') and result[2]:failures.append((url,result))
     else:
      width,key,box,fallback,thumb,n=result
      if width>361 or n==0 or (fallback and not thumb):failures.append((url,result))
      if key and (not box or box[1]<1 or box[0]>765 or box[0]<-70 or box[2]=='false'):failures.append((url,result))
     print(json.dumps([url,errors,result],ensure_ascii=False),flush=True)
    except Exception as e: failures.append((url,str(e)[:110]));print('FAIL',url,str(e)[:100],flush=True)
  await asyncio.gather(*(worker() for _ in range(int(os.getenv('ATLAS_WORKERS','2')))))
  await b.close()
  assert not failures,failures
  print('PASS routes')
asyncio.run(main())
