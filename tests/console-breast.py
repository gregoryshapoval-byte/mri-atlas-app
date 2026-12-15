"""Run after prepare_runtime.py with CHROMIUM_PATH set."""
from pathlib import Path
import runpy
h = runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as base, h['sync_playwright']() as pw:
    browser = h['launch'](pw)
    p = browser.new_page(viewport=dict(width=393,height=820))
    p.set_default_timeout(5000)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    menu = base+'region.html?area=breast'
    p.goto(menu)
    def press(name):
        p.locator('#breastHome').get_by_role('button',name=name,exact=True).click()
    search = p.locator('input[type=search]').first
    for term in ('внутрикапсульный разрыв','лингвини'):
        search.fill(term)
        p.locator('.areaMatches a[href$="#implant-intracapsular"]').first.wait_for()
    p.locator('.areaMatches a[href$="#implant-intracapsular"]').first.click()
    p.locator('#implant-intracapsular nav').get_by_text('Заключение').click()
    assert p.locator('#implant-intracapsular-report p').nth(1).evaluate('n=>n.getBoundingClientRect().top<innerHeight')
    p.goto(menu)
    search.fill('')
    p.locator('#breastHome summary').first.click()
    press('Имплант')
    press('Линии')
    press('Ещё признаки')
    press('Оболочка')
    assert p.locator('#breastHome .areaMatches > a').count()==2
    assert p.locator('#breastHome .areaMatches details').count()==1
    p.locator('#breastHome a[href$="#implant-intracapsular"]').click()
    p.locator('#implant-intracapsular nav').get_by_text('Отличия').click()
    p.locator('#implant-intracapsular .bCompare a').first.click()
    assert p.url.endswith('#implant-folds')
    p.goto(menu)
    press('Сбросить')
    press('Немассовое усиление')
    press('Имплант')
    assert 'Нет совпадения' in p.locator('#breastHome').inner_text()
    press('Имплант')
    p.locator('#breastHome a[href$="#segmental-dcis"]').click()
    p.locator('#segmental-dcis nav').get_by_text('Отличия').click()
    p.locator('#segmental-dcis .bCompare a').first.click()
    p.wait_for_selector('#levels .bWindow')
    p.goto(menu)
    p.locator('input[type=search]').first.fill('рубец')
    p.locator('.areaMatches a[href$="#scar"]').first.click()
    p.locator('#scar .bTools span+button').click()
    p.locator('#scar nav').get_by_text('Отличия').click()
    p.locator('#scar .atlasFavorite252').click()
    p.locator('#scar .bCompare a').first.click()
    assert p.url.endswith('#recurrence')
    p.go_back()
    p.wait_for_selector('#scar .bTools')
    assert p.locator('#scar .bTools span').inner_text()=='2/2'
    p.locator('#scar nav').get_by_text('Описание').click()
    p.evaluate("Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>window.testCopy=text}})")
    p.locator('#scar-report').get_by_text('Скопировать пустой шаблон').click()
    assert 'Ложе __' in p.evaluate('window.testCopy')
    p.goto(menu)
    assert p.locator('input[type=search]').first.input_value()=='рубец'
    p.locator('.areaShortcuts').first.get_by_text('Избранное').click()
    p.locator('.areaMatches a[href$="#scar"]').first.wait_for()
    for w,height in [(393,820),(320,640),(820,393)]:
        p.set_viewport_size(dict(width=w,height=height))
        results=[]
        for group in 'real implants postop mimics response staging birads bpe'.split():
            p.goto(base+'breast-'+group+'.html')
            p.wait_for_selector('.bCase')
            results+=p.evaluate("""async()=>{
              const out=[];
              for(const c of document.querySelectorAll('.bCase')){
                const q=s=>c.querySelector(s),nav=q('nav'),imgs=[...c.querySelectorAll('.bViewer img')];
                if(c.matches('.birads-case') && (q('.case-answer').open||!q('.birads-scheme').hidden))throw Error(c.id);
                if(c.tagName==='ARTICLE'&&c.querySelectorAll('.breast-report .atlasCopy').length<3)throw Error('copy '+c.id);
                const start=imgs.find(im=>im.offsetWidth).parentElement.getBoundingClientRect().top-c.getBoundingClientRect().top;
                let zoom=0;
                for(let i=0;i<imgs.length;i++){
                  const img=imgs.find(im=>im.offsetWidth);
                  await img.decode();
                  const a=img.parentElement,rect=a.getBoundingClientRect();
                  if(!img.naturalWidth||Math.abs(rect.top-c.getBoundingClientRect().top-start)>2)throw Error('layout '+c.id);
                  const toggle=[...c.querySelectorAll('.bTools button')].find(b=>b.textContent==='Весь кадр');
                  if(toggle&&!toggle.hidden){
                    zoom++;toggle.click();
                    if(img.style.transform!=='none')throw Error('fit '+c.id);
                    toggle.click();
                  }
                  q('.bTools span+button')?.click();
                }
                if(c.scrollWidth>c.clientWidth+2)throw Error('overflow '+c.id);
                out.push([c.id,imgs.length,zoom,Math.ceil(start)]);
              }
              return out;
            }""")
        print(w,len(results),sum(r[1] for r in results),sum(r[2] for r in results),max(r[3] for r in results),flush=True)
        assert len(results)==35 and not errors,errors
        if w==393: assert max(r[3] for r in results)<=328
    browser.close()
