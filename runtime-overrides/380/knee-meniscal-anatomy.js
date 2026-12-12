const group = 39410;
const series = {
  652: ['652-contraste_dp', 'Аксиально'],
  653: ['653-contraste_dp', 'Сагиттально'],
  654: ['654-contraste_dp', 'Коронально'],
};

// Existing numbered frames and original pixel coordinates. Three unpaired PD
// series are reviewed independently. Approximate locations are never mirrored.
export const meniscalLandmarks = [
  {id: 1706, name: 'Передняя менискобедренная связка Хамфри', short: 'Связка Хамфри',
    note: 'От заднего рога латерального мениска к медиальному мыщелку бедренной кости, спереди от задней крестообразной связки. Сравните с соседними сагиттальными кадрами. Может отсутствовать.',
    original: [[652, 33], [653, 61], [654, 98]]},
  {id: 1707, name: 'Задняя менискобедренная связка Врисберга', short: 'Связка Врисберга',
    note: 'От заднего рога латерального мениска к медиальному мыщелку бедренной кости, позади задней крестообразной связки. Сагиттально и на задних корональных срезах проследите ход к заднему рогу. На границе прикрепления возможна короткая псевдощель.',
    original: [[652, 32], [653, 64], [654, 101]]},
  {id: 39411, name: 'Поперечная связка колена (передняя межменисковая связка)', short: 'Передняя межменисковая',
    note: 'Соединяет передние рога. Ищите низкосигнальный тяж у заднего края жирового тела Гоффа на соседних аксиальных кадрах, затем проследите прикрепления сагиттально. Переход к переднему рогу может имитировать щель.',
    expected: [[652, 34, 178, 197], [653, 66, 156, 332], [654, 94, 206, 336]]},
  {id: 39412, name: 'Передненижний подколенно-менисковый пучок', short: 'Подколенно-менисковый · передненижний',
    note: 'Дно подколенной щели. Ожидается кпереди и книзу от сухожилия подколенной мышцы, между ним и латеральным краем тела мениска. На рутинной 1,5 Т ищите на соседних латеральных сагиттальных PD, сопоставляя с аксиальными.',
    expected: [[652, 34, 111, 291], [653, 56, 284, 352], [654, 101, 129, 351]]},
  {id: 39413, name: 'Задневерхний подколенно-менисковый пучок', short: 'Подколенно-менисковый · задневерхний',
    note: 'Крыша подколенной щели. Идёт от задневерхнего края заднего рога латерального мениска над сухожилием подколенной мышцы. Тонкий тяж лучше искать латерально на сагиттальных кадрах.',
    expected: [[652, 33, 118, 291], [653, 56, 298, 327], [654, 102, 122, 330]]},
  {id: 39414, name: 'Задненижний подколенно-менисковый пучок', short: 'Подколенно-менисковый · задненижний',
    note: 'Вариабельный тонкий пучок у задненижнего края заднего рога латерального мениска. Ищите кзади и несколько медиальнее уровня двух основных пучков. Отдельные волокна на контрольных кадрах не уверенно различимы.',
    expected: [[652, 35, 136, 310], [653, 58, 305, 366], [654, 103, 134, 354]]},
  {id: 39415, name: 'Верхняя задняя менискокапсулярная связка медиального мениска', short: 'Заднее менискокапсулярное · медиально',
    note: 'От заднего края заднего рога медиального мениска к задней капсуле. На рутинной PD оценивайте непрерывность и контур в серии соседних сагиттальных кадров. Это контроль области рамп-повреждения.',
    expected: [[652, 35, 302, 307], [653, 74, 279, 362], [653, 71, 274, 353], [653, 72, 281, 357], [653, 73, 282, 362], [653, 75, 271, 365], [654, 103, 311, 351]]},
  {id: 39416, name: 'Нижняя задняя менискотибиальная связка медиального мениска', short: 'Заднее менискотибиальное · медиально',
    note: 'От нижнего края заднего рога медиального мениска к заднему краю медиального плато большеберцовой кости. На отдельных срезах тонкие волокна могут сливаться с соседними структурами.',
    expected: [[652, 36, 296, 310], [653, 74, 274, 379], [653, 71, 270, 371], [653, 72, 277, 375], [653, 73, 278, 378], [653, 75, 266, 382], [654, 103, 306, 366]]},
  {id: 39417, name: 'Заднелатеральная менискотибиальная связка', short: 'Заднелатеральная менискотибиальная',
    note: 'Ориентир от нижней периферии заднего рога латерального мениска к заднелатеральному краю большеберцового плато, медиальнее подколенной щели. На контрольных кадрах показана область поиска.',
    expected: [[652, 36, 161, 299], [653, 59, 270, 357], [654, 103, 160, 357]]},
];

