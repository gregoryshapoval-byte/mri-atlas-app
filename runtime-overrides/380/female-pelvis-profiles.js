import {annotationSlice} from './anatomy-regions-layer.js';
export const femalePelvisProfiles = [
 {id:'uterus',title:'Матка и эндометрий',description:'Дно, тело, рога, перешеек, миометрий, эндометрий и переходная зона.',groups:[],structures:[3457,3458,3459,3467,3480,3482,8315]},
 {id:'cervix',title:'Шейка матки',description:'Надвлагалищная и влагалищная части, своды и параметрий.',groups:[],structures:[3466,3467,3469,9245,9246,9248,3476]},
 {id:'adnexa',title:'Яичники и трубы',description:'Яичники, трубы и связочный аппарат; яичниковые ямки — приблизительные ориентиры.',groups:[16202],structures:[3410,3434,3431,162101,162102]},
 {id:'ligaments',title:'Связки матки и яичников',description:'Исходные точки и отдельно обозначенные приблизительные топографические ориентиры.',groups:[16201],structures:[]},
 {id:'parametrium',title:'Параметрий',description:'Околоматочная клетчатка, кардинальный комплекс, маточные сосуды и мочеточник; не контуры.',groups:[],structures:[3476,162105,162106,4741,5204,3361,162107,3489]},
 {id:'vagina',title:'Влагалище и вульва',description:'Стенки влагалища, своды, наружные половые органы и соседние пространства.',groups:[],structures:[3492,3497,3498,3517,3518,3522,3527,3533,9245,9246,9248,8978,8981,162110,162111]},
 {id:'floor',title:'Мышцы и фасции тазового дна',description:'Леваторы, мышцы промежности, сфинктеры, промежностная мембрана и фасция.',groups:[1150,16203],structures:[3712,3717,2269,2270,3722,3724]},
 {id:'vessels',title:'Артерии и вены',description:'Исходные точки артерий и вен; мелкие сосуды могут быть неразличимы на рутинных сериях.',groups:[1154,1155],structures:[]},
 {id:'nerves',title:'Нервы',description:'Жёлтые исходные метки крестцового сплетения, полового и седалищного нервов. Не сегментация и не непрерывный ход.',groups:[1156],structures:[]},
 {id:'urinary',title:'Мочевой пузырь, уретра и мочеточники',description:'Размеченные отделы мочевых путей и сфинктер уретры.',groups:[1148],structures:[3545,8978,8981,3733]},
 {id:'rectum',title:'Прямая кишка и сфинктеры',description:'Аноректальный переход, анальный канал, наружный сфинктер и тазовое дно. Внутренний сфинктер отдельно не размечен.',groups:[],structures:[2822,2838,2839,2135,2139,9249,3826,3722,162110]},
 {id:'spaces',title:'Пространства таза',description:'Подбрюшинные и брюшинные ориентиры, параректальные и паравагинальные области.',groups:[1152,16203],structures:[162108,162109]},
 {id:'bones',title:'Кости, суставы и размеры',description:'Тазовое кольцо и исходные поля измерений.',groups:[1151,1157],structures:[]},
 {id:'overview',title:'Обзорная анатомия',description:'Все исходные группы и вспомогательные ориентиры.',groups:[1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,16201,16202,16203],structures:[]}
];
const planeTitles={'629-contraste_':'T2 AX','630-contraste_':'T2 SAG','631-contraste_':'T2 COR','629-contraste_t1':'T1 AX','630-contraste_t1':'T1 SAG'};
export function indexFemalePelvisStructures(series, annotations) {
  const index = new Map();
  for (const plane of series) for (const frame of plane.frames) {
    for (const p of annotationSlice(annotations,plane,frame).points ?? []) {
      if (!index.has(p.structure)) index.set(p.structure,{id:p.structure,filter:p.filter,name:p.name,planes:new Map(),count:0});
      const item = index.get(p.structure);
      if (!item.planes.has(plane.id)) item.planes.set(plane.id,[]);
      const frames = item.planes.get(plane.id);
      if (frames.at(-1)!==frame.sourceFrame) frames.push(frame.sourceFrame);
      item.count++;
    }
  }
  for (const item of index.values()) for (const [id,frames] of item.planes) {
    
    frames.sort((a,b)=>a-b);
    // Use only frames where the original point exists. Never invent a coordinate.
    item.planes.set(id,{frames,target:frames[Math.floor((frames.length-1)/2)]});
  }
  return index;
}

