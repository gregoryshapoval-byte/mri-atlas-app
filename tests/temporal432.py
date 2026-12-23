from pathlib import Path
src=(Path(__file__).parent/'ct6_embedded.py').read_text().split("    show(p,'ct6.html')")[0]
exec(src+"""
    show(p,'region.html?area=temporal-bone')
    p.get_by_text('Нормальная анатомия',exact=True).first.click()
    target=p.locator('.brainChildren a[href="temporal-bone-ct.html"]')
    target.wait_for()
    target.click()
    p.wait_for_url('**/temporal-bone-ct.html')
    p.go_back()
    show(p,'temporal-bone-fiesta.html')
    p.wait_for_function("()=>document.body.innerText.includes('Улитка')")
    print(p.locator('body').inner_text()[:250])
    for link in ['ax&frame=47','ax&frame=52','obl&frame=17']:
        show(p,'temporal-bone-fiesta.html?series='+link)
        p.wait_for_timeout(700)
        print(link,p.locator('body').inner_text()[:165])
    assert not errors,errors
    browser.close()
""")
