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
 scrollIntoView(){} get childElementCount(){return this.children.length} get lastChild(){return this.children.at(-1)}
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
const textIn=(node,s)=>[node,...node.descendant()].some(n=>n.textContent.includes(s));
{
 const f=fixture(['features','selectedCount','reset','results','allMethods'],'/shoulder-navigator.html','?sign=collection');
 await import(root+'shoulder-navigator.js?stage910dom');
 const scopes=f.body.querySelector('.msk-scopes');assert.equal(scopes.children.length,10);
 assert.ok(f.get('results').querySelector('.navigator-urgent'));
 const ac=scopes.children.find(b=>b.textContent==='Акромиально-ключичный сустав');ac.onclick();assert.ok(f.get('results').querySelector('.navigator-urgent'));
 const pin=f.get('results').querySelectorAll('button').find(n=>n.textContent==='К сравнению'&&!n.disabled);assert(pin);pin.onclick();const viewer=f.body.querySelector('.ncv-column');assert(viewer);
 const control=f.get('features').querySelectorAll('select').find(n=>n.attrs['aria-label']==='Утолщение синовии / эрозии');control.value='absent';control.onchange();assert.equal(f.body.querySelector('.ncv-column'),viewer);assert.ok(f.body.querySelector('.msk-active').children.some(n=>n.textContent.startsWith('Нет: ')));
 f.get('reset').events.click();assert.ok(f.body.querySelector('.msk-active').children.length===0);assert.ok(f.body.querySelector('.ncv-column'));
 console.log('Shoulder scope, urgent existing path, active observation and stable compare passed');
}
{
 const f=fixture(['nav-location','nav-feature','nav-section','nav-method','nav-search','nav-count','nav-list','nav-more','nav-clear','nav-reset','nav-compare','compare-panel'],'/wrist-navigator.html');
 await import(root+'wrist-navigator.js?stage910dom');
 const cards=()=>f.get('nav-list').querySelectorAll('.nav-result');
 assert.equal(cards().length,12);
 const select=f.body.querySelectorAll('select').find(n=>n.attrs['aria-label']==='Дефект тыльного пучка ладьевидно-полулунной связки');assert(select);select.value='present';select.onchange();
 assert.ok(textIn(f.get('nav-list'),'Совпали все оценённые признаки'));assert.ok(textIn(f.get('nav-list'),'Есть документированные отличия'));assert.ok(textIn(f.get('nav-list'),'Недостаточно документированных сведений'));assert.ok(textIn(f.get('nav-list'),'Исходные цитаты'));
 const pin=cards()[0].querySelectorAll('button').find(b=>b.textContent==='Сравнить кадр');pin.onclick();const viewer=f.get('nav-compare').querySelector('.ncv-column');assert(viewer);
 select.value='absent';select.onchange();assert.equal(f.get('nav-compare').querySelector('.ncv-column'),viewer);assert.ok(f.body.querySelector('.msk-active').children.some(n=>n.textContent.startsWith('Нет: ')));
 f.get('nav-reset').onclick();assert.equal(cards().length,12);assert.ok(f.get('nav-compare').querySelector('.ncv-column'));
 assert.ok(!Object.hasOwn(JSON.parse(f.memory.get('wristNavigator14-v1')),'q'));
 console.log('Wrist independent per-panel result groups, positive/negative/unknown, quotations, stable compare and reset passed');
}
