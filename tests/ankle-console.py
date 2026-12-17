"""Run five real case controllers. ATLAS_RUNTIME supplies extracted base resources."""
from pathlib import Path
from urllib.parse import urlparse
import os,json,re
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]/'runtime-overrides/380'
assets=Path(os.environ.get('ATLAS_RUNTIME',base.parents[1]/'build/runtime-assets'))
errors=[]
def serve(r):
    path=urlparse(r.request.url).path.lstrip('/')
    f=base/path
    if not f.is_file():f=assets/path
    if path=='search252-data.js':
        return r.fulfill(content_type='application/javascript',body='export const searchEntries=[{id:"ank",url:"ankle-ligaments.html",area:"Голеностоп и стопа",title:"Связки",text:"",kind:"Модуль"}]')
    if path=='search.html':
        ids='searchResults252 searchList252 searchStatus252 searchFilters252 areas areaLine252 clearSearch252 searchMore252 clearRecent252 areaCount noAreas searchStorage252'
        html='<input id=areaSearch><select id=searchKind252><option value=all>Все</option></select>'
        html+=''.join('<div id="'+k+'"></div>' for k in ids.split())
        return r.fulfill(content_type='text/html',body=html+'<script type=module src="search252.js"></script>')
    if path=='menu.html':
        return r.fulfill(content_type='text/html',body='<meta charset=utf-8><main id="cards"><a><span class="brainRowTitle"></span><span class="brainRowDescription"></span></a></main><script type=module>import {ankleMenu} from "./ankle-menu.js";ankleMenu(document.querySelector("main"),(tag,row)=>Object.assign(document.createElement(tag),{textContent:row.title}))</script>')
    if path.endswith('.html'):
        html=f.read_text()
        body=re.search('<main[^>]*>.*?</main>',html,re.S).group()
        return r.fulfill(content_type='text/html',body="""<meta charset=utf-8><meta name=viewport content="width=device-width"><link rel=stylesheet href="ankle274.css"><header></header><script type=module>import {installClinicalKeys} from './clinical-console.js';document.addEventListener('DOMContentLoaded',installClinicalKeys)</script>"""+body+'<script type=module src="ankle274.js"></script><script type=module src="atlas-references.js"></script>')
    if f.is_file():return r.fulfill(path=f)
    if path=='search252-catalog.js':return r.fulfill(content_type='application/javascript',body='export const catalog=[];')
    if path.endswith('.js'):errors.append(path)
    r.abort()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
    p=browser.new_page(viewport=dict(width=360,height=800),has_touch=True,permissions=['clipboard-write','clipboard-read'])
    p.set_default_timeout(3000)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.route('**/*',serve)
    covered=set();frames=0
    for page in ['ankle-ligaments','ankle-tendons','talar-olt','ankle-impingement','heel-pain']:
        url='https://atlas.test/'+page+'.html'
        p.goto(url)
        p.wait_for_timeout(120)
        print(page,p.locator('.a274-case').count(),errors[:3],flush=True)
        rows=p.evaluate("""async page=>{
          const {ankleTopics}=await import('./ankle-console-data.js');
          const {ankleForm,blankForm}=await import('./report-forms18.js');
          const rows=[],one=s=>document.querySelector(s),tick=()=>new Promise(requestAnimationFrame);
          const check=(v,k)=>{if(!v)throw Error(page+' '+one('#ankle-case').value+' '+k)};
          for (const [i,[group,items]] of ankleTopics[page].entries()){
           const topic=one('#ankle-topic'),pick=one('#ankle-case');
           topic.value=i;topic.onchange();
           for (const [id] of items){
            pick.value=id;pick.onchange();
            await tick();await tick();
            const form=ankleForm(page,id),blank=blankForm(form);
            const checks=one('.ankTasks .atlasCiteBtn');
            check(checks,'source'); checks.click();
            check(one('dialog.atlasCitation[open] h3'),'reference popup');
            one('dialog.atlasCitation[open]').close();
            check(one('#case274-'+id)&&new URL(location.href).searchParams.get('case274')===id,'case');
            check(one('#clinicalBrief summary').children.length>=3,'hint');
            const n=document.querySelectorAll('#photos274>figure').length;
            const onScreen=()=>one('#photos274>figure:not([hidden])')?.id;
            if(n>1)one('.a274-pager button:last-child').click();
            const before=onScreen();
            check(n<2||before==='shot-1','pager');
            const toggle=one('#clinicalKeys button:last-child');
            check(toggle.textContent==='Шаблон','toolbar');toggle.click();
            const d=one('dialog.f18[open]');
            check(d&&d.innerText.includes(one('#notes274 p').textContent),'description');
            const conclusion=one('#ankleConclusion')?.nextElementSibling?.textContent;
            if(conclusion)check(d.innerText.includes(conclusion),'conclusion');
            check(d.querySelector('textarea').value===blank.description,'template');
            d.close();
            one('#criteria274').click();
            const c=one('dialog.f18[open]');
            check(c.querySelector('details[open]').innerText.includes(form.fields[1]),'criteria');
            c.close();
            check(before===onScreen(),'restore');
            if(id.startsWith('deltoid-'))check(one('.d3'),'3D');
            for(const b of document.querySelectorAll('.ankTasks button,#clinicalKeys button')){
              const r=b.getBoundingClientRect();
              if(r.width)check(r.left>=-1&&r.right<=innerWidth+1&&r.height>=44,'size '+b.textContent+' '+r.height);
            }
            rows.push([page,id,n]);
           }
          }
          return rows
        }""",page)
        for name,key,n in rows:
            covered.add((name,key));frames+=n
    assert len(covered)==78
    print(len(covered),'cases',frames,'panels',flush=True)
    for line in (Path(__file__).parent/'console18-queries.tsv').read_text().splitlines():
        area,q,target=line.split('\t')
        if area=='foot':
            case=target.split('#')[0].split('.html?case274=')
            assert tuple(case) in covered,q
    origin='https://atlas.test/'
    links=re.findall(r"'([^']+\.html\?case274=[^']+#(?:report|criteria|hepple)274)'",(base/'regions.js').read_text())
    assert len(links)==15
    for target in links:
        p.goto(origin+target)
        if '#hepple' in target:
            p.wait_for_selector('.ankStages a')
            assert p.locator('.ankStages a').count()==6
            p.locator('.ankStages a').nth(2).click()
            assert p.locator('#ankle-case').input_value()=='olt-iib'
            p.locator('#clinicalKeys button').last.click()
            assert 'IIA' in p.locator('dialog.f18[open]').inner_text()
        else:
            d=p.locator('dialog.f18[open]')
            d.wait_for()
            assert d.locator('details[open]').count()==int('#criteria' in target)
        p.locator('dialog.f18[open] .fTop button').click()
        assert not p.locator('dialog[open]').count()
    print(len(links),'regional routes',flush=True)
    for w,h in [(320,640),(360,800),(393,852),(852,393)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.goto(origin+'ankle-ligaments.html?case274=syndesmosis-anterior#shot-1')
        p.wait_for_selector('#shot-1')
        p.locator('#clinicalKeys button').nth(3).click()
        assert p.locator('#ankleConclusion').is_visible()
        p.locator('#shot-1 .ligCompare').click()
        assert p.locator('#shot-1 .ligPair').is_visible()
        p.locator('#shot-1 .ligCompare').click()
        assert p.locator('#shot-1').is_visible()
        p.locator('#clinicalKeys button').last.click()
        p.locator('dialog.f18[open] .fCopy button').first.click()
        p.wait_for_function("document.querySelector('dialog.f18[open] [role=status]').textContent.includes('Скопировано')")
        value=p.evaluate('navigator.clipboard.readText()')
        assert 'Межкостная' in value and '[…]' in value and 'прервана' not in value
        p.locator('.fTop button').click()
        assert p.locator('#shot-1').is_visible()
        assert 'shot=1' in p.locator('#shot-1 a[aria-label^="Срез нормы"]').first.get_attribute('href')
        assert 'shot=1' in p.locator('.a274-nav a[aria-label^="Срез нормы"]').get_attribute('href')
        assert p.locator('#shot-1 img').first.evaluate('im=>im.naturalWidth>0')
        print(w,'shot, compare, copy, normal',flush=True)
    p.goto(origin+'search.html')
    p.locator('#areaSearch').fill('Хеппл 3')
    assert p.locator('#searchList252 a').first.get_attribute('href').endswith('=r2e')
    p.locator('#searchArea252').select_option('Голеностоп и стопа')
    p.locator('#areaSearch').fill('дельтовидная связка 3д')
    p.locator('#searchList252 a').first.click()
    p.wait_for_selector('.d3')
    assert p.locator('.d3 .bands button').count()==6
    for i in range(6):
        p.locator('.d3 .bands button').nth(i).click()
        assert p.locator('.d3 .atlas a[href*="foot-mri.html"]').count()==3
    for i,key in [(1,'deltoid-superficial-partial'),(2,'deltoid-deep-partial'),(0,'deltoid-normal')]:
        p.locator('.d3 .cases button').nth(i).click()
        assert p.locator('#ankle-case').input_value()==key
    print('Global search, foot filter, 6 bands, 18 anatomy links, 3 states',flush=True)
    p.goto(origin+'menu.html')
    zone=p.get_by_role('button',name='Снаружи',exact=True)
    p.get_by_text('Диагностический навигатор',exact=True).click()
    zone.click()
    f=p.get_by_placeholder('Уточнить признак…')
    f.fill('волокон xyz')
    assert p.get_by_text('Совпала часть слов.',exact=False).count()
    f.fill('xyz')
    assert not p.locator('details[open] a').count()
    f.fill('')
    p.get_by_role('button',name='Изнутри',exact=True).click()
    f.fill('глубокий')
    p.locator('details[open] a[href*="deltoid-deep-partial"]').first.click()
    p.wait_for_selector('.d3')
    p.go_back()
    f.wait_for()
    assert f.input_value()=='глубокий'
    assert p.get_by_role('button',name='Изнутри',exact=True).get_attribute('aria-pressed')=='true'
    print('Exact, partial, empty, region return',flush=True)
    browser.close()
    assert not errors,errors[:5]
