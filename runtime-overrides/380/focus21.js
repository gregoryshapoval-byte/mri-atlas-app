import {clippedView} from './viewer-state22.js';
import {panels,panelPicker,placePanel} from './clinical-frames.js';
import {sources,frames,topics} from './focus21-data.js';
import {renderFocusReport} from './console-work.js';
const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
const topic=Object.prototype.hasOwnProperty.call(topics,query.get('topic'))?query.get('topic'):'node';
const info=topics[topic],ids=info.frames;
const name={'face-neck':'Лицо и шея','upper-limb':'Верхняя конечность','lower-limb':'Нижняя конечность'}[info.area];
$('area').textContent=name;
$('back').href='region.html?area='+info.area;
if(window.self!==window.top)$('back').hidden=true;
else if(document.referrer && new URL(document.referrer).origin===location.origin && history.length>1){
 $('back').textContent='‹ Назад';
 $('back').onclick=e=>{e.preventDefault();history.back()};
}
document.title=info.title+' · MRI Atlas';
$('heading').textContent=info.title;
if(window.self===window.top){
 const peers=Object.entries(topics).filter(([,item])=>item.area===info.area);
 if(peers.length>1){
  const pick=document.createElement('select');
  pick.id='focusTopics';pick.setAttribute('aria-label','Выбор сравнения');
  pick.style.cssText='display:block;width:100%;min-width:0;max-width:100%;height:44px;background:#163142;color:#e5f7fb;border:1px solid #49867e;border-radius:9px;font:15px system-ui;margin:6px 0';
  for(const [key,item] of peers)pick.add(new Option(item.title,key,false,key===topic));
  pick.onchange=()=>{const url=new URL(location.href);url.searchParams.set('topic',pick.value);url.searchParams.delete('shot');url.searchParams.delete('panel421');url.hash='';location.assign(url)};
  $('heading').after(pick);
 }
}
for(const [id,value] of [['hint',info.clue],['trap',info.trap],['write',info.write]])$(id).textContent=value;
function addLink(host,label,url){
 const a=document.createElement('a');a.textContent=label;a.href=url;host.append(a);
}
for(const [label,url] of info.links)addLink($('related'),label,url);
const view=$('viewport'),parts=new Map();
const pane=document.createElement('div'),bar=document.createElement('div');
pane.style.cssText='position:relative;overflow:hidden;margin:auto';
view.before(bar);view.replaceChildren(pane);
const camera=clippedView(view,{changed:z=>{
 for(const b of document.querySelectorAll('[data-z]'))b.setAttribute('aria-pressed',String(+b.dataset.z===z));
}});
for(const b of document.querySelectorAll('[data-z]'))b.onclick=()=>camera.setZoom(+b.dataset.z);
camera.start();
let active='';
const saved=history.state?.focusView22;
window.addEventListener('pagehide',()=>{
 const state={topic,active,part:parts.get(active)??0,view:camera.snapshot()};
 try{history.replaceState({...history.state,focusView22:state},'')}catch{}
});
const pairs={node0:'cyst0',node1:'cyst1',node2:'cyst2',pleo:'war','pleo-adc':'war-adc',npc:'hyper',sup:'alt-arm',glute:'alt-leg',pin:'ain',morel:'ham'};
const reverse=Object.fromEntries(Object.entries(pairs).map(([a,b])=>[b,a]));
function select(key){
 active=key;
 const f=frames[key],pic=document.createElement('img');
 pic.id='image';pic.alt=f.title;pic.src=f.file;
 pane.replaceChildren(pic);
 const url=new URL(location.href);
 url.searchParams.set('shot',key);
 function address(index){
  if(index>0)url.searchParams.set('panel421',String(index+1));
  else url.searchParams.delete('panel421');
  history.replaceState(history.state,'',url);
 }
 for(const b of $('choices').children)b.setAttribute('aria-pressed',String(b.dataset.frame===key));
 const partner=ids.includes(pairs[key])?pairs[key]:ids.includes(reverse[key])?reverse[key]:ids[(ids.indexOf(key)+1)%ids.length];
 $('pair').hidden=ids.length===1;
 $('pair').textContent='↔ '+frames[partner].tab;
 $('pair').onclick=()=>select(partner);
 $('title').textContent=f.title;
 $('patient').textContent='Случай · '+f.patient+'　/　'+(ids.indexOf(key)+1)+' из '+ids.length;
 $('caption').textContent=f.caption;
 const list=panels(f.file);
 bar.replaceChildren();bar.hidden=!list.length;
 function part(j,keepScale=false){
  parts.set(key,j);address(j);syncReport();const p=list[j];
  camera.show(key+':'+j,pane,pic,{ratio:p.w/p.h,point:p.focus,keepScale});
  pic.alt=f.title+(p.note?' · '+p.note:'');
  pane.style.aspectRatio=p.w+'/'+p.h;placePanel(pic,p);
 }
 pic.style.cssText='';pane.style.aspectRatio='';
 if(list.length){
  const requested=Number(query.get('panel421'))-1;
  const initial=query.get('shot')===key&&Number.isInteger(requested)&&list[requested]?requested:0;
  const index=parts.get(key)??initial;part(index);
  bar.append(panelPicker(list,index,j=>part(j,true)));
 }else {address(0);syncReport();camera.show(key+':0',pane,pic)}
 const [author,journal,year,doi]=sources[f.ref];
 const box=$('source');box.replaceChildren(author+' · '+journal+' · '+year+' · рис. '+f.fig+'. Отдельные панели выделены из публикации и масштабированы. Подписи MRI Atlas. Внешние ссылки требуют интернета.',document.createElement('br'));
 addLink(box,doi,'https://doi.org/'+doi);
 addLink(box,'CC BY 4.0','https://creativecommons.org/licenses/by/4.0/');
 if(info.scheme==='fat')addLink(box,'ESSR · визуализация опухолей мягких тканей, 2023','https://pubmed.ncbi.nlm.nih.gov/38062268/');
 if(info.scheme==='node')addLink(box,'AAO-HNSF · образование шеи у взрослого, 2017','https://pubmed.ncbi.nlm.nih.gov/28891406/');
}
for(const key of ids){
 const b=document.createElement('button');b.textContent=frames[key].tab;b.dataset.frame=key;b.onclick=()=>select(key);$('choices').append(b);
}
select(ids.includes(query.get('shot'))?query.get('shot'):ids[0]);
if(saved?.topic===topic&&saved.active===active&&saved.part===(parts.get(active)??0))camera.restore(saved.view);
function syncReport(){
 if(!$('report').open)return;
 renderFocusReport($('draft'),info.area+'/'+info.key,frames[active].file,active,parts.get(active)??0);
}
$('report').ontoggle=syncReport;
const shapes={
 node:['Сопоставляйте морфологию, уровень и другие узлы. При воспалении утолщение стенки и неоднородное содержимое возможны в обоих случаях.',
 '<ellipse cx="76" cy="86" rx="49" ry="55" fill="#276785" stroke="#98d4e4" stroke-width="4"/><path d="M37 111Q76 154 115 111Z" fill="#e2b875"/><path d="M197 45Q230 13 273 46Q309 95 264 132Q207 152 188 106Z" fill="#276785" stroke="#efa76c" stroke-width="8"/><path d="M199 49Q246 45 212 84Z" fill="#efa76c"/><circle cx="298" cy="55" r="13" fill="#276785" stroke="#efa76c" stroke-width="3"/><text x="76" y="168">Слой жидкости</text><text x="238" y="168">Стенка и узлы</text>'],
 gland:['Условный поперечный срез. Оцените распространение из околоушной железы в сторону парафарингеального жира. Проекция лицевого нерва ориентировочная.',
 '<ellipse cx="85" cy="81" rx="54" ry="50" fill="#347485"/><ellipse cx="156" cy="90" rx="34" ry="28" fill="#4a9e99"/><path d="M129 23Q100 88 136 151" stroke="#fdd789" stroke-width="3" stroke-dasharray="6 4" fill="none"/><ellipse cx="233" cy="83" rx="25" ry="48" fill="#bc935e"/><ellipse cx="284" cy="81" rx="13" ry="50" fill="#637687"/><text x="72" y="85">Железа</text><text x="229" y="86">Жир</text><text x="106" y="170">VII нерв</text><text x="260" y="161">Глотка</text>'],
 naso:['Схема связей крылонёбной ямки. Осмотрите оба пути распространения и сравните с противоположной стороной.',
 '<path d="M160 137V92L73 42M160 92L245 42" stroke="#5bd8c9" stroke-width="5" fill="none"/><circle cx="160" cy="92" r="8" fill="#ffd176"/><text x="73" y="16">Круглое</text><text x="73" y="33">отверстие · V2</text><text x="246" y="32">Видиев канал</text><text x="160" y="82">Крылонёбная ямка</text><text x="160" y="160">Носоглотка</text>'],
 tongue:['Пунктир — восстановленная поверхность слизистой. Жёлтый отрезок показывает глубину от неё до глубокой границы опухоли. Схема без масштаба.',
 '<path d="M12 63H78Q118 15 194 51L239 63H308V158H12Z" fill="#375263"/><path d="M78 63Q122 9 209 55L239 63Q195 98 169 135Q120 129 78 63" fill="#ad615d"/><path d="M12 63H308" stroke="#7cf0dd" stroke-dasharray="6 3" stroke-width="3"/><path d="M160 63H178M169 63V135M160 135H178" stroke="#ffda87" stroke-width="3"/><text x="238" y="112">Глубина</text><text x="164" y="21">Экзофитная часть</text>'],
 fat:['Слева преимущественно однородный жир. Справа акцент на толстых перегородках и нежировом узле. Укажите расположение относительно глубокой фасции.',
 '<path d="M10 31H310" stroke="#70dfd4" stroke-width="4"/><text x="160" y="20">Фасция</text><g fill="#e6c690"><ellipse cx="80" cy="94" rx="60" ry="45"/><ellipse cx="237" cy="94" rx="60" ry="45"/></g><path d="M70 52Q110 81 67 138M131 74L90 91" stroke="#836843" stroke-width="1.5" fill="none"/><path d="M215 53L239 95L219 134M239 95L286 69" stroke="#875650" stroke-width="8" fill="none"/><circle cx="264" cy="111" r="14" fill="#ae4c45"/><text x="80" y="164">Тонкие септы</text><text x="237" y="164">Септы и узел</text>'],
 fascia:['Поперечный срез условный. Синим показана жидкость поверх фасции. Для сухожильной травмы оценивайте ход волокон на нескольких уровнях.',
 '<rect x="10" y="15" width="300" height="66" rx="11" fill="#996b41"/><text x="160" y="37">Подкожная клетчатка</text><path d="M11 80Q160 13 309 80Z" fill="#3088a7"/><text x="160" y="72">Скопление</text><path d="M10 85H310" stroke="#68e0cd" stroke-width="5"/><text x="160" y="106">Фасция</text><rect x="13" y="119" width="294" height="49" rx="24" fill="#864c50"/><text x="160" y="149">Мышца</text>']
};
function tree(left,right,below,note){
 return [note,'<path d="M78 36V119M242 36V119" stroke="#79dfcc" stroke-width="4"/><circle cx="78" cy="75" r="7" fill="#ffce78"/><circle cx="242" cy="75" r="7" fill="#ffce78"/>'+[left,right].map(([a,b,c],i)=>'<g transform="translate('+(78+164*i)+' 0)"><text y="23">'+a+'</text><text y="137">'+b+'</text><text y="157">'+c+'</text></g>').join('')];
}
shapes.nerve=tree(['Лучевой · ЗМН','Разгибатели','пальцев'],['Срединный · ПМН','Квадратный','пронатор'],null,'Две разные ветви. ЗМН — задний межкостный нерв. ПМН — передний межкостный нерв. Схема показывает выбранные мышцы-ориентиры.');
shapes.obt=['Запирательный нерв проходит через запирательный канал. Показаны отдельные мышцы для проверки распределения денервации.',
 '<text x="160" y="22">Запирательный нерв</text><path d="M160 30V90L75 118M160 90L243 118" fill="none" stroke="#63dccc" stroke-width="4"/><rect x="98" y="44" width="124" height="31" rx="11" fill="#695641"/><text x="160" y="65">Канал</text><text x="75" y="139">Приводящие</text><text x="75" y="158">мышцы</text><text x="244" y="139">Наружная</text><text x="244" y="158">запирательная</text>'];
const [note,graphic]=shapes[info.scheme];
$('schemeText').textContent=note;
$('schema').innerHTML='<svg viewBox="0 0 320 180" role="img" aria-label="Схема ориентиров" text-anchor="middle" fill="#effaff" font-size="13" font-weight="600">'+graphic+'</svg>';
