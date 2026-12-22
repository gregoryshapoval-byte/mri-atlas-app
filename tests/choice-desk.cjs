// Run with CHROME=/path/to/chromium node tests/choice-desk.cjs after prepare_runtime.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs')
const {chromium}=require('playwright')
const root=path.resolve('build/runtime-assets'),base='http://atlas.test/'
const desk='atlas-choice-desk select'
const routes=[
 ['brain-infections','.whiteMatterPatternMenu summary'],
 ['orbit-apex','#topic'],['vestibular','.whiteMatterPatternMenu summary'],
 ['spinal-infection',desk],['neck-nodes',desk],['shoulder-postop',desk],
 ['elbow-clinical',desk],['wrist-clinical','#wrist-case'],['knee',desk],
 ['hip-arthritis',desk],['male-urethra',desk],['female-post-treatment',desk],
 ['pancreatic-cysts',desk],['breast-mri',desk],['ankle-ligaments','#ankle-topic'],
 ['bone-primary','#topic'],['tunnel-neuropathies',desk],
 ['focus21.html?topic=thigh','#focusTopics'],['rectal-cancer',desk]
]
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--disable-webgl','--no-sandbox']})
 const errors=[]
 try{
  const p=await b.newPage({viewport:{width:360,height:800},isMobile:true,hasTouch:true})
  p.setDefaultTimeout(6000)
  p.on('pageerror',e=>errors.push([p.url(),e.message]))
  await p.route('**/*',r=>{
   const u=new URL(r.request().url()),f=path.resolve(root,u.pathname.slice(1))
   return u.origin+'/'===base&&f.startsWith(root+'/')&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()
  })
  for(const [name,selector] of routes){
   try{
    await p.goto(base+name+(name.includes('?')?'':'.html'))
    const picker=p.locator(selector).first()
    await picker.waitFor({state:'visible'})
    await p.waitForTimeout(540)
    const rect=await picker.boundingBox()
    assert(rect&&rect.y>=0&&rect.y+rect.height<=800,'selector outside first screen')
    const before=await p.locator('body').innerText()
    if(selector.includes('summary')){
     await picker.tap()
     await p.locator('.whiteMatterChoice[aria-pressed=false]').first().tap()
    }else{
     const index=await picker.evaluate(n=>Array.from(n.options).findIndex((o,i)=>i!==n.selectedIndex&&!o.disabled&&i>0))
     assert(index>=0,'missing alternatives')
     await picker.selectOption({index})
     if(name.startsWith('focus21'))await p.waitForURL(u=>u.searchParams.get('topic')!=='thigh')
    }
    await p.waitForFunction(t=>document.body.innerText!==t,before)
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'overflow')
    console.log(name,'OK')
   }catch(e){errors.push([name,e.message.slice(0,200)])}
  }
  assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
