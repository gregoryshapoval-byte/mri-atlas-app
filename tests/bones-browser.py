"""Run after prepare_runtime.py with Playwright and optional CHROMIUM_PATH."""
import os
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1] / 'build/runtime-assets'
regions = 'spine shoulder elbow wrist knee hip male-pelvis female-pelvis foot upper-limb lower-limb pelvis'.split()


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def visit_routes(page, base):
    for area in regions:
        menu = 'region.html?area=' + area
        origin = 'from=' + area
        if area.endswith('-pelvis'):
            origin = 'from=pelvis&pelvisOrigin=' + area.split('-')[0]
        page.goto(base + menu)
        for name, back in [('marrow', '#backRegion'), ('lesions', '#originBack')]:
            url = f'bone-{name}.html?{origin}'
            entry = page.locator(f'a[href="{url}"]')
            entry.evaluate('a=>{const d=a.closest("details"); if(d)d.open=true}')
            entry.click()
            page.wait_for_url(base + url)
            assert page.locator(back).get_attribute('href') == menu, area
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), url
            assert page.locator('#cystsMarrow').get_attribute('href') == 'bone-cysts.html?from=' + area
            assert page.locator('#cartilageMarrow').get_attribute('href') == 'bone-cartilage.html?from=' + area
            assert page.locator('#primaryMarrow').get_attribute('href') == 'bone-primary.html?from=' + area
            assert page.locator('#multipleMarrow').get_attribute('href') == 'bone-multiple.html?from=' + area
            assert page.locator('#spreadMarrow').get_attribute('href') == 'bone-spread.html?from=' + area
            assert page.locator('#protocolMarrow').get_attribute('href') == 'bone-protocol.html?from=' + area
            assert page.locator('#guideMarrow').get_attribute('href') == 'bone-guide.html?from=' + area
            assert page.locator('#ssrMarrow').get_attribute('href') == 'bone-ssr.html?from=' + area
            assert page.locator('#mimicsMarrow').get_attribute('href') == 'bone-mimics.html?from=' + area
            assert page.locator('#descriptionMarrow').get_attribute('href') == 'bone-description.html?from=' + area
            suffix = '#brodie' if name == 'lesions' else ''
            assert page.locator('#infectionMarrow').get_attribute('href') == 'bone-infection.html?from=' + area + suffix
            if name == 'lesions':
                assert page.locator('#marrowLink').get_attribute('href') == 'bone-marrow.html?' + origin
            else:
                assert page.locator('#patternsMarrow').get_attribute('href') == 'bone-patterns.html?from=' + area
                assert page.locator('#subchondralMarrow').get_attribute('href') == 'bone-subchondral.html?from=' + area
                assert page.locator('#fracturesMarrow').get_attribute('href') == 'bone-fractures.html?from=' + area
                assert page.locator('#edemaMarrow').get_attribute('href') == 'bone-edema.html?from=' + area
                assert page.locator('#diffuseMarrow').get_attribute('href') == 'bone-diffuse.html?from=' + area
                assert page.locator('#redMarrow').get_attribute('href') == 'bone-red.html?from=' + area
                assert page.locator('#normalMarrow').get_attribute('href') == 'bone-normal.html?from=' + area
            if area == 'knee':
                assert page.locator('#photos272').count() == 1
            page.locator(back).click()
            page.wait_for_url(base + menu)
            page.goto(base + url)
            if area == 'knee':
                page.locator('#reference272 > summary').click()
            page.locator('#protocolMarrow').click()
            page.wait_for_url(base + 'bone-protocol.html?from=' + area + '#sifk/12b')
            assert page.locator('#lesson').get_attribute('href') == 'bone-subchondral.html?from=' + area + '#sifk/12b'
            page.locator('#origin').click()
            page.wait_for_url(base + menu)
            page.goto(base + url)
            if area == 'knee':
                page.locator('#reference272 > summary').click()
            page.locator('#guideMarrow').click()
            page.wait_for_url(base + 'bone-guide.html?from=' + area + '#plate')
            page.locator('#origin').click()
            page.wait_for_url(base + menu)


def gallery(page, base):
    page.goto(base + 'bone-lesions.html#b282photos')
    page.locator('#b282gallery').evaluate('d=>d.open=true')
    status = page.locator('#b282count')
    assert status.inner_text() == 'Разборов 31 из 31 · кадров 72 · КТ × 13 · МРТ × 59'
    page.locator('#b282search').fill('zzzzz')
    assert status.inner_text() == 'Разборов 0 из 31 · кадров 0'
    page.locator('#b282reset').click()
    page.evaluate("""async () => {
      const {boneCases} = await import('./bone282-data.js');
      for(const item of boneCases) {
        const article = document.getElementById('b282-'+item.id);
        const details = article.querySelector('details');
        details.open = true;
        const summary = details.querySelector('summary').textContent;
        for(const m of ['КТ','МРТ']) {
          const n = item.panels.filter(p=>p.modality===m).length;
          if(n ? !summary.includes(m+' × '+n) : summary.includes(m)) throw Error(item.id);
        }
        const buttons = [...details.querySelectorAll('button')];
        const files = [...item.panels.map(p=>p.src), item.original];
        if (files.length !== buttons.length) throw Error(item.id);
        for(const [i,button] of buttons.entries()) {
          button.click();
          const img = document.querySelector('#b282zoomImage');
          await img.decode();
          if (!img.closest('dialog').open || img.getAttribute('src')!==files[i] ||
              document.documentElement.scrollWidth>innerWidth) throw Error(files[i]);
          document.querySelector('#b282close').click();
        }
        details.open = false;
      }
    }""")
    assert page.locator('#b282cases .pelvic-case-scheme').count() >= 4
    page.locator('#b282group').select_option('spine')
    assert 'Разборов 14 из 31 · кадров 37' in status.inner_text()


