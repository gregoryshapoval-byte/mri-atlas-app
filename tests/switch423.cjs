const {chromium}=require('playwright')
const assert=require('node:assert/strict')
async function run(base){
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']})
 const errors=[]
 try{
  const p=await browser.newPage({viewport:{width:384,height:832}})
  p.setDefaultTimeout(5000)
  p.on('pageerror',e=>errors.push(e.message))
  const go=u=>p.goto(base+u)
  async function check(id,normal=false){
   await p.waitForSelector('[data-viewer221="'+id+'"]',{state:'attached'})
   const result=await p.evaluate(async id=>{
    const mod=await import('./report-forms18.js')
    const row=document.querySelector('[data-viewer221="'+id+'"]').viewerReport221
    mod.showPageExample(location.pathname.slice(1,-5),document.body)
    const dlg=document.querySelector('dialog.f18[open]')
    const fields=['description','conclusion'].map(k=>dlg.querySelector('[data-section="'+k+'"] p')?.textContent)
    const ok=fields.every((v,i)=>v&&v===row.sample[i?'conclusion':'description'])
    const norm=row.normal&&!fields.some(Boolean)&&dlg.innerText.includes('Открыта нормальная анатомия')
    dlg.close()
    return {ok,norm}
   },id)
   assert(normal?result.norm:result.ok,id+' '+p.url())
   console.log(id,normal?'норма':'пара')
  }
  await go('adenomyosis.html?caseAdeno=diffuse')
  await check('diffuse')
  for(const id of ['normal','focal','diffuse']){
   await p.selectOption('#adenoCase',id)
   await check(id,id==='normal')
  }
  await go('fibroids.html?caseMyoma=figo-0')
  for(const id of ['figo-7','figo-2-5','typical']){
   await p.selectOption('#myomaCase',id)
   await check(id)
  }
  await go('cervical-cancer.html?ucase281=cc-6#real281')
  await check('cc-6')
  await p.selectOption('#cc9-diff-select','legh')
  await check('legh')
  if(!await p.locator('#cc9-select').isVisible())await p.locator('button.intro14[aria-expanded=false]').click()
  await p.selectOption('#cc9-select','cc-4')
  await check('cc-4')
  await go('endometriosis.html?tab=cases&endocase=ovary')
  await p.locator('.endoChoices button').nth(1).click()
  assert.equal(new URL(p.url()).searchParams.get('frame'),'1')
  await check('ovary')
  await go('index.html')
  await p.goBack()
  await check('ovary')
  assert.equal(new URL(p.url()).searchParams.get('frame'),'1')
  await go('wrist-clinical.html#sl-tear')
  await check('sl-tear')
  await go('wrist-clinical.html#recess')
  await check('recess',true)
  await go('wrist-clinical.html#styloid')
  await check('styloid')
  for(const id of ['ulnar-attachment','recess','sl-tear','sl-dorsal','peripheral-markers']){
   await go('wrist-clinical.html#'+id)
   await check(id,id==='recess')
   await p.locator('.wBar').getByRole('button',{name:'Описание',exact:true}).click()
   const panel=p.locator('.wPanel')
   if(id==='recess')assert.match(await panel.innerText(),/анатомический ориентир/)
   else for(const section of ['description','conclusion'])assert((await panel.locator('[data-section="'+section+'"] p').innerText()).length>8)
  }
  await go('knee-navigator.html#case=cruciate-acl-partial')
  await check('image-cruciate-acl-partial-0')
  await p.locator('#kReader [aria-label="Следующий кадр"]').click()
  await check('image-cruciate-acl-partial-1')
  await p.locator('#kReader [aria-label="Предыдущий кадр"]').click()
  await check('image-cruciate-acl-partial-0')
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
}
module.exports=run
if(require.main===module)run(process.argv[2])
