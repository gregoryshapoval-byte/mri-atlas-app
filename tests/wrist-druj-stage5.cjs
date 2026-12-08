const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=process.argv[2]||path.resolve(__dirname,'../runtime-overrides/380');
const html=fs.readFileSync(path.join(root,'wrist-druj.html'),'utf8');
class Node {
 constructor(){this.attrs={};this.children=[]}
 setAttribute(k,v){this.attrs[k]=String(v)}
 add(x){this.children.push(x)}
}
const nodes=new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Node()]));
const location={hash:'#normal'};const history={replaceState(_a,_b,h){location.hash=h}};let route;
const ctx=vm.createContext({document:{getElementById:id=>nodes.get(id)},Option:class{constructor(label,value){this.label=label;this.value=value}},location,history,window:{addEventListener:(e,f)=>{if(e==='hashchange')route=f}},console});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],ctx);
const data=JSON.parse(vm.runInContext('JSON.stringify({imgs,topics})',ctx));
assert.equal(data.topics.length,9);assert.equal(Object.keys(data.imgs).length,11);
const get=id=>nodes.get(id);
for(const t of data.topics){
 location.hash='#'+t.id;route();assert.equal(get('title').textContent,t.title);assert.equal(get('count').textContent,'1 / '+t.frames.length);assert.ok(get('scheme').innerHTML.includes('Локтевая'));
 for(let i=0;i<t.frames.length;i++){
  const [src,w,h,crop]=data.imgs[t.frames[i]], [x,y,cw,ch]=crop;
  assert(x>=0&&y>=0&&x+cw<=w&&y+ch<=h);assert.equal(get('image').attrs.href,src);assert.equal(get('viewer').attrs.viewBox,crop.join(' '));
  if(!get('full').disabled){get('full').onclick();assert.equal(get('viewer').attrs.viewBox,'0 0 '+w+' '+h);get('full').onclick();assert.equal(get('viewer').attrs.viewBox,crop.join(' '))}
  if(i<t.frames.length-1){get('next').onclick();assert.equal(location.hash,'#'+t.id+'/'+(i+1))}
 }
 assert(get('next').disabled);route();assert.equal(get('count').textContent,t.frames.length+' / '+t.frames.length);
}
assert.match(data.topics.find(t=>t.id==='volar').scope,/только норма/);assert.match(data.topics.find(t=>t.id==='cartilage').scope,/нет/);assert.match(data.topics.find(t=>t.id==='dorsal').scope,/МР-артрография/);assert.match(data.imgs.n1[4],/1,5 Т/);
console.log('9 topics, 11 assets: all routes, crop bounds, frame navigation, restore and full frame passed.');
