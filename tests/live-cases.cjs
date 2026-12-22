// CHROME=/path/to/chromium node tests/live-cases.cjs after prepare_runtime.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const root=path.resolve('build/runtime-assets'),base='http://atlas.test/'
const pages={
 'wrist-mass-atlas':'#topic','wrist-tendon-atlas':'#topic','wrist-nerve-atlas':'#topic',
 'wrist-cartilage-atlas':'#topic','wrist-bone-atlas':'#topic','wrist-arthritis-atlas':'#topic',
 'wrist-druj':'#topic','wrist-interosseous':'#topic','wrist-instability':'#topic',
 'female-post-treatment':'[aria-label="Клинический пример"]','pelvic-prolapse':'[aria-label="Клинический пример"]',
 fibroids:'#myomaCase','mullerian-anomalies':'[aria-label="Клинический случай"]',
 'elbow-clinical':'#elbow-case','wrist-clinical':'#wrist-case',
 'breast-mri':'#choices button[data-case]','female-pelvis-clinical':'button[data-cyst]',
 'orads-mri':'#ovCaseSelect',
 ...Object.fromEntries([
  'brain-infections','stroke','small-vessel','vascular-malformations','demyelination','brain-trauma',
  'epilepsy','atrophy','diffuse-gliomas','brain-metastases','sellar','cns-lymphoma','csf-disorders','meningioma'
 ].map(name=>[name,'#condition306'])),
}
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--disable-webgl','--no-sandbox']})
 const errors=[],queue=Object.entries(pages)
 try{
 async function worker(){
  const p=await b.newPage({viewport:{width:360,height:800},isMobile:true,hasTouch:true})
  p.on('pageerror',e=>errors.push([p.url(),e.message]))
  await p.route('**/*',r=>{
   const u=new URL(r.request().url()),f=path.resolve(root,u.pathname.slice(1))
   return u.origin+'/'===base&&f.startsWith(root+'/')&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()
  })
  while(queue.length){
   const [page,selector]=queue.shift()
   await p.goto(base+page+'.html'+(page==='orads-mri'?'?ovcase=endo#real':''))
   await p.waitForTimeout(600)
   const result=await p.evaluate(async ({page,selector})=>{
    const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],pause=ms=>new Promise(r=>setTimeout(r,ms))
    const {showPageExample}=await import('./report-forms18.js')
    let tested=0,unavailable=[],bad=[],seen=[]
    const change=(s,val)=>{s.value=val;s.dispatchEvent(new Event('change',{bubbles:true}))}
    const open=async key=>{
     await pause(58)
     const action=$('#formLink18')||document.body
     showPageExample(page,action)
     const dlg=$('dialog.f18[open]')
     const pair=dlg?.querySelector('.casePair421')
     const host=all('[data-viewer221]').find(e=>!e.closest('[hidden]'))
     const native=host?.viewerReport221
     const brain=$('.brainBrief')?.currentStudy425?.()
     const category=$('#birads:not([hidden])')
     if(brain&&$('#case306')?.value&&brain.id!==$('#case306').value)bad.push([key,'brain id',brain.id,$('#case306').value])
     const scheme=$('#case306')?.disabled
     if(scheme&&pair?.dataset.example!=='scheme425-'+page+'/'+key)bad.push([key,'wrong scheme'])
     if(!scheme&&!brain&&!category&&native?.id!==key&&!(page==='wrist-clinical'&&native?.sample?.byPhoto))bad.push([key,'viewer id',native?.id])
     const title=pair?.querySelector('b')?.textContent
     const desc=pair?.querySelector('[data-section=description] p')?.textContent
     const end=pair?.querySelector('[data-section=conclusion] p')?.textContent
     if(!dlg)bad.push([key,'no dialog'])
     else if(!pair){
      if(!native?.normal||!dlg.innerText.includes('нормальная анатомия'))bad.push([key,'unexpected blank'])
      unavailable.push([key,'normal'])
     }
     else if(!desc||!end||/_{2}|…|\[ |\.\.\./.test(desc+end))bad.push([key,'incomplete'])
     else if(!category&&!brain&&native?.sample?.conclusion&&(native.sample.conclusion!==end||native.sample.description!==desc))bad.push([key,'different text'])
     else if(native?.sample?.title&&title!==native.sample.title&&!$('#categoryBadge')?.closest('#birads:not([hidden])')&&!$('.brainBrief'))bad.push([key,native.sample.title,title])
     else if($('#birads:not([hidden])')&&!title.startsWith('BI-RADS '+key+' ·'))bad.push([key,title])
     else if($('.brainBrief')&&$('.brainBrief').currentStudy425?.().sample?.title!==title)bad.push([key,'brain',title])
     else {tested++;seen.push([key,title])}
     if(dlg){dlg.close();dlg.remove()}
    }
    const group=$('#elbow-group,#wrist-group')
    if(!$(selector))return {bad:[['selector',selector]]}
    for(const g of group?[...group.options].map(n=>n.value):[null]){
     if(group){change(group,g);await pause(50)}
     const control=$(selector)
     if(control.options){
      const ids=[...control.options].map(o=>o.value).filter(x=>x!=='all')
      for(const id of [...ids,ids[0]]){change($(selector),id);await open(id)}
     }else{
      for(const n of all(selector)){n.click();await open(n.dataset.case||n.dataset.cyst||n.textContent.slice(0,30))}
     }
    }
    if(page==='breast-mri'){
     $('#tab-birads').click()
     for(const btn of all('button[data-category]')){btn.click();await open(btn.dataset.category)}
    }
    return {tested,unavailable,bad,unique:new Set(seen.map(z=>z[1])).size}
   },{page,selector}).catch(e=>({bad:[e.message.slice(0,120)]}))
   console.log(JSON.stringify({page,...result}))
   if(result.bad.length||!result.tested||result.unavailable.some(([id])=>!['normal','normal-atlas','plane','hysterectomy','recess'].includes(id)))errors.push(page)
  }
 }
 await Promise.all([worker(),worker(),worker()])
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
