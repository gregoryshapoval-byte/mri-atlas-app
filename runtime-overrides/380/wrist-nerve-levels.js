import {categories as atlasColors} from './anatomy-colors.js';
// Source pixels. The coloured fields are teaching regions, not segmentations.
// Yellow rings use the atlas points for the nerve in cross section.
export const levels={
 4:[['radial',9302,162,331,'139,315 155,302 176,315 174,341 152,352 138,341']],
 9:[['radial',9302,151,316,'129,300 147,285 165,299 163,324 145,340 129,326']],
 11:[['median',7334,303,238,'269,245 294,229 320,226 359,235 397,258 420,289 415,324 368,322 309,308 271,287'],
     ['trunk',7343,433,265,'402,240 421,226 444,232 449,260 438,289 419,280 405,260']],
 12:[['median',7334,305,241,'274,244 295,232 319,231 360,241 397,263 419,293 410,325 362,323 312,311 278,288'],
     ['trunk',7343,433,255,'398,233 414,217 439,219 450,240 438,277 418,268 403,250']],
 16:[['median',7334,314,249,'279,249 304,240 329,242 365,252 404,270 421,301 416,318 370,326 321,313 284,293'],
     ['deep',9299,444,262,'430,251 450,248 464,261 466,279 450,295 442,278 433,269'],
     ['surface',9296,425,231,'398,229 416,215 439,213 449,226 434,242 413,245']]
};
export const sites={
 median:[atlasColors.nerves.color,'Запястный канал','Срединный нерв под удерживателем сгибателей','carpal-tunnel'],
 trunk:[atlasColors.nerves.color,'Канал Гийона · зона 1','Общий ствол локтевого нерва у гороховидной кости','guyon-zone1'],
 deep:[atlasColors.nerves.color,'Зона 2 · глубокая ветвь','Глубокая ветвь у крючка крючковидной кости','guyon-zone2'],
 surface:[atlasColors.nerves.color,'Зона 3 · поверхностная ветвь','Поверхностная ветвь рядом с локтевой артерией','guyon-zone3'],
 radial:[atlasColors.nerves.color,'Лучевой край','Область поиска поверхностной ветви лучевого нерва у I канала разгибателей','radial-superficial']
};
export function addNerveLevels(data){
 const filter=1266;
 data.filters['wrist-mri-3d'].find(f=>f.id===filter).default=true;
 data.structureLinks??={};
 for(const s of data.seriesIndex.filter(s=>s.id.startsWith('667-contraste_'))){
  for(const frame of s.frames){
   const fields=levels[frame.sourceFrame];if(!fields)continue;
   const slice=data.seriesSlices[s.id][frame.annotation]??={};
   slice.regions??=[];
   for(const [key,structure,x,y,shape] of fields){
    const [color,name,note,id]=sites[key];
    const vertices=shape.split(' ').map(p=>p.split(',').map(Number));
    slice.regions.push({structure,filter,vertices,name:'≈ '+name,category:'nerves',closed:true,width:4,color,preserveColor:true,approximate:true,labelAnchor:false});
    const links=data.structureLinks[structure]??=[];
    const url='wrist-nerve-atlas.html#'+id;
    if(!links.some(l=>l.url===url)){
     links.push({url,title:name+' · невропатии'});
     data.structureNotes[structure]=[data.structureNotes[structure],'≈ '+name+'. '+note+'. Цветом обозначена область поиска, границы условны.'].filter(Boolean).join(' ');
    }
   }
  }
 }
}
