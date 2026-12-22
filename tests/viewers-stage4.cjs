// Run from the repository root with CHROME pointing to Chromium. All requests stay offline.
const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=path.resolve(process.env.ASSETS||'build/runtime-assets'),base='http://atlas.test/'
const profiles=['standard22-scenarios','standard221-reports','standard221-viewers'].flatMap(name=>
 fs.readFileSync('tests/'+name+'.tsv','utf8').trim().split('\n').map(l=>l.split('\t')))
const areas=[...new Set(profiles.map(r=>r[0]))]
const settle=p=>p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))))
async function measure(c){
 const rows=[]
 const p=await c.newPage()
 p.setDefaultTimeout(5000)
 for(const area of areas){
  await p.goto(base+'region.html?area='+area)
  let pin=p.locator('.areaGuide419 a:visible').first(),taps=1
  if(!await pin.count()){
   await p.locator('#openGuide419').click()
   pin=p.locator('#guide419 section a:visible').first();taps++
  }
  const title=await pin.innerText(),target=await pin.getAttribute('href')
  const t=Date.now()
  await pin.click()
  await p.waitForLoadState()
  await settle(p)
  assert(!p.url().includes('region.html?area=')&&await p.locator('body').innerText(),target)
  rows.push(['guide',area,target,title,taps,Date.now()-t,'-'])
  await p.goBack()
  await p.waitForURL('**/region.html?area='+area+'*')
  for(const [,q,url,id] of profiles.filter(r=>r[0]===area&&!/^(normal:|diffusion327)/.test(r[3])&&!/^(focus21\.|hip-soft\.|knee-navigator.html#case=|perianal-mri\.|breast-mri.html\?guide419=texture419)|#criteria274$/.test(r[2]))){
   await p.goto(base+url)
   await p.waitForSelector('#formLink18',{state:'attached'})
   // Let smooth deep-link positioning finish. Coordinate taps avoid automation moving
   // already visible sticky controls before pointerdown.
   await p.waitForTimeout(210)
   await p.evaluate(async()=>{
    let y=scrollY,stable=0
    for(let i=0;i<36&&stable<4;i++){
     await new Promise(resolve=>setTimeout(resolve,35))
     stable=scrollY===y?stable+1:0;y=scrollY
    }
   })
   await settle(p)
   const result=await p.evaluate(()=>{
    const actions=[...document.querySelectorAll('#formLink18,#clinicalKeys button,[data-quick-report]')].filter(n=>n.id==='formLink18'||n.hasAttribute('data-quick-report')||n.textContent==='Пример')
    const visible=actions.find(n=>{
     const r=n.getBoundingClientRect()
     return r.width&&r.height&&r.top>=0&&r.bottom<=innerHeight&&n.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
    })
    ;(visible||document.querySelector('#formLink18')).dataset.measure='1'
    const rect=visible?.getBoundingClientRect()
    return {visible:!!visible,y:scrollY,x:rect&&rect.x+rect.width/2,ty:rect&&rect.y+rect.height/2}
   })
   const start=Date.now()
   if(result.visible)await p.mouse.click(result.x,result.ty)
   else await p.locator('[data-measure]').click()
   const dlg=p.locator('dialog.f18[open]')
   await dlg.locator('.casePair421 [data-differential]').first().waitFor({state:'attached'})
   const elapsed=Date.now()-start
   const actual=await dlg.locator('.casePair421 [data-differential]').first().getAttribute('data-differential')
   await dlg.getByRole('button',{name:'Закрыть',exact:true}).first().click()
   await settle(p)
   const delta=await p.evaluate(()=>scrollY)-result.y
   assert.equal(actual,id,url)
   rows.push(['text',area,url,id,1,elapsed,Math.round(delta),Number(result.visible),actual])
  }
  console.log(area,rows.length)
 }
 return rows
}
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--disable-gpu','--no-sandbox']})
 const c=await b.newContext({viewport:{width:384,height:832}})
 try{
  await c.route('**/*',r=>{
   const u=new URL(r.request().url()),file=path.resolve(root,decodeURIComponent(u.pathname.slice(1)))
   return u.origin===base.slice(0,-1)&&file.startsWith(root+'/')&&fs.existsSync(file)?r.fulfill({path:file}):r.abort()
  })
  const rows=await measure(c)
  fs.writeFileSync(process.env.RESULTS||'build/viewers-stage4.tsv',rows.map(r=>r.join('\t')).join('\n')+'\n')
  assert.equal(areas.length,19)
  assert.equal(rows.filter(r=>r[0]==='text').length,145)
  if(!process.env.BASELINE)assert.deepEqual(rows.filter(r=>r[0]==='text'&&(!r[7]||Math.abs(r[6])>3)),[])
 }finally{await b.close()}
})()
