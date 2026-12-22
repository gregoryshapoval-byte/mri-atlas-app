const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const {chromium}=require('playwright')
const base='http://atlas.test/',root=path.resolve('build/runtime-assets')
const sizes=[[320,568],[393,820],[852,393]]
const paint=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
async function wrist(p){
 await p.goto(base+'wrist-mri.html?landmark=tfcc')
 const menu=p.locator('.anatomyMenuButton').first(),drawer=p.locator('dialog.anatomyDrawer[open]')
 const open=()=>menu.click(),close=()=>drawer.locator('.closeMenu').click()
 const series=p.locator('.panelHead select').first()
 const state=()=>p.evaluate(()=>[document.querySelector('.panelHead select').value,document.querySelector('.slice').value,
  document.querySelector('.wrist-all-labels input').checked,document.querySelector('.screenLabels').dataset.frame,
  document.querySelector('canvas.anatomyScene').style.transform])
 const names=await p.evaluate(async()=>Object.keys((await import('./wrist-landmarks.js')).wristLandmarks))
 assert.equal(names.length,104)
 await open()
 await drawer.locator('.wrist-guide select').selectOption('median-inlet')
 await open()
 await drawer.locator('.wrist-all-labels input').check()
 await p.locator('.stage').first().dispatchEvent('wheel',{ctrlKey:true,deltaY:-100})
 await p.waitForTimeout(330)
 const before=await state()
 assert.equal(before[0],'667-contraste_dpfs')
 await p.goto(base+'region.html?area=wrist')
 await p.goBack()
 await menu.waitFor()
 await p.waitForTimeout(390)
 assert.deepEqual(await state(),before)
 for(const [width,height] of sizes){
  await p.setViewportSize({width,height})
  await open()
  assert.equal(await drawer.locator('.wrist-guide option[value]:not([value=""])').count(),104)
  assert(await drawer.evaluate(d=>d.querySelector('.drawerBody').scrollWidth<=d.querySelector('.drawerBody').clientWidth+1))
  await drawer.locator('.wristCatalog summary').first().click()
  assert.equal(await drawer.locator('.catalogRow').count(),77)
  await drawer.locator('.wristCatalog summary').first().click()
  await close()
 }
 await p.setViewportSize({width:393,height:820})
 let leaves=0,fallback=0
 for(const plane of ['667','668','669'])for(const suffix of ['','dpfs']){
  const sid=plane+'-contraste_'+suffix
  await series.selectOption(sid)
  await open()
  const counts=await drawer.evaluate(d=>{
   const all=q=>[...d.querySelectorAll(q)]
   const paths=[]
   let leaves=0
   function visit(path=[]){
    const roots=()=>all('.compactGroup .groupOpen')
    const icons=roots().map(r=>r.querySelector('[data-icon]')?.dataset.icon)
    if(!icons.length){
     leaves++
     if(d.querySelector('.wristJump'))paths.push(path)
     else if(!d.querySelector('.wristStructure'))throw Error('Empty '+d.querySelector('.groupBack').textContent)
     return
    }
    if(!icons.every(Boolean)||new Set(icons).size!==icons.length)throw Error('Repeated '+icons)
    for(let i=0;i<icons.length;i++){roots()[i].click();visit([...path,i]);d.querySelector('.groupBack').click()}
   }
   visit();return {leaves,paths}
  })
  leaves+=counts.leaves;fallback+=counts.paths.length
  for(const path of counts.paths){
   for(const i of path)await drawer.locator('.compactGroup .groupOpen').nth(i).click()
   const link=drawer.locator('.wristJump').first()
   const target=Number((await link.innerText()).match(/кадр (\d+)/)[1])
   await link.click()
   assert.notEqual(await series.inputValue(),sid)
   assert.equal(Number(await p.locator('.slice').first().inputValue())+1,target)
   await series.selectOption(sid)
   await open()
  }
  if(!suffix){
   await drawer.locator('.groupOpen').filter({hasText:'Связки запястья'}).first().click()
   await drawer.locator('.groupOpen').filter({hasText:'Ладонные связки'}).first().click()
   await drawer.locator('.wristJump').first().click()
   assert.equal(await series.inputValue(),sid+'dpfs')
   await p.locator('.pointPopup:visible').waitFor()
  }else await close()
 }
 assert.equal(leaves,204)
 await series.selectOption('667-contraste_dpfs')
 await open()
 await drawer.locator('.groupOpen').filter({hasText:'Суставы'}).first().click()
 await drawer.locator('.wristJump').first().click()
 await p.locator('.anatomyRegion').first().waitFor()
 await open()
 await drawer.locator('.groupOpen').filter({hasText:'Нервы'}).first().click()
 await drawer.locator('.wristStructure').first().click()
 await p.locator('.pointPopup:visible').waitFor()
 console.log('Wrist',{leaves,fallback})
}
async function arco(p){
 await p.goto(base+'osteonecrosis.html')
 const shots=p.locator('#photos275 .a274-image'),dialog=p.locator('dialog.a274-zoom[open]')
 await shots.first().waitFor()
 assert.equal(await shots.count(),23)
 assert.equal(await p.locator('[data-filter275=pd]:visible').count(),0)
 const pan=dialog.locator('[aria-label="Просмотр снимка"]')
 const mag=n=>dialog.locator('[data-mag="'+n+'"]').click()
 for(const [width,height] of sizes){
  await p.setViewportSize({width,height})
  await shots.first().click()
  await mag(3);await paint(p)
  const rect=await pan.boundingBox()
  console.log('Zoom height',width,Math.round(rect.height/height*100))
  assert(rect.y+rect.height<=height+1)
  assert(rect.height/height>=.7&&rect.height/height<=.85)
  await dialog.getByRole('button',{name:'Следующий кадр'}).click()
  await dialog.getByRole('button',{name:'Предыдущий кадр'}).click()
  assert.equal(await dialog.locator('[data-mag="3"]').getAttribute('aria-pressed'),'true')
  await mag(1)
  await dialog.locator('.a274-close').click()
 }
 await p.setViewportSize({width:393,height:820})
 for(let i=0;i<23;i++){
  const shot=shots.nth(i),box=await shot.locator('.a274-frame').getAttribute('data-box')
  await shot.click()
  await mag(1)
  await pan.locator('img').evaluate(n=>n.decode())
  await paint(p)
  assert.equal(await pan.locator('.a274-frame').getAttribute('data-box'),box)
  const ok=await pan.evaluate(n=>{
   const img=n.querySelector('img'),frame=n.firstElementChild
   const r=frame.getBoundingClientRect(),a=img.getBoundingClientRect()
   const [x,y,w,h]=frame.dataset.box?.split(',').map(Number)||[0,0,img.naturalWidth,img.naturalHeight]
   const ctx=document.createElement('canvas').getContext('2d')
   ctx.drawImage(img,x,y,w,h,0,0,64,64)
   const signal=ctx.getImageData(0,0,64,64).data.filter((_,i)=>i%4===0)
   return Math.max(...signal)-Math.min(...signal)>20&&r.width>100&&r.height>50&&r.width<=n.clientWidth+1&&r.height<=n.clientHeight+1&&
    Math.abs((r.x-a.x)/a.width*img.naturalWidth-x)<2&&Math.abs((r.y-a.y)/a.height*img.naturalHeight-y)<2
  })
  assert(ok,'ARCO '+i)
  await dialog.locator('.a274-close').click()
 }
 await p.goto(base+'hip-stress.html')
 await shots.first().waitFor()
 assert.equal(await p.locator('[data-filter275=pd]:visible').count(),0)
 console.log('ARCO 23 panels OK')
}
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--disable-gpu','--no-sandbox']})
 const p=await b.newPage({viewport:{width:393,height:820}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4500)
 await p.route('**/*',r=>{
  const u=new URL(r.request().url()),file=path.resolve(root,decodeURIComponent(u.pathname.slice(1)))
  return u.origin===base.slice(0,-1)&&file.startsWith(root+'/')&&fs.existsSync(file)?r.fulfill({path:file}):r.abort()
 })
 try{await wrist(p);await arco(p);assert.deepEqual(errors,[])}finally{await b.close()}
})()
