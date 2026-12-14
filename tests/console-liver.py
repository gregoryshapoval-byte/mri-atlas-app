"""B2. Use prepared runtime assets and CHROMIUM_PATH."""
import runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as base,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=393,height=820))
 p.set_default_timeout(5000)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 home=base+'liver.html'
 p.goto(home)
 def press(label):
  p.locator('.hepFilters').get_by_text(label,exact=True).click()
 def find(term):
  p.locator('.hepHome input').fill(term)
 find('hemangioma')
 p.locator('.hepList a').first.click()
 p.wait_for_selector('#realCase .hepBar')
 p.locator('.hepNav').get_by_text('Заключение').click()
 assert p.locator('.hepConclusion').evaluate('n=>n.getBoundingClientRect().top<innerHeight')
 p.locator('.hepNav').get_by_text('Снимки').click()
 p.locator('.hepBar span+button').click()
 p.locator('.hepBar').get_by_text('Фаза А').click()
 assert 'ортальн' in p.inner_text('.hepSeries')
 p.locator('.hepBar').get_by_text('К А · 2').click()
 assert 'ртериальн' in p.inner_text('.hepSeries')
 p.locator('.hepCompare a').first.click()
 p.wait_for_selector('#realCase[data-case="mucinous"] .hepBar')
 p.go_back()
 p.wait_for_selector('#realCase[data-case="hemangioma"] .hepBar')
 assert 'ртериальн' in p.inner_text('.hepSeries')
 p.evaluate("Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.copied=t}})")
 p.locator('.hepNav').get_by_text('Описание').click()
 p.locator('.hepCopy').get_by_text('Пустой шаблон').click()
 assert 'Сегмент __' in p.evaluate('window.copied')
 p.goto(home)
 assert p.input_value('.hepHome input')=='hemangioma'
 find('')
 press('Артериальное усиление')
 press('Яркий Т2')
 press('Ещё признаки')
 press('Заполнение к центру')
 assert p.locator('.hepList > a').count()==2
 assert p.locator('.hepList details a').count()>0
 p.locator('.hepFilters button').first.click()
 press('Киста')
 assert 'Нет полного' in p.inner_text('.hepList')
 press('Сбросить')
 find('тромбоз')
 p.locator('.hepList a[href*="ld-pvt"]').click()
 p.wait_for_selector('#spread .hepDiffuse strong')
 assert 'тромбоз' in p.inner_text('#spread .hepDiffuse strong').lower()
 p.locator('#spread .hepDiffuse summary').click()
 assert 'тромбоз' in p.inner_text('#spread .hepReport').lower()
 p.locator('#spread .hepRef').last.click()
 p.wait_for_selector('#spread .hepDiffuse strong')
 assert 'гипертензия' in p.inner_text('#spread .hepDiffuse strong').lower()
 for width,height in [(393,820),(320,640),(820,393)]:
  p.set_viewport_size(dict(width=width,height=height))
  p.goto(home)
  p.wait_for_selector('.hepHome')
  def check(selector):
   return p.eval_on_selector_all(selector,"""async cards=>{
    let total=0,zoom=0,top=0;
    for(const c of cards){
     const q=s=>c.querySelector(s);
     const figs=c.querySelectorAll('.hepGallery figure');
     const start=q('.hepGallery').getBoundingClientRect().top-c.getBoundingClientRect().top;
     top=Math.max(top,Math.ceil(start));
     if(!q('.hepConclusion')||!q('.hepNav')||c.scrollWidth>c.clientWidth+2)throw Error('card '+c.innerText.slice(0,40));
     for(let i=0;i<figs.length;i++){
      const img=q('.hepGallery figure:not([hidden]) img');
      await img.decode();await new Promise(requestAnimationFrame);
      const rect=img.parentElement.getBoundingClientRect();
      if(rect.width<40||rect.height<40||!img.naturalWidth)throw Error(img.src);
      const toggle=[...c.querySelectorAll('.hepBar button')].find(b=>b.textContent==='Весь кадр');
      if(toggle&&!toggle.hidden){
       zoom++;toggle.click();
       if(img.parentElement.style.transform!=='scale(1)')throw Error('fit');
       toggle.click();
      }
      total++;q('.hepBar span+button')?.click()
     }
    }
    if(document.documentElement.scrollWidth>innerWidth+2)throw Error('overflow');
    return [total,zoom,top]
   }""")
  summary=[]
  for name in ['benign','malignant','diffuse','li-rads']:
   p.locator('#liver-sections a[href="#'+name+'"]').click()
   p.wait_for_selector('#'+name+' .hepCard')
   summary.append(check('#'+name+' .hepCard'))
  print('menu',summary,flush=True)
  p.goto(home+'#comparisons')
  p.wait_for_selector('.hepWindow',state='attached')
  for d in p.locator('.liver-comparison').all():
   d.locator('summary').click()
   d.locator('.hepWindow img').evaluate_all("imgs=>Promise.all(imgs.map(i=>{i.loading='eager';return i.decode()}))")
  p.goto(base+'liver-lesions.html?case252=hemangioma&tab252=cases')
  p.wait_for_selector('#realCase .hepNav')
  ids=p.locator('#caseSelect option').evaluate_all('os=>os.map(o=>o.value)')
  results=[]
  for key in ids:
   if not p.locator('#caseSelect').is_visible():p.locator('.choice15:visible').first.click()
   p.select_option('#caseSelect',key)
   p.wait_for_selector('#realCase[data-case="'+key+'"] .hepNav')
   results.append(check('#realCase'))
  print(width,len(results),sum(r[0] for r in results),sum(r[1] for r in results),max(r[2] for r in results),errors,flush=True)
  assert len(results)==24 and sum(r[0] for r in results)==122 and not errors
  if width==393:assert max(r[2] for r in results)<=328
  p.goto(base+'diffuse-liver.html')
  for group in ['local','spread']:
   p.click('[data-tab="'+group+'"]')
   for choice in p.locator('[data-choices="'+group+'"] button').all():
    choice.click()
    assert p.locator('#'+group+' .hepBrief').is_visible()
 assert not errors,errors
 b.close()
