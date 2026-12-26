import assert from 'node:assert/strict';
const root='../build/runtime-assets/';
class E{
 constructor(tag){this.tag=tag;this.children=[];this.events={};this.dataset={};this.attrs={};this.style={setProperty:(k,v)=>this.style[k]=v};this.className='';this.textContent='';this.value='';this.checked=false;this.hidden=false;this.classList={add:x=>{this.className+=' '+x}};}
 get parentElement(){return this.parent||null}
 append(...xs){for(const x of xs){x.parent=this;this.children.push(x)}}
 add(x){this.append(x)}
 replaceChildren(...xs){this.children=[];this.append(...xs)}
 insert(offset,node){assert(this.parent);const i=this.parent.children.indexOf(this);node.parent=this.parent;this.parent.children.splice(i+offset,0,node)}
 insertBefore(node,ref){if(ref==null)this.append(node);else{assert.equal(ref.parent,this);ref.before(node)}return node}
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
 scrollIntoView(){} get childElementCount(){return this.children.length} prepend(...xs){for(const x of xs.reverse()){x.parent=this;this.children.unshift(x)}} get options(){return this.children} get lastChild(){return this.children.at(-1)}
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
const has=(n,t)=>[n,...n.descendant()].some(x=>x.textContent.includes(t));
{
 const f=fixture(['compartment','pattern','result'],'/orbit-navigator.html','?compartment=nerve&pattern=intraneural');
 const {branches}=await import(root+'orbit-navigator.js?stage11');
 let count=0;for(const [id,,rows]of branches){f.get('compartment').value=id;f.get('compartment').events.change();for(const [pid,,description,links]of rows){f.get('pattern').value=pid;f.get('pattern').events.change();assert.ok(has(f.get('result'),description));for(const [,url]of links)assert.ok(f.get('result').querySelectorAll('a').some(a=>a.href===url));count++;}}
 f.get('compartment').value='nerve';f.get('compartment').events.change();f.get('pattern').value='intraneural';f.get('pattern').events.change();
 const buttons=()=>f.get('result').querySelectorAll('button').filter(n=>n.textContent==='К сравнению'&&!n.disabled);assert.ok(buttons().length>=2);buttons()[0].onclick();buttons()[0].onclick();assert.equal(f.body.querySelectorAll('.ncv-column').length,2);
 assert.ok(f.body.querySelectorAll('.ncv-column').some(c=>c.querySelectorAll('a').some(a=>a.href?.includes('frame='))));console.log('Orbit all',count,'branches, original routes and compare passed');
}
for(const [version,modules]of [['250',['brain-infections','epilepsy','csf-disorders']],['252',['bone-marrow','bone-lesions','sacroiliitis','liver-lesions','orads-mri']]]){
 const {guides}=await import(root+'navigator'+version+'-data.js');
 for(const page of modules){const f=fixture([], '/'+page+'.html');const h1=new E('h1');f.body.append(h1);document.querySelector=s=>s==='main'?f.body:null;
 await import(root+'navigator'+version+'.js?stage11='+page);const nav=f.body.querySelector('.diagnosticNavigator'),[pattern,clue]=nav.querySelectorAll('select');assert.ok(pattern&&clue);
 for(const p of guides[page].patterns){pattern.value=p.id;(pattern.onchange||pattern.events.change)();for(const [i,b]of p.branches.entries()){clue.value=String(i);(clue.onchange||clue.events.change)();assert.ok(has(nav,b.lead)&&has(nav,b.check)&&has(nav,b.trap));}}
 }
 console.log('Embedded '+version+' all '+modules.length+' modules passed');
}
for(const name of ['clinical254','clinical255','head-neck251','pelvic261']){
 const {modules}=await import(root+name+'-data.js');for(const [page,m]of Object.entries(modules)){
 const id=name==='head-neck251'?'neckApp':'clinicalApp',f=fixture([id],'/'+page+'.html');document.body=f.body;document.body.dataset[name==='head-neck251'?'neckModule':'clinicalModule']=page;document.documentElement=new E('html');document.createTextNode=t=>{const n=new E('text');n.textContent=t;return n;};document.getElementById=key=>f.get(key)||f.body.descendant().find(n=>n.id===key);
 await import(root+name+'.js?stage11='+page);
 const nav=document.getElementById('neck-navigator'),select=nav.querySelector('select');assert.ok(select);assert.ok(has(nav,'Выберите ведущий паттерн'));
 for(const [i,[title,focus,ids]]of m.scenarios.entries()){select.value=String(i);select.onchange();assert.ok(has(nav,title)&&has(nav,focus));for(const id of ids)assert.ok(nav.querySelectorAll('button').some(b=>b.dataset.scenarioFeature===id));}
 }
 console.log(name,'scenario modules',Object.keys(modules).length,'passed');
}
