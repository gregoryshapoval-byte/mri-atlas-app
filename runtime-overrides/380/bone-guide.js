import {tools,essentials} from './bone-tools.js';
import {regions} from './anatomy-regions.js';
import {marrowViewer} from './marrow-viewer.js';
import {cases as diffuse} from './bone-diffuse.js';
import {cases as red} from './bone-red.js';
import {cases as edema} from './bone-edema.js';
import {cases as fractures} from './bone-fractures.js';
import {cases as subchondral} from './bone-subchondral.js';
import {cases as patterns} from './bone-patterns.js';
import {cases as infection} from './bone-infection.js';
import {cases as mimics} from './bone-mimics.js';
import {cases as cysts} from './bone-cysts.js';
import {cases as multiple} from './bone-multiple.js';

const modules={diffuse,red,edema,fractures,subchondral,patterns,infection,mimics,cysts,multiple};
const labels={
  kind:{diffuse:'Диффузное',normal:'Норма',focus:'Очаг',many:'Многоочаговое',edema:'Отёкоподобное',
    plate:'Субхондральное',break:'Перелом',levels:'Кистозное',ulcer:'У язвы'},
  site:{spine:'Позвоночник',knee:'Колено',si:'КПС',sacrum:'Крестец',hip:'Бедро у таза',foot:'Стопа'},
  signal:{low:'Т1 снижен относительно фона',disc:'Т1 близок к диску или ниже',above:'Т1 выше диска',
    fat:'Т1 высокий, как у жира',bright:'Т1 повышен',kept:'Т1 сохранён у язвы',
    water:'Отёк на Т2 FS / STIR',line:'Тёмная линия на фоне отёка',
    band:'Тёмная зона под хрящом на Т2 FS',dark:'Низкий на Т1 и Т2',
    levels:'Уровни жидкости на Т2 FS',dixon:'Очаги на водной серии Dixon'}
};
// Tags describe the published series, never the independent sample report.
function example(path,name,kind,site,signal) {
  const [module,id,frameId]=path.split('/');
  const data=modules[module];
  const group=data.groups.find(g=>g.id===id);
  const index=group.frames.findIndex(f=>f[0]===frameId);
  return {module,data,group,index,frame:group.frames[index],name,kind:kind.split(' '),site:[site],signal:signal.split(' ')};
}
const pairs=[
  {id:'plate',title:'SIFK и SIF-ON',key:'На Т2 FS проследите промежуток между линией перелома и суставной поверхностью. Светлый мозг над линией и широкая тёмная зона у пластинки имеют разное прогностическое значение.',items:[
    example('subchondral/sifk/12b','SIFK','plate break edema','knee','water line'),
    example('subchondral/sif-on/17b','SIF-ON','plate break edema','knee','water band')]},
  {id:'blood',title:'Низкий Т1 при анемии и замещении',key:'Сравните тела с дисками. В полном разборе проверьте падение сигнала в противофазе, высоту тел и состояние канала. Один низкий Т1 не определяет причину.',items:[
    example('diffuse/anemia/3a','Анемия','diffuse','spine','disc'),
    example('diffuse/replacement/2a','Замещение','diffuse','spine','disc')]},
  {id:'background',title:'Фон позвонков и миелофиброз',key:'Сравните несколько уровней с неизменёнными дисками. При резко тёмном фоне на Т1 проверьте Т2 без подавления жира.',items:[
    example('diffuse/baseline/4a','Обычный фон','normal','spine','above'),
    example('diffuse/dark/19c','Миелофиброз','diffuse','spine','disc dark')]},
  {id:'si',title:'Отёк у крестцово-подвздошного сустава',key:'При сходной яркости на STIR уточните топографию во второй плоскости, ищите эрозии и учитывайте срок после родов.',items:[
    example('patterns/active/1-stir','Сакроилиит','plate edema','si','water'),
    example('patterns/postpartum/16-stir','После родов','plate edema','si','water')]},
  {id:'stress',title:'Переломы после облучения',key:'В крестце ищите линию в боковой массе, в шейке бедра проверьте вколачивание. В обоих случаях отдельно оцените наличие опухолевого компонента.',items:[
    example('fractures/sacrum/2b','Крестец','break edema','sacrum','line water'),
    example('fractures/neck/9c','Шейка бедра','break edema','hip','water')]},
  {id:'foot',title:'Отёк стопы и распределение нагрузки',key:'Сравните локальную реакцию у прикрепления фасции с разобщёнными участками в нескольких костях после иммобилизации.',items:[
    example('edema/heel/12b','Энтезопатия','edema','foot','water'),
    example('edema/disuse/32b','Разгрузка','edema many','foot','water')]},
  {id:'ulcer',title:'Кость у язвы стопы',key:'Проследите связь язвы с костью. Сохранённый Т1 при отёке рядом с инфекцией мягких тканей не исключает раннего остеомиелита.',items:[
    example('infection/heel/15a','Пятка','ulcer edema','foot','low water'),
    example('infection/early/16a','V плюсневая','ulcer edema','foot','kept water')]},
  {id:'levels',title:'Уровни жидкости у колена',key:'Оцените долю полостей, перегородки, солидные узлы и целость кортикального слоя. Уровни жидкости встречаются в обоих примерах.',items:[
    example('cysts/abc/3b','Аневризмальная киста','levels focus','knee','levels'),
    example('cysts/danger/10b','Остеосаркома','levels focus','knee','levels')]},
  {id:'vascular',title:'Гемангиомы позвонка',key:'Светлый сигнал на Т1 и вертикальные трабекулы помогают узнать типичный вариант. При низком Т1 проверьте структуру по КТ и динамику.',items:[
    example('mimics/typical/2c','Типичная','focus','spine','bright'),
    example('mimics/atypical/4a','Атипичная','focus','spine','low')]},
  {id:'fat',title:'Жир и красный мозг',key:'В бедре сравните Т1 с подкожным жиром и проверьте подавление. В позвонке сопоставьте узел с диском и остальным мозгом.',items:[
    example('mimics/fat/11a','Липома','focus','hip','fat bright'),
    example('red/focal/5a','Гиперплазия','focus','spine','low above')]},
  {id:'dense',title:'Тёмные очаги на Т1',key:'Сопоставьте Т2, STIR и костное окно КТ. Учитывайте число очагов и онкоанамнез. Тёмный сигнал на Т1 сам по себе неспецифичен.',items:[
    example('mimics/island/5d','Эностоз','focus','spine','low dark'),
    example('multiple/blastic/2a','Метастазы','many','spine','low')]},
  {id:'many',title:'Множественные очаги в позвонках',key:'В примере А выбран Т1, в Б — водная реконструкция. Сопоставьте распределение с другими сериями и клиническими данными. Природу очагов по яркости определить нельзя.',items:[
    example('multiple/intertrabecular/3a','Метастазы','many','spine','low'),
    example('multiple/myeloma/2a','Миелома','many','spine','dixon')]}
];

