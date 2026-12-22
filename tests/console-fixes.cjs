const assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),{chromium}=require('playwright')
const root=path.resolve('build/runtime-assets'),base='http://atlas.test/'
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--disable-webgl','--no-sandbox']})
 try{
 const p=await b.newPage({viewport:{width:384,height:832},isMobile:true,hasTouch:true})
 p.setDefaultTimeout(4500)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 let cold
 await p.route('**/*',async r=>{
  const u=new URL(r.request().url()),f=path.resolve(root,u.pathname.slice(1))
  if(u.origin+'/'!==base||!f.startsWith(root+'/'))return r.abort()
  if(u.pathname==='/brain-labels.json')await new Promise(resolve=>cold=resolve)
  await r.fulfill({path:f}).catch(()=>r.abort().catch(()=>{}))
 })
 const open=async u=>{await p.goto(base+u);await p.waitForTimeout(330)}
 for(const width of [320,384,412]){
  await p.setViewportSize({width,height:width===320?640:832})
  await open('breast-mri.html?guide419=tab-birads#tab-birads')
  for(const n of [0,3,4,2,5]){
   if(n){
    const button=p.locator('[data-category="'+n+'"]')
    await button.evaluate(e=>e.scrollIntoView({block:'end',behavior:'instant'}))
    await button.tap()
   }
   const [top,bottom,visible]=await p.evaluate(()=>{
    let c=document.querySelector('#categoryChoices'),t=document.querySelector('#categoryTitle'),r=c.querySelector('button').getBoundingClientRect()
    return [c.getBoundingClientRect().top,t.getBoundingClientRect().bottom,document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')===c.querySelector('button')]
   })
   console.log(width,n,Math.round(top),Math.round(bottom),visible)
   assert.ok(top>=0&&bottom<=p.viewportSize().height&&visible)
   assert.ok((await p.innerText('#categoryTitle')).startsWith('BI-RADS '+n))
  }
 }
 for(const branch of ['brain','spine']){
  await open('dural-av-fistula.html?branch='+branch)
  const btn=p.getByText('Открыть исходную фигуру',{exact:true}).first()
  await btn.evaluate(e=>{for(let n=e;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true})
  await btn.tap()
  await p.waitForFunction(()=>document.querySelector('dialog[open] img')?.naturalWidth>0)
  console.log(branch,await p.getAttribute('dialog[open] img','src'))
 }
 await p.goto(base+'brain.html',{waitUntil:'commit'})
 await p.waitForRequest('**/brain-labels.json')
 assert.ok(await p.isDisabled('#contrast'))
 cold()
 await p.waitForSelector('#multi:enabled')
 for(const id of ['contrast','vascular','multi']){
  await p.tap('#'+id)
  assert.equal(await p.getAttribute('#'+id,'aria-pressed'),'true')
 }
 for(const [area,term,target] of [['upper-limb','срединный нерв','wrist-nerve-atlas'],['lower-limb','седалищный нерв','hip-soft'],['abdomen','гемангиома печени','liver-lesions'],['face-neck','околоушная железа','salivary-glands'],['breast','бирaдс 4','breast-mri']]){
  await open('region.html?area='+area)
  await p.fill('#moduleSearch',term)
  await p.locator('.areaMatches a[href^="'+target+'.html"]').first().tap()
  await p.waitForURL('**/'+target+'.html*')
  console.log(term,p.url())
 }
 let examples=0
 for(const file of fs.readdirSync(root).filter(n=>n.endsWith('.html')&&fs.readFileSync(path.join(root,n),'utf8').includes('startModel('))){
  await open(file)
  await p.waitForSelector('#flat419 a')
  if(await p.locator('#formLink18').count()){
   console.log('fallback',file)
   await p.getByText('Описание и заключение',{exact:true}).and(p.locator('#flat419 button')).tap()
   await p.waitForSelector('dialog.f18[open]')
   examples++
  }
 }
 assert.ok(examples>=5)
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
