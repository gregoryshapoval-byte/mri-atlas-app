const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../runtime-overrides/380');
const read=n=>fs.readFileSync(path.join(root,n),'utf8');
const data=JSON.parse(vm.runInNewContext(read('wrist-ligaments67-data.js')+'; JSON.stringify(WRIST_LIGAMENTS)'));
const wristTendonLandmarks=vm.runInNewContext(read('wrist-tendon-landmarks.js').replace(/export /g,'')+';wristTendonLandmarks');
const landmarks=vm.runInNewContext(read('wrist-landmarks.js').replace(/^import.*\n/,'').replace(/export /g,'')+';wristLandmarks',{wristTendonLandmarks});
class Node{constructor(){this.attrs={};this.children=[]}add(o){this.children.push(o)}setAttribute(k,v){this.attrs[k]=String(v)}}
let total=0;
for(const stage of [6,7]){
 const page=stage===6?'wrist-interosseous.html':'wrist-instability.html';
 const html=read(page),nodes=new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Node()]));
 const $=id=>nodes.get(id);const location={hash:''},history={replaceState(a,b,h){location.hash=h}};let route;
 const ctx=vm.createContext({WRIST_LIGAMENTS:data,wristLandmarks:landmarks,document:{body:{dataset:{stage:String(stage)}},getElementById:$},location,history,window:{addEventListener:(e,f)=>{if(e==='hashchange')route=f}},Option:class{constructor(label,value){this.label=label;this.value=value}},URLSearchParams});
 vm.runInContext(read('wrist-ligaments67.js').replace(/^import.*\n/,''),ctx);
 assert.equal(data.pages[stage].length,11);assert.equal($('topic').children.length,11);
 for(const t of data.pages[stage]){
  location.hash='#'+t.id;route();
  assert.equal($('title').textContent,t.title);assert.ok($('scheme').innerHTML.includes('Полулунная'));assert.ok($('legend').textContent.length>30);
  assert.ok(landmarks[t.landmark]);
  for(let i=0;i<t.frames.length;i++){
   total++; const f=data.imgs[t.frames[i]], [x,y,w,h]=f.crop;
   assert.ok(x>=0&&y>=0&&x+w<=f.w&&y+h<=f.h);
   assert.equal($('image').attrs.href,f.src);assert.equal($('viewer').attrs.viewBox,f.crop.join(' '));
   assert.equal($('count').textContent,(i+1)+' / '+t.frames.length);
   assert.ok($('normal').href.includes('ligamentTopic='+t.id+'&ligamentFrame='+i));
   if(!$('full').disabled){$('full').onclick();assert.equal($('viewer').attrs.viewBox,[0,0,f.w,f.h].join(' '));$('full').onclick();assert.equal($('viewer').attrs.viewBox,f.crop.join(' '))}
   if(i<t.frames.length-1){$('next').onclick();assert.equal(location.hash,'#'+t.id+'/'+(i+1))}
  }
  assert.ok($('next').disabled);route();assert.equal($('count').textContent,t.frames.length+' / '+t.frames.length);
 }
 const manifest=JSON.parse(fs.readFileSync(path.resolve(root,'../../release-inputs/current.json'),'utf8'));
 const routes=JSON.parse(fs.readFileSync(path.resolve(root,'../../release-inputs/search-routes.json'),'utf8'));
 for(const name of [page,'wrist-ligaments67.js','wrist-ligaments67-data.js','wrist-ligaments67.css','wrist-ligament-names.js'])assert.ok(manifest.additions.includes(name),name);
 for(const t of data.pages[stage])assert.equal(routes.additions.filter(r=>r.url===page+'#'+t.id).length,1);
}
const rename=vm.runInNewContext(read('wrist-ligament-names.js').replace('export function','function')+';russianLigamentNames');
const specimen={catalog:[{name:'SL · ладонный',structures:[913003]}],guideChapters:[['SL / LT · компоненты',[]]],filters:{wrist:[{name:'SL / LT · компоненты'}]},seriesSlices:{series:{1:{points:[{structure:913003,name:'SL',x:300,y:400,approximate:true,category:'ligaments'}],regions:[]}}}};
rename(specimen);assert.match(specimen.catalog[0].name,/Ладьевидно-полулунная связка/);assert.match(specimen.searchAliases[913003],/SLIL/);const point=specimen.seriesSlices.series[1].points[0];assert.equal(point.x,300);assert.equal(point.y,400);assert.equal(point.approximate,true);assert.match(point.name,/^≈ Ладьевидно-полулунная/);assert.ok(!/SL|LT/.test(specimen.guideChapters[0][0]));
console.log('22 topics / '+total+' frame positions: all direct routes, individual crops, full frame, return links, search and Russian anatomy labels passed.');
