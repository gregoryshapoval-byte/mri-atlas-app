const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'../runtime-overrides/380'),base=path.resolve(root,'../../'),read=n=>fs.readFileSync(path.join(root,n),'utf8');
const data=JSON.parse(vm.runInNewContext(read('wrist-bone-atlas-data.js')+';JSON.stringify(WRIST_BONE_ATLAS)'));
const landmarks=vm.runInNewContext(read('wrist-tendon-landmarks.js').replace('export ','')+';wristTendonLandmarks');
const all=vm.runInNewContext(read('wrist-landmarks.js').replace(/^import.*\n/,'').replace(/export /g,'')+';wristLandmarks',{wristTendonLandmarks:landmarks});
class Node{constructor(){this.attrs={};this.children=[];this.value=''}add(o){this.children.push(o);if(!this.value)this.value=o.value}replaceChildren(){this.children=[];this.value=''}setAttribute(k,v){this.attrs[k]=String(v)}}
const html=read('wrist-bone-atlas.html'),nodes=new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Node()]));
const $=id=>nodes.get(id);const location={hash:''},history={replaceState(a,b,h){location.hash=h}};let route;
const ctx=vm.createContext({WRIST_BONE_ATLAS:data,wristLandmarks:all,document:{getElementById:$},location,history,window:{addEventListener:(e,f)=>{if(e==='hashchange')route=f}},Option:class{constructor(label,value){this.label=label;this.value=value}},URLSearchParams});
vm.runInContext(read('wrist-bone-atlas.js').replace(/^import.*\n/,''),ctx);
assert.equal(data.topics.length,21);assert.equal(Object.keys(data.imgs).length,16);
assert.equal($('topic').children.length,21);
let n=0;
for(const t of data.topics){
 location.hash='#'+t.id;route();assert.equal($('title').textContent,t.title);assert.ok($('legend').textContent.length>30);assert.ok($('scheme').innerHTML.includes('<'));
 for(let i=0;i<t.frames.length;i++){
  n++;const f=data.imgs[t.frames[i]], [x,y,w,h]=f.crop;assert.ok(x>=0&&y>=0&&x+w<=f.w&&y+h<=f.h);
  assert.equal($('viewer').attrs.viewBox,f.crop.join(' '));assert.equal($('image').attrs.href,f.src);assert.equal($('count').textContent,(i+1)+' / '+t.frames.length);
  const u=new URL($('normal').href,'https://example.invalid/');assert.equal(u.searchParams.get('boneTopic'),t.id);assert.equal(u.searchParams.get('boneFrame'),String(i));
  const lm=all[u.searchParams.get('landmark')];assert.ok(lm);assert.equal(all[u.searchParams.get('landmark')].frame,lm.frame);assert.equal(u.searchParams.get('series'),lm.series);assert.equal(Number(u.searchParams.get('frame')),lm.frame);if(f.normal)assert.equal(f.landmark,u.searchParams.get('landmark'));
  if(!$('full').disabled){$('full').onclick();assert.equal($('viewer').attrs.viewBox,[0,0,f.w,f.h].join(' '));$('full').onclick();assert.equal($('viewer').attrs.viewBox,f.crop.join(' '))}
  if(i<t.frames.length-1){$('next').onclick();assert.equal(location.hash,'#'+t.id+'/'+(i+1))}
 }
 route();assert.equal($('count').textContent,t.frames.length+' / '+t.frames.length);assert.ok($('next').disabled);
}

$('group').value='Болезнь Кинбека';$('group').onchange();assert.ok($('topic').children.every(o=>data.topics.find(t=>t.id===o.value).group==='Болезнь Кинбека'));
assert.equal(n,43);
const manifest=JSON.parse(fs.readFileSync(path.join(base,'release-inputs/current.json'))),routes=JSON.parse(fs.readFileSync(path.join(base,'release-inputs/search-routes.json')));
for(const name of ['wrist-bone-atlas.html','wrist-bone-atlas.js','wrist-bone-atlas-data.js'])assert.ok(manifest.additions.includes(name));
for(const t of data.topics)assert.equal(routes.additions.filter(r=>r.url==='wrist-bone-atlas.html#'+t.id).length,1);
for(const f of ['wrist-menu.js','anatomy-regions.js','wrist-clinical-menu.js','wrist-mri.html','wrist-navigator.html','wrist-atlas-return.js'])assert.ok(read(f).includes('wrist-bone-atlas.html'));
assert.ok(read('wrist-atlas-return.js').includes("'wrist-bone-atlas.html#'+boneTopic+'/'+boneFrame"));
for(const t of data.topics){assert.ok(t.frames.some(k=>data.imgs[k].normal));assert.ok(t.scope&&t.report&&t.limit);}
for(const t of data.topics.filter(t=>t.id.startsWith('lichtman-')))assert.ok(t.frames.every(k=>data.imgs[k].normal));
assert.ok(data.imgs.ham.method.startsWith('КТ'));assert.ok(data.imgs.kienct.method.startsWith('КТ'));
console.log('21 topics / 43 positions, 16 windows, group filter, return links, full frame, routes and manifest passed.');
