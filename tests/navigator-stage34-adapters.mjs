import assert from 'node:assert/strict';
const root='../build/runtime-assets/';
class E{
 constructor(tag){this.tag=tag;this.children=[];this.events={};this.dataset={};this.attrs={};this.style={setProperty:(k,v)=>this.style[k]=v};this.className='';this.textContent='';this.value='';this.checked=false;this.hidden=false;this.classList={add:x=>{this.className+=' '+x}};}
 get parentElement(){return this.parent||null}
 append(...xs){for(const x of xs){x.parent=this;this.children.push(x)}}
 add(x){this.append(x)}
 replaceChildren(...xs){this.children=[];this.append(...xs)}
 insert(offset,node){assert(this.parent);const i=this.parent.children.indexOf(this);node.parent=this.parent;this.parent.children.splice(i+offset,0,node)}
 before(n){this.insert(0,n)}
 after(n){this.insert(1,n)}
 replaceWith(n){assert(this.parent);n.parent=this.parent;this.parent.children[this.parent.children.indexOf(this)]=n}
 addEventListener(k,fn){this.events[k]=fn}
 setAttribute(k,v){this.attrs[k]=String(v)}
 getAttribute(k){return this.attrs[k]}
 descendant(){return this.children.flatMap(n=>[n,...n.descendant()])}
 querySelectorAll(s){return this.descendant().filter(n=>s.startsWith('.')?n.className.split(' ').includes(s.slice(1)):n.tag===s)}
 querySelector(s){return this.querySelectorAll(s)[0]||null}
 closest(s){for(let n=this;n;n=n.parent)if(n.tag===s||s.startsWith('.')&&n.className.split(' ').includes(s.slice(1)))return n;return null}
 focus(){this.focused=true} showModal(){this.open=true} close(){this.open=false;this.events.close?.()}
 scrollIntoView(){} get options(){return this.children} get lastChild(){return this.children.at(-1)}
}
function fixture(ids,pathname,search=''){
 const map=new Map(),body=new E('main'),head=new E('head');
 for(const id of ids){const n=new E('div'),w=new E('section');w.append(n);body.append(w);map.set(id,n);}
 const get=id=>map.get(id)||null;
 globalThis.document=Object.assign(new E('document'),{head,createElement:t=>new E(t),createElementNS:(_ns,t)=>new E(t),getElementById:get,querySelector:()=>null});
 globalThis.Option=class extends E{constructor(text,value){super('option');this.textContent=text;this.value=value}};
 globalThis.location={pathname,search,href:'https://local.test'+pathname+search,hash:''};
 let url='';globalThis.history={replaceState:(_a,_b,u)=>{url=String(u)}};
 const memory=new Map();globalThis.sessionStorage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};
 globalThis.window={scrollY:0,addEventListener(){},scrollTo(){}};globalThis.requestAnimationFrame=fn=>fn();
 return {get,body,memory,lastURL:()=>url};
}
const has=(node,text)=>[node,...node.descendant()].some(n=>n.textContent.includes(text));
{
 const f=fixture(['features','selectedCount','reset','results','allMethods'],'/shoulder-navigator.html','?sign=collection');
 await import(root+'shoulder-navigator.js?stage34dom');
 assert.equal(f.get('selectedCount').textContent,'Есть: 1 · Нет: 0');
 assert.ok(f.body.querySelector('.navigator-question-panel'));assert.ok(f.get('results').querySelector('.navigator-urgent'));
 const control=f.get('features').querySelectorAll('select').find(n=>n.attrs['aria-label']==='Утолщение синовии / эрозии');
 assert(control);control.value='absent';control.onchange();assert.equal(f.get('selectedCount').textContent,'Есть: 1 · Нет: 1');
 assert.ok(has(f.get('results'),'подписанными отдельными панелями'));f.get('reset').events.click();assert.equal(f.get('selectedCount').textContent,'Есть: 0 · Нет: 0');
}
{
 const f=fixture(['nav-location','nav-feature','nav-section','nav-method','nav-search','nav-count','nav-list','nav-more','nav-clear','nav-reset','nav-compare','compare-panel'],'/wrist-navigator.html');
 await import(root+'wrist-navigator.js?stage34dom');
 assert.equal(f.get('nav-list').children.length,12);assert.ok(has(f.body,'Сначала выберите локализацию'));
 const select=f.get('nav-location');select.value='Локтевая сторона';select.onchange();
 const panel=f.body.querySelector('.navigator-question-panel'),b=panel.querySelector('button');assert(b);b.onclick();
 assert.ok(f.get('nav-feature').value);assert.ok(f.get('nav-list').children.length>0);
 assert.ok(f.get('nav-list').querySelector('.navigator-guidance'));f.get('nav-reset').onclick();assert.equal(f.get('nav-list').children.length,12);
}
{
 const f=fixture(['compartment','pattern','result'],'/orbit-navigator.html','?compartment=apex&pattern=pain');
 const {branches}=await import(root+'orbit-navigator.js?stage34dom');
 let checked=0;
 for(const [id,,rows] of branches){
  f.get('compartment').value=id;f.get('compartment').events.change();
  for(const [pid,,description,links] of rows){
   f.get('pattern').value=pid;f.get('pattern').events.change();const result=f.get('result');
   assert.ok(has(result,description));for(const [,url]of links)assert.ok(result.querySelectorAll('a').some(a=>a.href===url));
   assert.ok(f.lastURL().includes('pattern='+pid));checked++;
  }
 }
 assert.equal(checked,21);console.log('Orbital branches and routes:',checked);
}
{
 const f=fixture([], '/bone-lesions.html');
 const h1=new E('h1');f.body.append(h1);document.querySelector=s=>s==='main'?f.body:null;
 const {guides}=await import(root+'navigator252-data.js');
 await import(root+'navigator252.js?stage34dom');
 const rootNode=f.body.querySelector('.diagnosticNavigator'),selects=rootNode.querySelectorAll('select');
 assert.equal(selects.length,2);
 let checked=0;
 for(const p of guides['bone-lesions'].patterns){selects[0].value=p.id;selects[0].onchange();
  for(const [i,b] of p.branches.entries()){selects[1].value=String(i);selects[1].onchange();assert.ok(has(rootNode,b.lead)&&has(rootNode,b.check)&&has(rootNode,b.trap));checked++;}
 }
 console.log('Embedded branch guidance:',checked);
}
if(!process.argv.includes('--available-only')){
 for(const sex of ['male','female']){
  const f=fixture('query picturesOnly filters compareCount clearCompare compare resultCount results zoom zoomImage zoomCaption closeZoom selectedCount reset zoomFull zoomOriginal'.split(' '),'/'+sex+'-pelvis-navigator.html');
  await import(root+sex+'-pelvis-navigator.js?stage34dom');
  assert.ok(has(f.body,'Сначала выберите контекст или локализацию'));
  const context=f.get('filters').querySelectorAll('button').find(n=>n.dataset.filter);assert(context);context.onclick();
  const panel=f.body.querySelector('.navigator-question-panel');
  assert.ok(panel);
  const next=panel.querySelector('button');
  if(next){next.onclick();assert.ok(f.get('results').querySelector('.navigator-evidence'));}
  for(const card of f.get('results').querySelectorAll('.card'))assert.ok(card.querySelector('.navigator-guidance'));
  f.get('reset').onclick();assert.ok(has(f.body,'Сначала выберите контекст или локализацию'));
 }
}else console.log('Pelvic adapters skipped explicitly: pinned APK dependencies unavailable.');
console.log('Stage 3–4 adapter DOM smoke checks passed (not browser rendering)');

