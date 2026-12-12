const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'../runtime-overrides/380'),read=n=>fs.readFileSync(path.join(root,n),'utf8');
const source=JSON.parse(fs.readFileSync(path.resolve(__dirname,'../app/src/main/assets/wrist-mri-data.json'),'utf8'));
const css=read('wrist-orientation.css');
const selected=new Set([...css.matchAll(/image\[href\$="([^"]+)"\]/g)].map(m=>m[1]));
const expected=source.series.filter(s=>[668,669].includes(s.sourceSeries)).flatMap(s=>s.frames.map(f=>f.src));
assert.deepEqual([...selected].sort(),expected.sort());assert.equal(selected.size,100);
for(const s of source.series.filter(s=>s.sourceSeries===667||s.group==='vascular'))for(const f of s.frames)assert(!selected.has(f.src),f.src);
for(const src of selected){
 assert(css.includes('img[src$="'+src+'"]'));
 assert(css.includes('#mri image[href$="'+src+'"] ~ #points'));
}
assert.match(css,/transform-box: view-box; transform-origin: center; transform: scaleY\(-1\)/);
assert.match(css,/\.wrist-distal-up text\s*\{[^}]*transform: scaleY\(-1\)/);
for(const page of fs.readdirSync(root).filter(n=>/^wrist.*\.html$/.test(n)&&n!=='wrist-mri.html'))assert(read(page).includes('wrist-orientation.css'),page);
const html=read('wrist-tfcc-normal.html'),script=html.match(/<script>([\s\S]+?)<\/script>/)[1];
const {frames,topics,schemas}=vm.runInNewContext(script.slice(0,script.indexOf('const select=$('))+';({frames,topics,schemas})',{document:{}});
for(const k of ['cor','sag','vol'])assert(schemas[k].startsWith('<g class="wrist-distal-up" transform="translate(0 210) scale(1 -1)">'));
assert(!schemas.ax.includes('wrist-distal-up'));
for(const [, ,key,crop,point] of topics){
 if(point===null)continue;const f=frames[key],[x,y,w,h]=crop,[px,py]=f.points[point];
 const flipped=selected.has('wrist-images/'+f.src);const dy=flipped?2*y+h-py:py;
 assert(px>=x&&px<=x+w&&dy>=y&&dy<=y+h);
}
const viewer=read('source-mri-viewer.js');
const flip=vm.runInNewContext('('+viewer.match(/function defaultFlipY[^}]+}/)[0]+')',{wrist:true,hand:false});
for(const s of source.series)assert.equal(flip(s),[668,669].includes(s.sourceSeries)?-1:1);
assert.equal(viewer.split('this.flipY=defaultFlipY(this.series)').length-1,2);
assert(JSON.parse(fs.readFileSync(path.resolve(__dirname,'../release-inputs/current.json'),'utf8')).additions.includes('wrist-orientation.css'));
console.log('100 longitudinal source frames, unchanged axial/3D, all clinical viewers, TFCC crop/point orientation, readable diagram labels and manifest passed');