const $=id=>document.getElementById(id);
const origin=new URLSearchParams(location.search).get('from');
const region=regions.find(r=>r.id===origin && r.items.some(i=>i.url.startsWith('bone-marrow.html')));
if(region){
  $('origin').href='region.html?area='+region.id;
  $('origin').textContent='‹ '+region.name;
}
const filters=Object.keys(labels);
const controls=[$('left'),$('right')];
const list=$('comparison');
const marks=['А','Б'];
function matches(item){
  return filters.every(k=>!$(k).value || item[k].includes($(k).value));
}
function makePanel(button,i){
  const panel=$('panel').content.firstElementChild.cloneNode(true);
  document.querySelector('.panels').append(panel);
  const el=sel=>panel.querySelector(sel);
  const viewer=marrowViewer(el('.screen'),el('.crop'),el('img'),el('.fit'),
    (item,id)=>item.data.src(item.group,id),el('.error'));
  el('.minus').onclick=()=>viewer.change(1/1.3);
  el('.plus').onclick=()=>viewer.change(1.3);
  button.onclick=()=>select(i);
  return {panel,load(item){
    const {name,group,frame}=item;
    button.textContent=marks[i]+' · '+name;
    el('.error').hidden=true;
    el('.figure').textContent=marks[i]+' · '+group.series+' · '+frame[1]+(matches(item)?'':' · для сравнения');
    viewer.load({...item,title:name},frame);
  }};
}
const views=controls.map(makePanel);
const remember=tools('guide');
const updateTop=essentials(document.querySelector('.switch'));
let visible=[],pair;
function select(i){
  const item=pair.items[i];
  const {data,group,frame,index,module}=item;
  controls.forEach((button,j)=>{
    button.setAttribute('aria-pressed',String(j===i));
    views[j].panel.classList.toggle('active',j===i);
  });
  $('tags').textContent=(matches(item)?'':'Для сравнения · ')+filters.flatMap(k=>item[k].map(tag=>labels[k][tag])).join(' · ');
  $('heading').textContent=marks[i]+' · '+group.title;
  $('note').textContent=frame[5];
  for(const key of ['pattern','pitfall','description','conclusion','legend','context','limit'])$(key).textContent=group[key];
  data.schematic(group.id,index,$);
  $('more').href='bone-'+module+'.html'+(region?'?from='+region.id:'')+'#'+group.id+'/'+frame[0];
  updateTop({module,id:group.id,side:marks[i],pattern:pair.key,pitfall:marks[i]+' · '+group.pitfall});
  remember(pair.id);
  save(i);
}
function credit({data,group,frame},i){
  const [authors,doi,license,version='4.0']=data.sources[group.source];
  const paper=document.createElement('a'), rights=document.createElement('a');
  paper.textContent=authors;
  paper.href='https://doi.org/'+doi;
  rights.href='https://creativecommons.org/licenses/'+license+'/'+version+'/';
  rights.textContent='CC '+license.toUpperCase()+' '+version;
  $('credit'+i).replaceChildren(marks[i]+' · ',paper,' · панель '+frame[0].toUpperCase()+' · ',rights,' · Кадрирование и масштаб для просмотра.');
}
function save(i){
  const url=new URL(location.href);
  for(const k of filters){
    if($(k).value)url.searchParams.set(k,$(k).value);
    else url.searchParams.delete(k);
  }
  url.hash=pair ? pair.id+(i===1?'/b':matches(pair.items[0])?'':'/a') : '';
  history.replaceState(history.state,'',url);
}
function show(side){
  pair=visible[list.selectedIndex];
  if(!pair){save();return;}
  $('key').textContent=pair.key;
  views.forEach((view,i)=>view.load(pair.items[i]));
  pair.items.forEach(credit);
  select(side ?? pair.items.findIndex(matches));
}
function filter(target,side){
  visible=pairs.filter(p=>p.items.some(matches));
  list.replaceChildren(...visible.map(p=>new Option(p.title,p.id)));
  $('matches').textContent='Пар '+visible.length+' из '+pairs.length+' · примеров '+visible.flatMap(p=>p.items).filter(matches).length;
  $('results').hidden=!visible.length;
  $('empty').hidden=!!visible.length;
  $('prev').disabled=$('next').disabled=visible.length<2;
  const found=visible.some(p=>p.id===target);
  if(found)list.value=target;
  show(found?side:undefined);
  $('empty').replaceChildren('Такой пары пока нет. Снимите условие или откройте ');
  const link=document.createElement('a');link.href='region.html?area=bones#signs';link.textContent='подбор по признакам';
  $('empty').append(link);
}
function restore(){
  const url=new URL(location.href);
  const [target,side]=url.hash.slice(1).split('/');
  for(const k of filters){
    const value=url.searchParams.get(k);
    $(k).value=Object.hasOwn(labels[k],value)?value:'';
  }
  filter(target,side==='b'?1:side==='a'?0:undefined);
}
for(const k of filters){
  $(k).add(new Option('Все',''));
  for(const [tag,label] of Object.entries(labels[k]))$(k).add(new Option(label,tag));
  $(k).onchange=()=>filter(list.value);
}
$('reset').onclick=()=>{
  for(const k of filters)$(k).value='';
  filter();
};
list.onchange=()=>show();
for(const [id,delta] of [['prev',-1],['next',1]])$(id).onclick=()=>{
  list.selectedIndex=(list.selectedIndex+delta+visible.length)%visible.length;
  show();
};
window.addEventListener('hashchange',restore);
restore();
