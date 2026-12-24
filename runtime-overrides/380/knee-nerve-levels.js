import {categories as atlasColors} from './anatomy-colors.js';
// Source pixels in the paired 652 series. Only the coloured search fields
// are approximate. The centres below reproduce the original atlas points.
export const tracks={
 7450:[atlasColors.nerves.color,'Общий малоберцовый нерв',0],
 7461:[atlasColors.nerves.color,'Большеберцовый нерв',2],
 7424:[atlasColors.nerves.color,'Подкожный нерв',8]
};
const rows={
 26:[[121,364],[193,360],[350,347]],
 32:[[103,357],[201,348],[359,338]],
 36:[[92,351],[204,338],[359,325]],
 39:[[81,348],[205,328],[359,315]],
 42:[[70,343],[207,318],[361,304]],
 43:[[67,340],[207,314],[362,300]],
 46:[[75,330],[208,312],[363,289]],
 49:[[89,324],[208,313],[365,278]]
};
const ids=[7450,7461,7424];
export const levels=Object.keys(rows).map(Number);
export function field(n,id){
 const [x,y]=rows[n][ids.indexOf(id)];
 const outline=id===7424?[[-8,-10],[5,-12],[10,0],[6,10],[-5,12],[-10,2]]:
 id===7461?[[-8,-5],[2,-10],[12,-5],[12,7],[0,12],[-10,7]]:
 n<39?[[-12,-7],[4,-10],[13,1],[9,12],[-7,10]]:
 n<46?[[-13,-7],[1,-10],[15,-4],[9,10],[-7,12]]:
 [[-12,-11],[0,-14],[8,-6],[11,8],[-1,11],[-12,5]];
 return {x,y,vertices:outline.map(([a,b])=>[x+a,y+b])};
}
export function installNerves(data,series){
 data.kneeNerveModes=true;data.masksInPoints=true;
 data.filters.knee.find(f=>f.id===1226).default=true;
 data.structureLinks??={};
 for(const id of ids){
  const [,name,topic]=tracks[id];
  (data.structureLinks[id]??=[]).push({title:name+' · уровни компрессии',url:'knee-nerves.html?nerve='+topic});
  data.structureNotes[id]=[data.structureNotes[id],'Цветное поле — ориентировочная зона поиска на аксиальных срезах 26, 32, 36, 39, 42, 43, 46 и 49. Размер поля не отражает калибр нерва.'].filter(Boolean).join(' ');
 }
 for(const s of series.filter(s=>s.sourceSeries===652)){
  const frames=data.seriesSlices[s.id]??={};
  for(const f of s.frames){
   if(!rows[f.sourceFrame])continue;
   const slice=frames[f.annotation]??={};
   for(const id of ids){
    const [color,name]=tracks[id],{x,y,vertices}=field(f.sourceFrame,id);
    if(!data.slices[f.annotation].points.some(p=>p.structure===id&&p.x===x&&p.y===y))continue;
    (slice.regions??=[]).push({structure:id,name,vertices,color,filter:1226,category:'nerves',width:5,closed:true,approximate:true,preserveColor:true,labelAnchor:false});
   }
  }
 }
}