def visit_bones(page, base):
    menu = 'region.html?area=bones'
    area = 'Кости и костный мозг'
    page.goto(base + 'index.html')
    card = page.locator('#areas a[data-area="bones"]')
    card.locator('img').evaluate('img=>img.decode()')
    assert card.locator('h3').inner_text() == area
    card.click()
    page.wait_for_url(base + menu)
    assert page.locator('#heading').inner_text() == area
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    assert page.locator('#cards [data-task]').count() == 8
    page.locator('[data-task=signs]').click()
    page.locator('[aria-label="Область"]').select_option(label='Колено')
    page.get_by_text('Тёмная линия', exact=True).click()
    page.get_by_text('Отёк', exact=True).click()
    assert page.locator('.cases .case a').first.get_attribute('href') == 'bone-subchondral.html#sifk'
    assert not page.locator('[aria-label="Область"]').is_visible()
    page.get_by_role('button', name='Изменить ·', exact=False).click()
    assert page.locator('[aria-label="Область"]').input_value() == 'Колено'
    page.get_by_text('Сбросить',exact=True).click()
    page.locator('[aria-label="Т1"]').select_option(label='Т1 низкий')
    page.locator('[aria-label="Т2 / Т2 FS"]').select_option(label='Т2 высокий')
    page.get_by_text('Возраст, травма, онкоанамнез',exact=True).click()
    page.locator('[aria-label="Онкоанамнез"]').select_option(label='Есть онкоанамнез')
    assert page.locator('.cases .case a').first.get_attribute('href') == 'bone-multiple.html#intertrabecular'
    page.get_by_text('‹ Задачи', exact=True).click()
    page.locator('[data-task=catalog]').click()
    assert page.locator('#cards > a, #cards > details').count() == 8
    assert page.locator('#cards .boneShortcuts a').count() == 2
    targets = page.locator('#cards a').evaluate_all("els=>els.map(e=>e.getAttribute('href'))")
    assert len(set(targets)) == len(targets) == 19
    query = page.locator('#moduleSearch')
    query.fill('очаг бедренной кости')
    assert page.locator('#cards a').count() >= 4
    assert not page.locator('#cards a[href="bone-cartilage.html#matrix"]').count()
    query.fill('энхондрома')
    assert page.locator('#cards a[href="bone-cartilage.html#act"]').is_visible()
    query.fill('')
    def reveal(url):
        link = page.locator(f'#cards a[href="{url}"]')
        if not link.is_visible():
            link.locator('xpath=ancestor::details').locator('summary').click()
        assert link.is_visible()
    reveal('bone-guide.html')
    page.locator('#cards a[href="bone-guide.html"]').click()
    page.wait_for_url(base + 'bone-guide.html#plate')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-protocol.html')
    page.locator('#cards a[href="bone-protocol.html"]').click()
    page.wait_for_url(base + 'bone-protocol.html#sifk/12b')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-normal.html')
    page.locator('#cards a[href="bone-normal.html"]').click()
    page.wait_for_url(base + 'bone-normal.html**')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-red.html')
    page.locator('#cards a[href="bone-red.html"]').click()
    page.wait_for_url(base + 'bone-red.html#residual/1a')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-diffuse.html')
    page.locator('#cards a[href="bone-diffuse.html"]').click()
    page.wait_for_url(base + 'bone-diffuse.html#patterns/1a')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-edema.html')
    page.locator('#cards a[href="bone-edema.html"]').click()
    page.wait_for_url(base + 'bone-edema.html#hip/8a')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-fractures.html')
    page.locator('#cards a[href="bone-fractures.html"]').click()
    page.wait_for_url(base + 'bone-fractures.html#bruise/2b')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-subchondral.html')
    page.locator('#cards a[href="bone-subchondral.html"]').click()
    page.wait_for_url(base + 'bone-subchondral.html#sifk/12b')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-patterns.html')
    page.locator('#cards a[href="bone-patterns.html"]').click()
    page.wait_for_url(base + 'bone-patterns.html#oa/28b')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-infection.html')
    page.locator('#cards a[href="bone-infection.html"]').click()
    page.wait_for_url(base + 'bone-infection.html#acute/4a')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-description.html')
    page.locator('#cards a[href="bone-description.html"]').click()
    page.wait_for_url(base + 'bone-description.html#age/4b')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-mimics.html')
    page.locator('#cards a[href="bone-mimics.html"]').click()
    page.wait_for_url(base + 'bone-mimics.html#shoulder/2b')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-cysts.html')
    page.locator('#cards a[href="bone-cysts.html"]').click()
    page.wait_for_url(base + 'bone-cysts.html#levels/2a')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-cartilage.html')
    page.locator('#cards a[href="bone-cartilage.html"]').click()
    page.wait_for_url(base + 'bone-cartilage.html#matrix/3b')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-primary.html')
    page.locator('#cards a[href="bone-primary.html"]').click()
    page.wait_for_url(base + 'bone-primary.html#nidus/6-stir')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-multiple.html')
    page.locator('#cards a[href="bone-multiple.html"]').click()
    page.wait_for_url(base + 'bone-multiple.html#blastic/2a')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-spread.html')
    page.locator('#cards a[href="bone-spread.html"]').click()
    page.wait_for_url(base + 'bone-spread.html#joint/15c')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    reveal('bone-ssr.html')
    page.locator('#cards a[href="bone-ssr.html"]').click()
    page.wait_for_url(base + 'bone-ssr.html#fat/11a')
    page.locator('#origin').click()
    page.wait_for_url(base + menu)
    query.fill('архив')
    archive = page.locator('#cards a').evaluate_all("els=>els.map(e=>e.getAttribute('href'))")
    assert len(set(archive)) == len(archive) == 40
    legacy = archive[:2] + [next(t for t in targets if '#b282photos' in t), archive[2]]
    for target, selector in zip(legacy, ['#featureTitle', '#b282quick', '#b282photos', '#management']):
        query.fill('' if '#b282photos' in target else 'архив')
        page.locator(f'#cards a[href="{target}"]').click()
        page.wait_for_url(base + target)
        page.locator(selector).wait_for(state='attached')
        if '#' in target:
            assert page.locator(selector).is_visible(), target
        if selector == '#b282quick':
            page.locator('#marrowLink').click()
            page.wait_for_url(base + 'bone-marrow.html?from=bones')
        page.locator('#originBack, #backRegion').click()
        page.wait_for_url(base + menu)
    query.fill('')
    if not page.locator('#cards details').first.evaluate('d=>d.open'):
        page.locator('#cards summary').first.click()
    query = page.locator('#moduleSearch')
    query.fill('реконверсия')
    page.locator('#cards a[href*="focus252=red"]').click()
    page.locator('#featureTitle:visible').wait_for()
    assert 'реконверсия' in page.locator('#featureTitle').inner_text().lower()
    page.locator('#backRegion').click()
    page.wait_for_url(base + menu)
    assert query.input_value() == 'реконверсия'
    query.fill('')
    assert page.locator('#cards details').first.evaluate('d=>d.open')

    # Check every topic, including nested legacy sections.
    for target in archive[3:]:
        page.goto(base + target)
        page.wait_for_function("""() => {
          const params = new URLSearchParams(location.search);
          const btn = document.querySelector('[data-feature="'+params.get('focus252')+'"]');
          return btn?.getAttribute('aria-pressed')==='true' && btn.getClientRects().length &&
            document.getElementById(params.get('tab252')).hidden===false;
        }""")
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), target
        assert page.locator('#originBack, #backRegion').get_attribute('href') == menu

    page.goto(base + 'index.html')
    search = page.locator('#areaSearch')
    scope = page.locator('#searchArea252')
    first = page.locator('.searchCard252 a').first
    for q, region, expected in [('кости', '', menu), ('отек костного мозга', area, 'focus252=edema'),
                                ('бон-радс', area, 'tab252=management'), ('эностоз', area, 'focus252=enostosis'),
                                ('костный мозг', 'Позвоночник', 'from=spine')]:
        search.fill(q)
        scope.select_option(region)
        href = first.get_attribute('href')
        assert expected in href, (q, href)
        first.click()
        page.wait_for_url(base + href)
        if region:
            back = page.locator('#originBack, #backRegion')
            assert back.get_attribute('href') == (menu if region == area else 'region.html?area=spine')
        page.go_back()
        first.wait_for()
        assert search.input_value() == q and scope.input_value() == region
    for prefix in ['', 'from=pelvis&']:
        page.goto(base + 'bone-lesions.html?' + prefix + 'bcase282=red-marrow&pelvisOrigin=male')
        page.locator('#b282-red-marrow details[open]').wait_for()
        assert page.locator('#originBack').get_attribute('href') == 'region.html?area=male-pelvis'
        page.locator('#marrowLink').click()
        page.locator('#backRegion').click()
        page.wait_for_url(base + 'region.html?area=male-pelvis')
    print(page.viewport_size, 'PASS: 59 menu links, search state, presacral return')


