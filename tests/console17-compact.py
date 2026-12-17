"""Render runtime navigation components in Chromium without the 3.80 image archive."""
from pathlib import Path
import os,re
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]/'runtime-overrides/380'
def read(name):
    return re.sub(r'^import .*$', '', (base/(name+'.js')).read_text(),flags=re.M).replace('export ','')
def module(name,expr):
    return '(()=>{'+read(name)+'\nreturn '+expr+'})()'
areas={'brain':'brainHome(null)','orbit':'findings()','wrist':'findings','shoulder':'groups','ankle':'findings',
       'knee':'groups.map(organize)','breast':'findings()','female':'femaleFindings()','male':'maleFindings()'}
js=read('quick-access')+"""
const data={};
"""
for area,expr in areas.items():
    name='pelvis' if area in ('male','female') else area
    name+='-menu' if name=='ankle' else '-quick'
    js+="data['"+area+"']=((mountQuickAccess)=>{"+read(name)+"\nreturn ["+expr+",typeof findingRoutes==='undefined'?null:findingRoutes]})((_,c)=>c.groups);\n"
js+='const clinicalQueries='+module('search252-core','clinicalQueries')+';\n'
js+='\n'.join(read(x) for x in ('anatomy-regions','male-pelvis-navigation','female-pelvis-navigation'))
js+='\nconst quickPaths='+read('regions').split('const quickPaths=')[1].split('function render(){')[0]
js+="""
const check=(el,label)=>{
 window.refreshCitations(el);
 if(el.scrollWidth>el.clientWidth+1)throw Error(label+' overflow '+el.scrollWidth+' / '+el.clientWidth);
 for(const a of el.querySelectorAll('button,a,summary')){
  const r=a.getBoundingClientRect();
  if(!r.width)continue;
  if(a.scrollWidth>a.clientWidth+1||r.left< -1||r.right>innerWidth+1||r.height<43.9)throw Error(label+' '+a.textContent.slice(0,55)+' '+JSON.stringify(r));
 }
};
document.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()});
window.audit=()=>{
 let routes=0,topics=0,count=0,panels=0;
 for(const r of regions){
  cards.replaceChildren();consoleLinks(cards,r,'');
  for(const d of cards.querySelectorAll('.consoleRoutes details')){
   d.open=true;check(cards,r.id);count+=d.querySelectorAll('a').length;d.open=false;
  }
  if(regionalRoutes[r.id]){
   const groups=regionalFindings(r);
   const p=mountQuickAccess(cards,{area:r.id,groups});
   check(cards,r.id);
   for(const tile of cards.querySelectorAll('.qGrid>*')){
    panels++;tile.click();const d=document.querySelector('dialog[open]');
    if(d){check(d,r.id);d.close()}
   }
   p.destroy();
  }
 }
 for(const [key,[groups,config]] of Object.entries(data)){
  const area=({orbit:'orbits',ankle:'foot',male:'male-pelvis',female:'female-pelvis'})[key]||key;
  cards.replaceChildren();
  const panel=mountQuickAccess(cards,{area,groups,routes:config});
  check(cards,area);
  for(const [i,g] of groups.entries()){
   cards.querySelector('.qAll').click();
   const d=document.querySelector('.qSheet[open]');
   check(d,area);
   d.querySelector('.qChoices').children[i].click();
   check(d,area+g.title);
   const all=g.topics||findingTopics(g,config[g.key]);
   for(const [j,t] of all.entries()){
    topics++;
    const tile=d.querySelector('.qTopics').children[j];
    (tile.querySelector('button')||tile).click();check(d,area+t.title);
    const links=[...d.querySelectorAll('a[href]')];
    const expected=[...(t.rows||[]),...(t.links||[]).map(l=>l.url)].sort();
    if(JSON.stringify(links.map(a=>a.getAttribute('href')).sort())!==JSON.stringify(expected))throw Error(t.title);
    routes+=links.length;
    d.querySelector('.qBack').click();
   }
   d.close();
  }
  panel.destroy();
 }
 if(routes!==939||topics!==507)throw Error('Missing topics or destinations');
 const button=document.createElement('button');
 for(const id of Object.keys(refDocs)){
  showRef([id],button);
  const popup=document.querySelector('.atlasCitation[open]');check(popup,id);
  popup.close();popup.remove();
 }
 return {routes,topics,count,panels,sources:Object.keys(refDocs).length};
};
"""
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
    p=browser.new_page(has_touch=True)
    p.route('**/*',lambda route:route.fulfill(content_type='text/html',body='<meta charset=utf-8><meta http-equiv="Content-Security-Policy" content="img-src data:"><div id="cards"></div>') if route.request.resource_type=='document' else route.abort())
    p.goto('https://atlas.test/region.html')
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    refs=read('atlas-references').replace(' enqueue(document.body);flush();',' window.refreshCitations=el=>{enqueue(el);flush()};enqueue(document.body);flush();')
    p.add_script_tag(content='(()=>{'+refs+';window.refDocs=documents;window.showRef=showReference})()')
    p.add_script_tag(content=js)
    for w,h in [(320,640),(360,800),(393,852),(852,393)]:
        p.set_viewport_size(dict(width=w,height=h))
        print(w,p.evaluate('audit()'),flush=True)
    # Isolate the task bars on the source HTML. Supply only the viewer's tab
    # switching contract, not its calculators, case data or patient images.
    code=read('clinical-console')
    html={}
    for name in p.evaluate("()=>{"+code+";return Object.keys(taskTargets)}"):
        html[name]=(base/(name+'.html')).read_text()
    p.evaluate("""pages=>{
     const revealReview=()=>{};
     """+code+"""
     window.inspectTasks=()=>{
      let count=0;
      const parsed=new DOMParser();
      for(const [name,markup] of Object.entries(pages)){
       const main=parsed.parseFromString(markup,'text/html').querySelector('main');
       main.querySelectorAll('script,style,link,img,iframe').forEach(n=>n.remove());
       const title=main.querySelector('h1');
       if(name==='cervical-cancer'){
        const guide=document.createElement('details');guide.id='ccGuide';title.after(guide);
       }
       document.body.replaceChildren(main);
       for(const tab of main.querySelectorAll('button[data-tab]')){
        tab.onclick=()=>{const panel=byId(tab.dataset.tab);if(panel)panel.hidden=false};
       }
       taskLinks(name,title);
       const nav=byId('atlasTasks');
       if(!nav||nav.children.length!==taskTargets[name].length)throw Error(name);
       for(const [i,[label,id]] of taskTargets[name].entries()){
        const b=nav.children[i],r=b.getBoundingClientRect();
        if(r.height<44||r.right>innerWidth||r.left<0||b.scrollWidth>b.clientWidth+1)throw Error(name+label);
        b.click();
        if(name==='endometrial-cancer'){
         if(location.hash!=='#'+id)throw Error(name+id);
        }else if(byId(id).closest('[hidden],details:not([open])'))throw Error('Hidden '+name+' '+id);
        count++;
       }
      }
      return count;
     }
    }""",html)
    for w,h in [(320,640),(360,800),(393,852),(852,393)]:
        p.set_viewport_size(dict(width=w,height=h))
        assert p.evaluate('inspectTasks()')==30  # Two SIF targets remain in the sticky bar only (console19).
        print(w,'clinical actions',30)
    # Navigate to a blank destination and back. A fresh document must recover
    # its actual selected topic from history, independently of the image files.
    back=browser.new_page(viewport=dict(width=320,height=640),has_touch=True)
    back.set_default_timeout(4000)
    back.on('pageerror',lambda e: errors.append(str(e)))
    back.route('**/*',lambda route:route.fulfill(content_type='text/html',body='<meta charset=utf-8><meta http-equiv="Content-Security-Policy" content="img-src data:"><div id="cards"></div>'))
    init=js.replace("document.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()});","")
    back.add_init_script("if(location.pathname==='/region.html'){"+init+"""
     addEventListener('DOMContentLoaded',()=>{
      const key=location.search.slice(1);
      const area=({orbit:'orbits',ankle:'foot',male:'male-pelvis',female:'female-pelvis'})[key]||key;
      mountQuickAccess(cards,{area,groups:data[key][0],routes:data[key][1]});
     });
    }""")
    for area in areas:
        back.goto('https://atlas.test/region.html?'+area)
        back.locator('.qGrid button').first.click()
        back.locator('.qTopics>button,.qTopics>.qFast>button').first.click()
        topic=back.locator('.qSheet[open] strong').first.inner_text()
        link=back.locator('.qSheet[open] a[href]').first
        href=link.evaluate('a=>a.href')
        link.click()
        back.wait_for_url(href)
        back.go_back()
        assert back.locator('.qSheet[open] strong').first.inner_text()==topic,area
        assert back.locator('.qLast').count(),area
    print('Browser Back',len(areas))
    back.close()
    assert not errors,errors
    browser.close()
