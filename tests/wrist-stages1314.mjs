import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';
import {entries,locations,features} from '../runtime-overrides/380/wrist-navigator-index.js';
import {wristLandmarks} from '../runtime-overrides/380/wrist-landmarks.js';
const root=path.resolve('runtime-overrides/380'),read=n=>fs.readFileSync(path.join(root,n),'utf8');
const mass=vm.runInNewContext(read('wrist-mass-atlas-data.js')+';WRIST_MASS_ATLAS');
const routes=JSON.parse(fs.readFileSync('release-inputs/search-routes.json')).additions;
assert.equal(mass.topics.length,13);assert.equal(new Set(mass.topics.map(t=>t.id)).size,13);
for(const t of mass.topics){assert(t.sign&&t.pitfall&&t.limit&&t.report&&t.scope);assert(t.frames.some(i=>mass.imgs[i].normal));assert.equal(routes.filter(r=>r.url==='wrist-mass-atlas.html#'+t.id).length,1);for(const k of t.frames){const f=mass.imgs[k];if(f.normal)assert(wristLandmarks[f.landmark]);}}
for(const id of ['tgct','lipoma','nerve-sheath','vascular','post-tfcc','post-sl'])assert(mass.topics.find(t=>t.id===id).scope.includes('пока нет'));
class Node{constructor(tag=''){this.tagName=tag;this.attrs={};this.children=[];this.value='';this.textContent='';this.hidden=false;this.disabled=false}
 add(o){this.children.push(o)}append(...o){this.children.push(...o)}replaceChildren(...o){this.children=o;this.parent=null}replaceWith(n){this.replacement=n}setAttribute(k,v){this.attrs[k]=String(v)}}
const Option=class{constructor(label,value){this.label=label;this.value=value}};
const nodesFor=html=>new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Node()]));
const nodes=nodesFor(read('wrist-mass-atlas.html')),$=id=>nodes.get(id),location={hash:''};const history={replaceState(a,b,h){location.hash=h}};let onRoute;
vm.runInNewContext(read('wrist-mass-atlas.js').replace(/^import.*\n/,''),{WRIST_MASS_ATLAS:mass,wristLandmarks,document:{getElementById:$,body:{dataset:{jointPage:'mass'}}},location,history,window:{addEventListener:(e,f)=>{onRoute=f}},Option,URLSearchParams});
let positions=0;
for(const t of mass.topics){location.hash='#'+t.id;onRoute();assert.equal($('title').textContent,t.title);assert($('scheme').innerHTML&&$('legend').textContent);for(let i=0;i<t.frames.length;i++){positions++;const f=mass.imgs[t.frames[i]];assert.equal($('viewer').attrs.viewBox,f.crop.join(' '));assert.equal($('image').attrs.href,f.src);const u=new URL($('normal').href,'https://example.test');assert.equal(u.searchParams.get('massTopic'),t.id);assert.equal(u.searchParams.get('massFrame'),String(i));if(!$('full').disabled){$('full').onclick();assert.equal($('viewer').attrs.viewBox,[0,0,f.w,f.h].join(' '));$('full').onclick()}if(i<t.frames.length-1)$('next').onclick()}}
assert.equal(entries.length,158);assert.equal(new Set(entries.map(t=>t.id)).size,entries.length);
let frameCount=0;for(const t of entries){assert(t.frames.length&&t.scope&&t.sign);for(const f of t.frames){frameCount++;const [x,y,w,h]=f.crop;assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=f.w&&y+h<=f.h);assert(fs.existsSync(path.join('build/runtime-assets',f.src)),f.src);assert(f.method&&f.caption&&f.route);assert(f.route.includes('#'+t.topic));assert(['normal','mri','mra','other'].includes(f.kind));}}
const navNodes=nodesFor(read('wrist-navigator.html')),g=id=>navNodes.get(id),storage=new Map();
const navLoc={href:'https://example.test/wrist-navigator.html',hash:''};
const doc={getElementById:g,createElement:tag=>new Node(tag),createElementNS:(ns,tag)=>new Node(tag)};
const all=(n,tag)=>[...(n.tagName===tag?[n]:[]),...n.children.flatMap(c=>all(c,tag))];
function boot(){vm.runInNewContext(read('wrist-navigator.js').replace(/^import.*\n/,''),{entries,locations,features,document:doc,location:navLoc,Option,URL,window:{addEventListener(){}},sessionStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}})}
boot();assert(g('nav-count').textContent.includes('158'));assert.equal(g('nav-list').children.length,20);g('nav-more').onclick();assert.equal(g('nav-list').children.length,40);
g('nav-search').value='ганглий';g('nav-search').oninput();assert(g('nav-list').children.length>0&&g('nav-list').children.length<20);
g('nav-location').value='Локтевая сторона';g('nav-location').onchange();assert(g('nav-list').children.length>0);
g('nav-feature').value='Узел / образование';g('nav-feature').onchange();assert(g('nav-list').children.length>0);
g('nav-reset').onclick();assert.equal(g('nav-list').children.length,20);
const pin=i=>all(g('nav-list').children[i],'button').find(b=>b.textContent==='Сравнить кадр');for(let i=0;i<3;i++)pin(i).onclick();assert.equal(g('nav-compare').children.length,3);assert(pin(3).disabled);const selection=JSON.parse(storage.get('wristNavigator14-v1')).compare;assert.equal(selection.length,3);
g('nav-method').value='1.5';g('nav-method').onchange();assert(g('nav-list').children.length>0);for(const card of g('nav-list').children)assert(all(card,'p').some(x=>/1[,.]5\s*Т/.test(x.textContent)));
assert.equal(g('nav-compare').children.length,3);g('nav-clear').onclick();assert(g('compare-panel').hidden);
console.log('PASS mass:',mass.topics.length,'topics /',positions,'positions; navigator:',entries.length,'cards /',frameCount,'positions; combined filters, load more, compare limit, field and persistence.');
