import {spaceMap} from './pelvis-stage10-data.js';
import {APP_VERSION} from './app-version-data.js';

const AX = '312-contraste_';
const SAG = '313-contraste_';
const COR = '314-contraste_';
export const startFrames = {[AX]: 23, [SAG]: 73, [COR]: 183};
export const landmarks = [
  ["Мочевой пузырь", AX, 14, 3370],
  ["Шейка мочевого пузыря", AX, 19, 3374],
  ["Семенные пузырьки", AX, 12, 3609],
  ["Основание простаты", AX, 18, 3617],
  ["Средняя треть простаты", AX, 23, 3616],
  ["Верхушка простаты", AX, 29, 3621],
  ["Мембранозная уретра", SAG, 71, 9735],
  ["Наружный уретральный сфинктер", AX, 32, 3683],
  ["Фасция Денонвилье", AX, 23, 2104],
  ["Лобково-прямокишечная мышца", AX, 31, 2130],
  ["Внутренний анальный сфинктер", AX, 36, 2848],
  ["Наружный анальный сфинктер", AX, 36, 2135],
  ["Промежностное тело", SAG, 72, 3707],
  ["Седалищно-анальная ямка", AX, 38, 3722],
  ["Запирательные лимфоузлы", AX, 14, 5488],
];

export function prepareMalePelvis(series, annotations, jumpTo, getPanels) {
  document.querySelector('[data-app-version]').textContent = APP_VERSION;
  annotations.searchAliases = {
    2104: 'фасция денонвилье прямокишечно-простатическая фасция',
    3621: 'апекс простаты',
    9735: 'мужская уретра перепончатая уретра',
    5488: 'запирательные лимфоузлы запирательные узлы',
    9660: 'нейроваскулярный сосудисто нервный пучок простаты',
    2128: 'переднемедиальный отдел леватора ориентир тазового дна',
    9733: 'интрамуральная препростатическая уретра',
    9717: 'проксимальная простатическая уретра',
    9719: 'дистальная простатическая уретра',
    9737: 'губчатая уретра',
  };
  annotations.structureNotes = {
    2104: 'Ориентир перед прямой кишкой. В отдельных аксиальных и сагиттальных срезах на уровне простаты отмечает ожидаемое положение фасции Денонвилье. На остальных срезах это общий параректальный ориентир, не подтверждённая фасция.',
    2128: 'Ориентировочная точка переднемедиального отдела тазового дна.',
    9660: 'Топографический ориентир сосудисто-нервного пучка около простаты; не сегментация отдельных нервов.',
  };
  for (const plane of series) {
    for (const frame of plane.frames) {
      const level = frame.sourceFrame;
      const fascia = (plane.id === AX && level >= 20 && level <= 27) ||
        (plane.id === SAG && level <= 73);
      for (const point of annotations.slices[frame.annotation]?.points ?? []) {
        if (point.structure === 2104) {
          point.name = fascia ? 'Ориентир фасции Денонвилье' : 'Передний параректальный ориентир';
          point.approximate = true;
        }
        if (point.structure === 9660) {
          point.name = 'Ориентир сосудисто-нервного пучка простаты';
          point.approximate = true;
        }
        if (point.structure === 2128) {
          point.name = 'Переднемедиальный отдел тазового дна';
          point.approximate = true;
        }
      }
    }
  }

  const dialog = document.querySelector('#landmarkDialog');
  const list = document.createElement('ul');
  for (const [title, seriesId, frame, structure] of landmarks) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = title;
    button.addEventListener('click', () => {
      jumpTo(seriesId, frame, structure);
      dialog.close();
    });
    item.append(button);
    list.append(item);
  }
  document.querySelector('#landmarks').append(list);
  document.querySelector('#landmarkButton').addEventListener('click', () => dialog.showModal());
  return setupMalePelvisProfiles(series, annotations, jumpTo, getPanels);
}

