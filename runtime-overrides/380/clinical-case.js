// The empty bone key is intentional and is part of the published media index.
export function workId(area,group){
 return area+'/'+(group.key??group.title??'');
}

// Only call for a resolved image, never for a related teaching example.
export function frameText(row,frame,panel){
 if(!frame?.file||!Number.isInteger(panel)||panel<0||!row?.description?.trim()||!row.conclusion?.trim())return null;
 const crop=row.panel;
 const box=crop?[crop.x,crop.y,crop.w,crop.h]:frame.box?.slice()??null;
 return {...row,sourceKind:'frame',frameFile:frame.file,framePanel:panel,frameBox:box,
  frameLabel:frame.label??frame.tab??null,notice:row.scope||'По выбранной иллюстрации.'};
}
