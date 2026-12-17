"""Check actual anchor elements and jump handler, with minimal tab controllers."""
from pathlib import Path
import os,json,re
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
root=Path(__file__).resolve().parents[1]
base=root/'runtime-overrides/380'
manifest=json.loads((root/'release-inputs/current.json').read_text())
names=set(manifest['overrides']+manifest['additions'])
assert 'console18-jump.js' in names
source=(base/'regions.js').read_text().split('const consoleRoutes=')[1].split('function consoleLinks')[0]
urls=set(re.findall(r'"([^"]+desk18=[^"]+)"',source))
assert len(urls)>=24
def serve(r):
    path=urlparse(r.request.url).path.split('/')[-1]
    if path=='console18-jump.js':return r.fulfill(path=base/path,content_type='application/javascript')
    if r.request.resource_type!='document':return r.abort()
    assert path in names
    content=(base/path).read_text()
    assert 'src="console18-jump.js"' in content
    content=re.sub(r'<script(?![^>]*console18-jump)[^>]*>.*?</script>|<link[^>]*>|<img[^>]*>','',content,flags=re.S)
    content=content.replace('</head>',"""<script>
     window.called=[];
     Element.prototype.scrollIntoView=function(){called.push(this.id)};
     document.addEventListener('click',e=>{
       const b=e.target,id=b.dataset.section||b.dataset.tab||b.getAttribute('aria-controls');
       if(id&&document.getElementById(id))document.getElementById(id).hidden=false;
     });
    </script></head>""")
    return r.fulfill(content_type='text/html',body=content)
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
    p=b.new_page(viewport=dict(width=320,height=640))
    p.set_default_timeout(2500)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.route('**/*',serve)
    for url in sorted(urls):
        p.goto('https://atlas.test/'+url)
        target=url.split('#')[-1]
        try:
            p.wait_for_function('id=>called.includes(id)',arg=target)
            assert p.evaluate("id=>!document.getElementById(id).closest('[hidden],details:not([open])')",target)
        except Exception as e: raise AssertionError(url) from e
    assert not errors,errors
    print(len(urls),'jump targets')
    b.close()
