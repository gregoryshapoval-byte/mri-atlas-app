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
 globalThis.document=Object.assign(new E('document'),{head,createElement:t=>new E(t),createElementNS:(_ns,t)=>new E(t),getElementById:get,querySelector:()=>null,querySelectorAll:()=>[]});
 globalThis.Option=class extends E{constructor(text,value){super('option');this.textContent=text;this.value=value}};
 globalThis.location={pathname,search,href:'https://local.test'+pathname+search,hash:''};
 let url='';globalThis.history={replaceState:(_a,_b,u)=>{url=String(u)}};
 const memory=new Map();globalThis.sessionStorage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};
 globalThis.window={scrollY:0,addEventListener(){},scrollTo(){}};globalThis.requestAnimationFrame=fn=>fn();
 return {get,body,memory,lastURL:()=>url};
}
const ids='region-picker region-title region-summary region-search region-empty regions selection result-panel selected-title normal patterns features feature-grid clear-features feature-coverage material-search material-filter jump-results result-title count empty-results results ranked-results clear reset compare-dialog compare-zoom compare-tray compare-count compare-open compare-selected compare-clear compare-close compare-zoom-close compare-sequence compare-plane compare-series-status compare-images compare-differences compare-profiles compare-schemes compare-scheme-grid compare-zoom-image'.split(' ');
const f=fixture(ids,'/brain-nav-anatomy.html');f.get('material-search').parent.classList.add('material-controls');
document.querySelectorAll=()=>f.body.descendant().filter(n=>n.dataset.compareKey);
await import(root+'brain-nav-anatomy.js?stage6dom');
const regionButtons=f.get('regions').querySelectorAll('button');assert.equal(regionButtons.length,20);
f.get('region-search').value='валик';f.get('region-search').oninput();assert.equal(regionButtons.filter(b=>!b.hidden).length,1);assert.equal(regionButtons.find(b=>!b.hidden).dataset.region,'callosal');
f.get('region-search').value='';f.get('region-search').oninput();
regionButtons.find(b=>b.dataset.region==='white').onclick();
assert.ok(!f.get('selection').hidden);assert.equal(f.get('results').querySelectorAll('.evidence-row').length,12);
const more=f.get('results').querySelectorAll('button').find(b=>b.textContent.startsWith('Ещё'));assert(more);more.onclick();assert.ok(f.get('results').querySelectorAll('.evidence-row').length>12);
const select=f.get('feature-grid').querySelectorAll('select').find(x=>x.id==='feature-enhancement');select.value='present';select.onchange();
assert.ok(!f.get('ranked-results').hidden);assert.ok(f.lastURL().includes('features=enhancement%3Apresent'));
const chips=f.body.querySelector('.active-features');assert.equal(chips.children.length,1);chips.children[0].onclick();assert.equal(chips.children.length,0);
assert.equal(f.get('results').querySelectorAll('.evidence-row').length,12);
const comparePin=f.get('results').querySelectorAll('button').find(n=>n.dataset.compareKey);assert(comparePin);comparePin.onclick();assert.ok(f.get('compare-count').textContent.includes('1 / 3'));assert.ok(f.get('normal').querySelector('a').href.includes('navCompare='));
f.get('reset').onclick();assert.ok(f.get('selection').hidden);assert.ok(f.get('result-panel').hidden);
console.log('Stage 6 DOM: 20 locations, aliases, 12-card pages, feature chips, compare selection and direct anatomy return passed');
