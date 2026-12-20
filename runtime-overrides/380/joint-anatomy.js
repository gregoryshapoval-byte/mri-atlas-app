// Overlay-only augmentation. Original image manifests, points and names are retained.
export async function addJointAnatomy(moduleName,data){
 const code={'shoulder-mri':'shoulder','knee-mri':'knee','foot-mri':'cheville','wrist-mri':'wrist-mri-3d','elbow-mri':'elbow-mri-3d','hip-mri':'hip-mri-3d'}[moduleName];if(!code)return;
 const revision={'foot-mri':151,'knee-mri':149,'hip-mri':149}[moduleName]||146;
 const res=await fetch(moduleName+'-anatomy'+revision+'.json');if(!res.ok)throw Error('joint anatomy');const extra=await res.json();
 applyReviewedPaths(moduleName,extra.seriesSlices);
 for(const f of extra.filters){const old=data.filters[code].find(x=>x.id===f.id);if(old)Object.assign(old,f);else data.filters[code].push(f)}
 data.structureNotes={...data.structureNotes,...extra.structureNotes};data.displayNames=extra.displayNames;data.shortNames=extra.shortNames;data.seriesSlices=extra.seriesSlices;data.pointPresentation=extra.pointPresentation;data.searchAliases={...data.searchAliases,...extra.searchAliases};data.shoulderGuide=extra;
 if(extra.catalog)data.catalog=extra.catalog;
 if(extra.structureLinks)data.structureLinks={...data.structureLinks,...extra.structureLinks};
 if(moduleName==='shoulder-mri'){const {configureShoulderStage2}=await import('./shoulder-anatomy.js');configureShoulderStage2(data,extra)}
 try{const key=data.storageKey+':r'+(extra.defaultsRevision||revision);if(!localStorage.getItem(key)){const saved=JSON.parse(localStorage.getItem(data.storageKey));if(saved?.groups?.[code]){saved.groups[code]=[...new Set([...saved.groups[code],...extra.filters.filter(f=>f.default).map(f=>f.id)])];localStorage.setItem(data.storageKey,JSON.stringify(saved))}localStorage.setItem(key,'1')}}catch{}
}

// Source pixel paths, keyed by series and annotation. Each row is a separately
// inspected slice. Never infer adjacent paths or carry PD markings to T1.
function applyReviewedPaths(moduleName,slices){
 function set(series,first,structure,paths){
  paths.forEach((vertices,i)=>{
   const region=slices[series]?.[first+i]?.regions?.find(r=>r.structure===structure);
   if(region)region.vertices=vertices;
  });
 }
 if(moduleName==='knee-mri'){
  // Patellofemoral recesses, axial PD. Follow the fluid deep to each retinaculum.
  set('652-contraste_dp',17681,144202,[
   [[146,99],[137,112],[130,128],[122,145],[115,164]],
   [[146,102],[137,113],[131,122],[127,132]],
   [[145,104],[137,114],[131,123],[129,128]],
   [[144,106],[135,117],[130,128]],
   [[139,112],[133,121],[130,129]]
  ]);
  set('652-contraste_dp',17681,144203,[
   [[251,104],[261,98],[271,102],[281,108]],
   [[251,109],[263,104],[277,107],[288,114]],
   [[253,109],[267,112],[281,115],[293,124]],
   [[258,104],[272,112],[290,121],[303,132]],
   [[271,115],[287,122],[298,128],[307,141]]
  ]);
  // Opposite surfaces of the distal patellar tendon, sagittal PD.
  set('653-contraste_dp',17721,144207,[
   [[147,403],[151,411],[156,420]],
   [[150,405],[155,414],[161,422]],
   [[151,405],[156,413],[163,422]]
  ]);
  set('653-contraste_dp',17721,144208,[
   [[139,413],[146,424],[154,436]],
   [[140,415],[148,426],[155,438]],
   [[141,415],[148,426],[155,436]]
  ]);
 }
 if(moduleName==='foot-mri'){
  // Anterior and lateral tibiotalar recesses.
  set('541-contraste_dp',11839,144301,[
   [[244,356],[261,354],[276,353]],
   [[242,357],[253,357],[268,355]],
   [[242,359],[257,358],[274,358]],
   [[241,358],[255,356],[270,357]]
  ]);
  set('543-contraste_dp',11946,144303,[
   [[211,245],[206,261],[206,278],[211,286]],
   [[210,245],[206,261],[206,278],[210,286]],
   [[212,245],[207,263],[206,281],[208,290]],
   [[216,239],[211,256],[207,274],[209,284]],
   [[220,238],[213,260],[207,278],[208,288]]
  ]);
  // The coronal series shows the joint space. The posterior recess itself
  // is easier to distinguish in the sagittal series, especially frame 66.
  set('543-contraste_dp',11953,144305,[
   [[222,334],[248,338],[272,344]],
   [[221,325],[245,331],[270,338]],
   [[220,324],[245,330],[269,339]]
  ]);
  for(const id of [11953,11954,11955]){
   const r=slices['543-contraste_dp']?.[id]?.regions?.find(r=>r.structure===144305);
   if(r){r.name='≈ Задний отдел подтаранного сустава · заворот см. сагиттально, кадр 66';r.shortName='≈ Подтаранный сустав';}
  }
  // Anterior and posterior to Achilles respectively. Thin potential spaces.
  set('542-contraste_dp',11888,144307,[
   [[454,363],[460,369],[466,373]],
   [[460,367],[467,371],[472,375]],
   [[462,370],[470,374],[475,376]],
   [[462,372],[469,375],[473,376]],
   [[461,372],[467,375],[470,377]],
   [[456,373],[461,376],[465,379]],
   [[451,375],[456,379],[460,382]]
  ]);
  set('542-contraste_dp',11888,144308,[
   [[478,368],[483,381],[486,394]],
   [[482,367],[488,382],[489,395]],
   [[485,368],[490,383],[492,397]],
   [[484,368],[489,384],[491,399]],
   [[481,370],[486,385],[488,399]],
   [[477,371],[482,386],[484,399]],
   [[470,373],[475,388],[477,401]]
  ]);
  // The two registered series were inspected independently at these two levels.
  for(const suffix of ['','dp']){
   set('541-contraste_'+suffix,11855,151103,[[[212,275],[225,288],[241,297],[254,302]]]);
   set('543-contraste_'+suffix,11931,151103,[[[193,418],[204,425],[217,436]]]);
  }
 }
}
