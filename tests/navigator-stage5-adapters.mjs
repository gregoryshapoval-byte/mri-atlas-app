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
const has=(node,text)=>[node,...node.descendant()].some(n=>n.textContent.includes(text));
{
 const f=fixture(['features','selectedCount','reset','results','allMethods'],'/shoulder-navigator.html','?sign=collection');
 await import(root+'shoulder-navigator.js?stage5dom');
 let pins=()=>f.get('results').querySelectorAll('button').filter(n=>n.textContent==='К сравнению'&&!n.disabled);
 assert(pins().length);pins()[0].onclick();assert(f.body.querySelector('.ncv-column'));
 if(pins().length)pins()[0].onclick();assert(f.body.querySelectorAll('.ncv-column').length>=1);
 assert(f.body.querySelectorAll('.ncv-column').length<=3);assert(f.body.querySelector('.ncv-column').querySelector('a'));
 console.log('Shoulder pinning and comparison passed');
}
{
 const f=fixture(['nav-location','nav-feature','nav-section','nav-method','nav-search','nav-count','nav-list','nav-more','nav-clear','nav-reset','nav-compare','compare-panel'],'/wrist-navigator.html');
 await import(root+'wrist-navigator.js?stage5dom');
 for(let i=0;i<3;i++)f.get('nav-list').children[i].querySelectorAll('button').find(b=>b.textContent==='Сравнить кадр').onclick();
 assert.equal(f.get('nav-compare').querySelectorAll('.ncv-column').length,3);
 assert.ok(f.get('nav-list').children[3].querySelectorAll('button').find(b=>b.textContent==='Сравнить кадр').disabled);
 assert.ok(f.get('nav-compare').querySelectorAll('a').some(a=>a.href?.includes('fromWristNavigator=1')));
 const saved=JSON.parse(f.memory.get('wristNavigator14-v1'));assert.equal(saved.compare.length,3);
 f.get('nav-clear').onclick();assert.equal(f.get('nav-compare').querySelectorAll('.ncv-column').length,0);
 console.log('Wrist 3-slot selection, routes and reset passed');
}
{
 const {catalog}=await import(root+'brain-nav-anatomy-data.js');
 const {installComparison,availableKeys}=await import(root+'brain-nav-compare.js');
 const region=catalog.regions.find(r=>availableKeys(r).size>=3);assert(region);
 const f=fixture('compare-dialog compare-zoom compare-tray compare-count compare-open compare-selected compare-clear compare-close compare-zoom-close compare-sequence compare-plane compare-series-status compare-images compare-differences compare-profiles compare-schemes compare-scheme-grid compare-zoom-image'.split(' '),'/brain-nav-anatomy.html');
 globalThis.document.querySelectorAll=()=>[];
 const manager=installComparison({getRegion:()=>region,getFeatures:()=>({}),matchCase:()=>({details:[]}),onChange:()=>{}});
 manager.restore([...availableKeys(region)].slice(0,3).join(','));manager.refresh();f.get('compare-open').onclick();
 assert.ok(f.get('compare-dialog').open);assert.equal(f.get('compare-images').querySelectorAll('.ncv-column').length,3);assert.equal(f.get('compare-profiles').children.length,3);
 assert.ok(f.get('compare-images').querySelectorAll('a').some(a=>a.href?.includes('panel306=')));
 f.get('compare-close').onclick();assert.ok(!f.get('compare-dialog').open);f.get('compare-open').onclick();assert.equal(f.get('compare-images').querySelectorAll('.ncv-column').length,3);
 console.log('Brain viewer, selected cases, exact panel routes and existing profiles passed');
}
if(!process.argv.includes('--available-only')){
 for(const sex of ['male','female']){
  const f=fixture('query picturesOnly filters compareCount clearCompare compare resultCount results zoom zoomImage zoomCaption closeZoom selectedCount reset zoomFull zoomOriginal'.split(' '),'/'+sex+'-pelvis-navigator.html');
  await import(root+sex+'-pelvis-navigator.js?stage5dom');
  for(let i=0;i<3;i++)f.get('results').querySelectorAll('.card')[i].querySelectorAll('button').find(b=>b.textContent==='+ Сравнить').onclick();
  assert.equal(f.get('compare').querySelectorAll('.ncv-column').length,3);
  assert.ok(f.get('compare').querySelectorAll('a').length>=3);f.get('clearCompare').onclick();assert.equal(f.get('compare').querySelectorAll('.ncv-column').length,0);
 }
}else console.log('Pelvis full data unavailable: adapter tests require pinned APK.');
