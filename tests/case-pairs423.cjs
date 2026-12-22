// Run from repository root after prepare_runtime.py. Set CHROME to Chromium.
const {chromium}=require('playwright')
const fs=require('node:fs'),assert=require('node:assert/strict')
const routes=fs.readFileSync('review/baseline423/routes.tsv','utf8').trim().split('\n').slice(1).map(l=>l.split('\t'))
const expected={
 'liver-lesions.html?case252=giant&tab252=cases':'liver-mri/hemangioma-giant.jpg',
 'liver-lesions.html?case252=sclerosed&tab252=cases':'liver-mri/hemangioma-follow-up.jpg',
 'male-urethra.html#stricture':'urinary-stage9/stricture-b.jpg',
 'male-urethra.html#anastomosis':'urinary-stage9/vua-a.jpg',
 'male-urethra.html#fistula-abscess':'urinary-stage9/abscess-b.jpg'
}
function identity(url){
 const u=new URL(url,'http://atlas.test/'),q=u.searchParams
 for(const [name,zone] of Object.entries({case323:'cruciate',case324:'collateral',case325:'subchondral',case326:'cartilage'}))
  if(q.has(name))return 'image-'+zone+'-'+q.get(name)+'-0'
 if(u.hash.startsWith('#case='))return 'image-'+u.hash.slice(6)+'-0'
 if(q.has('zabramski'))return ({I:'ccm1-peduncle',II:'series-ccm2',III:'ccm3-chronic',IV:'series-ccm4'})[q.get('zabramski')]
 for(const k of ['variant','case252','case306','ucase281','caseAdeno','caseMyoma','ccdiff','ecdiff','anomaly','endocase','ovcase','case270','case','postCase','labrum267','presacralCase','followup'])
  if(q.has(k))return q.get(k)
 return u.hash==='#followup'?'drainage':u.hash.slice(1)
}
async function check(p,base,row,baseline){
 const [area,title,url,type,need,mechanism,prior,asset]=row
 const id=identity(url),src=expected[url]||asset
 await p.goto('about:blank')
 await p.goto(base+url)
 if(url.startsWith('perianal-mri.'))await p.waitForSelector(baseline?'#fistulaLesson':'#fistulaLesson[data-viewer221]')
 const result=await p.evaluate(async ({id,src,prior,type})=>{
  const mod=await import('./report-forms18.js')
  const host=[...document.querySelectorAll('[data-viewer221]')].find(e=>e.dataset.viewer221===id)
  const sample=host?.viewerReport221?.sample
  const image=[...document.images].find(e=>e.getAttribute('src')===src&&e.getClientRects().length)
  if(image&&!image.complete)await Promise.race([image.decode().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,3000))])
  const found=!!image?.naturalWidth
  const page=location.pathname.slice(1,-5)
  mod.showPageExample(page,document.body)
  const dlg=document.querySelector('dialog.f18[open]')
  function read(box){
   return ['description','conclusion'].map(k=>box?.querySelector('[data-section="'+k+'"] p')?.textContent)
  }
  const [d,c]=read(dlg)
  const normal=type==='Норма'
  const exact=normal?!!host?.viewerReport221.normal&&!d&&!c&&dlg?.innerText.includes('нормальная анатомия'):
    !!sample&&sample.description===d&&sample.conclusion===c&&[d,c].every(x=>x?.trim().length>8&&!/__|…|\[|укажите|выберите/i.test(x))
  dlg?.close()
  let inline=true
  if(prior==='Предупреждение'){
   const button=[...host?.querySelectorAll('button')||[]].find(b=>b.textContent==='Описание')
   button?.click()
   const [localD,localC]=read(host)
   inline=!!button&&(normal?!localD&&host.textContent.includes('Открыта норма'):localD===d&&localC===c)
  }
  return {found,exact,inline,actual:dlg?.querySelector('.casePair421')?.dataset.example||'',ids:[...document.querySelectorAll('[data-viewer221]')].map(e=>e.dataset.viewer221).join(',')}
 },{id,src,prior,type})
 return [area,url,type,need,prior,id,src,result.actual,result.found?'Да':'Нет',result.exact?'Да':'Нет',result.inline?'Да':'Нет',result.ids]
}
async function run(base,{baseline=false,makeContext,output='build/pairs423.tsv'}={}){
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--disable-gpu','--disable-dev-shm-usage']})
 try{
 const c=makeContext?await makeContext(b):await b.newContext({viewport:{width:384,height:832}})
 const list=routes.filter(r=>r[4]==='Да'||r[6]==='Предупреждение')
 assert.equal(list.length,523)
 let next=0,rows=[]
 async function worker(){
  const p=await c.newPage()
  let errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  while(next<list.length){
   const i=next++,row=list[i];errors=[]
   const values=await check(p,base,row,baseline)
   const pass=values[9]==='Да'&&values[10]==='Да'&&(values[3]!=='Да'||values[8]==='Да')&&!errors.length
   rows[i]=[...values,pass?'OK':'Проверить',errors.join(' ')]
   if(!pass&&!baseline)console.error(rows[i].join(' | '))
   if(i%40===0||i>510)console.log(i)
  }
 }
 await Promise.all(Array.from({length:5},worker))
 const header=['Область','Адрес','Тип','В знаменателе','Исходный статус','ID','Файл','ID диалога','Растр','Совпадение','Локальная проверка для 115','Отрисованные ID','Статус','Ошибки']
 fs.writeFileSync(output,[header,...rows].map(r=>r.join('\t').trimEnd()).join('\n')+'\n')
 for(const set of [rows.filter(r=>r[3]==='Да'),rows.filter(r=>r[4]==='Предупреждение')])console.log(set.filter(r=>r[12]==='OK').length,'/',set.length)
 if(!baseline)assert(rows.every(r=>r[12]==='OK'))
 }finally{await b.close()}
}
module.exports=run
if(require.main===module)run(process.argv[2])