def check_panels(page, sizes):
    page.locator('#compare').click()
    page.evaluate("""async sizes => {
      const byId = id => document.getElementById(id);
      const choose = (id, value) => {
        byId(id).value=value;
        byId(id).dispatchEvent(new Event('change'));
      };
      if (byId('topic').length!==Object.keys(sizes).length) throw Error('topic count');
      for (const [topic,n] of Object.entries(sizes)) {
        choose('topic',topic);
        if (byId('frame').length!==n || !byId('diagram').querySelector('svg') ||
            byId('credit').querySelectorAll('a[href^="https://"]').length!==2) throw Error(topic);
        for (const id of ['legend','pattern','pitfall','description','conclusion','limit']) {
          if (!byId(id).textContent.trim()) throw Error(topic+' '+id);
        }
        for (const option of byId('frame').options) {
          choose('frame',option.value);
          await Promise.all(['scan','scan2'].map(id=>byId(id).decode()));
          if (!byId('error').hidden || byId('other').value===option.value || location.hash!=='#'+topic+'/'+option.value ||
              !byId('note').textContent || !byId('note2').textContent) throw Error(location.hash);
          for (const [host,crop,fit] of [['screen','crop','fit'],['second','crop2','fit2']]) {
            const box = byId(host).getBoundingClientRect();
            const w = byId(crop).getBoundingClientRect().width;
            byId(fit).click();
            const panel = byId(crop).getBoundingClientRect();
            if (!(panel.width>0 && panel.width<w && panel.left>=box.left-1 &&
                  panel.top>=box.top-1 && panel.bottom<=box.bottom+1 && panel.right<=box.right+1))
              throw Error(location.hash+' '+crop);
            byId(fit).click();
          }
          if (document.documentElement.scrollWidth>innerWidth) throw Error(location.hash);
        }
      }
      const w=byId('crop').offsetWidth;
      byId('plus').click();
      if (byId('crop').offsetWidth<=w) throw Error('zoom');
      byId('minus').click();
      if (byId('crop').offsetWidth!==w) throw Error('reset');
    }""", sizes)
    page.locator('#compare').click()
    assert page.locator('#pair').is_hidden()


def visit_protocol(page, base):
    routes = {
        'sifk': ('subchondral', 4), 'sacrum': ('fractures', 6),
        'anemia': ('diffuse', 3), 'heel': ('infection', 2),
        'danger': ('cysts', 3), 'myeloma': ('multiple', 8), 'stir': ('edema', 8)
    }
    page.goto(base + 'bone-protocol.html?from=hip#anemia/3b')
    page.wait_for_function("document.querySelector('#frame').value==='3b'")
    assert page.locator('#protocol option').count() == len(routes)
    assert page.locator('#origin').get_attribute('href') == 'region.html?area=hip'
    links = {}
    checklists = set()
    for key, (module, count) in routes.items():
        page.select_option('#protocol', key)
        assert page.locator('#frame option').count() == count
        assert page.locator('#steps li').count() == 3
        assert page.locator('#basis a[href^="https://"]').count()
        assert page.locator('#credit a[href="https://creativecommons.org/licenses/by/4.0/"]').count()
        assert page.locator('#items input:checked').count() == 0
        assert page.locator('#items input').count() == 4
        for box in page.locator('#items input').all():
            box.check()
        assert '4 из 4' in page.locator('#status').inner_text()
        checklists.add(page.locator('#items').inner_text())
        page.locator('#compare').click()
        for i in range(count):
            page.select_option('#frame', index=i)
            page.locator('#scan').evaluate('img=>img.decode()')
            page.locator('#scan2').evaluate('img=>img.decode()')
            assert page.locator('#frame').input_value() != page.locator('#other').input_value()
            assert page.locator('#diagram svg').count() == 1
            assert not page.locator('#error').is_visible()
            assert page.locator('#items input:checked').count() == 4
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            for selector in ['#note', '#pattern', '#pitfall', '#description', '#conclusion', '#limit', '#contrast']:
                assert page.locator(selector).text_content().strip()
            page.locator('#fit').click()
            assert page.locator('#screen').evaluate("""s=>{
              const a=s.getBoundingClientRect(),b=s.firstElementChild.getBoundingClientRect();
              return b.width>0 && b.height>0 && b.left>=a.left-1 && b.right<=a.right+1 &&
                     b.top>=a.top-1 && b.bottom<=a.bottom+1;
            }""")
            page.locator('#original').evaluate('d=>d.open=true')
            page.locator('#original img').evaluate('async img=>{if(img.src)await img.decode()}')
            page.wait_for_function("document.querySelector('#original img').naturalWidth>0")
            frame = page.locator('#frame').input_value()
            href = f'bone-{module}.html?from=hip#{key}/{frame}'
            assert page.locator('#lesson').get_attribute('href') == href
            links[href] = page.locator('#scan').get_attribute('src')
        page.locator('#compare').click()
    page.locator('#reset').click()
    assert page.locator('#items input:checked').count() == 0
    assert len(links) == 34 and len(checklists) == 7
    for href, src in links.items():
        page.goto('about:blank')
        page.goto(base + href)
        page.locator('#scan').evaluate('img=>img.decode()')
        assert page.locator('#scan').get_attribute('src') == src
        assert page.locator('#frame').input_value() == href.split('/')[-1]
        assert page.locator('#origin').get_attribute('href') == 'region.html?area=hip'
    print(page.viewport_size, 'PASS: 7 protocols, checklists, 34 views, originals and linked series')


def visit_guide(page, base):
    page.goto(base + 'bone-guide.html?from=spine')
    page.wait_for_url(base + 'bone-guide.html?from=spine#plate')
    assert page.locator('#comparison option').count() == 12
    assert page.locator('#origin').get_attribute('href') == 'region.html?area=spine'
    links = set()
    for pos in range(12):
        page.select_option('#comparison', index=pos)
        for side in ['#left', '#right']:
            page.locator(side).click()
            assert page.locator(side).get_attribute('aria-pressed') == 'true'
            active = page.locator('article.active')
            active.locator('img').evaluate('img=>img.decode()')
            assert page.locator('#diagram svg').count() == 1
            assert page.locator('#credit0 a,#credit1 a').count() == 4
            assert page.locator('.source a[href^="https://creativecommons.org/licenses/by/"]').count() == 2
            page.locator('#report').evaluate('e=>e.open=true')
            for selector in ['#note', '#description', '#conclusion', '#limit', '#key', '#context']:
                assert len(page.locator(selector).inner_text()) > 20, (pos, side, selector)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            more = page.locator('#more').get_attribute('href')
            assert '?from=spine#' in more
            links.add(more)
            active.locator('.fit').click()
            assert active.locator('.fit').inner_text() == 'Прицельно'
            assert active.locator('.screen').evaluate("""s=>{
              const a=s.getBoundingClientRect(),b=s.firstElementChild.getBoundingClientRect();
              return b.width>0 && b.height>0 && b.left>=a.left-1 && b.right<=a.right+1 &&
                     b.top>=a.top-1 && b.bottom<=a.bottom+1;
            }""")
            active.locator('.plus').click()
            assert active.locator('.fit').inner_text() == 'Весь кадр'
    assert len(links) == 24
    page.locator('#next').click()
    assert page.locator('#comparison').input_value() == 'plate'
    page.locator('#prev').click()
    assert page.locator('#comparison').input_value() == 'many'
    # The two tags occur in the same pair but never in the same example.
    page.select_option('#kind', 'focus')
    page.select_option('#site', 'spine')
    page.select_option('#signal', 'fat')
    assert page.locator('#empty').is_visible() and page.locator('#results').is_hidden()
    page.select_option('#signal', 'above')
    assert page.locator('#comparison option').count() == 1
    assert page.url.endswith('#fat/b')
    page.locator('#left').click()
    assert 'Для сравнения' in page.locator('#tags').inner_text()
    page.reload()
    page.wait_for_selector('#left[aria-pressed="true"]')
    assert page.locator('#signal').input_value() == 'above'
    page.locator('#right').click()
    remembered = page.url
    page.locator('#more').click()
    page.wait_for_url(base + 'bone-red.html?from=spine#focal/5a')
    assert page.locator('#origin').get_attribute('href') == 'region.html?area=spine'
    page.go_back()
    page.wait_for_url(remembered)
    page.wait_for_selector('#right[aria-pressed="true"]')
    page.locator('#reset').click()
    assert page.locator('#comparison option').count() == 12
    assert page.url.endswith('?from=spine#plate')
    for href in sorted(links):
        page.goto(base + href)
        topic, frame = href.split('#')[1].split('/')
        page.wait_for_function("f=>document.querySelector('#frame')?.value===f", arg=frame)
        assert page.locator('#topic').input_value() == topic
        page.locator('#scan').evaluate('i=>i.decode()')
        assert page.locator('#origin').get_attribute('href') == 'region.html?area=spine'
        page.goto('about:blank')
    print(page.viewport_size, 'PASS: 12 comparisons, 24 scans and case links, filters, state, reports')