// Profiles reuse original point IDs, never create a contour from a point.
const rectalIds = [2822,2829,2840,2838,2850,2823,2839,2827,2825,2826];
const floorMuscles = [2124,2131,2125,2130,2134,2832,2115,2128,2129,2135,2848,3683,3713,3714,3719,3715,2270,2269];
const perinealSpaces = [3722,3723,3724,2139,3716,2133,3718,3711,3707,3708,3710,3709];
export const malePelvisProfiles = [
  {id:'prostate',title:'Простата',description:'Зоны по Макнилу (McNeal), капсула, основание, верхушка, семенные пузырьки и прилежащие ориентиры.',groups:[579,580],structures:[3604,9731,3374,9733,9717,9719,3675,9735,3683,2104]},
  {id:'urinary',title:'Мочевой пузырь и уретра',description:'Мочеточники, треугольник, шейка, все размеченные сегменты мужской уретры.',groups:[576,577],structures:[3683,3654,3655,3637]},
  {id:'rectum',title:'Прямая кишка и мезоректум',description:'Прямая кишка, аноректальный переход, параректальная топография. Мезоректальная фасция отдельно не сегментирована.',groups:[],structures:[...rectalIds,3825,3826,2101,2120,2121,2104,2130,2848,2135,5501,5471]},
  {id:'fascia',title:'Фасции и пространства',description:'Висцеральная, париетальная, предкрестцовая фасции и клетчаточные пространства; тонкие фасции — ориентиры, не заполненные маски.',groups:[571,575],structures:[110,2123]},
  {id:'floor',title:'Мышцы тазового дна',description:'Леватор и его части, сфинктеры, промежностные мышцы и фасциальные ориентиры.',groups:[],structures:[...floorMuscles,...perinealSpaces,2123,2112,2122,2132,3717,3712]},
  {id:'anal',title:'Анальный сфинктерный комплекс',description:'Внутренний и наружный сфинктеры, лобково-прямокишечная мышца, анальный канал и окружающая клетчатка.',groups:[],structures:[2135,2848,2130,2124,2838,2840,2850,3722,3723,2139,9199]},
  {id:'vessels',title:'Артерии и вены',description:'Подвздошные, прямокишечные, половые, мочепузырные сосуды и венозные сплетения.',groups:[583,584],structures:[]},
  {id:'nerves',title:'Нервы',description:'Крестцовое сплетение, запирательный, седалищный, половой и другие исходные точки; мелкие ветви могут быть лишь топографическими ориентирами.',groups:[585],structures:[9660]},
  {id:'nodes',title:'Лимфоузлы',description:'Исходные точки групп узлов. Для цветовых территорий используйте отдельную кнопку «Зоны лимфоузлов».',groups:[582],structures:[]},
  {id:'genital',title:'Половой член и мошонка',description:'Яички, придатки, семявыносящие протоки, пещеристые тела и ориентиры промежности.',groups:[578],structures:[9737,3697,3714,3715,2062]},
  {id:'bones',title:'Кости и суставы',description:'Кости и сочленения таза, крестец, копчик и связки.',groups:[572,573],structures:[]},
  {id:'overview',title:'Общая анатомия',description:'Тазовая полость и поверхностные области; исходные группы и поиск остаются в меню «Анатомия».',groups:[570],structures:[]},
];

const planeTitles = {[AX]:'Аксиально',[SAG]:'Сагиттально',[COR]:'Фронтально'};
const preferredTargets = {2104:{[AX]:23,[SAG]:71},3616:{[AX]:23,[SAG]:71,[COR]:183},
  3617:{[AX]:18,[SAG]:71,[COR]:183},3621:{[AX]:29,[SAG]:71},
  9735:{[AX]:32,[SAG]:71,[COR]:185},2130:{[AX]:31,[SAG]:73,[COR]:195},
  2848:{[AX]:36,[SAG]:71,[COR]:195},2135:{[AX]:36,[SAG]:73,[COR]:199},
  9660:{[AX]:23,[SAG]:77,[COR]:189}};
const displayNames = {2104:'Передний параректальный ориентир / фасция Денонвилье (условно)',
  2128:'Переднемедиальный отдел тазового дна (ориентир)',
  9660:'Сосудисто-нервный пучок простаты (ориентир)'};

export function indexMalePelvisStructures(series, annotations) {
  const index = new Map();
  for (const plane of series) for (const frame of plane.frames) {
    for (const p of annotations.slices[frame.annotation]?.points ?? []) {
      if (!index.has(p.structure)) index.set(p.structure,{id:p.structure,filter:p.filter,name:displayNames[p.structure]??p.name,planes:new Map(),count:0});
      const item = index.get(p.structure);
      if (!item.planes.has(plane.id)) item.planes.set(plane.id,[]);
      const frames = item.planes.get(plane.id);
      if (frames.at(-1)!==frame.sourceFrame) frames.push(frame.sourceFrame);
      item.count++;
    }
  }
  for (const item of index.values()) for (const [id,frames] of item.planes) {
    const preferred=preferredTargets[item.id]?.[id];
    frames.sort((a,b)=>a-b);
    // Use only frames where the original point exists. Never invent a coordinate.
    if (preferred!==undefined && frames.includes(preferred)) item.planes.set(id,{frames,target:preferred});
    else item.planes.set(id,{frames,target:frames[Math.floor((frames.length-1)/2)]});
  }
  return index;
}

