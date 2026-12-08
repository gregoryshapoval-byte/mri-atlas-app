import {publishedFigures} from './perianal-stage8-figures.js';
const extra={
 'aggarwal-1':['Типы ходов','Отношение основного хода к сфинктерам и внутреннее отверстие.','Проследить ход в двух плоскостях. DWI без ADC не доказывает рестрикцию.','По ограниченному набору кадров не исключают дополнительные ветви.'],
 'aggarwal-3':['Типы ходов','Место пересечения наружного сфинктера.','Отдельно определить высоту и долю пересечённого наружного сфинктера.','Не определять Garg по одному корональному кадру.'],
 'aggarwal-4':['Полости и ветви','Вторичная ветвь в седалищно-анальной клетчатке.','Проследить ветвь до слепого конца, отличить от полости.','Транссфинктерный ход с седалищно-анальной ветвью — St James 4 по авторской классификации.'],
 'khanduri-5':['Полости и ветви','Ход, полость и ответвления.','Оценить пространство и максимальный диаметр жидкостного компонента, отношение к леватору.','Отдельно описать ветви; нельзя назначать Garg без уровня пересечения и клинического контекста.'],
 'pham-1':['Высокие ходы','Супрасфинктерное распространение, по авторской классификации.','Сопоставить верхний отдел с лобково-прямокишечной мышцей.','Композиция без модификаций; по ней не назначать точные часы отверстий.'],
 'zhao-2f':['Высокие ходы','Высокий ход вне сфинктерного комплекса.','Проследить его начало относительно аноректального перехода и путь через леватор.','Отдельная панель не доказывает все отверстия; тип приведён по авторам.'],
};
export const lessonCases=Object.entries(publishedFigures).map(([id,f])=>{
 const [group,question,check,trap]=extra[id];return {id,file:f.file,title:f.title,group,source:'stage8-'+id,figure:f.source.split('рис. ')[1],series:f.panels?f.panels.map(p=>p.label).join(' · '):'Полная опубликованная МР-композиция',question,finding:f.caption,check,trap,figureInfo:f}
});
export const lessonSources=Object.fromEntries(lessonCases.map(c=>[c.source,{short:c.figureInfo.source.split(' · ')[0],title:c.title,url:c.figureInfo.url,license:c.figureInfo.license,licenseUrl:c.figureInfo.licenseUrl}]));
export const lessonLayouts=Object.fromEntries(lessonCases.map(c=>{const f=c.figureInfo,[width,height]=f.size;return ['perianal-cases/'+c.file,{width,height,panels:f.panels||[{box:[0,0,width,height],label:'МРТ · полная исходная композиция'}]}]}));
export const stage8ModelByCase={
 'aggarwal-1':'parks-1','aggarwal-3':'parks-2','aggarwal-4':'james-4','khanduri-5':'james-4','pham-1':'parks-3','zhao-2f':'parks-4',
 'aly-1':'parks-1','aly-2':'james-2','aly-3':'james-2','aly-4':'parks-2','aly-5':'james-5','maps-22':'parks-1','maps-23':'parks-1','maps-24':'parks-1','maps-25':'parks-2','maps-26':'james-4','vo-low':'parks-2','vo-high':'parks-2'
};
export const modelForCase=id=>Object.hasOwn(stage8ModelByCase,id)?stage8ModelByCase[id]:null;
export function stage8CaseDestination(id,frame,origin='male'){
 const p=new URLSearchParams({case252:id,frame:String(frame)});if(['male','female'].includes(origin))p.set('pelvisOrigin',origin);
 return 'perianal-cases.html?'+p+'#cases';
}
export function stage8NormalLink(id,frame,plane,origin){
 if(origin==='female'){
  const levels={ax:['629-contraste_',21],sag:['630-contraste_',36],cor:['631-contraste_',65]},[series,n]=levels[plane]||levels.ax;
  return 'female-pelvis-mri.html?'+new URLSearchParams({series,frame:n,profile:'rectum',structure:'2135',returnFloorKind:'anal',returnFloorCase:id,returnFrame:String(frame),pelvisOrigin:'female'});
 }
 const levels={ax:['312-contraste_',37],sag:['313-contraste_',74],cor:['314-contraste_',197]},[series,n]=levels[plane]||levels.ax;
 const p=new URLSearchParams({series,frame:String(n),profile:'anal',returnPerianal:id,returnFrame:String(frame),returnOrigin:origin==='female'?'female':'male'});
 return 'male-pelvis-mri.html?'+p;
}
