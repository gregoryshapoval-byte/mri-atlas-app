import assert from 'node:assert/strict';
const root='../build/runtime-assets/';
class E{
 constructor(tag){this.tag=tag;this.children=[];this.events={};this.dataset={};this.attrs={};this.style={setProperty:(k,v)=>this.style[k]=v};this.className='';this.textContent='';this.value='';this.checked=false;this.hidden=false;this.classList={add:x=>{this.className+=' '+x}};}
 get parentElement(){return this.parent||null}
 append(...xs){for(const x of xs){const node=typeof x==='string'?Object.assign(new E('#text'),{textContent:x}):x;node.parent=this;this.children.push(node)}}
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
for(const sex of ['male','female']){
 const ids='query picturesOnly filters compareCount clearCompare compare resultCount results zoom zoomImage zoomCaption closeZoom selectedCount reset zoomFull zoomOriginal'.split(' ');
 const f=fixture(ids,'/'+sex+'-pelvis-navigator.html');await import(root+sex+'-pelvis-navigator.js?stage78dom');
 const cards=()=>f.get('results').querySelectorAll('.card');
 const preset=f.body.querySelector('.pconsole-presets');assert.equal(preset.querySelectorAll('button').length,12);
 const initial=cards().length;assert.ok(initial<=12);const more=f.get('results').querySelectorAll('button').find(b=>b.textContent.startsWith('Ещё'));if(more){more.onclick();assert.ok(cards().length>initial);}
 const first=preset.querySelectorAll('button').find(b=>!b.disabled);assert(first);first.onclick();assert.ok(cards().length>0);
 const criteria=f.body.querySelector('.pconsole-active');assert.ok(criteria.children.length>0);
 const feature=f.get('filters').querySelectorAll('select')[0];feature.value='absent';feature.onchange();assert.ok(criteria.children.some(b=>b.textContent.startsWith('Нет: ')));
 criteria.children.find(b=>b.textContent.startsWith('Нет: ')).onclick();assert.ok(!criteria.children.some(b=>b.textContent.startsWith('Нет: ')));
 const card=cards().find(c=>c.querySelector('.thumb')&&!c.querySelector('.thumb').disabled);if(card){card.querySelector('.thumb').onclick();assert.ok(f.get('zoom').open);assert.ok(f.get('zoomOriginal').href);f.get('zoomFull').onclick();assert.equal(f.get('zoomFull').textContent,'Прицельно');f.get('closeZoom').onclick();}
 const pin=cards()[0].querySelectorAll('button').find(b=>b.textContent==='+ Сравнить');pin.onclick();assert.equal(f.get('compare').querySelectorAll('.ncv-column').length,1);
 const viewer=f.get('compare').querySelector('.ncv-column');f.get('query').value='неизвестный запрос';f.get('query').oninput();assert.equal(f.get('compare').querySelector('.ncv-column'),viewer);
 const stored=JSON.parse(f.memory.get(sex==='male'?'male-pelvis-navigator11':'female-pelvis-navigator14'));assert.ok(!Object.hasOwn(stored,'query'));
 f.get('reset').onclick();assert.ok(cards().length<=12);assert.equal(f.get('compare').querySelectorAll('.ncv-column').length,1);
 f.get('clearCompare').onclick();assert.equal(f.get('compare').querySelectorAll('.ncv-column').length,0);
 console.log(sex,'presets, pagination, active negative chip, full original, stable comparison, privacy and reset passed');
}
