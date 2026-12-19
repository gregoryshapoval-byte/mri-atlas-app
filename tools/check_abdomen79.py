"""Test abdominal catalogue entries on prepared assets via HTTP."""
import sys
from playwright.sync_api import sync_playwright
base=sys.argv[1].rstrip('/')+'/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(**({'executable_path':sys.argv[2]} if len(sys.argv)>2 else {}))
    p=browser.new_page(viewport={'width':360,'height':800})
    p.set_default_timeout(20000)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
    p.goto(base+'region.html?area=abdomen')
    p.wait_for_timeout(350)
    print('Region',p.locator('#cards a').count(),errors[:6],flush=True)
    links=p.evaluate("async()=> (await import('./guide-data419.js')).guideRows.filter(r=>r[0]==='abdomen').map(r=>r[1])")
    for link in links:
        p.goto(base+link)
        p.wait_for_timeout(440)
        status=p.evaluate("""()=>{
          const id=new URLSearchParams(location.search).get('guide419')||location.hash.slice(1)
          const b=id&&document.getElementById(id)?.getBoundingClientRect()
          return [!id||!!(b&&b.height>0&&b.top>=-72&&b.top<innerHeight),document.documentElement.scrollWidth]
        }""")
        if not status[0] or status[1]>361: errors.append((link,tuple(status)))
    print(len(links),'routes',list(dict.fromkeys(errors))[:18],flush=True)
    assert len(links)>=54 and not errors
    p.goto(base+'region.html?area=abdomen')
    for title in ['Крон','ВБВ','PCI']:
        p.fill('#moduleSearch',title)
        p.wait_for_timeout(200)
        assert p.locator('#cards a[href^="bowel79"]:visible').count(),title
    p.goto(base+'bowel79.html#pci79')
    score=p.locator('#scores button')
    def pci():return p.locator('#pciout').inner_text()
    p.click('#resetPCI')
    for _ in range(12):score.nth(3).click()
    assert 'Частичная сумма 36' in pci() and 'МР-PCI' not in pci()
    score.nth(3).click()
    assert 'МР-PCI 39' in pci()
    p.reload()
    assert 'МР-PCI 39' in pci()
    p.click('#resetPCI')
    for _ in range(13):score.first.click()
    assert 'МР-PCI 0' in pci()
    score.nth(4).click()
    assert 'МР-PCI' not in pci()
    p.goto(base+'bowel79.html#stenosis79')
    def check(text,**data):
        result=p.evaluate("""data=>{
          const f=document.getElementById('stricture')
          for(const [k,v] of Object.entries(data)){
            const field=f.elements[k]
            if(k==='tract')field.selectedIndex=v
            else if(typeof v==='boolean')field.checked=v
            else field.value=v
          }
          f.dispatchEvent(new Event('input'))
          return f.querySelector('output').textContent
        }""",data)
        assert text in result,(data,result)
    check('ограничена',ok=False)
    check('не подтверждено',ok=True,wall=3,loss=60,up=25)
    check('не подтверждено',wall='3,1',loss=50)
    check('Стриктура тонкой',loss=51)
    check('Недостаточно',up='24,9')
    check('Вероятная',fixed=True)
    check('Стриктура тонкой',scope=True)
    check('Вероятная',fixed=False,scope=False,tract=1)
    check('Стриктура тонкой',tract=2)
    check('Вероятная',tract=0,feces=True)
    check('Укажите толщину',loss=101)
    p.click('#stricture button[type=reset]')
    p.wait_for_selector('#copyStr:disabled')
    seen=set()
    for key in ['implants79','crohn79','stenosis79','sbo79','vessels79']:
        p.goto(base+'bowel79.html#'+key)
        card=p.locator('#'+key)
        for btn in card.locator('figure .row button,#mechanisms button').all() or [None]:
            if btn:btn.click()
            if btn and btn.inner_text()=='NOMI':
                assert not card.locator('figure').is_visible()
                continue
            img=card.locator('figure img')
            seen.add(img.evaluate("async im=>{im.loading='eager';await im.decode();return im.getAttribute('src')}"))
            card.locator('.enlarge').click()
            assert card.locator('.frame.big').count()
            card.locator('.enlarge').click()
    assert len(seen)==7,seen
    p.goto(base+'bowel79.html#normal79')
    p.wait_for_selector('#vesselnav button')
    for i,k in enumerate([25,42,42,79,73,57,110]):
        p.locator('#vesselnav button').nth(i).click()
        assert p.locator('#normal img').evaluate("async im=>{await im.decode();return im.naturalWidth===512}")
        assert p.locator('#openct').get_attribute('href').endswith('frame='+str(k))
    p.click('#openct')
    p.wait_for_timeout(900)
    assert 'Кадр 110 / 182' in p.locator('body').inner_text()
    p.goto(base+'abdomen-mri.html?level=2')
    p.wait_for_function("document.querySelector('#num').value==='13 / 36'")
    p.click('#next')
    p.click('#zoom')
    p.click('#mask')
    p.locator('#links a[href="bowel79.html"]').click()
    p.go_back()
    p.wait_for_function("document.querySelector('#num').value==='14 / 36'")
    assert p.locator('#zoom').inner_text()=='×2'
    assert p.locator('#mask').get_attribute('aria-pressed')=='false'
    p.goto(base+'abdomen-mri.html?level=6')
    p.wait_for_function("document.querySelector('#num').value==='11 / 36'")
    assert p.locator('#zoom').inner_text()=='×1'
    assert not errors,errors[:8]
    print('PCI, SAR, seven figures and seven CT landmarks OK')
    browser.close()
