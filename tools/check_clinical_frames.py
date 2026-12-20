"""Check rendered crops, including ARCO via its catalogue link, against prepared assets."""
import os
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = (Path(__file__).resolve().parents[1] / 'build/runtime-assets').resolve()

def serve(route):
    path = (root / urlsplit(route.request.url).path.lstrip('/')).resolve()
    if root in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.fulfill(status=404, body='')

visible = """async img => {
    await img.decode();
    const box = img.parentElement.getBoundingClientRect(), r = img.getBoundingClientRect();
    return img.checkVisibility({visibilityProperty:true,opacityProperty:true}) &&
        box.width > 0 && box.height > 0 &&
        r.right > box.left && r.left < box.right && r.bottom > box.top && r.top < box.bottom;
}"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page = browser.new_page(viewport={'width':393, 'height':820})
    page.route('**/*', serve)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    def visit(path):
        page.goto('https://atlas.test/' + path)
    def verify(host, count):
        bar=page.locator(host+' .panel421').first
        bar.wait_for()
        assert bar.locator('button').count()==count, host
        img=page.locator(host+' img').first
        for button in bar.locator('button').all():
            button.click()
            assert img.evaluate(visible)
            assert img.evaluate("""i=>{
                const r=i.getBoundingClientRect(),v=i.parentElement.getBoundingClientRect();
                return v.width>210 && i.parentElement.style.overflow==='hidden' &&
                    r.left<=v.left+1&&r.top<=v.top+1&&r.right>=v.right-1&&r.bottom>=v.bottom-1 &&
                    Math.abs(r.width/r.height-i.naturalWidth/i.naturalHeight)<.01
            }"""), host
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    visit('hip-soft.html#sci')
    for key,count in [('sci',3),('glut',4),('add',2),('lfc',2),('min',2),('obt',2)]:
        page.select_option('#topic',key)
        page.wait_for_function('k=>location.hash==="#"+k',arg=key)
        page.click('#case')
        verify('#box',count)
        page.locator('#box img').first.evaluate('i=>i.parentElement.click()')
        assert page.locator('dialog[open] img').evaluate(visible)
        page.keyboard.press('Escape')
        page.click('#norm')
        print(key, count, flush=True)
    visit('hip-findings.html#post')
    verify('#pic',6)
    visit('spine-guide.html#postop')
    page.locator('#opPhoto').wait_for()
    page.select_option('#postTopic',index=1)
    page.select_option('#opImage',index=1)
    page.wait_for_selector('#postBody .panel421')
    visit('focus21.html?topic=naso&shot=npc')
    page.wait_for_selector('.panel421')
    assert page.locator('#image').evaluate(visible)
    page.click('.panel421 button:nth-child(2)')
    page.click('[data-z="2"]')
    assert page.locator('#image').evaluate(visible)
    visit('bowel79.html#crohn79')
    host='#crohn79 [data-fig="49,66"]'
    verify(host,5)
    page.locator(host+' .row button').last.click()
    verify(host,7)
    assert 'ЦДК' in page.locator(host+' .panel421 span').inner_text()
    page.locator(host+' .enlarge').click()
    assert page.locator('dialog[open] .panel421 button').count()==7
    page.keyboard.press('Escape')
    page.locator(host+' .row button').first.click()
    assert page.locator(host+' .panel421 button').count()==5
    print('Enterography and modalities OK',flush=True)
    page.evaluate("""async()=>{
      const {mountWork}=await import('./console-work.js');
      document.body.innerHTML='<main id="preview"></main>';
      mountWork(document.querySelector('#preview'),'lower-limb',{key:'trauma21'},'photos');
    }""")
    page.locator('#preview').get_by_role('button',name='Отрыв',exact=True).click()
    page.locator('#preview .panel421 button').nth(2).click()
    page.locator('#preview a').first.click()
    page.wait_for_selector('#viewport img')
    for _ in range(2):
        assert page.locator('.panel421 [aria-pressed=true]').text_content()=='3'
        assert 'культя' in page.locator('.panel421 span').text_content()
        assert page.locator('#image').evaluate(visible)
        page.reload()
        page.wait_for_selector('.panel421')
    print('Panel preserved from quick view through reload',flush=True)
    # Render every registered panel in a bare mobile container, irrespective of
    # whether the linked legacy topic is initially open or hidden in a filter.
    import re
    names=re.findall(r'^ "([^"]+)":', (root/'clinical-frames.js').read_text(), re.M)
    assert len(set(names))==len(names)>150
    page.set_viewport_size(dict(width=320,height=700))
    count=page.evaluate("""async names=>{
      const {panels,installPanels}=await import('./clinical-frames.js');
      document.body.innerHTML='<main style="width:290px"></main>';
      const root=document.querySelector('main');
      installPanels(root);
      let count=0;
      for(const file of names){
        const img=new Image();img.src=file;root.replaceChildren(img);
        await img.decode();
        const list=panels(file),buttons=root.querySelectorAll('.panel421 button');
        if(buttons.length!==list.length||!buttons.length)throw Error(file);
        for(const [j,p] of list.entries()){
          buttons[j].click();
          const v=img.parentElement.getBoundingClientRect(),r=img.getBoundingClientRect();
          if(img.naturalWidth!==p.width||img.naturalHeight!==p.height||p.x<0||p.y<0||
             p.x+p.w>p.width||p.y+p.h>p.height||v.width<1||v.height<1||
             Math.abs(r.left+p.x*r.width/p.width-v.left)>1||
             Math.abs(r.top+p.y*r.height/p.height-v.top)>1||
             Math.abs(r.width*p.w/p.width-v.width)>1||Math.abs(r.height*p.h/p.height-v.height)>1||
             !img.checkVisibility({visibilityProperty:true})||root.scrollWidth>root.clientWidth+1)
             throw Error(file+' panel '+j);
          count++;
        }
      }
      return count;
    }""",names)
    print('Checked layouts and frames', len(names),count,flush=True)
    assert not errors,errors
    browser.close()
