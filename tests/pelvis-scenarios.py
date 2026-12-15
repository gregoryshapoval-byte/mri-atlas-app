"""Console workflows in Chromium. Run against prepared runtime assets."""
import runpy,os
from pathlib import Path
helpers=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with helpers['serve']() as url,helpers['sync_playwright']() as pw:
 b=helpers['launch'](pw)
 w=int(os.getenv('P_WIDTH','393'));h={320:640,393:820,852:393}[w]
 p=b.new_page(viewport=dict(width=w,height=h));p.set_default_timeout(12000)
 errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
 def go(path):
  p.goto(url+path,wait_until='domcontentloaded')
 def card(id):
  p.wait_for_selector('.pcStrip[data-case="'+id+'"]')
 def tab(i):
  p.locator('.pcStrip:visible .pcBar button:nth-child('+str(i)+')').first.click()
 def search(text,target):
  p.fill('#moduleSearch',text)
  a=p.locator('.areaMatches a').first
  assert target in a.get_attribute('href'),(text,a.get_attribute('href'))
  return a
 go('region.html?area=male-pelvis');p.wait_for_selector('.pelvicStart .qGrid button')
 for name,dest in [('PI-RADS','esur-pz3'),('Паркс','aly-1'),('наружное отверстие','aly-1'),('VI-RADS','vi3'),('VI-RADS 4','vi4'),('PI-RADS 4','esur-pz4'),('изменение стенки','underfill'),('рак прямой кишки','t3b-depth'),('изменение ложа','anatomy-15'),('копчиковый ход','tract')]:
  search(name,dest)
 search('ограничение диффузии','finding=restriction').click()
 p.wait_for_selector('#results article')
 assert 'ADC' in p.inner_text('.pconsole-active')
 p.fill('#query','zzzzzzzz');p.locator('#results button').first.click()
 assert not p.input_value('#query')
 print('search and navigator')
 go('region.html?area=male-pelvis');p.fill('#moduleSearch','');p.locator('.pelvicStart .qGrid button').first.click();p.locator('.qSheet a[href*="case338=esur-pz3"]').first.click();card('esur-pz3')
 p.click('.primary4-paging button:last-child')
 src=p.get_attribute('.primary4-viewport img','src');assert 'frame=1' in p.url
 tab(2);p.locator('.pcBody a').first.click();card('esur-pz4')
 p.go_back(wait_until='domcontentloaded');card('esur-pz3');assert p.get_attribute('.primary4-viewport img','src')==src
 if not p.locator(".primary4-jumps a").first.is_visible():p.locator("button.review13:visible").first.click()
 p.locator('.primary4-jumps a').first.click()
 a=p.locator('a[href*="case338=esur-pz3"]').first
 assert 'frame=1' in a.get_attribute('href')
 a.click();card('esur-pz3');assert p.get_attribute('.primary4-viewport img','src')==src
 tab(2);p.get_by_text('После РПЭ',exact=True).first.click();card('pirr-6')
 tab(2);p.locator('.pcRoutes a').filter(has_text='Гормонотерапия').first.click();card('adt-response')
 assert p.locator('.pcStrip').first.get_attribute('data-kind')=='adt'
 print('PI-RADS to normal, RP, ADT')
 for sex in ['female','male']:
  go('region.html?area='+sex+'-pelvis')
  search('VI-RADS','vi3').click();card('vi3')
  assert 'pelvisOrigin='+sex in p.url
  p.click('.u9bar button:last-child');tab(2)
  p.locator('.pcBody a').first.click();card('vi4')
  assert 'pelvisOrigin='+sex in p.url
  p.go_back(wait_until='domcontentloaded');card('vi3')
  assert 'frame=1' in p.url
  if not p.locator(".u9normal a").first.is_visible():p.locator("button.review13:visible").first.click()
  p.locator('.u9normal a').first.click()
  a=p.locator('a[href*="urinaryCase=vi3"]').first
  assert 'pelvisOrigin='+sex in a.get_attribute('href') and 'frame=1' in a.get_attribute('href')
  a.click();card('vi3')
 print('VI-RADS shared routes')
 go('rectal-cancer.html?tab252=cases&case252=t3b-depth#cases');card('t3b-depth')
 tab(3);assert 'EMVI' in p.input_value('.pcBody textarea')
 p.evaluate("()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.copied=t}})")
 p.locator('.pcBody button').first.click();assert p.evaluate('window.copied')==p.input_value('.pcBody textarea')
 tab(2);p.locator('.pcRoutes a').filter(has_text='Фиброз').first.click();card('fibrosis')
 tab(2);p.locator('.pcBody a').first.click();card('residual-dwi')
 tab(2);p.locator('.pcRoutes a').filter(has_text='После операции').first.click();card('anatomy-15')
 assert p.get_attribute('.pcStrip','data-kind')=='postop'
 print('rectal staging, report, response, surgery')
 go('perianal-cases.html?pelvisOrigin=male&case252=aly-1#cases');card('aly-1')
 tab(2);p.locator('.pcRoutes a').filter(has_text='Копчиковый').first.click();card('tract')
 tab(2);p.locator('.pcRoutes a').first.click();card('aly-1')
 p.click('[data-section=followup]')
 for key in ['drainage','seton','closure','fibrosis']:
  p.select_option('#perianalFollowupChoice',key);card(key)
  assert 'followup='+key in p.url
 assert not errors,errors
 print('Parks, sinus, follow-up')
 b.close()
