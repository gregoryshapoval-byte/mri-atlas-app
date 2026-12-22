// CHROME=/path/to/chromium BEFORE=/.../build/runtime-assets node tests/optimization6.cjs search|bench|pairs|holdout|tumors
// Build each revision separately from the same base APK before running the measurements.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {chromium}=require('playwright')
const roots={before:path.resolve(process.env.BEFORE),after:path.resolve(process.env.ASSETS||'build/runtime-assets')}
const base='http://atlas.test/',out='build/step6/'
const read=f=>fs.readFileSync(f,'utf8').trimEnd().split('\n').map(l=>l.split('\t'))
const write=(name,rows)=>fs.writeFileSync(out+name+'.tsv',rows.map(r=>r.join('\t')).join('\n')+'\n')
fs.mkdirSync(out,{recursive:true})
const launch=()=>chromium.launch({executablePath:process.env.CHROME,args:['--disable-gpu','--no-sandbox','--disable-dev-shm-usage']})
async function context(b,version,stats){
 const c=await b.newContext({viewport:{width:384,height:832}})
 await c.route('**/*',async r=>{
  const u=new URL(r.request().url()),root=roots[version],f=path.resolve(root,decodeURIComponent(u.pathname.slice(1)))
  if(u.origin+'/'!==base||!f.startsWith(root+path.sep)||!fs.existsSync(f))return r.abort()
  if(stats){stats.files++;stats.bytes+=fs.statSync(f).size}
  await r.fulfill({path:f}).catch(()=>r.abort().catch(()=>{}))
 })
 return c
}
async function search(holdout=false){
 const b=await launch()
 try{
  const fresh=read(holdout?'tests/optimization6-holdout.tsv':'tests/optimization6-new.tsv'),rows=[['version','area','query','target','rank','first','second','third']]
  const aliases=[['version','area','query','target','actual','rank','in_view','title']]
  const known=new Set(read(out+'search-after.tsv').slice(1).map(r=>r[2].toLowerCase()))
  if(holdout)for(const r of read('tests/optimization6-new.tsv'))known.add(r[1].toLowerCase())
  assert.equal(fresh.length,19)
  assert.equal(new Set(fresh.map(r=>r[0])).size,19)
  for(const version of Object.keys(roots)){
   const c=await context(b,version),p=await c.newPage(),errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   await p.goto(base+'index.html')
   await p.evaluate(async()=>await (await import('./search252.js')).loadFullSearch())
   const input=p.locator('#areaSearch'),cards=p.locator('.searchCard252 a')
   for(const [area,q,target] of fresh){
    assert(!known.has(q.toLowerCase()))
    await input.fill(q)
    const hits=await cards.evaluateAll(links=>links.map(a=>a.getAttribute('href')))
    const rank=hits.findIndex(h=>{
     const u=new URL(h,base)
     if(!target.includes('from=')&&u.searchParams.get('from')==='bones')u.searchParams.delete('from')
     return u.href===new URL(target,base).href
    })+1
    rows.push([version,area,q,target,rank,...[0,1,2].map(i=>hits[i]||'-')])
   }
   if(holdout){
    assert.deepEqual(errors,[])
    await c.close()
    write('holdout',rows)
    continue
   }
   for(const [set,area,q,target,rank,...hits] of read(out+'search-'+version+'.tsv').slice(1)){
    if(set!=='short'||+rank>0&&+rank<=3)continue
    const n=hits.findIndex(h=>{
     const u=new URL(h,base)
     if(!u.hash||u.searchParams.get('guide419')!==u.hash.slice(1))return false
     u.searchParams.delete('guide419')
     return u.href===new URL(target,base).href
    })
    if(n===-1)continue
    const actual=hits[n]
    await input.fill(q)
    assert.equal(await cards.nth(n).getAttribute('href'),actual)
    await cards.nth(n).click()
    await p.waitForURL(new URL(actual,base).href)
    await p.waitForLoadState()
    await p.waitForTimeout(650)
    const [visible,title]=await p.evaluate(id=>{
     const a=document.getElementById(id)
     if(!a)return [0,'missing']
     const r=a.getBoundingClientRect()
     const x=Math.min(innerWidth-1,Math.max(1,r.left+r.width/2))
     const y=Math.min(innerHeight-1,Math.max(1,(Math.max(r.top,0)+Math.min(r.bottom,innerHeight))/2))
     return [+!!(r.width&&r.height&&r.top<innerHeight&&r.bottom>0&&a.contains(document.elementFromPoint(x,y))),
      (a.innerText||a.getAttribute('aria-label')||a.tagName).trim().replace(/\s+/g,' ').slice(0,70).trimEnd()]
    },new URL(actual,base).hash.slice(1))
    aliases.push([version,area,q,target,actual,n+1,visible,title])
    await p.goto(base+'index.html')
    await p.evaluate(async()=>await (await import('./search252.js')).loadFullSearch())
   }
   assert.deepEqual(errors,[])
   await c.close()
   write('fresh',rows);write('aliases',aliases)
   assert.equal(aliases.filter(r=>r[0]===version&&r[6]===1).length,22)
  }
 }finally{await b.close()}
}
// Sum proportional resident memory of the browser and children at one instant.
// Linux procfs and a local Chromium are required, so these are not Android PSS figures.
async function pss(api){
 const {processInfo}=await api.send('SystemInfo.getProcessInfo')
 let kib=0
 for(const {id} of processInfo){
  const s=fs.readFileSync('/proc/'+id+'/smaps_rollup','utf8')
  kib+=Number(s.match(/^Pss:\s+(\d+)/m)[1])
 }
 return kib
}
const destinations=[
 ['index','index.html',''],
 ['brain','brain-tumor-cases.html?case252=medullo','oncology247/pediatric-001a.webp'],
 ['knee','knee-sif.html?case325=sifk','stress269/knee-fig4-a.png'],
 ['vascular','vascular-malformations.html?condition306=cavernoma&zabramski=I#zabramski-photos','cavernoma-zabramski/i-t1.webp']
]
async function bench(){
 const samples=[['run','version','page','ready_ms','browser_pss_kib','js_heap_bytes','files','bytes','visible']]
 const count=Number(process.env.RUNS||7)
 const pages=destinations.filter(([name])=>!process.env.PAGE||process.env.PAGE===name)
 assert(pages.length&&Number.isInteger(count)&&count>0)
 for(let run=0;run<=count;run++){
  for(const [name,url,src] of pages){
   for(const version of run%2?['before','after']:['after','before']){
    const b=await launch()
    try{
     const api=await b.newBrowserCDPSession(),stats={files:0,bytes:0}
     const c=await context(b,version,stats),p=await c.newPage(),dev=await c.newCDPSession(p),errors=[]
     p.on('pageerror',e=>errors.push(e.message))
     await p.goto(base+url,{waitUntil:'load'})
     await p.waitForFunction(src=>src?[...document.images].some(im=>im.getAttribute('src')===src&&im.naturalWidth&&im.getClientRects().length):!!document.querySelector('#areaSearch')?.offsetWidth,src,{timeout:10000})
     const ready=await p.evaluate(async src=>{
      if(src)await [...document.images].find(im=>im.getAttribute('src')===src&&im.naturalWidth&&im.getClientRects().length).decode()
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))
      return Math.round(performance.now())
     },src)
     await p.waitForTimeout(500)
     const visible=await p.evaluate(src=>{
      const nodes=src?[...document.images].filter(im=>im.getAttribute('src')===src):[document.querySelector('#areaSearch')]
      return +nodes.some(n=>{const r=n.getBoundingClientRect();return r.width&&r.height&&r.top<innerHeight&&r.bottom>0})
     },src)
     const mem=await pss(api),heap=(await dev.send('Runtime.getHeapUsage')).usedSize
     assert.deepEqual(errors,[])
     const row=[run,version,name,ready,mem,heap,stats.files,stats.bytes,visible]
     console.log(row.join(' '))
     if(run){samples.push(row);write(process.env.PAGE==='index'?'home':'bench',samples)}
    }finally{await b.close()}
   }
  }
 }
}
async function pairs(){
 const run=require('./case-pairs423.cjs')
 for(const version of Object.keys(roots)){
  await run(base,{baseline:version==='before',makeContext:b=>context(b,version),output:out+'pairs-'+version+'.tsv'})
 }
}
// Reproduce a late layout shift independently of the relative module loading order.
// Also ensure an explicit user scroll is never undone.
async function tumors(){
 const urls=read('review/baseline423/routes.tsv').slice(1).map(r=>r[2]).filter(u=>u.startsWith('brain-tumor-cases.html?case252='))
 assert.equal(urls.length,9)
 const b=await launch()
 try{
  const c=await context(b,'after'),errors=[]
  const rows=[['url','mode','selected','first_panel_in_view','scroll_y']]
  for(const manual of [false,true]){
   const p=await c.newPage()
   p.on('pageerror',e=>errors.push(e.message))
   await p.addInitScript(manual=>{
    addEventListener('load',()=>{
     if(manual)window.dispatchEvent(new WheelEvent('wheel'))
     window.scrollTo({top:0,behavior:'instant'})
    },{once:true})
   },manual)
   for(const url of urls){
    await p.goto(base+url)
    await p.waitForTimeout(500)
    const result=await p.evaluate(()=>{
     const img=document.querySelector('#realCase img')
     const r=img.getBoundingClientRect()
     return [document.querySelector('#caseSelect').value,+(img.naturalWidth>0&&r.top<innerHeight&&r.bottom>0),scrollY]
    })
    rows.push([url,manual?'manual':'shift',...result])
    assert.equal(result[0],new URL(url,base).searchParams.get('case252'))
    if(manual)assert.equal(result[2],0,url)
    else assert.equal(result[1],1,url)
   }
   await p.close()
  }
  assert.deepEqual(errors,[])
  write('tumors',rows)
 }finally{await b.close()}
}
const jobs={search,bench,pairs,tumors,holdout:()=>search(true)}
jobs[process.argv[2]]().catch(e=>{console.error(e);process.exitCode=1})
