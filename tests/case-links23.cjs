// Run from the repository root with CHROME pointing to Chromium and prepared runtime assets.
const {chromium}=require('playwright')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const read=file=>fs.readFileSync(file,'utf8').trimEnd().split('\n').slice(1).map(l=>l.split('\t'))
const covered=new Set(read('review/baseline423/routes.tsv').filter(r=>r[4]==='Да').map(r=>r[0]))
const rows=read('review/baseline423/registry.tsv').filter(r=>!covered.has(r[1]))
const root=path.resolve('build/runtime-assets'),base='http://atlas.test/'
async function run(){
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--disable-gpu','--no-sandbox']})
 const errors=[],results=[]
 try{
  const c=await b.newContext({viewport:{width:384,height:832}})
  await c.route('**/*',async r=>{
   const u=new URL(r.request().url()),f=path.resolve(root,decodeURIComponent(u.pathname.slice(1)))
   if(u.origin+'/'!==base||!f.startsWith(root+path.sep)||!fs.existsSync(f))return r.abort()
   await r.fulfill({path:f}).catch(()=>{})
  })
  c.on('page',p=>p.on('pageerror',e=>errors.push([p.url(),e.message])))
  const region=rows.filter(r=>r[2]==='Регион')
  const host=await c.newPage()
  await host.goto(base+'index.html')
  // Render the regional component directly, exercising the real frame/part selector
  // and the change to report mode without routing through another clinical page.
  results.push(...await host.evaluate(async rows=>{
   const {mountWork,linkedReport}=await import('./console-work.js')
   const {media}=await import('./console-media.js')
   const slot=document.createElement('main');document.body.append(slot)
   const output=[]
   for(const [no,area,source,url,key,title,file,num,id,d,end] of rows){
    const j=+num-1
    const frames=media[key].frames
    const i=frames.findIndex(f=>f.file===file&&linkedReport(f,j)?.id===id)
    const [region,...parts]=key.split('/')
    slot.replaceChildren()
    const select=mountWork(slot,region,{key:parts.join('/')},'photos')
    const view=slot.querySelector('[data-frame]')
    view.chooseFrame(i,j)
    const pic=view.querySelector('img')
    await pic.decode()
    const image=pic.getAttribute('src')===file&&+view.dataset.part===j&&+view.dataset.frame===i
    select('report')
    const box=slot.querySelector('[data-linked-file]')
    const linked=box?.dataset.linkedFile===file&&+box.dataset.linkedPanel===j&&box.querySelector('[data-example]')?.dataset.example===id
    const text=box?.textContent||''
    output.push([no,source,image,linked,text.includes(d),text.includes(end)])
   }
   return output
  },region))
  const work=rows.filter(r=>r[2]!=='Регион')
  let n=0
  async function worker(){
   const p=await c.newPage()
   while(n<work.length){
    const r=work[n++]
    await p.goto('about:blank')
    // Historic registry keeps the figure URL and the one-based panel in separate columns.
    const dest=new URL(r[3],base)
    if(r[2]==='Детальный разбор'&&+r[7]>1)dest.searchParams.set('panel421',r[7])
    await p.goto(dest.href)
    await p.waitForTimeout(150)
    results.push(await p.evaluate(async r=>{
     const [no,area,source,url,key,title,file,num,id,desc,end,type]=r
     const root=document.getElementById('case275-'+key)||document.querySelector('main')||document.body
     let report=root,linked=true
     if(source==='Стопа'){
      document.querySelector('#report274').click()
      report=document.querySelector('dialog.f18[open]')
      // The ankle dialog ID is the form family. The live card identifies the case.
      const card=document.getElementById('case274-'+key),live=card?.viewerReport221
      linked=!!live&&live.id===key&&live.normal===(type==='Норма')&&
       report.querySelector('[data-example]')?.dataset.example===live.sample.id&&
       (!location.hash||document.getElementById(location.hash.slice(1))?.hidden===false)
     }else if(source==='Детальный разбор'){
      document.querySelector('#report').open=true
      for(let i=0;i<30&&!document.querySelector('#draft [data-linked-file]');i++)await new Promise(r=>setTimeout(r,25))
      report=document.querySelector('#draft')
      linked=report.querySelector('[data-linked-file]')?.dataset.linkedFile===file&&report.querySelector('[data-example]')?.dataset.example===id
     }else if(url.startsWith('hip-soft.')){
      document.querySelector('#case').click()
      document.querySelector('#rep').click()
      report=document.querySelector('#report')
     }else if(url.startsWith('hip-findings.')){
      document.querySelector('#pat').click()
      report=document.querySelector('#rep')
     }else{
      report=root.querySelector('[data-example]')
      linked=report?.dataset.example==='hip22-'+id
     }
     const frame=type==='Схема'?document.getElementById('case274-'+key):root
     const img=[...frame.querySelectorAll('img,svg image')].find(n=>{
      if(!n.getClientRects().length)return false
      if(type==='Схема')return n.closest('.a274-frame')&&n.getAttribute('src')?.endsWith('.svg')
      return file&&[n.getAttribute('src'),n.getAttribute('href')].includes(file)
     })
     if(img?.decode)await img.decode()
     const image=!!img&&!!(img.naturalWidth||img.href)
     const norm=s=>s.replace(/\s+/g,' ').trim()
     const text=norm(report?.textContent||'')
     const conclusion=type==='Норма'?text.includes('Заключение по патологии не формируется'):text.includes(norm(end))
     return [no,source,image,linked,text.includes(norm(desc)),conclusion]
    },r))
   }
  }
  await Promise.all(Array.from({length:4},worker))
  results.sort((a,b)=>a[0]-b[0])
  fs.writeFileSync('build/case-links23.tsv',results.map(r=>r.join('\t')).join('\n')+'\n')
  const failed=results.filter(r=>!r.slice(2).every(Boolean))
  console.log({tested:results.length,failed:failed.length,errors:errors.length},failed.slice(0,5))
  assert.equal(new Set(rows.map(r=>r[1])).size,11)
  assert.equal(results.length,411)
  assert.deepEqual(results.map(r=>r[0]),rows.map(r=>r[0]))
  assert.deepEqual(errors,[])
  assert.equal(failed.length,0)
 }finally{await b.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
