"""Enumerate the prepared runtime and exercise each clinical example dialog."""
import asyncio, json, os, sys
from pathlib import Path
from urllib.parse import urlsplit
from playwright.async_api import async_playwright

root = Path(os.environ.get('ATLAS_RUNTIME', Path(__file__).resolve().parents[1]/'build/runtime-assets')).resolve()
base = 'https://atlas.test/'

async def serve(route):
    path = (root / urlsplit(route.request.url).path.lstrip('/')).resolve()
    if root in path.parents and path.is_file():
        await route.fulfill(path=path)
    else:
        await route.fulfill(status=404, body='')

async def main():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
        ctx = await browser.new_context(viewport=dict(width=360,height=780))
        await ctx.route('**/*',serve)
        pages = sorted(f.name for f in root.glob('*.html') if not sys.argv[1:] or f.stem in sys.argv[1:])
        assert pages
        failures=[]
        async def worker():
            page=await ctx.new_page()
            page.set_default_timeout(22000)
            errors=[]
            page.on('pageerror',lambda e: errors.append(str(e)[:160]))
            count=0
            while pages:
                if count==12:
                    await page.close()
                    page=await ctx.new_page()
                    page.set_default_timeout(22000)
                    page.on('pageerror',lambda e: errors.append(str(e)[:160]))
                    count=0
                count+=1
                name=pages.pop()
                errors.clear()
                try:
                    await page.goto(base+name)
                    await page.wait_for_timeout(350)
                    result=await page.evaluate(r"""async name=>{
                      const {hasExamples}=await import('./examples-entry421.js');
                      if(['hip-soft','hip-findings'].includes(name)){
                       const menu=document.querySelector('#topic,#pick');
                       const ids=[...menu.options].map(o=>o.value),seen=new Set();
                       for(const id of ids){
                        if(location.hash!=='#'+id)await new Promise(resolve=>{
                         addEventListener('hashchange',resolve,{once:true});location.hash=id;
                        });
                        const pair=document.querySelector('.casePair421');
                        if(name==='hip-soft')document.querySelector('#rep').click();
                        else pair.querySelector('summary').click();
                        if(!pair.open||menu.value!==id||pair.querySelector('input,textarea'))throw Error(id);
                        for(const key of ['description','conclusion']){
                         const text=pair.querySelector('[data-section='+key+']');
                         if(!text?.offsetHeight||/___|…|undefined/.test(text.textContent)||!text.textContent.trim())throw Error(id+' '+key);
                        }
                        seen.add(pair.innerText);
                       }
                       if(!ids.length||seen.size!==ids.length)throw Error('repeated example');
                       return ['native',ids.length];
                      }
                      if(name==='knee-navigator'){
                       const panel=document.querySelector('#kneeSamples');
                       const select=panel.querySelector('select');
                       if(select.options.length!==132||panel.querySelector('textarea,input'))throw Error('knee samples');
                       for(const {value} of select.options){
                        select.value=value;select.dispatchEvent(new Event('change'));
                        const pair=panel.querySelector('.casePair421');
                        if(pair.dataset.example!==value)throw Error('selection '+value);
                        for(const key of ['description','conclusion']){
                         const text=pair.querySelector('[data-section='+key+'] p');
                         if(!text?.offsetHeight||/___|…|undefined|\[|\]/.test(text.textContent)||!text.textContent.trim())throw Error(value+' '+key);
                        }
                       }
                      }
                      if(!hasExamples(name))return ['other'];
                      for(let i=0;i<60&&!document.getElementById('formLink18')?.offsetWidth;i++)
                       await new Promise(resolve=>setTimeout(resolve,50));
                      const entry=document.getElementById('formLink18');
                      if(!entry||!entry.offsetWidth||!entry.offsetHeight)
                       throw Error('missing entry '+entry?.parentElement?.outerHTML.slice(0,95));
                      entry.click();
                      for(let i=0;i<60&&!document.querySelector('dialog.f18[open]');i++)
                       await new Promise(resolve=>setTimeout(resolve,30));
                      const d=document.querySelector('dialog.f18[open]');
                      if(!d||d.querySelector('textarea,input,[contenteditable]'))throw Error('not read-only');
                      const {pageExamples}=await import('./report-forms18.js');
                      const rows=pageExamples(name);
                      const select=d.querySelector('select');
                      if((select?.options.length||1)!==rows.length)throw Error('missing cases');
                      for(const row of rows){
                       if(select){select.value=row.id;select.dispatchEvent(new Event('change'))}
                       const pair=d.querySelector('.casePair421');
                       if(!pair||!pair.offsetHeight||pair.dataset.example!==row.id||d.scrollWidth>d.clientWidth+1)
                         throw Error('pair layout '+row.id);
                       for(const key of ['description','conclusion']){
                        const n=pair.querySelector('[data-section='+key+'] p');
                        if(!n?.offsetHeight||n.textContent!==row[key]||!row[key]?.trim()||/___|…|\[.*?\]/.test(row[key]))
                          throw Error('wording '+row.id+' '+key);
                       }
                      }
                      d.close();
                      return ['cases',rows.length];
                    }""",name[:-5])
                    if errors: failures.append((name,errors.copy()))
                    print(json.dumps([name,result,errors],ensure_ascii=False),flush=True)
                except Exception as e:
                    failures.append((name,str(e)[:215],errors.copy()))
                    print('FAIL',failures[-1],flush=True)
        await asyncio.gather(*(worker() for _ in range(int(os.getenv('ATLAS_WORKERS','3')))))
        await browser.close()
        assert not failures,failures

asyncio.run(main())