export function resolveFemalePelvisProfiles(selected,index) {
  const profiles=femalePelvisProfiles.filter(p=>selected.has(p.id));
  const groups=new Set(profiles.flatMap(p=>p.groups));
  const explicit=new Set(profiles.flatMap(p=>p.structures));
  const visible=new Set(),filters=new Set(groups),hidden=new Set();
  for (const item of index.values()) if (groups.has(item.filter)||explicit.has(item.id)) {
    visible.add(item.id);filters.add(item.filter);
  }
  for (const item of index.values()) if (filters.has(item.filter)&&!visible.has(item.id)) hidden.add(item.id);
  return {visible,filters,hidden};
}

function setOf(values) { return new Set(values); }
function snapshot(ann) {
  return {active:setOf(ann.active()),hidden:setOf(ann.hiddenStructures),on:ann.on,names:ann.names,masks:ann.masks,markers:ann.markers,regionOnly:ann.regionOnly,selected:ann.selected};
}
function restore(ann,saved) {
  const active=ann.active();active.clear();for(const id of saved.active) active.add(id);
  ann.hiddenStructures=setOf(saved.hidden);
  Object.assign(ann,{on:saved.on,names:saved.names,masks:saved.masks,markers:saved.markers,regionOnly:saved.regionOnly,selected:saved.selected});
  ann.fieldSelection=null;ann.syncSwitches();ann.filtersUI();ann.render();
}

export function applyFemalePelvisProfile(ann,scope,resetMode=false) {
  const active=ann.active();active.clear();for(const id of scope.filters) active.add(id);
  ann.hiddenStructures=setOf(scope.hidden);
  ann.selected=null;ann.fieldSelection=null;ann.regionOnly=false;
  if (resetMode) {ann.on=true;ann.names=false;ann.markers=true;ann.masks=false;}
  ann.syncSwitches();ann.filtersUI();ann.render();
}

