// Stable case keys only. A matching title is not proof of clinical equivalence.
export const variants=[
 ['ramp-type1','I',6,'Верхнее прикрепление у капсулы, а не толща мениска.'],
 ['ramp-type2','II',1,'Линия в ткани мениска выходит только к верхней поверхности.'],
 ['ramp-type3a','IIIA',2,'Нижнее прикрепление прослеживается, в отличие от IIIB.'],
 ['ramp-type3b','IIIB',3,'Помимо нижнего дефекта нарушено менискотибиальное прикрепление.'],
 ['ramp-type4a','IVA',4,'Сквозная линия проходит в ткани заднего рога.'],
 ['ramp-type4b','IVB',0,'Сквозной дефект расположен на границе с капсулой.'],
 ['ramp-type5','V',5,'Проверьте обе линии в одном заднем роге.'],
 ['ramp','Обзор',7,'Проследите задний контур до капсулы отдельно от корня.'],
 ['ramp-repair-followup','После шва',8,'Сопоставьте зону шва с исходным дефектом.'],
 ['zip-lateral','Случай 1',0,'Проследите щель на соседних срезах и в аксиальной плоскости.'],
 ['zip-taneja','Случай 2',1,'Отличайте от короткой псевдощели у связки Врисберга.']
];
export const attachmentId=id=>id.startsWith('zip-')?'zipKnee':'rampClassification335';
export function attachmentURL(id,frame){
 if(!variants.some(v=>v[0]===id))return '';
 const key=attachmentId(id),q=new URLSearchParams({guide419:key,meniscus266:id});
 if(frame!=null)q.set('frame',frame);
 return 'knee.html?'+q+'#'+key;
}
export function navTarget(id,frame){
 if(id==='post-ramp')return attachmentURL('ramp-repair-followup',Number(frame)===1?0:1);
 if(id.startsWith('meniscus-'))return attachmentURL(id.slice(9),frame);
 return '';
}
export function topicKey(raw){
 const u=new URL(raw,'https://local/'),q=u.searchParams;
 if(u.pathname.endsWith('/knee-navigator.html')){
  const id=u.hash.slice(6),url=navTarget(id);
  if(url)return topicKey(url);
  if(id.startsWith('subchondral-'))return 'sif/'+id.slice(12);
 }
 if(u.pathname.endsWith('/knee.html')){
  const id=q.get('meniscus266')||u.hash.slice(9);
  if(variants.some(v=>v[0]===id))return 'attachment/'+id;
  if(u.hash==='#rampClassification335')return 'attachment/ramp';
  if(u.hash==='#zipKnee')return 'attachment/zip-lateral';
 }
 if(u.pathname.endsWith('/knee-sif.html'))return 'sif/'+(q.get('guide')||q.get('case325')||'sifk');
 return raw.replace(/[?&]guide419=[^#]+/,'');
}