def visit_ssr(page, base):
    pairs = dict(fat=[1,0,0], red=[1,0,3,2], matrix=[1,2,0], history=[1,0,1],
                 alarm=[1,0,0,4,3], cyst=[1,0,1], dense=[1,2,1], cartilage=[1,0], lucent=[1,0,3,2])
    check_tumor_cases(page, base, 'ssr', 'жировой очаг', pairs,
                      frames=('11a','11b','11c'), figure_count=13, answers=[1,0,2,1,0,2,1,0,2])
    page.goto(base + 'bone-lesions.html?from=spine&tab252=management#management')
    page.locator('#ssrPractice').click()
    page.wait_for_url(base + 'bone-ssr.html?from=spine#fat/11a')
    assert page.locator('#origin').get_attribute('href') == 'region.html?area=spine'
    page.locator('#scope summary').click()
    page.evaluate('''() => {
        const f = document.querySelector('#criteria');
        const result = () => document.querySelector('#decision').textContent;
        const values = s => [...s.options].map(o=>o.value);
        for (const age of values(f.elements.age))
        for (const count of values(f.elements.count))
        for (const intent of values(f.elements.intent))
        for (const method of values(f.elements.method)) {
            const data = {age,count,intent,method};
            for (const [k,v] of Object.entries(data)) f.elements[k].value=v;
            f.dispatchEvent(new Event('change'));
            const a = Object.values(data);
            const expected = a.includes('no') ? 'Вне области' : a.includes('') ?
              'Недостаточно' : 'Условия выполнены. '+(method==='ct'?'КТ':'МРТ');
            if (!result().startsWith(expected)) throw Error(JSON.stringify(data));
        }
    }''')
    page.locator('#criteria button').click()
    page.wait_for_function("document.querySelector('#decision').textContent.startsWith('Недостаточно')")
    assert page.locator('#criteria select').evaluate_all('ss => ss.every(s => !s.value)')
    page.locator('#practiceCases summary').click()
    answers = [0,0,0,0,1,2,3,4,2,4,4]
    assert page.locator('#case option').count() == len(answers)
    for i,correct in enumerate(answers):
        page.locator('#case').select_option(index=i)
        assert not page.locator('#reason').inner_text()
        for k in [(correct+1)%5, correct]:
            page.locator('#actions button').nth(k).click()
            assert page.locator('#reason').inner_text().startswith('Верно.' if k==correct else 'Проверьте')
    page.locator('#clearCases').click()
    assert not page.locator('#reason').inner_text()
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    print(page.viewport_size, 'PASS: 108 eligibility combinations, 11 scenarios, legacy SSR tab')


def visit_spread(page, base):
    pairs = dict(joint=[1,0,0], periosteum=[1,0], solid=[1,0], surface=[1,0],
                 mass=[1,0,3,8,5,4,7,8,3], compartment=[1,2,1], flare=[1,2,3,0], skip=[1,0])
    check_tumor_cases(page, base, 'spread', 'инвазия сустава при опухоли кости', pairs,
                      frames=('15c', '15a', '15b'), figure_count=9, answers=[1,0,2,1,2,0,1,2])
    page.goto(base + 'bone-spread.html#compartment')
    page.locator('#bundle summary').click()
    assert page.locator('#bundle li').count() == 3
    assert page.locator('#bundle svg').is_visible()
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')


def visit_multiple(page, base):
    pairs = dict(blastic=[1,0,3,2], intertrabecular=[2,0,0], response=[1,0,3,2],
                 dixon=[1,0,3,2,5,4], patterns=[1,0,3,2,0], myeloma=[1,0,3,2,5,4,7,6],
                 femur=[1,0,3,2], shine=[1,0,3,2], lymphoma=[1,0,3,2,2], mimic=[1,0])
    check_tumor_cases(page, base, 'multiple', 'остеобластические метастазы', pairs,
                      frames=('2a', '2b', '2h'), figure_count=13, answers=[1,2,0,2,0,1,2,0,1,2])
    page.goto(base + 'bone-multiple.html#myeloma')
    page.locator('#imwg summary').click()
    assert page.locator('#imwg li').count() == 3
    assert page.locator('#imwg li').first.is_visible()
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')


def visit_primary(page, base):
    pairs = dict(nidus=[2,2,1], blastoma=[1,0,3,2], central=[1,0], surface=[1,0,1],
                 telangiectatic=[1,0,3,2], giant=[1,0], patella=[1,0,3,2], ankle=[1,0],
                 ewing=[1,0,3,2,5,4], tibia=[1,0,1])
    check_tumor_cases(page, base, 'primary', 'остеоид-остеома мыщелка', pairs,
                      frames=('6-stir', '6-pd', '6-ct'), figure_count=13, answers=[1,2,0,1,2,0,1,2,0,1])


def visit_cartilage(page, base):
    pairs = dict(matrix=[1,0,3,2], act=[1,0,3,2], grade=[1,0,3,2], follow=[1,0,3,2],
                 cap=[1,0,3,2,5,4,5], rib=[1,0,1], pelvis=[1,0,3,2], surface=[1,0,0],
                 epiphysis=[1,0,0], cmf=[1,0,0])
    check_tumor_cases(page, base, 'cartilage', 'энхондрома и остеохондрома', pairs,
                      frames=('3b', '3a', '3d'), figure_count=15, answers=[1,2,0,1,2,0,1,2,0,1])


def check_tumor_cases(page, base, module, query, pairs, *, frames, figure_count, answers):
    module_url = f'bone-{module}.html'
    first = next(iter(pairs))
    initial, following, regional = frames
    page.goto(base + 'index.html')
    page.locator('#areaSearch').fill(query)
    page.locator('#searchArea252').select_option('Кости и костный мозг')
    page.locator(f'.searchCard252 a[href="{module_url}#{first}"]').first.click()
    page.wait_for_url(base + f'{module_url}#{first}/{initial}')
    page.locator('#scan').evaluate('img=>img.decode()')
    page.locator('#next').click()
    page.reload()
    assert page.locator('#frame').input_value() == following
    sizes = {k: len(v) for k,v in pairs.items()}
    check_panels(page, sizes)
    page.locator('#topic').select_option(first)
    page.locator('#compare').click()
    figures = set()
    for i, (topic, answer) in enumerate(zip(sizes, answers, strict=True)):
        assert page.locator('#topic').input_value() == topic
        assert page.locator('#credit a').last.get_attribute('href') == 'https://creativecommons.org/licenses/by/4.0/'
        for j in range(sizes[topic]):
            page.locator('#frame').select_option(index=j)
            page.evaluate("Promise.all(['scan','scan2'].map(id=>document.getElementById(id).decode()))")
            assert page.locator('#other').evaluate('e=>e.selectedIndex') == pairs[topic][j]
            url = page.locator('#scan').get_attribute('src')
            if url not in figures:
                figures.add(url)
                original = page.locator('#original')
                assert not original.evaluate('d=>d.open')
                original.locator('summary').click()
                original.locator('img').evaluate('img=>img.decode()')
                assert original.locator('img').get_attribute('src') == url
        page.locator('#practice').evaluate('e=>{const d=e.closest("details");if(d)d.open=true}')
        choices = page.locator('#choices button')
        assert choices.count() == 3
        choices.nth((answer+1)%3).click()
        assert page.locator('#feedback').text_content().startswith('Проверьте')
        choices.nth(answer).click()
        assert page.locator('#progress').text_content() == f'Верно {i+1} из {len(sizes)}'
        if i+1 < len(sizes):
            page.locator('#reviewStep').click()
    assert len(figures) == figure_count and page.locator('#reviewStep').is_hidden()
    page.locator('#resetQuiz').click()
    assert page.locator('#progress').text_content() == f'Верно 0 из {len(sizes)}'
    for topic in sizes:
        page.goto(base + f'{module_url}#{topic}')
        page.reload()
        assert page.locator('#topic').input_value() == topic
        page.locator('#scan').evaluate('img=>img.decode()')
    for area in regions:
        page.goto(base + f'{module_url}?from={area}#{first}/{regional}')
        page.locator('#scan').evaluate('img=>img.decode()')
        assert page.locator('#frame').input_value() == regional
        page.locator('#origin').click()
        page.wait_for_url(base + 'region.html?area=' + area)
    for entry, area in [('bone-marrow.html?from=shoulder','shoulder'),
                      ('bone-lesions.html?from=pelvis&pelvisOrigin=male','male-pelvis')]:
        page.goto(base + entry)
        page.locator(f'#{module}Marrow').click()
        page.locator('#scan').evaluate('img=>img.decode()')
        page.locator('#origin').click()
        page.wait_for_url(base + 'region.html?area=' + area)
    print(page.viewport_size, f'PASS: {len(sizes)} {module} topics, {sum(sizes.values())} panels, {len(figures)} figures, pairs, self-test, licenses, search, return')