function make(tag,text) {const el=document.createElement(tag);if(text!==undefined)el.textContent=text;return el;}
export function setupFemalePelvisProfiles(series, annotations, jumpTo, getPanels) {
  const host=document.querySelector('#pelvisProfiles');
  if(!host||!getPanels)return null;
  const index=indexFemalePelvisStructures(series,annotations);
  const selected=new Set(),baseline=[];
  let modeReset=false;
  const controls=host.querySelector('.pelvisProfileButtons'),status=host.querySelector('.pelvisProfileStatus');
  const details=host.querySelector('.pelvisProfileDetails');
  const guide=document.querySelector('#pelvisStructureDialog'),structureSearch=guide.querySelector('input[type="search"]');
  const results=guide.querySelector('.pelvisStructureResults'),count=guide.querySelector('.pelvisStructureCount');
  const buttons=new Map(),scope=()=>resolveFemalePelvisProfiles(selected,index);
  let lastAppliedPanels=new WeakSet();
  function apply({changed=false}={}) {
    if(!selected.size)return;
    const resolved=scope();
    getPanels().forEach((panel,i)=>{
      if(!panel.ann)return;
      if(!baseline[i])baseline[i]=snapshot(panel.ann);
      if(changed||!lastAppliedPanels.has(panel)){
        panel.ann.profileTransient=true;
        applyFemalePelvisProfile(panel.ann,resolved,modeReset);
        lastAppliedPanels.add(panel);
      }
    });
    modeReset=false;
  }
  function update() {
    for(const [id,b] of buttons)b.setAttribute('aria-pressed',String(selected.has(id)));
    const resolved=scope();
    const chosen=femalePelvisProfiles.filter(p=>selected.has(p.id));
    status.textContent=selected.size ? (selected.size<=2?chosen.map(p=>p.title).join(' · '):'Выбрано профилей: '+selected.size)+' — '+resolved.visible.size+' структур' : 'Свободный выбор в меню «Анатомия»';
    details.textContent=selected.size ? femalePelvisProfiles.filter(p=>selected.has(p.id)).map(p=>p.description).join(' ') : 'Выбирайте несколько тем одновременно. При первом включении профиль показывает точки; подписи включаются над снимком. При снятии всех профилей возвращается предыдущий выбор.';
  }
  function clear() {
    selected.clear();
    getPanels().forEach((panel,i)=>{if(panel.ann&&baseline[i]){panel.ann.profileTransient=false;restore(panel.ann,baseline[i]);}});
    baseline.length=0;lastAppliedPanels=new WeakSet();modeReset=false;update();
  }
  for(const profile of femalePelvisProfiles){
    const b=make('button',profile.title);b.type='button';b.dataset.profile=profile.id;b.setAttribute('aria-pressed','false');
    b.title=profile.description;
    b.onclick=()=>{
      if(!selected.size){getPanels().forEach((p,i)=>{if(p.ann)baseline[i]=snapshot(p.ann)});modeReset=true;}
      if(selected.has(profile.id))selected.delete(profile.id);else selected.add(profile.id);
      if(!selected.size)clear();else{apply({changed:true});update();}
    };
    controls.append(b);buttons.set(profile.id,b);
  }
  host.querySelector('.pelvisProfileClear').onclick=clear;
  function renderGuide() {
    const q=structureSearch.value.trim().toLocaleLowerCase('ru').replace(/ё/g,'е');
    const chosen=selected.size?scope().visible:null;
    const items=[...index.values()].filter(i=>(!chosen||chosen.has(i.id))&&(!q||(i.name+' '+(annotations.searchAliases?.[i.id]??'')).toLocaleLowerCase('ru').replace(/ё/g,'е').includes(q))).sort((a,b)=>a.name.localeCompare(b.name,'ru'));
    count.textContent=items.length+' структур · показаны только плоскости с исходными точками';
    results.replaceChildren();
    const fragment=document.createDocumentFragment();
    for(const item of items) {
      const row=make('article'),name=make('strong',item.name),links=make('div');
      links.className='pelvisPlaneLinks';row.append(name,links);
      for(const [id,plane] of item.planes) {
        const b=make('button',planeTitles[id]+' · '+plane.frames.length);b.type='button';
        b.setAttribute('aria-label',item.name+', '+planeTitles[id]+', '+plane.frames.length+' срезов');
        b.onclick=()=>{jumpTo(id,plane.target,item.id);guide.close();};
        links.append(b);
      }
      fragment.append(row);
    }
    results.append(fragment);
  }
  structureSearch.oninput=renderGuide;
  host.querySelector('.pelvisStructureOpen').onclick=()=>{host.close();renderGuide();guide.showModal();};
  document.querySelector('#pelvisProfileOpen').onclick=()=>{update();host.showModal();};
  const params=new URLSearchParams(location.search);
  const returnPost=params.get('returnPost');
  if(returnPost&&/^[a-z0-9-]{1,60}$/.test(returnPost)){const a=document.querySelector('.viewerTop .viewerBack');if(a){const f=/^\d{1,2}$/.test(params.get('returnFrame')||'')?params.get('returnFrame'):'0';a.href='female-post-treatment.html?'+new URLSearchParams({postCase:returnPost,frame:f,pelvisOrigin:'female'});a.textContent='‹ К МР-примеру';}}
  const returnFloorCase=params.get('returnFloorCase'),returnFloorKind=params.get('returnFloorKind');
  if(returnFloorCase&&/^[a-z0-9-]{1,60}$/.test(returnFloorCase)&&['floor','fist','anal'].includes(returnFloorKind)){
   const a=document.querySelector('.viewerTop .viewerBack'),f=/^\d{1,2}$/.test(params.get('returnFrame')||'')?params.get('returnFrame'):'0';
   if(a){const dest=returnFloorKind==='floor'?'pelvic-prolapse.html':'perianal-cases.html',k=returnFloorKind==='floor'?'floorCase':returnFloorKind==='fist'?'fistCase':'case252';a.href=dest+'?'+new URLSearchParams({[k]:returnFloorCase,[returnFloorKind==='fist'?'fistFrame':'frame']:f,pelvisOrigin:'female'})+(returnFloorKind==='fist'?'#vaginal':returnFloorKind==='anal'?'#cases':'');a.textContent='‹ К МР-примеру';}
  }
  const returnAnomaly=params.get('returnAnomaly');
  if(returnAnomaly&&/^[a-z0-9-]{1,60}$/.test(returnAnomaly)){const a=document.querySelector('.viewerTop .viewerBack');if(a){const f=/^\d{1,2}$/.test(params.get('returnFrame')||'')?params.get('returnFrame'):'0';a.href='mullerian-anomalies.html?'+new URLSearchParams({anomaly:returnAnomaly,frame:f,pelvisOrigin:'female'});a.textContent='‹ К МР-примеру';}}
  const returnVag=params.get('returnVag');
  if(returnVag&&/^[a-z0-9-]{1,60}$/.test(returnVag)){const a=document.querySelector('.viewerTop .viewerBack');if(a){const f=/^\d{1,2}$/.test(params.get('returnFrame')||'')?params.get('returnFrame'):'0';a.href='female-pelvis-clinical.html?'+new URLSearchParams({vagcase:returnVag,frame:f,pelvisOrigin:'female'})+'#cysts';a.textContent='‹ К МР-примеру';}}
  const returnCc=params.get('returnCc');
  if(returnCc&&/^[a-z0-9-]{1,60}$/.test(returnCc)){const a=document.querySelector('.viewerTop .viewerBack');if(a){const f=/^\d{1,2}$/.test(params.get('returnFrame')||'')?params.get('returnFrame'):'0',diff=params.get('returnCcKind')==='diff';a.href='cervical-cancer.html?'+new URLSearchParams(diff?{ccdiff:returnCc,diffFrame:f,pelvisOrigin:'female'}:{ucase281:returnCc,frame:f,pelvisOrigin:'female'})+(diff?'#cc9-diff':'#real281');a.textContent='‹ К МР-примеру';}}
  const returnEc=params.get('returnEc');
  if(returnEc&&/^[a-z0-9-]{1,60}$/.test(returnEc)){const a=document.querySelector('.viewerTop .viewerBack');if(a){const f=/^\d{1,2}$/.test(params.get('returnFrame')||'')?params.get('returnFrame'):'0',diff=params.get('returnEcKind')==='diff';a.href='endometrial-cancer.html?'+new URLSearchParams(diff?{ecdiff:returnEc,diffFrame:f,pelvisOrigin:'female'}:{ucase281:returnEc,frame:f,pelvisOrigin:'female'})+(diff?'#ec8-differential':'#real281');a.textContent='‹ К МР-примеру';}}
  const returnAdeno=params.get('returnAdeno');
  if(returnAdeno&&/^[a-z0-9-]{1,60}$/.test(returnAdeno)){const a=document.querySelector('.viewerTop .viewerBack');if(a){a.href='adenomyosis.html?'+new URLSearchParams({caseAdeno:returnAdeno,frame:/^\d{1,2}$/.test(params.get('returnFrame')||'')?params.get('returnFrame'):'0',pelvisOrigin:'female'});a.textContent='‹ К МР-примеру';}}
  const returnMyoma=params.get('returnMyoma');
  if(returnMyoma&&/^[a-z0-9-]{1,60}$/.test(returnMyoma)){const a=document.querySelector('.viewerTop .viewerBack');if(a){a.href='fibroids.html?'+new URLSearchParams({caseMyoma:returnMyoma,frame:/^\d{1,2}$/.test(params.get('returnFrame')||'')?params.get('returnFrame'):'0',pelvisOrigin:'female'});a.textContent='‹ К МР-примеру';}}
  const returnEndo=params.get('returnEndo');
  if(returnEndo&&/^[a-z0-9-]{1,60}$/.test(returnEndo)){const a=document.querySelector('.viewerTop .viewerBack');if(a){a.href='endometriosis.html?'+new URLSearchParams({tab:'cases',endocase:returnEndo,frame:/^\d{1,2}$/.test(params.get('returnFrame')||'')?params.get('returnFrame'):'0',pelvisOrigin:'female'});a.textContent='‹ К МР-примеру';}}
  const returnOvary=params.get('returnOvary');
  if(returnOvary&&/^[a-z0-9-]{1,60}$/.test(returnOvary)){const a=document.querySelector('.viewerTop .viewerBack');if(a){a.href='orads-mri.html?'+new URLSearchParams({ovcase:returnOvary,frame:/^\d{1,2}$/.test(params.get('returnFrame')||'')?params.get('returnFrame'):'0',pelvisOrigin:'female'})+'#real';a.textContent='‹ К МР-примеру';a.title='К тому же МР-примеру';}}
  if(buttons.has(params.get('profile'))){selected.add(params.get('profile'));modeReset=true;}
  update();
  return {refresh:()=>apply(),clear,allowFocus:structure=>{if(selected.size&&!scope().visible.has(structure))clear();}};
}
