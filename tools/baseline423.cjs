const fs=require('fs'),{chromium}=require('playwright'),path=require('path')
const dir='review/baseline423/',root=path.resolve('build/runtime-assets'),base='http://atlas.test/'
const read=p=>fs.readFileSync(p,'utf8').trim().split('\n').map(l=>l.split('\t'))
const g=JSON.parse(fs.readFileSync('build/inventory221/inventory.json'))
const list=read(dir+'cases.tsv').slice(1)
for(let [,a,t,u] of g.routes.filter(r=>r[0]==='Индекс · Клинический пример'))if(!list.some(r=>r[5]===u))list.push([a,t,'Новый','Серия','',u,''])
;(async()=>{
let b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']}),c=await b.newContext({viewport:{width:384,height:832}})
try{
await c.route('**/*',async r=>{
let u=new URL(r.request().url()),f=path.resolve(root,decodeURIComponent(u.pathname.slice(1)))
try{if(u.origin!==base.slice(0,-1)||!f.startsWith(root+'/')||!fs.existsSync(f))return await r.abort()
await r.fulfill({path:f})}catch{}
})
let seq=0,all=[]
const focused=process.env.FOCUSED
if(focused)list.splice(0,list.length,...list.filter(r=>!['Норма','Есть два поля'].includes(r[2])||r[4]==='Не подтверждён'))
async function worker(search){
let p=await c.newPage(),errors=[]
p.on('pageerror',e=>errors.push(e.message))
if(search){
await p.goto(base+'index.html')
await p.evaluate(async()=>await (await import('./search252.js')).loadFullSearch())
for(let [n,rows] of [['free',read(dir+'free.tsv').slice(1).map(([a,q,,,u])=>[a,q,u])],['short',read('tests/console18-queries.tsv')],['profiles',['standard22-scenarios','standard221-reports','standard221-viewers'].flatMap(x=>read('tests/'+x+'.tsv'))]]){
if(process.env.FREE_ONLY&&n!=="free")continue
let out=[]
for(let [a,q,u,id] of rows){
await p.locator('#areaSearch').fill(q)
let hits=await p.locator('.searchCard252 a').evaluateAll(ns=>ns.map(n=>n.getAttribute('href')))
let rank=hits.findIndex(h=>{let v=new URL(h,base)
if(!u.includes('from=')&&v.searchParams.get('from')==='bones')v.searchParams.delete('from')
return v.href===new URL(u,base).href})+1
out.push([a,q,u,id||'',rank,...hits.slice(0,3)])
}
fs.writeFileSync(dir+n+'-results.tsv',out.map(r=>r.join('\t')).join('\n')+'\n')
}return}
while(seq<list.length){
let i=seq++,row=list[i],url=row[5];errors=[]
try{
await p.goto(base+url,{waitUntil:'domcontentloaded',timeout:15000})
await p.waitForTimeout(120)
let info=await p.evaluate(async probe=>{
if(probe){
 const mod=await import('./report-forms18.js')
 mod.showPageExample(location.pathname.slice(1,-5),document.body)
}
let visible=e=>!!e.getClientRects().length,imgs=[...document.images].filter(visible)

let pairs=[...document.querySelectorAll('[data-section=description]')].filter(e=>e.innerText.trim().length>10&&e.parentNode.querySelector('[data-section=conclusion]')?.textContent.trim().length>10)
return [document.title,imgs.length,imgs.filter(e=>e.naturalWidth).length,imgs.slice(0,3).map(e=>e.getAttribute('src')?.slice(0,100)).join(' '),pairs.length,pairs.filter(visible).length,document.body.innerText.trim().length,document.querySelector('dialog.f18[open]')?.innerText.slice(0,125)||'—',[...document.querySelectorAll('[data-viewer221]')].map(e=>e.dataset.viewer221).join(' '),[...document.querySelectorAll('.casePair421')].map(e=>e.dataset.example).slice(0,5).join(' '),location.hash?!!document.getElementById(decodeURIComponent(location.hash.slice(1))):null]
},!!focused)
all[i]=[...row,...(focused?info:[...info.slice(0,7),info.at(-1)]),errors.join('|')]
}catch(e){all[i]=[...row,'',0,0,'',0,0,0,...(focused?[false,'','']:[]),null,e.message]}
if(i%50===0)console.log(i)
}}
if(process.env.SEARCH_ONLY)return await worker(true)
await Promise.all([process.env.DOM_ONLY?null:worker(true),...Array.from({length:4},()=>worker(false))])
fs.writeFileSync(focused?'build/focus423.json':'build/dom423.json',JSON.stringify(all))
}finally{await b.close()}
})()
