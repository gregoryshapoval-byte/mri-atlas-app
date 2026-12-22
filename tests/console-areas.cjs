// Mobile browser replay of the region shortcuts and the initial local searches.
const assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),{chromium}=require('playwright')
const root=path.resolve('build/runtime-assets'),base='http://atlas.test/'
const routes=require('./console-routes.json'),queries=require('./console-queries.json')
const areas=[...new Set(routes.map(r=>r[0]))],results=[],errors=[]
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--disable-webgl','--no-sandbox']})
 try{
 async function worker(){
  const p=await b.newPage({viewport:{width:384,height:832},isMobile:true,hasTouch:true})
  p.setDefaultTimeout(5000)
  p.on('pageerror',e=>errors.push([p.url(),e.message]))
  await p.route('**/*',r=>{
   const u=new URL(r.request().url()),f=path.resolve(root,decodeURIComponent(u.pathname.slice(1)))
   return u.origin+'/'===base&&f.startsWith(root+'/')&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()
  })
  while(areas.length){
   const area=areas.shift(),url=base+'region.html?area='+area
   await p.goto(url)
   for(const [,title,target] of routes.filter(r=>r[0]===area)){
    try{
     if(!p.url().startsWith(url))await p.goto(url)
     const link=p.locator('.areaGuide419 a[href="'+target+'"]')
     await link.tap()
     await p.waitForURL(u=>u.pathname===new URL(target,base).pathname)
     await p.waitForTimeout(360)
     const info=await p.evaluate(()=>{
      const view=document.querySelector('dialog[open]')||document.body
      const walker=document.createTreeWalker(view,NodeFilter.SHOW_TEXT)
      const words=[]
      while(walker.nextNode()&&words.join(' ').length<200){
       const n=walker.currentNode,e=n.parentElement
       if(!n.textContent.trim()||e.closest('script,style,svg')||!e.checkVisibility())continue
       const range=document.createRange();range.selectNodeContents(n)
       const r=range.getBoundingClientRect()
       if(r.height&&r.top<innerHeight&&r.bottom>0&&r.left<innerWidth&&r.right>0)words.push(n.textContent.trim().slice(0,120))
      }
      return words.join(' ').replace(/\s+/g,' ')
     })
     assert.ok(info.length>5,'empty viewport')
     await p.goBack()
     await p.waitForURL(url+'*')
     await link.waitFor()
     results.push([area,'guide',title,target,info])
    }catch(e){errors.push([area,title,e.message.slice(0,190)])}
   }
   await p.goto(url)
   for(const [,q,expected] of queries.filter(r=>r[0]===area)){
    try{
     await p.fill('#moduleSearch',q)
     await p.waitForTimeout(280)
     const hits=await p.evaluate(()=>[...document.querySelectorAll('.areaMatches a,#cards a')].filter(a=>a.checkVisibility()&&a.getBoundingClientRect().height).map(a=>a.getAttribute('href')))
     const hit=hits[0]||''
     const control=area==='brain'&&q==='фуникулярный миелоз'
     assert.equal(!!hit,!control,hit)
     assert.equal(hit||'control',expected)
     if(area==='male-pelvis'&&q==='свищ')assert.ok(!hits.some(h=>/vaginal|pelvisOrigin=female/.test(h)))
     if(q==='стеноз')assert.ok(hits.includes('schizas.html'))
     results.push([area,'query',q,hit||'control'])
    }catch(e){errors.push([area,q,e.message.slice(0,140)])}
   }
   if(area==='female-pelvis'){
    await p.fill('#moduleSearch','свищ')
    await p.locator('.areaMatches a[href*="variant=anovaginal"]').first().waitFor()
    await p.locator('.areaMatches a[href*="variant=rectovaginal"]').first().waitFor()
   }
   console.log(area,results.length)
  }
 }
 await Promise.all([worker(),worker(),worker()])
 fs.writeFileSync('build/console-replay.json',JSON.stringify({results,errors},null,2))
 console.log(errors)
 assert.deepEqual(errors,[])
 assert.equal(results.length,114)
 assert.equal(new Set(results.map(r=>r[0])).size,19)
 }finally{await b.close()}
})()
