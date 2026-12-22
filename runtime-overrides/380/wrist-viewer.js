import {addNerveLevels} from './wrist-nerve-levels.js';
import {russianLigamentNames} from './wrist-ligament-names.js';
import {addWristLigamentReview} from './wrist-ligament-review.js';
import {wristLandmarks,wristShortNames} from './wrist-landmarks.js';

export function configureWristViewer(data) {
  addWristLigamentReview(data);
  addNerveLevels(data);
  russianLigamentNames(data);
  configureWristGroups(data);
  data.wristLandmarks = wristLandmarks;
  data.wristProfileModes = true;
  data.masksInPoints = true;
  data.infoCategories = ['bones','cartilage','ligaments','nerves','arteries','veins','muscles','organs'];
  data.infoCategoryNames = {veins:'Вены',organs:'Мягкие ткани'};
  data.displayNames = {...data.displayNames, 2404:'Влагалище сухожилия разгибателя мизинца'};
}

export function wristLabels(layer, points) {
  if (layer.wristAllLabels || !layer.data.wristLandmarks || layer.v.series.group !== 'multiplanar') return points;
  const series = layer.displayedSeries || layer.v.series;
  const frame = layer.displayedFrame.sourceFrame;
  const selectedPreset = Object.hasOwn(wristLandmarks,layer.wristLandmark) ? wristLandmarks[layer.wristLandmark] : undefined;
  const nearest = Object.values(wristLandmarks)
    .filter(preset=>!preset.group && (preset.series===series.id || series.id.endsWith('_') && preset.series===series.id+'dpfs'))
    .sort((a,b)=>Math.abs(a.frame-frame)-Math.abs(b.frame-frame))[0];
  const selectedSeries = selectedPreset?.series;
  const landmark = selectedSeries===series.id || selectedSeries===series.id+'dpfs' ? selectedPreset : nearest;
  const ids = landmark?.structures ?? [];
  const labeled = points.filter(point=>ids.includes(point.structure) || point.structure===layer.selected);
  return labeled.map(point=>{
    const short = wristShortNames[point.structure];
    return short ? {...point,name:(point.approximate?'≈ ':'')+short} : point;
  });
}

export function selectWristLandmark(layer, key) {
  const viewer = layer.v;
  if (!Object.hasOwn(wristLandmarks,key) || !layer.data.wristLandmarks || viewer.series.group!=='multiplanar') return;
  const landmark = wristLandmarks[key];
  const series = layer.data.seriesIndex.find(row=>row.id===landmark.series);
  if (!series) return;
  const index = series.frames.findIndex(frame=>frame.sourceFrame===landmark.frame);
  if (index<0) return;
  layer.wristLandmark = key;
  layer.selected = null;
  layer.labelPage = 0;
  layer.setMode('labels',true);
  if (viewer.series!==series) {
    viewer.select.value = series.id;
    viewer.select.onchange();
  }
  for (const point of layer.slice(series.frames[index],series).points) {
    if (!landmark.structures.includes(point.structure)) continue;
    layer.active().add(point.filter);
    layer.hiddenStructures.delete(point.structure);
  }
  viewer.move(index);
  layer.syncSwitches();
  layer.filtersUI();
  layer.render();
}


export function mountWristLandmarks(layer) {
  const input = layer.controls.querySelector('.search');
  input.placeholder = 'Найти структуру в текущем наборе…';
  if (layer.v.series.group!=='multiplanar') return;
  const guide = document.createElement('label');
  guide.className = 'wrist-guide';
  guide.append(document.createTextNode('Контрольный срез · три плоскости'));
  const select = document.createElement('select');
  select.append(new Option('Выберите ориентир',''));
  const groups = new Map();
  for (const [key,{title,group='Основные ориентиры'}] of Object.entries(wristLandmarks)) {
    if (!groups.has(group)) {
      const options = document.createElement('optgroup');
      options.label = group;
      groups.set(group,options);
      select.append(options);
    }
    groups.get(group).append(new Option(title,key));
  }
  select.onchange = ()=>{
    if (!select.value) return;
    selectWristLandmark(layer,select.value);
    select.value = '';
    layer.controls.close();
  };
  guide.append(select);
  const label = document.createElement('label');
  label.className = 'wrist-all-labels';
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.onchange = ()=>{
    layer.wristAllLabels = checkbox.checked;
    layer.labelPage = 0;
    layer.drawOverlay();
    layer.controls.close();
  };
  label.append(checkbox,document.createTextNode('Все подписи'));
  const examples = document.createElement('nav');
  examples.className = 'wrist-guide';
  examples.setAttribute('aria-label','Сравнение с патологией');
  const topics = [
    ['Разгибатели','extensor-compartments'],
    ['Карпальный канал','carpal-tunnel'],
    ['Канал Гийона','guyon-canal'],
    ['Ганглии','dorsal-ganglion'],
    ['Переломы и хрящ','scaphoid-occult'],
    ['Синовия и артриты','wrist-synovitis']
  ];
  for (const [title,id] of topics) {
    const link = document.createElement('a');
    link.href = 'wrist-clinical.html#'+id;
    link.textContent = title;
    examples.append(link);
  }
  const more=document.createElement('details'),summary=document.createElement('summary');
  more.className='wristExamples';summary.textContent='Сравнить с патологией';
  more.append(summary,examples);
  input.placeholder='Найти структуру во всех сериях…';
  input.after(guide,more,label);
  layer.controls.addEventListener('click',event=>{
    if(event.target.closest('.groupOpen,.groupBack'))layer.controls.querySelector('.drawerBody').scrollTop=0;
  });
  layer.menuButton.addEventListener('click',()=>{layer.controls.querySelector('.drawerBody').scrollTop=0});
}

// Keep the source IDs and parent links used by saved filters and landmarks.
function configureWristGroups(data){
 const rows=[
  [91271,'tfccDisc','ТФХК'],[91270,'ligament','Связки запястья'],
  [1253,'bone'],[1258,'joint'],[15422,'ring'],[1261,'tendon','Сухожилия'],
  [1263,'wristSheath','Сухожильные влагалища'],[1266,'nerve'],[15421,'wristTunnel'],
  [1260,'muscle'],[1262,'fascia','Фасции и апоневрозы'],[1264,'vessel'],[1265,'vein'],[1252,'layers'],
  [1254,'radius'],[1255,'ulna'],[1256,'carpus'],[1257,'metacarpal'],
  [91311,'tfccDisc'],[91312,'radioulnar'],[91313,'ring'],[91314,'ligament'],[91315,'wristSheath','Футляр локтевого разгибателя кисти (ECU)'],
  [91301,'carpus','Ладьевидно-полулунная и полулунно-трёхгранная связки'],
  [91302,'volar'],[91303,'dorsal'],[91304,'ligament'],[1259,'layers','Общие ориентиры связок'],
  [15501,'wristBand'],[15601,'wristTriad'],[15602,'radialColumn','Связки ладьевидной, трапеции и трапециевидной костей'],
  [15603,'carpalPair'],[15604,'thumb'],[15605,'metacarpal'],[39001,'pisiform'],[39002,'deepBand'],[39003,'intermetacarpal']
 ];
 const filters=data.filters['wrist-mri-3d'];
 for(const [order,[id,key,name]] of rows.entries()){
  const f=filters.find(item=>item.id===id);
  if(!f)continue;
  f.menuGlyph=key;f.menuOrder=order;if(name)f.name=name;
 }
 filters.sort((a,b)=>(a.menuOrder??99)-(b.menuOrder??99));
}
