const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path');
const root=process.env.ASSETS||path.resolve(__dirname,'../build/runtime-assets');
const html=fs.readFileSync(path.join(root,'wrist-tfcc-normal.html'),'utf8');
const script=html.match(/<script>([\s\S]+?)<\/script>/)[1];
const cut=script.indexOf('const select=$(');
assert.ok(cut>0);
const data=vm.runInNewContext(script.slice(0,cut)+'\n;JSON.stringify({frames,topics,schemas,entries})',{document:{}});
const {frames,topics,schemas,entries}=JSON.parse(data);
assert.equal(topics.length,10);
assert.equal(Object.keys(frames).length,5);
assert.equal(new Set(Object.values(frames).map(f=>f.plane)).size,3);
for(const [id,title,key,crop,point,...notes] of topics){
 const f=frames[key];assert.ok(f);assert.equal(notes.length,4);assert.ok(notes.every(x=>x.length>30));
 const [x,y,w,h]=crop;assert.ok(x>=0&&y>=0&&x+w<=640&&y+h<=670);
 if(point!==null){const [px,py]=f.points[point];assert.ok(px>=x&&py>=y&&px<=x+w&&py<=y+h,id+' point bounds')}
 assert.ok(schemas[key==='ut'?'sag':key].includes('data-part="'+id+'"'),id+' scheme');
 assert.ok(fs.existsSync(path.join(root,'wrist-images',f.src)),f.src);
 assert.equal(entries[f.landmark].frame,f.frame);
}
assert.equal(new Set(topics.map(t=>t[0])).size,10);new vm.Script(script);
console.log('10 topics, 5 frames, 3 planes, valid crops and schema targets; JS syntax OK');