def visit_cysts(page, base):
    page.goto(base + 'index.html')
    page.locator('#areaSearch').fill('уровни жидкости в костных кистах')
    page.locator('#searchArea252').select_option('Кости и костный мозг')
    page.locator('.searchCard252 a[href*="bone-cysts.html#levels"]').first.click()
    page.wait_for_url(base + 'bone-cysts.html#levels/2a')
    page.locator('#next').click()
    page.reload()
    assert page.locator('#frame').input_value() == '2b'
    pairs = dict(levels=[2,3,0,1], simple=[1,2,1], abc=[1,0,0], danger=[1,2,1],
                 knee=[1,0], elbow=[1,0,3,2,5,4,7,6], defect=[1,0,1], nof=[1,0], fd=[1,2,1])
    sizes = {k: len(v) for k,v in pairs.items()}
    check_panels(page, sizes)
    page.locator('#topic').select_option('levels')
    page.locator('#compare').click()
    figures = set()
    for i, (topic, answer) in enumerate(zip(sizes, [1,2,0,1,2,0,1,2,0])):
        assert page.locator('#topic').input_value() == topic
        license = 'by-nc/4.0' if topic == 'levels' else 'by/4.0'
        assert page.locator('#credit a').last.get_attribute('href') == 'https://creativecommons.org/licenses/'+license+'/'
        for j in range(sizes[topic]):
            page.locator('#frame').select_option(index=j)
            assert page.locator('#other').evaluate('e=>e.selectedIndex') == pairs[topic][j]
            url = page.locator('#scan').get_attribute('src')
            if url not in figures:
                figures.add(url)
                original = page.locator('#original')
                assert not original.evaluate('d=>d.open')
                original.locator('summary').click()
                original.locator('img').evaluate('img=>img.decode()')
                assert original.locator('img').get_attribute('src') == url
        page.locator('#practice').evaluate('e=>{const d=e.closest("details");if(d)d.open=true}')
        choices = page.locator('#choices button')
        assert choices.count() == 3
        choices.nth((answer+1)%3).click()
        assert page.locator('#feedback').text_content().startswith('Проверьте')
        choices.nth(answer).click()
        assert page.locator('#progress').text_content() == f'Верно {i+1} из 9'
        if i < 8:
            page.locator('#reviewStep').click()
    assert len(figures) == 12 and page.locator('#reviewStep').is_hidden()
    page.locator('#resetQuiz').click()
    assert page.locator('#progress').text_content() == 'Верно 0 из 9'
    for area in regions:
        page.goto(base + 'bone-cysts.html?from=' + area + '#elbow/5a')
        assert page.locator('#frame').input_value() == '5a'
        page.locator('#origin').click()
        page.wait_for_url(base + 'region.html?area=' + area)
    for url, area in [('bone-marrow.html?from=shoulder','shoulder'),
                      ('bone-lesions.html?from=pelvis&pelvisOrigin=male','male-pelvis')]:
        page.goto(base + url)
        page.locator('#cystsMarrow').click()
        page.locator('#scan').evaluate('img=>img.decode()')
        page.locator('#origin').click()
        page.wait_for_url(base + 'region.html?area=' + area)
    print(page.viewport_size, 'PASS: 9 cyst topics, 31 panels, 12 figures, pairs, self-test, licenses, search, return')


def visit_mimics(page, base):
    page.goto(base + 'index.html')
    page.locator('#areaSearch').fill('псевдокиста большого бугорка')
    page.locator('#searchArea252').select_option('Кости и костный мозг')
    page.locator('.searchCard252 a[href*="bone-mimics.html#shoulder"]').first.click()
    page.wait_for_url(base + 'bone-mimics.html#shoulder/2b')
    page.locator('#next').click()
    page.reload()
    assert page.locator('#frame').input_value() == '2c'
    sizes = dict(shoulder=3, triangle=2, island=5, typical=6, atypical=4, extension=4, fat=3, heel=5)
    check_panels(page, sizes)
    page.locator('#topic').select_option('shoulder')
    page.locator('#compare').click()
    figures = set()
    for i, (topic, answer) in enumerate(zip(sizes, [1,2,0,1,2,0,1,2])):
        assert page.locator('#topic').input_value() == topic
        license = 'by-nc-sa/3.0' if i < 2 else 'by/3.0' if topic == 'heel' else 'by/4.0'
        assert page.locator('#credit a').last.get_attribute('href') == 'https://creativecommons.org/licenses/'+license+'/'
        for j in range(sizes[topic]):
            page.locator('#frame').select_option(index=j)
            if topic in ('typical','atypical','extension','triangle','heel'):
                expected = j ^ 1 if j < 4 or topic == 'typical' else 2
                assert page.locator('#other').evaluate('e=>e.selectedIndex') == expected
            url = page.locator('#scan').get_attribute('src')
            if url not in figures:
                figures.add(url)
                original = page.locator('#original')
                assert not original.evaluate('d=>d.open')
                original.locator('summary').click()
                original.locator('img').evaluate('img=>img.decode()')
                assert original.locator('img').get_attribute('src') == url
        page.locator('#practice').evaluate('e=>{const d=e.closest("details");if(d)d.open=true}')
        choices = page.locator('#choices button')
        assert choices.count() == 3
        choices.nth((answer+1)%3).click()
        assert page.locator('#feedback').text_content().startswith('Проверьте')
        choices.nth(answer).click()
        assert page.locator('#progress').text_content() == f'Верно {i+1} из 8'
        if i < 7:
            page.locator('#reviewStep').click()
    assert len(figures) == 10 and page.locator('#reviewStep').is_hidden()
    page.locator('#resetQuiz').click()
    assert page.locator('#progress').text_content() == 'Верно 0 из 8'
    for area in regions:
        page.goto(base + 'bone-mimics.html?from=' + area + '#heel/3b')
        assert page.locator('#frame').input_value() == '3b'
        page.locator('#origin').click()
        page.wait_for_url(base + 'region.html?area=' + area)
    for url, area in [('bone-marrow.html?from=shoulder','shoulder'),
                      ('bone-lesions.html?from=pelvis&pelvisOrigin=male','male-pelvis')]:
        page.goto(base + url)
        page.locator('#mimicsMarrow').click()
        page.locator('#scan').evaluate('img=>img.decode()')
        page.locator('#origin').click()
        page.wait_for_url(base + 'region.html?area=' + area)
    print(page.viewport_size, 'PASS: 8 mimics, 32 panels, 10 figures, pairs, self-test, licenses, search, return')


