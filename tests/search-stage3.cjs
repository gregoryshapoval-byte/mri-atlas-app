// Run from the repository root after tools/prepare_runtime.py. No external network.
const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright')
const assert=require('node:assert/strict')
const read=name=>fs.readFileSync(name+'.tsv','utf8').trim().split('\n').map(l=>l.split('\t'))
const sets={
 free:read('review/baseline423/free').slice(1).map(([a,q,,,u])=>[a,q,u]),
 independent:read('tests/search-free95'),
 validation:read('tests/search-validation95'),
 profiles:['standard22-scenarios','standard221-reports','standard221-viewers'].flatMap(x=>read('tests/'+x)),
 short:read('tests/console18-queries')
}
for(const set of [sets.independent,sets.validation]){
 assert.equal(new Set(set.map(r=>r[1])).size,95)
 for(const area of new Set(sets.profiles.map(r=>r[0])))assert.equal(set.filter(r=>r[0]===area).length,5)
}
const base='http://atlas.test/',root=path.resolve(process.env.ASSETS??'build/runtime-assets')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']})
 try{
 const p=await b.newPage({viewport:{width:384,height:832}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',r=>{
  const u=new URL(r.request().url()),f=path.resolve(root,decodeURIComponent(u.pathname.slice(1)))
  return u.origin===base.slice(0,-1)&&f.startsWith(root+'/')&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()
 })
 await p.goto(base+'index.html')
 await p.evaluate(async()=>await (await import('./search252.js')).loadFullSearch())
 const out=['set\tarea\tquery\ttarget\trank\tfirst\tsecond\tthird']
 for(const [name,rows] of Object.entries(sets)){
  if(process.env.REGIONS||process.env.SET&&name!==process.env.SET)continue
  let exact=0,first=0,related=0,empty=0
  for(const [a,q,u] of rows){
   await p.locator('#areaSearch').fill(q)
   const hits=await p.locator('.searchCard252 a').evaluateAll(ns=>ns.map(n=>n.getAttribute('href')))
   const rank=hits.findIndex(h=>{
    const v=new URL(h,base)
    if(!u.includes('from=')&&v.searchParams.get('from')==='bones')v.searchParams.delete('from')
    return v.href===new URL(u,base).href
   })+1
   if(!hits.length)empty++
   if(rank===1)first++
   if(rank&&rank<=3)exact++
   else if(hits.slice(0,3).some(h=>new URL(h,base).pathname===new URL(u,base).pathname))related++
   out.push([name,a,q,u,rank,...[0,1,2].map(i=>hits[i]||'-')].join('\t'))
  }
  console.log(name,{count:rows.length,first,exact,related,empty})
  if(!process.env.MEASURE&&exact<({free:19,independent:86,validation:86,profiles:173,short:496})[name])process.exitCode=1
 }
 if(!process.env.MEASURE&&!process.env.SET){
  for(const query of [
   'нет кольцевого усиления при рестрикции','без диастаза ахиллова сухожилия',
   'волокна ПКС интактны','рестрикция в среднем ухе не выявлена после операции',
   'не исключается разрыв заднего корня медиального мениска','очаг в печени без вымывания',
   'экструзия медиального мениска и разрыв заднего корня отсутствуют',
   'кольцевидное накопление контраста в печени с ограничением диффузии',
   'узел в ВСП?','NME сегментарное clumped и clustered ring','простата ПЗ и ТЗ низкий Т2 с рестрикцией'
  ]){
   await p.locator('#areaSearch').fill(query)
   assert.equal(await p.locator('.searchCard252 a').count(),0,query)
   assert.match(await p.locator('.searchEmpty252').innerText(),/отрицание|Уточните/,query)
  }
  await p.locator('#areaSearch').fill('субхондральная линия на фоне отёка костного мозга')
  for(const [name,target] of [['Коленный сустав','knee-sif.html'],['Кости и костный мозг','bone-marrow.html']]){
   await p.selectOption('#searchArea252',{label:name},{timeout:2000})
   const links=await p.locator('.searchCard252 a').evaluateAll(ns=>ns.map(n=>n.getAttribute('href')))
   assert(links.length&&links.every(url=>url.startsWith(target)),name+' '+links)
  }
  const ids=[...new Set(sets.profiles.map(r=>r[0]))]
  const failures=[]
  for(const [i,[name,q,u]] of sets.free.entries()){
   const id=ids[i]
   await p.goto(base+'region.html?area='+id)
   await p.locator('#moduleSearch').fill(q)
   const links=await p.locator(id==='bones'?'#cards a':'.areaMatches a').evaluateAll(ns=>ns.slice(0,3).map(n=>n.href))
   if(!links.some(h=>{
    const v=new URL(h)
    if(v.searchParams.get('from')===id)v.searchParams.delete('from')
    if(id===v.searchParams.get('pelvisOrigin')+'-pelvis')v.searchParams.delete('pelvisOrigin')
    return v.href===new URL(u,base).href
   }))failures.push([id,name,links])
  }
  assert.deepEqual(failures,[])
  console.log('11 exclusions, 2 area filters, 19 local searches passed')
 }
 assert.deepEqual(errors,[])
 if(process.env.RESULTS)fs.writeFileSync(process.env.RESULTS,out.join('\n')+'\n')
 }finally{await b.close()}
})()
