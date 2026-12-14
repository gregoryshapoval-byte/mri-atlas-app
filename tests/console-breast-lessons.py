"""Follow each GE lesson offline with the packaged HTML, CSS and JS."""
import runpy
from pathlib import Path
from urllib.parse import urlsplit,unquote

h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['sync_playwright']() as pw:
    browser=h['launch'](pw)
    for width,height in [(320,640),(393,820),(820,393)]:
        ctx=browser.new_context(viewport=dict(width=width,height=height),offline=True)
        errors=[]
        def local(route):
            url=urlsplit(route.request.url)
            path=Path(unquote(url.path).lstrip('/'))
            if url.hostname!='atlas.test' or '..' in path.parts or not (h['ROOT']/path).is_file():
                errors.append(route.request.url)
                return route.abort()
            route.fulfill(path=h['ROOT']/path)
        ctx.route('**/*',local)
        p=ctx.new_page()
        p.set_default_timeout(3700)
        p.on('pageerror',lambda e: errors.append(str(e)))
        def click(key,i=None):
            node=p.locator('#ge'+key)
            (node if i is None else node.locator('button').nth(i)).click()
        def verify_layout():
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),p.inner_text('#geCommand')
            assert p.locator('#geMonitor #gePanes button:visible').count()==4
            assert p.locator('#gePanes svg text').evaluate_all("""xs=>xs.every(t=>{
              const a=t.getBoundingClientRect(),b=t.ownerSVGElement.getBoundingClientRect();
              return a.left>=b.left-1 && a.right<=b.right+1 && a.top>=b.top-1 && a.bottom<=b.bottom+1
            })"""),p.inner_text('#geCommand')
            return p.locator('#gePanes button').evaluate_all('xs=>xs.map(e=>[e.offsetWidth,e.offsetHeight])')
        p.goto('https://atlas.test/breast-station.html#modes')
        for q in ['Shared Segmentation','Final Settings','Algorithm Threshold','MSI','WATER']:
            p.fill('#filter',q)
            assert p.locator('#modesList details:visible').count()>0,q
        p.goto('https://atlas.test/breast-station.html#read')
        p.click('#read a[href="#geLearn"]')
        click('Courses',0)
        click('Check')
        assert 'Попробуй' in p.inner_text('#geVerdict')
        click('HintButton')
        click('Phases',0)
        click('Check')
        p.reload()
        assert '1/6' in p.inner_text('#geCourses')
        click('Courses',0)
        for unit,n in enumerate([6,8,5]):
            for i in range(int(unit==0),n):
                print(width,unit,i,p.inner_text('#geCommand'),flush=True)
                before=verify_layout()
                if unit==0:
                    if i==2:
                        click('Rock')
                        old=p.inner_text('#geReadout')
                        click('Play')
                        p.wait_for_function('t=>document.querySelector("#geReadout").innerText!==t',arg=old)
                        click('Play')
                    elif i==3: click('Source')
                    else: click('Answers',int(i!=5))
                elif unit==1:
                    if i==0: p.select_option('#geZone',index=0)
                    elif i==1: click('Phases',2)
                    elif i==2:
                        p.press('#geIn','ArrowLeft')
                        click('Compute')
                    elif i==3: click('Tabs',4)
                    elif i<7: click('Kinds',i-4)
                    else:
                        click('Share')
                        assert p.locator('#gePanes [data-mask=in]').evaluate_all('xs=>xs.map(e=>e.dataset.roi)')==['0','3']*4
                elif i==0:
                    click('Tabs',3)
                    click('Compute')
                    click('Tabs',4)
                elif i==1:
                    assert p.locator('#gePanes [data-mask=in]').count()==4
                    click('ClipToggle')
                    assert not p.locator('#gePanes [data-mask=in]').count()
                elif i==2:
                    p.press('#geThreshold','Home')
                    click('Compute')
                elif i==3: p.press('#geCeiling','Home')
                else: p.select_option('#geZone',index=1)
                click('Check')
                assert p.get_attribute('#geVerdict','data-pass')=='true',(p.inner_text('#geVerdict'),errors)
                assert before==verify_layout()
                click('Continue')
            p.wait_for_selector('#geDone')
            if width==320:
                click('Apply')
                p.wait_for_selector('#geCases')
                assert p.eval_on_selector('#caseChoice','e=>e.selectedIndex')==[0,3,6][unit]
                p.go_back()
                p.wait_for_selector('#geSchool')
                if unit<2: click('Courses',unit+1)
            else: click('Following')
        assert p.locator('#geCourses [data-complete=true]').count()==3
        p.click('#geLearn a[href="#ge"]')
        p.select_option('#geZone',index=1)
        click('Compute')
        original=p.inner_text('#gePanes')
        click('Train')
        click('Courses',1)
        p.go_back()
        p.wait_for_selector('#ge #gePanes')
        assert p.inner_text('#gePanes')==original
        assert p.eval_on_selector('#geZone','e=>e.selectedIndex')==1
        assert not errors,errors
        ctx.close()
    browser.close()
print('GE lessons OK')
