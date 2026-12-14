"""Run after prepare_runtime.py. Set CHROMIUM_PATH to an installed browser."""
from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,json,threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]/'build/runtime-assets'
ThreadingHTTPServer.request_queue_size = 64
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
 def copyfile(self,source,outputfile):
  try:super().copyfile(source,outputfile)
  except (BrokenPipeError,ConnectionResetError):pass
@contextmanager
def serve():
 server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(ROOT)))
 threading.Thread(target=server.serve_forever,daemon=True).start()
 try:yield 'http://127.0.0.1:%s/'%server.server_port
 finally:server.shutdown();server.server_close()
def launch(pw):
 return pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--disable-gpu','--disable-software-rasterizer','--no-zygote','--use-gl=disabled'])
def run(args):
 base,files=args
 results={}
 with sync_playwright() as pw:
  b=launch(pw)
  p=b.new_page(viewport=dict(width=393,height=820))
  p.set_default_timeout(12000)
  errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)[:140]))
  for url in files:
   errors.clear()
   try:
    p.goto(base+url,wait_until='domcontentloaded')
    if 'region.html?' in url:
     assert p.locator('.areaShortcuts').count()==1
     p.locator('.areaShortcuts button').nth(1).click()
     p.locator('#moduleSearch').fill('мрт')
     assert p.locator('#moduleSearch').input_value()=='мрт'
     p.locator('.areaShortcuts button').last.click()
     assert not p.locator('#moduleSearch').input_value()
     results[url]={'menu':True,'errors':errors.copy()}
     continue
    if url.startswith(('wrist-','orbit-','optic-pathway','shoulder-labrum','rectal-post-treatment')) and 'app-tools251.js' not in (ROOT/url).read_text():
     p.wait_for_selector('#caseKeys,#orbitBar',state='attached',timeout=12000)
    if url=='endometriosis.html':
     p.click('#tab-cases')
     p.wait_for_selector('#cases .fcStrip')
    if url.startswith('breast-') and url!='breast-mri.html':
     assert p.locator('.atlasCopy').count(),url
    r=p.evaluate("""async()=>{
      // A dedicated case strip supersedes the older hidden page toolbar.
      const visible=n=>n.getClientRects().length>0;
      const liver=document.querySelector('#realCase .hepNav');
      const strip=[...document.querySelectorAll('#orbitBar,.pcBar,.fcStrip>nav')].find(visible);
      const buttons=liver?[...liver.children]:strip?[...strip.children]:[...document.querySelectorAll('#clinicalKeys button,#caseKeys button')].filter(visible);
      const result={actions:[],bad:[],copies:document.querySelectorAll('.atlasCopy').length};
      for(const b of buttons){
        for(const n of document.querySelectorAll('[style*="scroll-margin-top"]'))n.style.removeProperty('scroll-margin-top');
        b.click();
        await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(done))));
        const dest=[...document.querySelectorAll('[style*="scroll-margin-top"]')].find(n=>n.getClientRects().length&&n.getBoundingClientRect().bottom>0&&n.getBoundingClientRect().top<innerHeight);
        if(liver){
          const n=document.querySelector(['#realCase','.hepCompare','.hepDesc','.hepConclusion'][buttons.indexOf(b)]);
          if(!n||!visible(n))result.bad.push(b.innerText);
        }else if(strip){
          const body=strip.id==='orbitBar'?document.querySelector('#orbitDetail'):strip.parentElement.querySelector('.pcBody,:scope > div:not(.pcHead):not(.pcBar)');
          const first=b===buttons[0]&&!strip.closest('.fcStrip');
          if(b.getAttribute('aria-pressed')!=='true'||(!first&&(!body||!visible(body)||!body.textContent.trim())))result.bad.push(b.innerText);
        }else if(!dest)result.bad.push(b.innerText);
        result.actions.push(b.textContent);
      }
      return result
    }""")
    assert r['actions'] or r['copies'],url
    r['errors']=errors.copy()
    results[url]=r
   except Exception as e:results[url]={'error':str(e)[:190]}
  b.close()
 return results
def suite():
 files=[f.name for f in ROOT.glob('*.html') if (('app-tools251.js' in f.read_text() and f.stem not in ['index','region','cuff-supraspinatus']) or 'case-console.js' in f.read_text() or ('wrist-navigator-return.js' in f.read_text() and 'id="pitfall"' in f.read_text()))]
 files+=['orbit-'+n+'.html' for n in ('apex','globe','inflammation','lacrimal','muscles','tumors','vascular')]
 files+=['optic-pathway.html','shoulder-labrum.html','rectal-post-treatment.html']
 files+=['region.html?area='+area for area in 'brain orbits temporal-bone spine face-neck shoulder elbow wrist knee hip male-pelvis female-pelvis abdomen breast foot upper-limb lower-limb pelvis'.split()]
 workers=int(os.getenv('CONSOLE_WORKERS','3'))
 with serve() as base,ThreadPoolExecutor(workers) as pool:
  allrows={}
  for rows in pool.map(run,[(base,files[i::workers]) for i in range(workers)]):allrows.update(rows)
 failed={url:r for url,r in allrows.items() if r.get('bad') or r.get('errors') or r.get('error')}
 if os.getenv('CONSOLE_LOG'):Path(os.environ['CONSOLE_LOG']).write_text(json.dumps(allrows,ensure_ascii=False))
 print('Menus',sum(bool(r.get('menu')) for r in allrows.values()),'Toolbars',sum(bool(r.get('actions')) for r in allrows.values()),'Actions',sum(len(r.get('actions',[])) for r in allrows.values()),'Copy controls',sum(r.get('copies',0) for r in allrows.values()))
 assert not failed,failed
if __name__=='__main__':suite()
