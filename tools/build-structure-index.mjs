// Run from the repository root after prepare_runtime.py. Keep source pixel coordinates.
import fs from 'node:fs';
import {withHeadMuscles} from '../build/runtime-assets/head-muscles.js';
import {withOrbits} from '../build/runtime-assets/orbits-menu.js';
import {levels} from '../build/runtime-assets/ankle-guide.js';
const wanted={
 brain:[865810,865811,865812,865830,865831,865832,865821,865822,7024,6340,6342,5014,5015,5016,5017,5018,5019,5009,5620,5622,5002,4995,6760,6632,6642,6881,5819,4370,4395,4431,6838,6372,6348,6099,6256],
 'foot-mri':[...Object.values(levels).map(a=>a[1]),1382,1383,9833,9834,9821,1310,1328,1291,1315,1334,1355],
 'elbow-mri':[1105,1103,8256,8255,1626,1627,1628,1107,1112,7343,7334,7354,9371,9310,9311,1127,1098,1099,1128],
 'female-pelvis-mri':[3457,3458,8315,3410,3466,3469,2822,3370,3492,1673,3480,3482,3401,3717,3459,3434,3824,3489,9249],
 'male-pelvis-mri':[3370,3616,3617,3621,3632,9661,9662,9659,9658,3609,2822,2829,958,980,9717,9737,3556,3581,2121,1673],
 'perianal-mri':[2130,2135,2838,2848,2124,3722,158801,158803,158802],
 'abdomen-ct':[5175,5176,5177,5256,4644,2876,2877],
 'wrist-mri':[1106,1126,1146,1148,1149,1151,1153,1154,1155,7334,7343],
 'knee-mri':[7461,7450,7424,1703,1708,1712,1713,1706,1707,1257,1277,1280,1291,1286,1315],
 'shoulder-mri':[7317,7364,1050,1064,1065,1600,1601,1604,1605,1618,9316,9319,1083,1078,1081,1082,1080,1077,1042,1060],
 'hip-mri':[1258,1260,1185,1261,1215,1218,1193,957,1268],
 'spine-mri':[908,911,918,1543]
};
const result={};
// The perianal atlas stores points relative to a crop of the male pelvic series.
const sources=new Map(JSON.parse(fs.readFileSync('build/runtime-assets/male-pelvis-mri-data.json')).series.flatMap(s=>s.frames.map(f=>[f.src,f])));
for(const [atlas,ids] of Object.entries(wanted)){
 const read=k=>JSON.parse(fs.readFileSync('build/runtime-assets/'+atlas+'-'+k+'.json'));
 const series=read('data').series, raw=read('labels');
 const brain=atlas==='brain',foot=atlas==='foot-mri';
 const {slices}=brain?withOrbits(withHeadMuscles({...raw,searchSeries:series.slice(0,3)},series.slice(0,3))):raw;
 const extras=foot?read('anatomy151').seriesSlices:{};
 for(const id of new Set(ids)){
  const records=[];
  const wrist=atlas==='wrist-mri';
  for(const s of series){
   if(wrist&&!/^(667|668|669)-contraste_$/.test(s.id))continue;
   if(brain&&!['ax','cor','sag'].includes(s.id))continue;
   if(/^(foot|elbow)-mri$/.test(atlas)&&!s.id.includes('_dp'))continue;
   if(atlas==='female-pelvis-mri'&&s.id.endsWith('_t1'))continue;
   if(/^(hip|knee|shoulder)-mri$/.test(atlas)&&s.id.includes('_dp'))continue;
   if(atlas==='spine-mri'&&!s.id.endsWith('_t2'))continue;
   const frames=[];
   for(const [i,f] of s.frames.entries()){
    const extra=extras[s.id]?.[f.annotation];
    const muscle=brain&&id>=5014&&id<=5019;
    const points=(slices[f.annotation]?.points||[]).filter(p=>muscle?p.filter===id&&p.structure>=4000000:p.structure===id&&!extra?.suppress?.includes(id));
    for(const r of extra?.regions||[])if(r.structure===id){
     const [x,y]=r.vertices[Math.floor(r.vertices.length/2)];
     points.push({...r,x,y});
    }
    if(!points.length)continue;
    const {src,width:w,height:h}=f;
    if(!fs.existsSync('build/runtime-assets/'+src)||!points.every(p=>p.x>=0&&p.x<w&&p.y>=0&&p.y<h))throw Error(src);
    const original=f.crop?sources.get(src):f;
    const [dx,dy,x2,y2]=f.crop||[0,0,w,h];
    if(!original||original.sha256!==f.sha256||x2-dx!==w||y2-dy!==h||dx<0||dy<0||x2>original.width||y2>original.height)throw Error('Invalid source crop '+src);
    const n=f.sourceFrame??i+1;
    const {name,approximate}=points[0];
    frames.push({name:muscle?name.split(' · ')[0]:name,approx:!!approximate||name.startsWith('≈'),view:[s.id,s.title,n,src,original.width,original.height,points.map(p=>p.vertices?[p.x+dx,p.y+dy,p.vertices.map(([x,y])=>[x+dx,y+dy])]:[p.x+dx,p.y+dy])]});
   }
   if(!frames.length)continue;
   const best=foot&&frames.find(f=>Object.values(levels).some(([n,k])=>k===id&&n===f.view[2]));
   const picked=best||frames[Math.floor(frames.length/2)];
   if(best)records.unshift(picked);else records.push(picked);
  }
  if(!records.length)throw Error('Missing reference '+atlas+' '+id);
  (result[atlas]??={})[id]=[records[0].name.replace(/^≈\s*/,''),records.some(r=>r.approx),records.map(r=>r.view)];
  if(foot)result[atlas][id].push(Object.values(levels).find(v=>v[1]===id)?.[2]||'');
 }
}
const output='runtime-overrides/380/structure-index.json';
const contents=JSON.stringify(result)+'\n';
if(process.argv.includes('--check')){
 if(fs.readFileSync(output,'utf8')!==contents)throw Error('Stale structure index. Run node tools/build-structure-index.mjs after preparing the updated runtime.');
}else fs.writeFileSync(output,contents);
