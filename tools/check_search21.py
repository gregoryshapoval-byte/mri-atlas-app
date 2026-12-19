"""Run with ATLAS_URL pointing at prepared runtime assets. Requires Playwright."""
from pathlib import Path
import os,json
from playwright.sync_api import sync_playwright
base=os.getenv('ATLAS_URL','http://127.0.0.1:8153/').rstrip('/')+'/'
cases=[(row[1],page) for row,page in zip(
 json.loads((Path(__file__).resolve().parents[1]/'review/inventory-2.1.json').read_text(encoding='utf-8'))['queries'],
 """small-vessel brain-oncology247 brain-infections optic-pathway orbit-muscles orbit-navigator
 vestibular middle-ear-cholesteatoma vestibular schizas spinal-infection dural-av-fistula
 neck-nodes salivary-glands neck-spaces shoulder-labrum shoulder-stage8 shoulder-navigator
 elbow-clinical elbow-nerves elbow-clinical wrist-clinical wrist-clinical wrist-nerve-atlas
 knee knee-sif knee-navigator osteonecrosis stress-fractures hip-impingement
 prostate-cancer prostate-cancer prostate-recurrence fibroids orads-mri cervical-cancer
 kidneys biliary-mrcp liver breast-mri breast-mri breast-bpe ankle-ligaments ankle-ligaments talar-olt
 bone-ssr bone-marrow bone-marrow brachial-plexus-mri soft-tissue-tumors elbow-nerves
 stress-fractures soft-tissue-tumors knee-nerves perianal-mri rectal-cancer virads""".split(),strict=True)]
for page,variants in {
 'brain-oncology247':'яркий очаг на ДВИ|яркий очаг на DWI',
 'brain-infections':'кольцевое усиление|кольцевидное контрастирование',
 'orbit-navigator':'ретробульбарная масса|интракональное образование',
 'vestibular':'узел в ВСП|образование ВСП',
 'dural-av-fistula':'SDAVF|расширены перимедуллярные вены',
 'neck-spaces':'парафарингеальное образование',
 'shoulder-navigator':'атрофия подостной мышцы',
 'elbow-clinical':'локоть теннисиста|разрыв дистального сухожилия бицепса',
 'wrist-clinical':'ОТЕК ПОЛУЛУННОЙ КОСТИ|отёк костного мозга полулунной кости|Kienbock',
 'knee-navigator':'разрыв заднего корня медиального мениска',
 'hip-impingement':'Феморо-ацетабулярный импинджмент|импинджмент ТБС',
 'prostate-cancer':'очаг PZ|узел в периферической зоне простаты',
 'cervical-cancer':'инвазия в параметрий|параметральная инвазия',
 'biliary-mrcp':'холедох расширен|дилатация холедоха|расширение общего желчного протока',
 'breast-mri':'non-mass enhancement|необъемное усиление|необъёмное накопление контраста',
 'talar-olt':'остеохондральный дефект блока таранной кости',
 'bone-marrow':'очаговое замещение костного мозга',
 'soft-tissue-tumors':'липома плеча|липома голени',
 'elbow-nerves':'невропатия лучевого нерва',
 'knee-nerves':'невропатия общего малоберцового нерва',
 'rectal-cancer':'экстрамуральная инвазия|инвазия в мезоректальную клетчатку'
}.items():
 cases.extend((q,page) for q in variants.split('|'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 p=b.new_page(viewport=dict(width=360,height=780))
 p.set_default_timeout(12000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
 p.goto(base+'index.html')
 p.evaluate("async()=>await (await import('./search252.js')).loadFullSearch()")
 results=p.evaluate("""qs=>{
 const run=(i,q,sel)=>{i.value=q;i.dispatchEvent(new Event('input',{bubbles:true}));return [...document.querySelectorAll(sel)].slice(0,5).map(a=>a.getAttribute('href'))};
 const home=q=>run(document.querySelector('#areaSearch'),q,'#searchList252 a');
 const hits=qs.map(home);
 const filter=document.querySelector('#searchArea252');
 filter.value='Плечо';const scoped=home('субхондральная линия');
 filter.value='';home('');
 document.querySelector('#openGuide419').click();
 const panel=document.querySelector('#guide419 header input');
 return {scoped,rows:qs.map((q,i)=>[hits[i],run(panel,q,'#guide419 a')])}
 }""",[q for q,_ in cases])
 assert results['scoped'][0].startswith('shoulder-navigator.html'),results['scoped']
 rows=results['rows']
 failures=[]
 for (q,page),pair in zip(cases,rows,strict=True):
  for links in pair:
   if not links or not links[0].startswith(page+'.html'):failures.append((q,page,links[:1]))
 print(len(rows),'queries x 2. Failures:',failures,flush=True)
 assert not failures
 for urls in rows[22]:
  assert '#kienbock' in urls[0] and '#ulnocarpal-impaction' in urls[1] and not any('osteonecrosis.html' in u for u in urls)
 for urls in rows[53]:assert 'structure=7450' in urls[1]
 for urls in rows[50]:assert 'structure=7354' in urls[1]
 for urls in rows[31]:assert not any('bone-lesions.html' in u for u in urls)
 assert p.evaluate("""async()=>{const {directCases}=await import('./search252-core.js');return ['без отёка полулунной кости','нет инвазии параметрия','холедох не расширен','липома бедренной кости'].every(q=>!directCases(q).length)}""")
 for n,selector in {
  1:'#compare327[open] [data-adc-answer]',5:'select option[value=cone]:checked',
  11:'select option[value=spine]:checked',22:'select option[value=kienbock]:checked',
  31:'#assessment',35:'select option[value=cc-6]:checked',37:'#tab-local',
  39:'dialog[open][aria-label="МРТ и схемы"]',50:'#topic271-pin',53:'a[href*="structure=7450"]',55:'#localStage'
 }.items():
  p.goto(base+rows[n][0][0],wait_until='domcontentloaded')
  p.locator(selector).first.wait_for(state='attached' if 'option' in selector else 'visible')
  if n==1:
   p.click('#closeCompare327')
   p.locator('#compare327').wait_for(state='hidden')
   assert 'openDwi21' not in p.url
  print(n,selector,flush=True)
 assert not errors,errors
 b.close()