def visit_description(page, base):
    page.goto(base + 'index.html')
    page.locator('#areaSearch').fill('границы очага и зона перехода')
    page.locator('#searchArea252').select_option('Кости и костный мозг')
    page.locator('.searchCard252 a[href*="bone-description.html#margin"]').first.click()
    page.wait_for_url(base + 'bone-description.html#margin/6-rim')
    page.locator('#next').click()
    page.reload()
    assert page.locator('#frame').input_value() == '6-geo'
    sizes = {'age':2, 'site':3, 'margin':4, 'matrix':3, 'cortex':4, 'soft':8}
    check_panels(page, sizes)
    page.locator('#compare').click()
    for topic, pairs in {
        'cortex': [('2a','2b'), ('2c','2d')],
        'soft': [('1a','1b'), ('1c','1d'), ('4d','4e'), ('4a','4b')]
    }.items():
        page.locator('#topic').select_option(topic)
        for left, right in pairs:
            for a,b in [(left,right),(right,left)]:
                page.locator('#frame').select_option(a)
                assert page.locator('#other').input_value() == b, (topic,a,b)
    page.locator('#compare').click()
    page.locator('#topic').select_option('age')
    page.locator('#practice').evaluate('e=>{const d=e.closest("details");if(d)d.open=true}')
    choices = page.locator('#choices button')
    choices.first.click()
    assert page.locator('#feedback').text_content().startswith('Проверьте')
    page.locator('#next').click()
    assert choices.first.get_attribute('aria-pressed') == 'true'
    for i, (topic, answer) in enumerate(zip(sizes, [1,2,0,1,0,2])):
        assert page.locator('#topic').input_value() == topic
        version = '3.0' if topic == 'age' else '4.0'
        assert page.locator('#credit a').last.get_attribute('href') == 'https://creativecommons.org/licenses/by/'+version+'/'
        for frame in (['1d','4e'] if topic == 'soft' else [None]):
            if frame:
                page.locator('#frame').select_option(frame)
            original = page.locator('#original')
            assert not original.evaluate('d=>d.open')
            original.locator('summary').click()
            original.locator('img').evaluate('img=>img.decode()')
            assert original.locator('img').get_attribute('src') == page.locator('#scan').get_attribute('src')
        assert choices.count() == 3 and page.locator('#question').text_content()
        choices.nth(answer).click()
        assert page.locator('#feedback').text_content().startswith('Верно')
        assert page.locator('#progress').text_content() == f'Верно {i+1} из 6'
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        if i+1 < len(sizes):
            page.locator('#reviewStep').click()
    assert page.locator('#reviewStep').is_hidden()
    page.locator('#resetQuiz').click()
    assert page.locator('#progress').text_content() == 'Верно 0 из 6'
    assert page.locator('#choices [aria-pressed=true]').count() == 0
    for area in regions:
        page.goto(base + 'bone-description.html?from=' + area + '#cortex/2c')
        assert page.locator('#frame').input_value() == '2c'
        page.locator('#scan').evaluate('img=>img.decode()')
        page.locator('#origin').click()
        page.wait_for_url(base + 'region.html?area=' + area)
    for url, area in [('bone-marrow.html?from=wrist','wrist'),
                      ('bone-lesions.html?from=pelvis&pelvisOrigin=male','male-pelvis')]:
        page.goto(base + url)
        page.locator('#descriptionMarrow').click()
        page.locator('#scan').evaluate('img=>img.decode()')
        page.locator('#origin').click()
        page.wait_for_url(base + 'region.html?area=' + area)
    print(page.viewport_size, 'PASS: 6 description topics, 24 panels, pairs, originals, self-test, search, return')


def visit_infection(page, base):
    page.goto(base + 'index.html')
    page.locator('#areaSearch').fill('абсцесс броди и признак полутени')
    page.locator('#searchArea252').select_option('Кости и костный мозг')
    page.locator('.searchCard252 a[href*="bone-infection.html#brodie"]').first.click()
    page.wait_for_url(base + 'bone-infection.html#brodie/3a')
    page.locator('#next').click()
    page.reload()
    assert page.locator('#frame').input_value() == '3b'
    sizes = {'acute':4, 'heel':2, 'early':2, 'tract':3, 'sequestrum':3,
             'cavity':3, 'brodie':3, 'nidus':8, 'ewing':9}
    check_panels(page, sizes)
    page.locator('#compare').click()
    for topic, pairs in {
        'acute': [('4a','4b'), ('4c','4d')],
        'nidus': [('8f','8b'), ('8e','8a'), ('8g','8c'), ('8h','8d')],
        'ewing': [('4a','1a'), ('4b','1b'), ('4c','1c'), ('4e','1d')]
    }.items():
        page.locator('#topic').select_option(topic)
        for left, right in pairs:
            for a,b in [(left,right),(right,left)]:
                page.locator('#frame').select_option(a)
                assert page.locator('#other').input_value() == b, (topic,a,b)
                if topic != 'acute':
                    expected = {'nidus': ('абсцесс','остеоид-остеом'), 'ewing': ('остеомиелит','сарком')}
                    assert expected[topic][a == right] in page.locator('#conclusion').text_content()
    page.locator('#compare').click()
    for topic in sizes:
        page.locator('#topic').select_option(topic)
        version = '2.5' if topic == 'brodie' else '4.0'
        assert page.locator('#credit a').last.get_attribute('href') == 'https://creativecommons.org/licenses/by/'+version+'/'
        for frame in (['4e','1d'] if topic == 'ewing' else [None]):
            if frame:
                page.locator('#frame').select_option(frame)
            original = page.locator('#original')
            assert not original.evaluate('d=>d.open')
            original.locator('summary').click()
            original.locator('img').evaluate('img=>img.decode()')
            url = original.locator('img').get_attribute('src')
            assert url == page.locator('#scan').get_attribute('src')
            if frame:
                assert url == 'marrow-infection/kasalak-' + frame[0] + '.jpg'
            if topic == 'brodie':
                assert url == 'bone282/brodie-fig3-original.jpg'
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    for area in regions:
        page.goto(base + 'bone-infection.html?from=' + area + '#nidus/8g')
        assert page.locator('#frame').input_value() == '8g'
        page.locator('#scan').evaluate('img=>img.decode()')
        page.locator('#origin').click()
        page.wait_for_url(base + 'region.html?area=' + area)
    for url, area, topic in [('bone-marrow.html?focus252=infection&tab252=features&from=foot','foot','acute'),
                             ('bone-lesions.html?from=pelvis&pelvisOrigin=female','female-pelvis','brodie')]:
        page.goto(base + url)
        if topic == 'acute':
            assert page.locator('[data-feature="infection"]').get_attribute('aria-pressed') == 'true'
        page.locator('#infectionMarrow').click()
        page.locator('#scan').evaluate('img=>img.decode()')
        assert page.locator('#topic').input_value() == topic
        page.locator('#origin').click()
        page.wait_for_url(base + 'region.html?area=' + area)
    print(page.viewport_size, 'PASS: 9 infection groups, 35 MRI + 2 CT, paired mimics, originals, licenses, search, return')