export function addKneeMeniscalAnatomy(data, allSeries) {
  data.filters.knee.push({id: group, name: 'Связки менисков', parent: null, layer: null, default: false});
  data.pointPresentation ??= {};
  data.structureNotes ??= {};
  data.searchAliases ??= {};
  data.shortNames ??= {};
  data.displayNames ??= {};
  const guide = data.shoulderGuide;
  installKneeMap(data, allSeries);
  guide.guideChapters.push(['Связки менисков · контроль на PD', meniscalLandmarks.map(item => item.id)]);
  let markerId = 39410000;
  for (const {id, name, short, note, original, expected} of meniscalLandmarks) {
    data.structureNotes[id] = note + (expected ? ' ≈ означает топографический ориентир.' : ' Использованы исходные метки атласа.');
    data.searchAliases[id] = name;
    guide.catalogNames[id] = (expected ? '≈ ' : '') + name;
    if (original) {
      data.displayNames[id] = name;
      data.shortNames[id] = short;
      data.pointPresentation[id] = {filter: group, category: 'ligaments'};
    }
    for (const [code, frame, x, y] of expected ?? []) {
      const [sid] = series[code];
      const target = allSeries.find(entry => entry.id === sid)?.frames.find(item => item.sourceFrame === frame);
      if (!target || x < 0 || y < 0 || x >= target.width || y >= target.height) continue;
      const slices = data.seriesSlices[sid] ??= {};
      const slice = slices[target.annotation] ??= {points: [], regions: []};
      (slice.points ??= []).push({id: markerId++, structure: id, x, y, filter: group, category: 'ligaments',
        name: '≈ ' + name, shortName: '≈ ' + short, approximate: true, provenance: 'meniscal-topography-pd'});
    }
  }
}

export function renderMeniscalGuide() {
  const box = document.getElementById('meniscal-pd-links');
  const dialog = box?.closest('dialog');
  if (!box || !dialog) return;
  const params = new URLSearchParams(location.search);
  const fromZip = params.has('zipReturn');
  attachmentReturn();
  for (const {id, name, original, expected} of meniscalLandmarks) {
    const row = document.createElement('p');
    const label = document.createElement('strong');
    label.textContent = (expected ? '≈ ' : '') + name + ' · ';
    row.append(label);
    (original ?? expected).filter(([code], i, all) => all.findIndex(entry => entry[0] === code) === i).forEach(([code, frame], i) => {
      const [sid, plane] = series[code];
      const route = new URLSearchParams({series: sid, frame, structure: id});
      if (fromZip) route.set('zipReturn', '1');
      const anchor = document.createElement('a');
      anchor.href = 'knee-mri.html?' + route;
      anchor.textContent = plane;
      if (i) row.append(' · ');
      row.append(anchor);
    });
    box.append(row);
  }
  if (fromZip) {
    const back = document.querySelector('.viewerBack');
    back.href = 'knee.html#zipKnee';
    back.textContent = '‹ К ZIP';
    back.setAttribute('aria-label', 'Вернуться к сравнению ZIP');
  }
  if (params.get('meniscal') === 'pd') {
    box.closest('details').open = true;
    dialog.showModal();
    box.scrollIntoView({block: 'nearest'});
  }
}

// Only navigate to source-labelled slices. Do not copy a point between planes.
function installKneeMap(data, seriesList) {
  const box=document.querySelector('#knee-map'), select=document.querySelector('#knee-landmark');
  if(!box || !select) return;
  const names={1715:'Медиопателлярная синовиальная складка',1716:'Наднадколенниковая синовиальная складка'};
  Object.assign(data.displayNames,names);
  Object.assign(data.shoulderGuide.catalogNames,names);
  const links=document.querySelector('#knee-planes');
  const index=new Map();
  for(const s of seriesList) for(const f of s.frames) {
    for(const p of data.slices[f.annotation]?.points??[]){
      if(![1703,1704,1705,1708,1709,1710,1712,1713,1718,1719,1722,1286,1283,9473,9470,9850,1715,1716,1725].includes(p.structure))continue;
      if(!index.has(p.structure))index.set(p.structure,{name:data.displayNames[p.structure]||p.name,bySeries:new Map()});
      const {bySeries}=index.get(p.structure);
      if(!bySeries.has(s))bySeries.set(s,[]);
      bySeries.get(s).push(f.sourceFrame);
    }
  }
  for(const [id,item] of [...index].sort((a,b)=>a[1].name.localeCompare(b[1].name,'ru')))select.add(new Option(item.name,id));
  function refresh(){
    links.replaceChildren();
    const id=Number(select.value);
    for(const [s,numbers] of index.get(id)?.bySeries??[]){
      const frame=numbers[Math.floor(numbers.length/2)];
      const a=document.createElement('a');
      a.href='knee-mri.html?'+new URLSearchParams({series:s.id,frame,structure:id});
      a.textContent=s.title+' · '+frame;
      a.style.cssText='display:block;padding:11px 0;color:#9bded5;border-bottom:1px solid #345';
      links.append(a);
    }
  }
  const current=Number(new URLSearchParams(location.search).get('structure'));
  if(index.has(current))select.value=String(current);
  else if(index.has(1710))select.value='1710';
  select.onchange=refresh;
  refresh();
  document.querySelector('#knee-jump').onclick=()=>{
    box.open=true;
    const dialog=box.closest('dialog');
    if(!dialog.open)dialog.showModal();
    box.scrollIntoView({block:'start'});
  };
  if(new URLSearchParams(location.search).get('map')==='1')document.querySelector('#knee-jump').click();
}

// Return only to known comparison panels, preserving the selected anatomical row.
function attachmentReturn(){
 const q=new URLSearchParams(location.search),key=q.get('attachment');
 if(!['0','1'].includes(key))return;
 const back=document.querySelector('.viewerBack');
 if(!back)return;
 const path=new URLSearchParams({attachment:key});
 for(const name of ['plate','pin','example'])if(/^\d{1,2}$/.test(q.get(name)))path.set(name,q.get(name));
 back.href='knee.html?'+path+(key==='1'?'#zipKnee':'#rampClassification335');
 back.textContent='‹ '+(key==='1'?'ZIP':'RAMP');
}
