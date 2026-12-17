"""Chromium integration on the prepared runtime, or ATLAS_RUNTIME from the APK."""
import runpy,os
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
root=Path(os.getenv('ATLAS_RUNTIME',h['ROOT']))
h['serve'].__wrapped__.__globals__['ROOT']=root
with h['serve']() as base,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=360,height=800),has_touch=True)
 p.set_default_timeout(4500)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)[:100]))
 def results(q):
  p.locator('#areaSearch').fill(q)
  return p.locator('.searchCard252 a').evaluate_all("aa=>aa.map(a=>a.getAttribute('href'))")
 p.goto(base+'index.html')
 for q,target in [('парамедианная грыжа','disc-nerve.html'),('фасеточный синдром','disc-nerve.html'),('триангулярный фиброхрящ','wrist-tfcc-normal.html'),('нет разрыва ПКС','knee-navigator.html#case=cruciate-acl-normal'),('ЗКС без разрыва','knee-navigator.html#case=cruciate-pcl-normal')]:
  r=results(q)
  assert r and r[0]==target,(q,r[:2])
  if 'normal' in target and 'knee' in target:
   assert len(r)==1
   p.locator('.searchCard252 a').first.tap()
   p.wait_for_timeout(350)
   assert target in p.url and 'норм' in p.locator('body').inner_text().lower()
   p.go_back()
 assert 'knee-navigator.html#case=cruciate-acl-normal' not in results('нет разрыва ПКС после операции')
 assert not errors,errors
 print('1 OK',flush=True)
 assert results('неврит')[0].startswith('optic-pathway.html?topic=optic-neuritis')
 assert results('свищ')[0]=='perianal-mri.html'
 assert 'Где проходит свищ?' in p.locator('body').inner_text()
 assert 'rectovaginal' in results('ректовагинальный свищ')[0]
 assert [r.split('=')[-1] for r in results('разрыв ATFL')[:2]]==['partial','lateral-complete']
 assert 'lateral-complete' in results('полный разрыв ATFL')[0]
 p.locator('#searchArea252').select_option(label='Коленный сустав')
 assert all('ankle-' not in a for a in results('ATFL'))
 p.locator('#searchArea252').select_option('')
 print('2 OK',flush=True)
 p.context.grant_permissions(['clipboard-read','clipboard-write'])
 p.goto(base+'ankle-ligaments.html?case274=deltoid-deep-partial')
 p.locator('#clinicalKeys').get_by_text('Заключение').click()
 for enabled in [False,True,False]:
  p.get_by_label('Включить в копию',exact=False).set_checked(enabled)
  p.locator('[data-conclusion19]').click()
  p.wait_for_function("document.querySelector('[data-conclusion19]').innerText==='Скопировано'")
  assert ('Реактивный отёк' in p.evaluate('navigator.clipboard.readText()'))==enabled
 p.goto(base+'prostate-cancer.html')
 p.locator('#formLink18').click()
 p.locator('.edit19 button').last.click()
 p.get_by_label('Заключение',exact=True).fill('Текст')
 p.get_by_label('Добавить сопутствующие',exact=False).check()
 p.get_by_label('Сопутствующие изменения',exact=True).fill('Дополнение')
 p.locator('.fCopy button').last.click()
 p.wait_for_function("document.querySelector('.f18 [role=status]').innerText.includes('Скопировано')")
 assert p.evaluate('navigator.clipboard.readText()')=='Текст\nДополнение'
 print('3 OK',flush=True)
 p.goto(base+'knee-sif.html')
 p.locator('#formLink18').wait_for()
 assert p.locator('#clinicalKeys button,#atlasTasks button').filter(has_text='Измерения').count()==1
 before=p.evaluate('scrollY')
 p.locator('#clinicalKeys').get_by_text('Описание').click()
 p.locator('#reading19').click()
 assert abs(p.evaluate('scrollY')-before)<100
 print('4 OK',flush=True)
 for name,target in [('Измерения','anatomy325'),('Отличия','compare325')]:
  p.locator('#clinicalKeys').get_by_text(name,exact=True).click()
  p.wait_for_function('id=>{const n=document.getElementById(id);return n.offsetWidth&&Math.abs(n.getBoundingClientRect().top)<200}',arg=target)
 assert not errors,errors
 p.goto(base+'index.html')
 for w,hgt in [(320,640),(360,800),(393,852),(412,915),(852,393)]:
  p.set_viewport_size(dict(width=w,height=hgt))
  p.evaluate("window.scrollTo({top:0,behavior:'instant'})")
  if hgt<760:p.evaluate("window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})")
  assert p.locator('.areaCard').count()==18
  bounds=p.evaluate("""()=>{
   const dock=document.querySelector('.homeDock359').getBoundingClientRect().top;
   const cards=[...document.querySelectorAll('.areaCard')];
   const last=cards.at(-1).getBoundingClientRect();
   return [last.bottom,dock,cards.filter(c=>c.scrollWidth>c.clientWidth+1||c.offsetHeight<44).map(c=>c.innerText)]
  }""")
  print(w,bounds,flush=True)
  assert bounds[0]<=bounds[1] and not bounds[2]
 p.set_viewport_size(dict(width=360,height=480))
 assert results('Хеппл 3')
 p.locator('.searchCard252 a').first.tap()
 p.wait_for_url('**/talar-olt.html*')
 assert not errors,errors
 print('6 OK')