def visit_patterns(page, base):
    page.goto(base + 'index.html')
    page.locator('#areaSearch').fill('костный мозг после облучения')
    page.locator('#searchArea252').select_option('Кости и костный мозг')
    page.locator('.searchCard252 a[href*="bone-patterns.html#radiation"]').first.click()
    page.wait_for_url(base + 'bone-patterns.html#radiation/1a')
    page.locator('#next').click()
    page.locator('#scan').evaluate('img=>img.decode()')
    page.reload()
    assert page.locator('#frame').input_value() == '1b'
    sizes = {'oa':3, 'modic':3, 'active':4, 'postpartum':4, 'osteomalacia':4,
             'brown':3, 'radiation':12, 'response':8}
    check_panels(page, sizes)
    page.locator('#compare').click()
    for topic, figure, order in [('radiation','1','defabcdefghi'), ('response','3','efghabcd')]:
        page.locator('#topic').select_option(topic)
        assert len(order) == sizes[topic]
        for letter, partner in zip('abcdefghijkl',order):
            page.locator('#frame').select_option(figure+letter)
            assert page.locator('#other').input_value() == figure+partner
    page.locator('#compare').click()
    for topic in sizes:
        page.locator('#topic').select_option(topic)
        assert page.locator('#credit a').last.get_attribute('href') == 'https://creativecommons.org/licenses/by/4.0/'
        for frame in (['6a', '7'] if topic == 'brown' else [None]):
            if frame:
                page.locator('#frame').select_option(frame)
            original = page.locator('#original')
            assert not original.evaluate('d=>d.open')
            original.locator('summary').click()
            original.locator('img').evaluate('img=>img.decode()')
            url = original.locator('img').get_attribute('src')
            assert url == page.locator('#scan').get_attribute('src')
            if frame:
                assert url == 'marrow-patterns/xie-' + frame[0] + '.jpg'
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    for area in regions:
        page.goto(base + 'bone-patterns.html?from=' + area + '#active/1-stir')
        assert page.locator('#frame').input_value() == '1-stir'
        page.locator('#scan').evaluate('img=>img.decode()')
        page.locator('#origin').click()
        page.wait_for_url(base + 'region.html?area=' + area)
    for focus in ['degenerative','inflammatory','treatment']:
        page.goto(base + 'bone-marrow.html?focus252='+focus+'&tab252=features&from=spine')
        assert page.locator('[data-feature="'+focus+'"]').get_attribute('aria-pressed') == 'true'
        page.locator('#patternsMarrow').click()
        page.locator('#scan').evaluate('img=>img.decode()')
        page.locator('#origin').click()
        page.wait_for_url(base + 'region.html?area=spine')
    print(page.viewport_size, 'PASS: 8 patterns, 37 MRI + 2 CT + 2 radiographs, follow-up, originals, search, return')


def visit_subchondral(page, base):
    page.goto(base + 'index.html')
    page.locator('#areaSearch').fill('инфаркт кости в динамике')
    page.locator('#searchArea252').select_option('Кости и костный мозг')
    page.locator('.searchCard252 a[href*="bone-subchondral.html#infarct"]').first.click()
    page.wait_for_url(base + 'bone-subchondral.html#infarct/1a-t1')
    page.locator('#next').click()
    page.reload()
    assert page.locator('#frame').input_value() == '1a-pd'
    sizes = {'sifk':4, 'root':2, 'sif-on':6, 'border':8, 'cartilage':2, 'systemic':4, 'hip':2, 'infarct':9}
    check_panels(page, sizes)
    page.locator('#compare').click()
    for topic, pairs in {
        'sifk': [('12c','12d')], 'sif-on': [('17a','17d'),('17b','17e'),('17c','17f')],
        'border': [('19b','19d'),('19a','19c'),('20b','20c')],
        'systemic': [('32a','32b'),('33a','33b')],
        'infarct': [('1'+c+'-t1','1'+c+'-pd') for c in 'abcd']
    }.items():
        page.locator('#topic').select_option(topic)
        for left, right in pairs:
            for a,b in [(left,right),(right,left)]:
                page.locator('#frame').select_option(a)
                assert page.locator('#other').input_value() == b, (topic,a,b)
    page.locator('#compare').click()
    for topic in sizes:
        page.locator('#topic').select_option(topic)
        if topic == 'hip':
            assert 'BY-NC-ND' in page.locator('#credit').text_content()
        for frame in {'border':['19b','20d'], 'systemic':['32a','33b'], 'infarct':['1c-pd','2']}.get(topic,[None]):
            if frame:
                page.locator('#frame').select_option(frame)
            original = page.locator('#original')
            assert not original.evaluate('d=>d.open')
            original.locator('summary').click()
            original.locator('img').evaluate('img=>img.decode()')
            expected = {'sifk':'stress269/on-fig12.png','root':'stress269/knee-fig7.jpg',
                        'sif-on':'stress269/on-fig17.png','cartilage':'stress269/on-fig27.png'}
            assert original.locator('img').get_attribute('src') == expected.get(topic,page.locator('#scan').get_attribute('src'))
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    for area in regions:
        page.goto(base + 'bone-subchondral.html?from=' + area + '#sif-on/17e')
        assert page.locator('#frame').input_value() == '17e'
        page.locator('#origin').click()
        page.wait_for_url(base + 'region.html?area=' + area)
    for focus in ['sif','necrosis']:
        page.goto(base + 'bone-marrow.html?focus252='+focus+'&tab252=features&from=knee')
        assert page.locator('[data-feature="'+focus+'"]').get_attribute('aria-pressed') == 'true'
        page.locator('#subchondralMarrow').click()
        page.locator('#origin').click()
        page.wait_for_url(base + 'region.html?area=knee')
    print(page.viewport_size, 'PASS: 8 subchondral groups, 36 MRI + 1 radiograph, paired follow-up, originals, search, return')


def visit_fractures(page, base):
    page.goto(base + 'index.html')
    page.locator('#areaSearch').fill('перелом при миеломе')
    page.locator('#searchArea252').select_option('Кости и костный мозг')
    page.locator('.searchCard252 a[href*="bone-fractures.html#lesion"]').first.click()
    page.wait_for_url(base + 'bone-fractures.html#lesion/2a')
    page.locator('#next').click()
    page.reload()
    assert page.locator('#frame').input_value() == '2b'
    sizes = {'bruise':2, 'reaction':4, 'fatigue':4, 'runner':5, 'sacrum':6, 'neck':4, 'lesion':8}
    check_panels(page, sizes)
    originals = {'bruise':'marrow-edema/szaro-2.png', 'neck':'stress269/general-fig9.gif',
                 'sacrum':'marrow-fractures/sacrum-2.jpeg'}
    for topic in sizes:
        page.locator('#topic').select_option(topic)
        original = page.locator('#original')
        if topic in originals:
            original.locator('summary').click()
            original.locator('img').evaluate('img=>img.decode()')
            assert original.locator('img').get_attribute('src') == originals[topic]
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        else:
            assert original.is_hidden()
        credit = page.locator('#credit')
        if topic in ('reaction','runner','fatigue'):
            assert 'Termedia Publishing' in credit.text_content()
            assert credit.locator('a').last.get_attribute('href') == 'https://creativecommons.org/licenses/by-nc-nd/4.0/'
        if topic == 'lesion':
            assert credit.locator('a').last.get_attribute('href') == 'https://creativecommons.org/licenses/by-nc/4.0/'
    page.locator('#compare').click()
    for fig, other in [('2','3'), ('3','2')]:
        for letter in 'abcd':
            page.locator('#frame').select_option(fig + letter)
            assert page.locator('#other').input_value() == other + letter
            assert page.locator('#scan2').get_attribute('src').endswith('park-' + other + letter + '.png')
    page.locator('#topic').select_option('fatigue')
    assert page.locator('#frame').input_value() == '9c'
    assert page.locator('#other').input_value() == '9d'
    assert 'КТ' in page.locator('#note2').inner_text()
    for area in regions:
        page.goto(base + 'bone-fractures.html?from=' + area + '#sacrum/2b')
        assert page.locator('#frame').input_value() == '2b'
        page.locator('#origin').click()
        page.wait_for_url(base + 'region.html?area=' + area)
    page.goto(base + 'bone-marrow.html?focus252=stress&tab252=features&from=knee')
    assert 'Стрессовая реакция' in page.locator('#featureTitle').inner_text()
    page.locator('#fracturesMarrow').click()
    page.locator('#origin').click()
    page.wait_for_url(base + 'region.html?area=knee')
    print(page.viewport_size, 'PASS: 7 fracture groups, 30 MRI + 3 CT, originals, paired cases, search, return')