export function resolveMalePelvisProfiles(selected,index) {
  const profiles=malePelvisProfiles.filter(p=>selected.has(p.id));
  const groups=new Set(profiles.flatMap(p=>p.groups));
  const explicit=new Set(profiles.flatMap(p=>p.structures));
  const visible=new Set(),filters=new Set(),hidden=new Set();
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

export function applyMalePelvisProfile(ann,scope,resetMode=false) {
  const active=ann.active();active.clear();for(const id of scope.filters) active.add(id);
  ann.hiddenStructures=setOf(scope.hidden);
  ann.selected=null;ann.fieldSelection=null;ann.regionOnly=false;
  if (resetMode) {ann.on=true;ann.names=false;ann.markers=true;ann.masks=false;}
  ann.syncSwitches();ann.filtersUI();ann.render();
}

function make(tag,text) {const el=document.createElement(tag);if(text!==undefined)el.textContent=text;return el;}
function setupMalePelvisProfiles(series, annotations, jumpTo, getPanels) {
  const host=document.querySelector('#pelvisProfiles');
  if(!host||!getPanels)return null;
  const index=indexMalePelvisStructures(series,annotations);
  const selected=new Set(),baseline=[];
  let modeReset=false;
  const controls=host.querySelector('.pelvisProfileButtons'),status=host.querySelector('.pelvisProfileStatus');
  const details=host.querySelector('.pelvisProfileDetails');
  const guide=document.querySelector('#pelvisStructureDialog'),structureSearch=guide.querySelector('input[type="search"]');
  const results=guide.querySelector('.pelvisStructureResults'),count=guide.querySelector('.pelvisStructureCount');
  const buttons=new Map(),scope=()=>resolveMalePelvisProfiles(selected,index);
  let lastAppliedPanels=new WeakSet();
  function apply({changed=false}={}) {
    if(!selected.size)return;
    const resolved=scope();
    getPanels().forEach((panel,i)=>{
      if(!panel.ann)return;
      if(!baseline[i])baseline[i]=baseline[0]??snapshot(panel.ann);
      if(changed||!lastAppliedPanels.has(panel)){
        applyMalePelvisProfile(panel.ann,resolved,modeReset);
        lastAppliedPanels.add(panel);
      }
    });
    modeReset=false;
  }
  function update() {
    for(const [id,b] of buttons)b.setAttribute('aria-pressed',String(selected.has(id)));
    const resolved=scope();
    const chosen=malePelvisProfiles.filter(p=>selected.has(p.id));
    status.textContent=selected.size ? (selected.size<=2?chosen.map(p=>p.title).join(' · '):'Выбрано профилей: '+selected.size)+' — '+resolved.visible.size+' структур' : 'Свободный выбор в меню «Анатомия»';
    details.textContent=selected.size ? malePelvisProfiles.filter(p=>selected.has(p.id)).map(p=>p.description).join(' ') : 'Выбирайте несколько тем одновременно. При первом включении профиль показывает точки; подписи включаются над снимком. При снятии всех профилей возвращается предыдущий выбор.';
  }
  function clear() {
    selected.clear();
    getPanels().forEach((panel,i)=>{if(panel.ann&&baseline[i])restore(panel.ann,baseline[i]);});
    baseline.length=0;lastAppliedPanels=new WeakSet();modeReset=false;update();
  }
  for(const profile of malePelvisProfiles){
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
  host.querySelector('.pelvisStructureOpen').onclick=()=>{renderGuide();guide.showModal();};
  if(typeof location!=='undefined'){
    const params=new URLSearchParams(location.search);
    // The immersive viewer hides .intro. Reuse its existing visible Back slot
    // so contextual return does not add a row or shrink the MRI viewport.
    const showReturn=back=>{
      const slot=document.querySelector('.viewerTop .viewerBack');
      if(slot){slot.href=back.href;slot.textContent=back.textContent;slot.title=back.textContent;slot.setAttribute('aria-label',back.textContent);}
      else document.querySelector('.intro')?.append(back);
    };
    if(params.get('returnNavigator11')==='1'){const back=make('a','‹ К диагностическому навигатору');back.href='male-pelvis-navigator.html';showReturn(back);}
    const requested=params.get('profile');
    if(buttons.has(requested)){selected.add(requested);modeReset=true;}
    const postProstate=params.get('returnPostProstate');
    if(/^[a-z][a-z0-9-]{0,59}$/.test(postProstate||'')){
      const back=make('a','‹ К примеру после лечения простаты');
      const route=new URLSearchParams({case338:postProstate,frame:/^\d{1,2}$/.test(params.get('returnFrame')||'')?params.get('returnFrame'):'0'});
      if(/^\d{1,2}$/.test(params.get('returnPair')||''))route.set('pair',params.get('returnPair'));
      back.href='prostate-recurrence.html?'+route+'#real338';
      showReturn(back);
    }
    const caseId=params.get('returnCase'),sector=params.get('returnSector');
    const rectal=params.get('returnRectal'),rectalFrame=params.get('returnFrame');
    const perianal=params.get('returnPerianal');
    const stage10=params.get('returnStage10'),case10=params.get('return10Case'),frame10=params.get('return10Frame');
    if(['testis','presacral','spaces'].includes(stage10)&&/^[a-z0-9-]{1,80}$/.test(case10||'')){
      const back=make('a','‹ К той же карточке этапа 10');
      const frame=/^[0-9]{1,2}$/.test(frame10||'')?frame10:'0';
      if(stage10==='spaces'){
        const row=spaceMap.find(([level,space])=>level+'-'+space===case10);
        if(row)back.href='peritoneum-spaces.html?'+new URLSearchParams({pelvisOrigin:'male',sex262:'male',level262:row[0],space262:row[1]})+'#atlas';
      }else if(case10.startsWith('topic-'))back.href=(stage10==='testis'?'testis-benign.html':'presacral-masses.html')+'?'+new URLSearchParams({pelvisOrigin:params.get('returnOrigin')==='female'?'female':'male',topic10:case10.slice(6),frame})+(stage10==='testis'?'#stage10Topics':'#stage10PresacralTopics');
      else if(stage10==='testis')back.href='testis-benign.html?'+new URLSearchParams({pelvisOrigin:'male',testisCase:case10,frame})+'#case305-'+case10;
      else back.href='presacral-masses.html?'+new URLSearchParams({pelvisOrigin:params.get('returnOrigin')==='female'?'female':'male',presacralCase:case10,frame})+'#presacralCases';
      if(back.hasAttribute('href'))showReturn(back);
    }
    const uPage=params.get('returnUrinary'),uCase=params.get('returnUC'),uFrame=params.get('returnUF');
    if(['bladder','urethra'].includes(uPage)&&/^[a-z0-9-]{1,60}$/.test(uCase||'')){
      const back=make('a','‹ К тому же урологическому примеру');
      back.href=(uPage==='bladder'?'virads.html':'male-urethra.html')+'?'+new URLSearchParams({pelvisOrigin:params.get('returnOrigin')==='female'?'female':'male',urinaryCase:uCase,frame:/^[0-9]{1,2}$/.test(uFrame||'')?uFrame:'0'})+'#examples';
      showReturn(back);
    }

    if(perianal&&/^[A-Za-z0-9-]{1,60}$/.test(perianal)){
      const back=make('a','‹ К тому же МР-примеру свища');
      back.href='perianal-cases.html?case252='+encodeURIComponent(perianal)+'&pelvisOrigin='+(params.get('returnOrigin')==='female'?'female':'male')+(rectalFrame&&/^\d{1,2}$/.test(rectalFrame)?'&frame='+rectalFrame:'')+'#cases';
      showReturn(back);
    }
    const postRectal=params.get('returnPostRectal'),postScenario=params.get('returnPostScenario');
    if(postRectal&&/^[A-Za-z0-9-]{1,60}$/.test(postRectal)){
      const back=make('a','‹ К тому же МР-примеру после лечения прямой кишки');
      back.href='rectal-post-treatment.html?pelvisOrigin='+(params.get('returnOrigin')==='female'?'female':'male')+'&postCase='+encodeURIComponent(postRectal)+(['neoadjuvant','postoperative','surveillance'].includes(postScenario)?'&scenario='+postScenario:'')+(rectalFrame&&/^\d{1,2}$/.test(rectalFrame)?'&frame='+rectalFrame:'')+'#cases';
      showReturn(back);
    }
    if(rectal&&/^[A-Za-z0-9-]{1,60}$/.test(rectal)){
      const back=make('a','‹ К тому же МР-примеру прямой кишки');
      back.href='rectal-cancer.html?pelvisOrigin='+(params.get('returnOrigin')==='female'?'female':'male')+'&case252='+encodeURIComponent(rectal)+'&tab252=cases'+(rectalFrame&&/^\d{1,2}$/.test(rectalFrame)?'&frame='+rectalFrame:'')+'#cases';
      showReturn(back);
    }
    if((caseId&&/^[A-Za-z0-9-]{1,60}$/.test(caseId))||(sector&&/^[A-Za-z0-9-]{1,30}$/.test(sector))){
      const back=make('a',caseId?'‹ К тому же МР-примеру простаты':'‹ К выбранному сектору PI-RADS');
      back.href='prostate-cancer.html?pelvisOrigin=male&'+(caseId?'case338='+encodeURIComponent(caseId)+(rectalFrame&&/^\d{1,2}$/.test(rectalFrame)?'&frame='+rectalFrame:'')+'#real338':'sector='+encodeURIComponent(sector)+'#zones');
      showReturn(back);
    }
  }
  update();
  return {refresh:()=>apply(),clear,allowFocus:structure=>{if(selected.size&&!scope().visible.has(structure))clear();}};
}
