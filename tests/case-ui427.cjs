// CHROME=/path/to/chromium node tests/case-ui427.cjs after prepare_runtime.
const {chromium}=require('playwright')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const root=path.resolve('build/runtime-assets'),base='https://atlas.test/'
const pages=fs.readdirSync(root).filter(name=>name.endsWith('.html'))
const results=[],errors=[]
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--disable-webgl','--no-sandbox']})
 try{
  async function worker(){
   const p=await b.newPage({viewport:{width:360,height:800},isMobile:true,hasTouch:true})
   p.setDefaultTimeout(9000)
   p.on('pageerror',e=>errors.push([p.url(),e.message]))
   await p.route('**/*',r=>{
    const u=new URL(r.request().url()),f=path.resolve(root,decodeURIComponent(u.pathname.slice(1)))
    return u.origin+'/'===base&&f.startsWith(root+'/')&&fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.abort()
   })
   while(pages.length){
    const url=pages.shift()
    try{
     await p.goto(base+url,{waitUntil:'load'})
     await p.waitForTimeout(600)
     const result=await p.evaluate(()=>{
      const all=s=>[...document.querySelectorAll(s)]
      const entry=!!document.getElementById('formLink18')
      const old=all('button,a,summary,label,h2,h3,textarea').filter(n=>{
       // Include folded details and tabs. Exclude only retired controls and empty clipboard buffers.
       if(n.closest('[data-retired427],[data-worksheets22],template')||n.hidden)return false
       if(n.matches('textarea'))return !n.readOnly&&!n.closest('[hidden]')&&n.getClientRects().length
       return /^(?:с?копировать|вставить в описание|проверить ответ|шаблон протокола|заготовка описания|сформировать черновик|редактируемый черновик|дополнительный шаблон|структурированный черновик)(?:\s|$)/i.test(n.textContent.trim())&&!n.parentElement.closest('[hidden]')
      }).map(n=>n.id||n.textContent.slice(0,55))
      return {entry,old,wide:document.documentElement.scrollWidth,retired:all('[data-retired427]').length}
     })
     results.push({url,...result})
     if(result.old.length||result.wide>362)errors.push([url,result])
     if(url==='spine-guide.html'){
      await p.locator('#topic').selectOption('report')
      const pair=p.locator('#spineExamples .casePair421')
      await pair.waitFor()
      assert.equal(await p.locator('main textarea').count(),0)
      const id=await pair.getAttribute('data-example')
      await p.locator('#spineExamples select').selectOption({index:1})
      assert.notEqual(await pair.getAttribute('data-example'),id)
      await p.locator('#topic').selectOption('root')
      await p.locator('#formLink18').waitFor()
     }
     if(['bone-lesions.html','spinal-cord.html','breast-response.html','breast-staging.html','breast-postop.html','orads-mri.html'].includes(url)){
      await p.locator('.action427').first().evaluate(n=>n.click())
      await p.locator('dialog.f18[open] .casePair421').waitFor()
     }
    }catch(e){errors.push([url,e.message.slice(0,240)])}
   }
  }
  await Promise.all(Array.from({length:4},worker))
  console.log(JSON.stringify({pages:results.length,entry:results.filter(x=>x.entry).length,retired:results.filter(x=>x.retired).length,errors}))
  assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
