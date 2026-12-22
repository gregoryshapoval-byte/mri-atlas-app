// Exercise the 50 addresses in the December audit, including collapsed controls.
const assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),{chromium}=require('playwright')
const root=path.resolve('build/runtime-assets'),base='http://atlas.test/'
const urls=require('./console-controls.json')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--disable-webgl','--no-sandbox']})
 const errors=[]
 let opened=0,checked=0
 try{
 async function worker(){
  const p=await b.newPage({viewport:{width:384,height:832},isMobile:true,hasTouch:true})
  p.setDefaultTimeout(4000)
  p.on('pageerror',e=>errors.push([p.url(),e.message]))
  await p.route('**/*',r=>{
   const u=new URL(r.request().url()),f=path.resolve(root,u.pathname.slice(1))
   return u.origin+'/'===base&&f.startsWith(root+'/')&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()
  })
  while(urls.length){
   const url=urls.shift()
   try{
    await p.goto(base+url)
    await p.waitForTimeout(315)
    const old=await p.evaluate(()=>[...document.querySelectorAll('button,a,summary')].filter(n=>!n.closest('[hidden],dialog:not([open]),template')&&/шаблон|заготовк|вставить|проверить ответ/i.test(n.textContent)).map(n=>n.textContent.slice(0,90)))
    assert.deepEqual(old,[])
    const buttons=p.locator('[data-example271],.liver-links a[href$="#report"],#report>button,#report267,#report270>button,.consoleRoutes a').filter({hasText:/пример/i})
    for(const action of await buttons.all()){
     const href=await action.getAttribute('href')
     if(href&&await action.evaluate(n=>!!n.closest('.consoleRoutes'))&&!/^(orads-mri|prostate-recurrence|rectal-cancer|breast-staging|knee-sif|cartilage|wrist-clinical|breast-response|breast-implants)\.html/.test(href))continue
     if(href&&await action.evaluate(n=>!!n.closest('.consoleRoutes'))&&!(await action.textContent()).includes(' · примеры'))continue
     await action.evaluate(e=>{for(let n=e;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true})
     if(!await action.isVisible())continue
     await action.tap()
     const dlg=p.locator('dialog.f18[open]')
     await dlg.waitFor()
     const pair=dlg.locator('.casePair421').first()
     const text=await dlg.innerText()
     assert.ok(text.includes('Описание')&&text.includes('Заключение')&&text.length>90)
     const key=await action.getAttribute('data-example271')
     const expected=({cubital:'ulnar',pronator:'v221-pron',pin:'pin',carpal:'median',guyon:'v22-119'})[key]||(url.startsWith('dural-av')?(url.includes('spine')?'sdavf':'davf'):null)
     if(expected)assert.equal(await pair.getAttribute('data-example'),expected)
     await dlg.getByText('Закрыть',{exact:true}).first().tap()
     await dlg.waitFor({state:'detached'})
     opened++
    }
    checked++
   }catch(e){errors.push([url,e.message.slice(0,330)])}
  }
 }
 await Promise.all([worker(),worker()])
 console.log({checked,opened,errors})
 assert.deepEqual(errors,[])
 assert.equal(checked,50)
 assert.ok(opened>=24)
 }finally{await b.close()}
})()
