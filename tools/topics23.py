from pathlib import Path
from urllib.parse import urlsplit,unquote
from collections import defaultdict
import json, os, sys
from playwright.sync_api import sync_playwright
repo=Path(__file__).resolve().parents[1]
root=repo/'build/runtime-assets'
def snapshot():
 base='https://appassets.androidplatform.net/assets/'
 def serve(r):
  if not r.request.url.startswith(base):return r.abort()
  f=(root/unquote(urlsplit(r.request.url).path[8:])).resolve()
  if not (f.is_relative_to(root) and f.is_file()):return r.fulfill(status=404,body='')
  r.fulfill(path=f)
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
  p=b.new_page(viewport={'width':354,'height':768})
  p.route('**/*',serve)
  def route(r):
   s=(root/'quick-access.js').read_text()
   pos=s.index('export function mountQuickAccess')
   pos=s.index('){',pos)+2
   r.fulfill(body=s[:pos]+'\n(window.inv23??=[]).push({area,groups:input,routes});\n'+s[pos:],content_type='text/javascript')
  p.route('**/quick-access.js',route)
  p.goto(base+'index.html')
  data=p.evaluate("""async()=>{
  const {regions}=await import('./anatomy-regions.js'),{guideRows}=await import('./guide-data419.js'),{regionalGuide}=await import('./regional-guide.js'),{catalog}=await import('./search252-catalog.js'),{combinations}=await import('./finding-search.js'),{routes426}=await import('./routes426.js');
  return {regions,guideRows,catalog,combinations,routes426,guide:regions.map(r=>[r.id,regionalGuide(r.id)])}
  }""")
  quick={}
  for r in data['regions']:
   p.goto(base+'region.html?area='+r['id']);p.wait_for_timeout(300)
   quick[r['id']]=p.evaluate("()=>[window.inv23||[],[...document.querySelectorAll('a[href]')].map(a=>[a.textContent.trim().slice(0,120),a.getAttribute('href')])]")
   print(r['id'],len(quick[r['id']][0]),len(quick[r['id']][1]),flush=True)
  return dict(data,quick=quick)

def generate(d):
 areas={r['name']:r['id'] for r in d['regions']}
 assert len(areas)==19
 guides=dict(d['guide'])
 sources=defaultdict(set)
 groups=[]
 thumbs=set()
 def record(a,url,src):
  if not isinstance(url,str) or not urlsplit(url).path.endswith('.html') or urlsplit(url).netloc:return
  assert (root/urlsplit(url).path).exists(),url
  if src!='module':sources[a,url].add(src)
 def add(a,title,items,kind):
  links={}
  for item in items:
   if not isinstance(item,dict) or not item.get('url'):continue
   u=item['url']
   record(a,u,kind)
   if (a,u) not in sources:continue
   if item.get('file'):thumbs.add(item['file'])
   links.setdefault(u,item.get('title') or item.get('detail') or '')
  if len(links)>1:
   groups.append([a,title,[[t,u] for u,t in links.items() if t]])
 for r in d['regions']:
  a=r['id']
  for i in r['items']:record(a,i['url'],'region')
  for pin in guides[a]['pins']:record(a,pin['url'],'pin')
  for g in guides[a]['groups']:add(a,g['title'],g['links'],'guide')
  modules,anchors=d['quick'][a]
  for t,u in anchors:record(a,u,'menu')
  for m in modules:
   for g in m['groups']:
    rows=g.get('items',[])+g.get('links',[])+g.get('normal',[])
    byurl={row.get('url'):row for row in rows}
    for topic in g.get('topics',[]):
     add(a,g['title']+' · '+topic['title'],[byurl.get(u) for u in topic.get('rows',[])]+topic.get('links',[]),'subgroup')
    add(a,g['title'],rows+[g.get('action')],'finding')
 for key in ['combinations','guideRows']:
  for a,url,*_ in d[key]:record(a,url,key)
 owners=defaultdict(set)
 for (a,u) in sources:owners[urlsplit(u).path].add(a)
 def resolve(name,url):
  if name in areas:return areas[name]
  if name in areas.values():return name
  opts=owners[urlsplit(url).path]
  return next(iter(opts)) if len(opts)==1 else 'shared'
 modules=defaultdict(list)
 headings={}
 for c in d['catalog']:
  u=c['url']
  a=resolve(c['area'],u)
  record(a,u,'catalog')
  path=urlsplit(u).path
  if path==u:headings[path]=c['title']
  # Same catalogue module, separate cases. Never equate diagnoses or strip a frame from links.
  if a=='shared' or path in ('knee-navigator.html','knee.html','region.html'):continue
  if c['kind'] in {'Клинический пример','Паттерн','Состояние','Клинический паттерн','case','Тема'} and path!=u:
   modules[a,path].append(c)
 for (a,path),rows in modules.items():
  if len(rows)<2:continue
  heading=headings.get(path,'Другие материалы раздела')
  add(a,heading,([{'title':heading,'url':path}] if path in headings else [])+rows,'module')
 for page,rows in d['routes426'].items():
  for t,u in rows:record(resolve('',u),u,'viewer')
 # An explicit link between two tools can accompany several finding groups.
 add('shoulder','Хилл–Сакс',[dict(title='МРТ',url='shoulder-instability.html?bone=hill&frame=0'),dict(title='3D',url='shoulder-hill-sachs.html')],'mode')
 add('pelvis','Parks',[dict(title='Схема Parks',url='perianal-mri.html?guide419=parksDiagrams#parksDiagrams'),dict(title='Межсфинктерный ход',url='perianal-cases.html?case252=aly-1&frame=0#cases'),dict(title='Межсфинктерная полость',url='perianal-cases.html?case252=aly-2&frame=1#cases')],'mode')
 assert set(g[0] for g in groups)==set(areas.values())
 assert not [f for f in thumbs if not (root/f).is_file()],[f for f in thumbs if not (root/f).is_file()][:6]
 def js(v):return json.dumps(v,ensure_ascii=False,separators=(',',':'))
 data='// Generated from regional menus by tools/topics23.py. Never group by a shared label alone.\nexport const groups=[\n'+',\n'.join(map(js,groups))+'\n];\n'
 report=['area\taddresses\tmultiple_sources\tgroups\tlinks']
 for a in list(areas.values())+['shared']:
  rows=[g for g in groups if g[0]==a]
  report.append('\t'.join(map(str,[a,sum(b==a for b,u in sources),sum(b==a and len(s)>1 for (b,u),s in sources.items()),len(rows),sum(len(g[2]) for g in rows)])))
 print('area/URLs',len(sources),'groups',len(groups),'unique URLs',len(set(u for a,u in sources)),'thumbnails',len(thumbs),'overlaps',sum(len(s)>1 for s in sources.values()))
 if '--list' in sys.argv:
  for (a,u),src in sorted(sources.items()):print(a,u,','.join(sorted(src)),sep='\t')
 for path,body in [(repo/'runtime-overrides/380/groups23.js',data),(repo/'review/topics23.tsv','\n'.join(report)+'\n')]:
  if '--write' in sys.argv:path.write_text(body)
  else:assert path.read_text()==body,'Regenerate '+str(path)
if __name__=='__main__':generate(snapshot())
