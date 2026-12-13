import {femalePanel} from './female-console.js';
import {dimensions,topics} from './anomaly-stage11-data.js';
import {frameViewer,editableReport,cropRect} from './vaginal-stage10.js';
export {topics};
export const panelRect=(p,full=false)=>cropRect(p,full,dimensions);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
const button=(text,fn)=>{const n=el('button',text);n.type='button';n.onclick=fn;return n;};
const link=(text,url)=>{const n=el('a',text);n.href=url;return n;};
const opt=(v,t=v)=>{const n=el('option',t);n.value=v;return n;};
const num=v=>v===null||String(v).trim()===''?null:Number(v);
export function assessGeometry({adequate,internal,external,angle,wall}){
 const [i,e,a,w]=[internal,external,angle,wall].map(num);
 const valid=adequate===true&&[i,e].every(Number.isFinite)&&i>=0&&e>=0;
 const angleValid=Number.isFinite(a)&&a>0&&a<=180;
 const blank='Не оценено: требуется корректная плоскость и измерения.';
 if(!valid)return {asrm:blank,eshre:blank};
 let asrm;
 if(e===10||i===10||a===90)asrm='Пограничные значения; описать геометрию без автоматической категории.';
 else if(e>10&&i>10&&angleValid&&a<90)asrm='Глубокая наружная выемка и острое внутреннее разделение: возможна комбинированная форма; оценить каждую полость.';
 else if(e>10)asrm='Наружный критерий двурогой формы (>10 мм); уточнить анатомию тел и шеек.';
 else if(i>10&&angleValid&&a<90)asrm='Внутренний критерий перегородки (>10 мм и <90°); сопоставить наружное дно и шейку.';
 else if(i===0||(i<10&&angleValid&&a>90))asrm='Геометрия совместима с нормальным/дугообразным контуром.';
 else asrm=angleValid?'Несогласующиеся измерения; сохранить числа и уточнить морфологию.':'Не оценено: для внутреннего критерия требуется угол.';
 let eshre='Не оценено: нужна толщина стенки, измеренная по методике ESHRE/ESGE.';
 if(Number.isFinite(w)&&w>0){
  const inner=i/w*100,outer=e/w*100;
  eshre='Внутренняя выемка '+inner.toFixed(1)+'%, наружная '+outer.toFixed(1)+'%. ';
  if(inner===50||outer===50)eshre+='Граница 50%; оценить морфологию, не присваивать код автоматически.';
  else if(outer>50)eshre+='Наружный критерий U3 (bicorporeal); подтип по анатомии.';
  else if(inner>50)eshre+='Внутренний критерий U2 при наружном контуре <50%; подтип по протяжённости.';
  else eshre+='Выемки не превышают относительный порог U2/U3; другие классы оцениваются по анатомии.';
 }
 return {asrm,eshre};
}
function scheme(kind){
 const fig=el('figure',null,'a11-scheme');
 const tissue='#547285',edge='#c0d5e2',lumen='#9bdef7',mark='#ffc181';
 const path=(d,fill='none',stroke=edge,sw=2)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'" stroke-linejoin="round" stroke-linecap="round"/>';
 const line=(d)=>path(d,'none',lumen,5);
 const text=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#e6f1f7" font-size="12">'+s+'</text>';
 const base=path('M45 55Q150 20 255 55Q240 100 190 123L169 153V195H131V153L110 123Q60 100 45 55Z',tissue);
 const tort=path('M45 55Q102 20 150 85Q198 20 255 55Q240 110 190 133L169 153V195H131V153L110 133Q60 110 45 55Z',tissue);
 const vaginal=path('M131 195H169L180 236H120Z',tissue);
 const two=path('M40 45Q90 20 139 54L130 111L112 146V195H84V146L60 112Z M161 54Q210 20 260 45L240 112L216 146V195H188V146L170 111Z',tissue);
 let g='',caption='';
 switch(kind){
 case 'normal':case 'arcuate':case 'septate':case 'complete':case 'robert':{
  g=base+vaginal+line(kind==='normal'?'M67 60Q150 47 233 60L150 148L67 60M150 148V225':kind==='arcuate'?'M67 60Q150 81 233 60M67 60L150 148L233 60M150 148V225':kind==='robert'?'M65 60L111 118L124 78M230 60L159 151V225':kind==='complete'?'M65 60L141 145V224M235 60L159 145V224':'M67 60L150 105L233 60M67 60L150 148L233 60M150 148V225');
  if(['septate','complete','robert'].includes(kind))g+=path(kind==='complete'?'M150 53V224':kind==='robert'?'M125 59L132 144':'M150 53V104','none',mark,4);
  caption=kind==='robert'?'Асимметричная перегородка и слепая полость.':kind==='complete'?'Разделение полости до нижних отделов; шейку и влагалище оценивают отдельно.':kind==='septate'?'Сохранённое наружное дно, внутренняя перегородка.':'Единое наружное дно; форма внутреннего контура.';break;}
 case 'bicornuate':case 'combined':g=tort+vaginal+line('M69 59L150 147L231 59M150 147V225');if(kind==='combined')g+=path('M150 87V150','none',mark,4);caption='Наружная выемка между рогами; '+(kind==='combined'?'дополнительное внутреннее разделение.':'полости сходятся к шейке.');break;
 case 'didelphys':case 'ohvira':g=two+path('M84 195H112L118 236H78Z M188 195H216L222 236H182Z',tissue)+line('M60 55L98 147V220M235 55L202 147V220');if(kind==='ohvira')g+=path('M188 161Q231 167 228 215Q202 236 178 215Z',mark)+path('M178 221H226','none','#e76b66',5);caption=kind==='ohvira'?'Расширенная обструктивная гемивагина; проверьте ипсилатеральную почку.':'Два тела и два отдельных цервикальных канала.';break;
 case 'unicornuate':case 'rudimentary':g=path('M46 48Q98 23 132 60L139 106L171 154V195H133V155L91 123Q50 100 46 48Z',tissue)+vaginal+line('M68 54Q105 72 107 112L151 155V225');if(kind==='rudimentary')g+=path('M202 55Q246 48 254 82L230 125L200 111Z',tissue)+line('M225 66L223 109');caption='Латерализованное тело; '+(kind==='rudimentary'?'отдельно оценить полость рудимента и сообщение.':'искать второй рудимент.');break;
 case 'mrkh':case 'cais':g=path('M130 194H170L180 236H120Z',tissue)+line('M150 202V229');if(kind==='mrkh')g+=path('M70 72Q95 54 111 82L105 112L76 108Z M189 82Q205 54 230 72L224 108L195 112Z',tissue)+path('M39 50Q60 26 81 50Q60 75 39 50Z M219 50Q240 26 261 50Q240 75 219 50Z',mark);else g+=path('M35 149Q55 128 75 149Q55 170 35 149Z M225 149Q245 128 265 149Q245 170 225 149Z',mark);caption=kind==='mrkh'?'Возможные маточные рудименты, яичники и нижняя часть влагалища.':'Отсутствие матки; гонады в паховых областях — клиническая корреляция.';break;
 case 'kidneys':g=path('M55 45Q18 54 25 105Q35 132 66 103Q85 81 55 45Z M245 45Q282 54 275 105Q265 132 234 103Q215 81 245 45Z',tissue)+path('M60 98Q73 165 125 200M240 98Q227 165 175 200','none',lumen,3)+path('M125 194Q150 180 175 194L173 226H127Z',tissue)+text(150,25,'Обзор обеих почечных областей');caption='Обзор мочевых путей; пустое ложе требует исключения эктопии.';break;
 case 'cervix':case 'isthmus':case 'transverse':case 'distal':case 'longitudinal':g=base+vaginal+line('M67 60L150 148L233 60M150 148V225');if(kind==='longitudinal')g+=path('M150 195V236','none',mark,4)+line('M140 198V229M160 198V229');else{let y={cervix:171,isthmus:145,transverse:211,distal:233}[kind];g+=path('M132 '+y+'H168','none',mark,8);g+=text(222,y-5,'Уровень блока');}caption='Отдельно описать уровень, протяжённость и обструкцию.';break;
 default:g=base+vaginal;
 }
 fig.innerHTML='<svg viewBox="0 0 300 260" role="img" aria-label="'+caption+'">'+g+text(150,253,'Учебная топография · не МРТ')+'</svg>';fig.append(el('figcaption',caption));return fig;
}
function measurementScheme(){
 const f=el('figure',null,'a11-scheme');
 f.innerHTML='<svg viewBox="0 0 340 222" role="img" aria-label="Межустьевая линия, внутренняя глубина и угол, наружная выемка, толщина стенки"><g fill="#547285" stroke="#c0d5e2" stroke-width="2"><path d="M15 50Q90 25 165 50L143 115L105 157H75L37 115Z"/><path d="M180 50Q218 21 260 63Q302 21 325 50L305 115L275 146H245L210 115Z"/></g><g fill="none" stroke="#9bdef7" stroke-width="4"><path d="M35 59L90 94L145 59M35 59L90 145L145 59"/><path d="M198 58L260 136L310 58"/></g><g stroke="#ffc181" stroke-width="2" fill="none"><path stroke-dasharray="4 3" d="M35 59H145 M198 43H310"/><path d="M90 59V94 M260 43V63 M91 38V59 M73 83Q90 74 107 83"/><path d="M86 62L90 59L94 62M86 91L90 94L94 91M256 46L260 43L264 46M256 60L260 63L264 60"/></g><g fill="#e6f1f7" font-size="12" text-anchor="middle"><text x="90" y="18">Внутренний контур</text><text x="256" y="18">Наружный контур</text><text x="109" y="75">d</text><text x="105" y="98">α</text><text x="111" y="42">t*</text><text x="277" y="55">e</text><text x="90" y="180">d — от межустьевой линии</text><text x="256" y="180">e — от наружных вершин</text><text x="170" y="199">α — угол вершины внутренней выемки</text><text x="170" y="215">t* — толщина стенки по ESHRE/ESGE</text></g></svg>';
 f.append(el('figcaption','Учебная геометрия, не масштабированный МР-срез. Измерения только в корректной плоскости; t — от межустьевой линии до наружного контура по средней линии; при наружной выемке — между межустьевой линией и линией наружных вершин рогов (Thessaloniki 2016).'));return f;
}
const normals=[['AX','629-contraste_',5],['SAG','630-contraste_',35],['COR','631-contraste_',54]];
function normLinks(id,frame){return normals.map(([plane,series,f])=>link('Норма · '+plane,'female-pelvis-mri.html?'+new URLSearchParams({series,frame:f,profile:'uterus',structure:'3482',returnAnomaly:id,returnFrame:frame,pelvisOrigin:'female'})));}
function mount(){
 const root=document.getElementById('anomaly11');if(!root)return;
 const query=el('input'),group=el('select'),select=el('select'),count=el('output'),detail=el('article'),filters=el('div',null,'a11-grid');query.placeholder='Поиск: перегородка, MRKH, OHVIRA…';query.setAttribute('aria-label','Поиск в атласе');group.setAttribute('aria-label','Группа аномалий');select.setAttribute('aria-label','Клинический случай');group.append(opt('','Все группы'),...[...new Set(topics.map(t=>t.group))].map(g=>opt(g)));filters.append(query,group,select);
 const dialog=el('dialog'),original=el('img'),cap=el('p');dialog.append(button('Закрыть',()=>dialog.close()),original,cap);const zoom=(src,label)=>{original.src=src;original.alt=label;cap.textContent=label+' · полная композиция (может включать схемы, УЗИ или КТ)';dialog.showModal()};
 let selected='septate';
 function show(id,start=0){const t=topics.find(x=>x.id===id);if(!t)return;selected=id;detail.replaceChildren(el('h2',t.title));const nav=el('div',null,'ec8-controls');nav.append(...normLinks(id,0));if(t.panels.length)detail.append(frameViewer(t.panels,{imageDimensions:dimensions,start,zoom,onFrame:i=>nav.replaceChildren(...normLinks(id,i))}));else detail.append(el('p','Отдельный подтверждённый локальный МР-пример отсутствует; ниже учебная схема и критерии.','note'));
 femalePanel('anomaly',t,detail.children[1]);detail.append(scheme(t.scheme),el('h3','МР-признаки'),el('p',t.signs),el('h3','Дифференциальный ряд и ловушки'),el('p',t.trap),nav,editableReport(t.report));
 const other=topics.find(x=>x.id===t.compare);if(other){const comp=el('details');comp.append(el('summary','Сопоставить: '+other.title+' · отдельная тема'));if(other.panels.length)comp.append(frameViewer(other.panels,{imageDimensions:dimensions,zoom}));else comp.append(el('p','Отдельный патологический МР-кадр пока отсутствует.'));comp.append(scheme(other.scheme),el('p',other.signs));detail.append(comp);}
 if(!t.panels.length)detail.append(link('ASRM MAC2021 · варианты и схемы','https://www.asrm.org/practice-guidance/practice-committee-documents/asrm-mullerian-anomalies-classication-2021/'));
 if(id==='ohvira')detail.append(el('p','Панели Osnytska, Dixit и ESUR — разные пациентки; кадры не являются единой серией.'));
 }
 function update(preferred=selected,start=0){const q=query.value.trim().toLowerCase();const list=topics.filter(t=>(!group.value||group.value===t.group)&&(!q||[t.title,t.signs,t.group,t.id].join(' ').toLowerCase().includes(q)));select.replaceChildren(...list.map(t=>opt(t.id,t.title)));count.textContent='Темы: '+list.length+' / '+topics.length;if(list.some(t=>t.id===preferred))select.value=preferred;if(list.length)show(select.value,start);else detail.replaceChildren(el('p','Нет совпадений.'));}
 query.oninput=group.onchange=()=>update();select.onchange=()=>show(select.value);
 root.append(filters,button('Сбросить фильтры',()=>{query.value=group.value='';update('septate');}),count,detail,dialog);
 const map=el('section',null,'card');map.append(el('h2','Измерения · две независимые системы'),measurementScheme(),el('p','Помощник геометрии для матки с развитым телом. Не предназначен для автоматической классификации сложных форм, агенезии или выбора лечения.'));
 const check=el('input');check.type='checkbox';check.style.width='auto';const cl=el('label','Истинная корональная плоскость подтверждена ');cl.prepend(check);map.append(cl);
 const grid=el('div',null,'a11-grid'),inputs={};
 for(const [key,label,max] of [['internal','d · внутренняя глубина, мм',200],['angle','α · угол, °',180],['external','e · наружная выемка, мм',200],['wall','t · толщина стенки ESHRE/ESGE, мм',100]]){const field=el('label',label),i=el('input');i.type='number';i.min=key==='angle'||key==='wall'?'0.1':'0';i.max=String(max);i.step='0.1';i.id='a11-'+key;field.append(i);grid.append(field);inputs[key]=i;}
 const asrm=el('output'),eshre=el('output');asrm.id='a11-asrm';eshre.id='a11-eshre';map.append(grid,el('h3','ASRM MAC2021'),asrm,el('h3','ESHRE/ESGE'),eshre);
 const fields=el('div',null,'a11-grid'),controls=[];
 for(const field of ['Тела матки и внешнее разделение','Полости и сообщения','Рудименты / эндометрий','Число и строение шеек','Влагалище / направление перегородки','Уровень и длина обструкции','Гематометра / гематокольпос / гематосальпинкс','Правые почка и мочеточник','Левые почка и мочеточник','Яичники / эктопия','Эндометриоз и осложнения']){const l=el('label',field),s=el('select');s.append(...['Не оценено','Без особенностей','Изменено — уточнить ниже','Неопределённо','Вне зоны сканирования'].map(v=>opt(v)));l.append(s);fields.append(l);controls.push([field,s]);}
 const notes=el('textarea');notes.rows=4;notes.placeholder='Сторона, размеры, длина перегородки, сообщение, содержимое…';const draft=el('textarea');draft.rows=11;draft.id='a11-draft';draft.setAttribute('aria-label','Редактируемый черновик');const status=el('output');
 function updateMap(){const vals=Object.fromEntries(Object.entries(inputs).map(([k,v])=>[k,v.value]));for(const [k,i] of Object.entries(inputs))if(!i.validity.valid)vals[k]='';const x=assessGeometry({...vals,adequate:check.checked});asrm.textContent=x.asrm;eshre.textContent=x.eshre;draft.value='МР-описание аномалии полового тракта.\nПлоскость: '+(check.checked?'истинная COR подтверждена':'не подтверждена')+'.\nИзмерения d / α / e / t: '+Object.entries(vals).map(([k,v])=>v||'не оценено').join(' / ')+'.\n'+controls.map(([f,s])=>f+': '+s.value).join('.\n')+'.\n'+notes.value+'\nASRM: '+x.asrm+'\nESHRE/ESGE: '+x.eshre+'\nЗаключение: уточнить полную анатомию и степень уверенности.';}
 for(const i of Object.values(inputs))i.oninput=updateMap;check.onchange=notes.oninput=updateMap;for(const [,s] of controls)s.onchange=updateMap;
 map.append(el('h3','Карта описания'),fields,notes,draft,button('Копировать черновик',async()=>{try{await navigator.clipboard.writeText(draft.value);status.textContent='Скопировано'}catch{draft.select();status.textContent='Выделено для ручного копирования'}}),status);
 map.append(el('p','GE Signa Voyager 1,5 Т: SAG T2, прицельные COR/AX T2 FSE 3 мм без FS, отдельная AX перпендикулярно шейке; T1 с/без FS или Dixon, обзорная COR SSFSE с почками. Контраст и DWI — при отдельной клинической задаче.'));
 const links=el('div',null,'ec8-controls');links.append(link('ASRM MAC2021','https://www.asrm.org/practice-guidance/practice-committee-documents/asrm-mullerian-anomalies-classication-2021/'),link('ESHRE/ESGE 2013','https://pmc.ncbi.nlm.nih.gov/articles/PMC3718988/'),link('Thessaloniki 2016','https://doi.org/10.1007/s10397-015-0909-1'),link('ESUR 2020','https://doi.org/10.1007/s00330-020-06750-8'),link('Dixit et al. 2024','https://doi.org/10.1186/s13244-024-01879-2'));map.append(links);root.append(map);updateMap();
 const params=new URLSearchParams(location.search);const target=params.get('anomaly')||params.get('focus261');update(topics.some(t=>t.id===target)?target:'septate',params.get('frame')||0);
}
if(typeof document!=='undefined')mount();