def visit_edema(page, base):
    page.goto(base + 'index.html')
    page.locator('#areaSearch').fill('STIR после контраста')
    page.locator('#searchArea252').select_option('Кости и костный мозг')
    page.locator('.searchCard252 a[href*="bone-edema.html#stir"]').first.click()
    page.wait_for_url(base + 'bone-edema.html#stir/1a-pre')
    page.locator('#next').click()
    page.reload()
    assert page.locator('#frame').input_value() == '1a-post'
    sizes = {'hip':4, 'knee':2, 'talus':4, 'heel':2, 'disuse':3, 'child':2,
             'vessel':2, 'artifact':3, 'stir':8}
    check_panels(page, sizes)
    for topic in sizes:
        page.locator('#topic').select_option(topic)
        original = page.locator('#original')
        if topic == 'child':
            assert original.is_hidden()
            continue
        for index in ([0,1] if topic == 'artifact' else [0]):
            page.locator('#frame').select_option(index=index)
            assert not original.evaluate('d=>d.open')
            original.locator('summary').click()
            page.wait_for_function("document.querySelector('#original img').naturalWidth>0")
            expected = ('stress269/knee-fig8.jpg' if topic == 'hip'
                        else page.locator('#scan').get_attribute('src'))
            assert original.locator('img').get_attribute('src') == expected
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    for letter in 'abcd':
        panel = '1' + letter
        page.locator('#frame').select_option(panel + '-pre')
        assert page.locator('#other').input_value() == panel + '-post'
    for area in regions:
        page.goto(base + 'bone-edema.html?from=' + area + '#talus/17c')
        assert page.locator('#origin').get_attribute('href') == 'region.html?area=' + area, area
        assert page.locator('#frame').input_value() == '17c'
    page.goto(base + 'bone-marrow.html?focus252=edema&tab252=features&from=knee')
    page.locator('#edemaMarrow').click()
    page.locator('#origin').click()
    page.wait_for_url(base + 'region.html?area=knee')
    print(page.viewport_size, 'PASS: 9 edema groups, 30 panels, originals, STIR pairs, search, return')


def visit_diffuse(page, base):
    page.goto(base + 'index.html')
    page.locator('#areaSearch').fill('соль и перец')
    page.locator('#searchArea252').select_option('Кости и костный мозг')
    page.locator('.searchCard252 a[href*="bone-diffuse.html#patterns"]').first.click()
    page.wait_for_url(base + 'bone-diffuse.html#patterns/1a')
    page.locator('#prev').click()
    page.reload()
    assert page.locator('#frame').input_value() == '1h'
    sizes = {'patterns':8, 'fat':2, 'baseline':4, 'anemia':3, 'replacement':4, 'dark':4, 'limits':4}
    check_panels(page, sizes)
    for topic in sizes:
        page.locator('#topic').select_option(topic)
        original = page.locator('#original')
        original.locator('summary').click()
        page.wait_for_function("document.querySelector('#original img').naturalWidth>0")
        assert original.locator('img').get_attribute('src') == page.locator('#scan').get_attribute('src')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    for topic, ip, op in [('baseline','4d','4c'), ('anemia','3c','3b'), ('replacement','2d','2c')]:
        page.locator('#topic').select_option(topic)
        page.locator('#frame').select_option(ip)
        assert page.locator('#other').input_value() == op
        page.locator('#frame').select_option(op)
        assert page.locator('#other').input_value() == ip
    for area in regions:
        page.goto(base + 'bone-diffuse.html?from=' + area + '#replacement/2b')
        assert page.locator('#origin').get_attribute('href') == 'region.html?area=' + area, area
        assert page.locator('#frame').input_value() == '2b'
    page.goto(base + 'bone-marrow.html?focus252=diffuse&tab252=features&from=pelvis&pelvisOrigin=female')
    assert 'Диффузная' in page.locator('#featureTitle').inner_text()
    page.locator('#diffuseMarrow').click()
    page.locator('#origin').click()
    page.wait_for_url(base + 'region.html?area=female-pelvis')
    print(page.viewport_size, 'PASS: 7 diffuse groups, 29 panels, phase pairs, search, return')


def visit_red(page, base):
    page.goto(base + 'index.html')
    page.locator('#areaSearch').fill('FNMH')
    page.locator('#searchArea252').select_option('Кости и костный мозг')
    page.locator('.searchCard252 a[href*="bone-red.html#focal"]').first.click()
    page.wait_for_url(base + 'bone-red.html#focal/5a')
    page.locator('#next').click()
    page.reload()
    assert page.locator('#frame').input_value() == '5b'
    check_panels(page, {'residual':4, 'gcsf':6, 'focal':3, 'dixon':2, 'equivocal':4})
    for topic in ['residual', 'gcsf', 'focal', 'dixon', 'equivocal']:
        page.locator('#topic').select_option(topic)
        original = page.locator('#original')
        if topic == 'gcsf':
            assert original.is_hidden()
            assert 'BY-NC-ND' in page.locator('#credit').text_content()
            continue
        original.locator('summary').click()
        page.wait_for_function("document.querySelector('#original img').naturalWidth>0")
        assert original.locator('img').get_attribute('src') == page.locator('#scan').get_attribute('src')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    for area in regions:
        page.goto(base + 'bone-red.html?from=' + area + '#gcsf/2a')
        assert page.locator('#origin').get_attribute('href') == 'region.html?area=' + area, area
        assert page.locator('#frame').input_value() == '2a'
    page.goto(base + 'bone-marrow.html?from=pelvis&pelvisOrigin=male')
    page.locator('#redMarrow').click()
    page.locator('#origin').click()
    page.wait_for_url(base + 'region.html?area=male-pelvis')
    print(page.viewport_size, 'PASS: 5 red marrow groups, 19 panels, 4 figures, search, return')


def visit_normal(page, base):
    page.goto(base + 'index.html')
    page.locator('#areaSearch').fill('костный мозг стопы у детей')
    page.locator('#searchArea252').select_option('Кости и костный мозг')
    page.locator('.searchCard252 a[href*="bone-normal.html#foot"]').first.click()
    page.wait_for_url(base + 'bone-normal.html#foot/16a')
    page.locator('#prev').click()
    page.reload()
    assert page.locator('#frame').input_value() == '16b'
    page.locator('#next').click()
    page.wait_for_url(base + 'bone-normal.html#foot/16a')
    check_panels(page, {'femur':4, 'child-spine':4, 'pelvis':2, 'foot':2, 'hip':2, 'spine':4})
    for area in regions:
        page.goto(base + 'bone-normal.html?from=' + area + '#spine')
        assert page.locator('#origin').get_attribute('href') == 'region.html?area=' + area, area
        if area == 'female-pelvis':
            page.locator('#origin').click()
            page.wait_for_url(base + 'region.html?area=' + area)
    print(page.viewport_size, 'PASS: 6 normal groups, 18 panels, fit, compare, search, return')


ThreadingHTTPServer.request_queue_size = 64
with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(root))) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}/'
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for width, height in [(360, 800), (852, 393)]:
        page = browser.new_page(viewport=dict(width=width, height=height), is_mobile=True, has_touch=True)
        page.set_default_timeout(6000)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
        visit_protocol(page, base)
        visit_guide(page, base)
        visit_ssr(page, base)
        visit_spread(page, base)
        visit_multiple(page, base)
        visit_primary(page, base)
        visit_cartilage(page, base)
        visit_cysts(page, base)
        visit_mimics(page, base)
        visit_description(page, base)
        visit_infection(page, base)
        visit_patterns(page, base)
        visit_subchondral(page, base)
        visit_fractures(page, base)
        visit_edema(page, base)
        visit_diffuse(page, base)
        visit_red(page, base)
        visit_normal(page, base)
        visit_bones(page, base)
        visit_routes(page, base)
        gallery(page, base)
        assert not errors, errors
        print(width, 'PASS: 24 direct returns and 24 each via guide and protocol, gallery, 72 panels, 31 originals')
        page.close()
    browser.close()
    server.shutdown()
