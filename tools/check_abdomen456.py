"""Run against prepared MRI Atlas assets with a base URL and optional Chromium path."""
import sys
from playwright.sync_api import sync_playwright
base=sys.argv[1].rstrip('/')+'/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(**({'executable_path':sys.argv[2]} if len(sys.argv)>2 else {}))
    p=browser.new_page(viewport={'width':360,'height':800})
    p.set_default_timeout(3000)
    p.set_default_navigation_timeout(15000)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
    def goto(page,key):
        p.goto(base+page+'.html?guide419='+key+'#'+key)
        p.wait_for_selector('#'+key+' output')
    def assert_form(key,expected,**values):
        value=p.evaluate("""([id,values])=>{
          const f=document.getElementById(id).querySelector('form')
          for(const [k,v] of Object.entries(values)){
            const field=f.elements[k]
            if(typeof v==='boolean')field.checked=v
            else field.value=v
          }
          f.dispatchEvent(new Event('input'))
          return f.querySelector('output').value
        }""",[key,values])
        assert expected in value,(key,value)
    count=0
    cases=set()
    for page in ['pancreas','kidneys','adrenals','spleen','retroperitoneum']:
        p.goto(base+page+'.html')
        print(page,errors[:4],flush=True)
        keys=p.locator('.abd456 article').evaluate_all('els=>els.map(e=>e.id)')
        assert keys,page
        for key in keys:
            goto(page,key)
            assert p.evaluate("document.documentElement.scrollWidth<=360"),key
            assert p.locator('.abd456 article:visible').count()==1
            targets=p.locator('#'+key+' .jump a').evaluate_all("els=>els.map(e=>e.getAttribute('href')).filter(x=>x.startsWith('#'))")
            for target in targets:
                p.evaluate('h=>location.hash=h',target)
                p.wait_for_selector(target)
                if p.locator(target+'.liver-case').count():
                    cases.add((page,target))
                    p.locator(target).evaluate("""async e=>{await new Promise(r=>setTimeout(r,40));await Promise.all([...e.querySelectorAll('img')].map(img=>{img.loading='eager';return img.decode()}))}""")
                p.evaluate('h=>location.hash=h',key)
                p.wait_for_selector('#'+key+' output')
            count+=1
    print(count,len(cases),errors[:8])
    assert count==12 and not errors
    goto('pancreas','ipmn456')
    assert_form('ipmn456','WF',size=30,duct=5,node='4,9',growth='2,5')
    assert_form('ipmn456','HRS',node=5)
    assert_form('ipmn456','HRS',node=0,duct=10)
    assert_form('ipmn456','не отмечены',size=29,duct=4,growth=2)
    assert_form('ipmn456','HRS',h2=True)
    goto('pancreas','pdac456')
    assert_form('pdac456','Контакт ≤180°',a0=2,l0=13,v0=2)
    assert_form('pdac456','укажите контакт',a0=1)
    goto('pancreas','atl456')
    assert_form('atl456','APFC',type=1,wall=1,debris=1,day=10)
    assert_form('atl456','Псевдокиста',wall=2,day=40)
    assert_form('atl456','WON',type=2,debris=2)
    assert_form('atl456','расходятся',day=8)
    assert_form('atl456','ANC',wall=1)
    goto('kidneys','bos456')
    assert_form('bos456','Bosniak I ·',ok=1,b=1,s=1,n=1)
    assert_form('bos456','Bosniak II ·',s=3)
    assert_form('bos456','Bosniak IIF',s=4)
    assert_form('bos456','Bosniak IIF',s=1,b=3)
    assert_form('bos456','Bosniak III',n=2)
    assert_form('bos456','Bosniak IV',n=3)
    assert_form('bos456','Bosniak IV',n=4)
    assert_form('bos456','неприменим',ok=2)
    goto('kidneys','roi456')
    assert_form('roi456','не достигнут',pre=100,post='114,9',ok=True)
    assert_form('roi456','Достигнут',post=115)
    assert_form('roi456','исходный',pre=0)
    goto('adrenals','shift456')
    assert_form('shift456','Убедительного',ip=200,op=167,ok=True)
    assert_form('shift456','поддерживает',op=166)
    p.locator('#shift456 summary').first.click()
    p.get_by_role('button',name='Opposed-phase').click()
    assert p.locator('.caseframe img').evaluate('el=>el.naturalWidth===596 && parseFloat(el.style.top)<-200')
    goto('adrenals','growth456')
    assert_form('growth456','не достигнут',prev=25,now=30,time=6)
    assert_form('growth456','Рост >20%',prev=20,now=25,time=12)
    assert_form('growth456','не достигнут',prev=10,now=14)
    assert_form('growth456','вне контрольных',time=18)
    for page,key,values,word in [('kidneys','rcc456',dict(kind=2),'папиллярный'),('spleen','spl456',dict(p=5),'SANT'),('spleen','splacute456',dict(p=1),'инфаркта'),('retroperitoneum','mass456',dict(p=2,ob=True),'фиброз'),('retroperitoneum','fluid456',dict(s=2,t=2),'экскреторной')]:
        goto(page,key)
        assert_form(key,word,**values)
        p.locator('#'+key+' button[type=reset]').click()
        p.wait_for_selector('#'+key+' form .actions button:disabled',state='attached')
        assert word not in p.locator('#'+key+' output').inner_text()
    assert not errors,errors
    browser.close()
