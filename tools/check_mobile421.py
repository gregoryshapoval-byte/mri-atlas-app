"""Mobile cold entry, case switching and deferred image regression on a local runtime."""
import os
from playwright.sync_api import sync_playwright

base=os.getenv('ATLAS_URL','http://127.0.0.1:8153/').rstrip('/')+'/'
galleries=[('cruciate-ligaments',323,11,18),('collateral-ligaments',324,15,25),
           ('knee-sif',325,20,58),('cartilage',326,15,27),('morton-neuroma','',0,10)]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=b.new_page(viewport=dict(width=360,height=780),has_touch=True)
    p.set_default_timeout(18000)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response', lambda r: errors.append(r.url) if r.status>=400 else None)
    for name,num,count,frames in galleries:
        p.goto(base+name+'.html')
        p.wait_for_timeout(300)
        assert not errors,errors
        total=p.evaluate("""async()=>{
          const images=[...document.querySelectorAll('.frames figure .imageButton img')];
          const initial=images.filter(i=>i.hasAttribute('src')).length;
          for(const im of images){
            im.scrollIntoView({block:'center'});
            const height=im.closest('button').offsetHeight;
            for(let i=0;i<100&&!im.hasAttribute('src');i++)await new Promise(r=>setTimeout(r,25));
            await im.decode();
            await new Promise(r=>requestAnimationFrame(r));
            if(!im.naturalWidth||!im.clientWidth||!height||Math.abs(height-im.closest('button').offsetHeight)>2)
              throw Error('Image or layout '+im.src+' '+height+' '+im.closest('button').offsetHeight);
          }
          return [images.length,initial];
        }""")
        assert total[0]==frames and total[1]<frames,(name,total)
        p.locator('.frames figure .imageButton').first.click()
        p.locator('dialog[open] img').first.evaluate('im=>im.decode()')
        p.click('#next'+str(num))
        p.locator('dialog[open] img').first.evaluate('im=>im.decode()')
        p.locator('dialog[open] input[type=range]').first.evaluate("n=>{n.value=200;n.dispatchEvent(new Event('input'))}")
        p.click('#close'+str(num) if num else '#closeZoom')
        if num:
            samples=p.evaluate("""async()=>{
             const links=[...document.querySelectorAll('.reportLink')];
             for(const link of links){
              const card=link.closest('article');
              link.click();
              for(let i=0;i<120&&!document.querySelector('dialog.f18[open]');i++)await new Promise(r=>setTimeout(r,25));
              const d=document.querySelector('dialog.f18[open]');
              const selected=d?.querySelector('select')?.selectedOptions[0]?.textContent;
              if(!d||d.querySelector('textarea,input')||d.scrollWidth>d.clientWidth+1||
                 selected!==card.querySelector('h3').textContent)throw Error('Case '+card.id+' '+selected);
              for(const k of ['description','conclusion']){
               const text=d.querySelector('[data-section='+k+'] p')?.textContent;
               if(!text||text.includes('[')||text.includes('___'))throw Error(card.id+' '+k);
              }
              d.close();
              await new Promise(resolve=>requestAnimationFrame(resolve));
             }
             return links.length
            }""")
            assert samples==count,(name,samples)
            p.fill('#query'+str(num),'zzzzz')
            assert p.is_visible('#empty'+str(num))
            p.click('#reset'+str(num))
            assert p.locator('.frames figure:visible').count()==frames
        else:
            p.click('#report summary')
            p.wait_for_selector('#mortonExample [data-section=conclusion]')
            assert p.locator('#report input,#report textarea').count()==0
        assert not errors,errors
        print(name,total,count,flush=True)
    for name in ['osteonecrosis','meningioma','brain-infections','knee-sif']:
        p.goto(base+name+'.html')
        p.wait_for_selector('#formLink18')
        p.wait_for_timeout(250)
        assert not p.evaluate("performance.getEntriesByType('resource').some(r=>r.name.endsWith('casebook421.js'))"),name
        p.locator('#formLink18').evaluate('n=>{n.click();n.click()}')
        p.wait_for_selector('dialog.f18[open] [data-section=conclusion]')
        assert p.locator('dialog.f18[open]').count()==1
        p.click('dialog.f18[open] .fTop button')
        assert p.locator('dialog.f18[open]').count()==0
    assert not errors,errors
    b.close()
    print('PASS mobile galleries and deferred examples')
