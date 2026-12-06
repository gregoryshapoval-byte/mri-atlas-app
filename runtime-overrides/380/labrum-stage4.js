import {cases} from './labrum267-data.js';
export const modeLabel={mri:'Нативная МРТ',mra:'МР-артрография',mixed:'Составной рисунок: разные методы'};
export const modelCases=id=>cases.filter(c=>c.model===id);
export const framesFor=(records,mode='all')=>records.flatMap(c=>c.frames.filter(f=>mode==='all'||f.mode===mode).map(f=>({...f,record:c})));
export function framePlane(f){
 const t=f.label.toLowerCase();
 if(t.includes('аксиальн'))return 'ax';
 if(t.includes('сагиттальн'))return 'sag';
 if(t.includes('корональн'))return 'cor';
 return null;
}
const upper=['slap1','slap2','slap3','slap4','recess','meniscoid','combined'];
export function normalTarget(model,f){
 const plane=framePlane(f);
 if(model==='normal')return plane==='ax'?['656-contraste_dp',19,146301]:plane==='sag'?['657-contraste_dp',63,146301]:['658-contraste_dp',97,146303];
 if(['hagl','gagl'].includes(model))return plane==='ax'?['656-contraste_dp',25,model==='hagl'?143205:143204]:plane==='sag'?['657-contraste_dp',model==='hagl'?57:61,model==='hagl'?143205:143204]:['658-contraste_dp',97,model==='hagl'?143205:143204];
 if(upper.includes(model))return ['658-contraste_dp',97,146303];
 if(model==='cyst'&&plane==='cor')return ['658-contraste_dp',97,146303];
 if(['reverse','polpsa','kim','cyst'].includes(model))return plane==='sag'?['657-contraste_dp',63,146302]:['656-contraste_dp',19,146302];
 return plane==='sag'?['657-contraste_dp',63,146301]:plane==='cor'?['658-contraste_dp',97,146304]:['656-contraste_dp',19,146301];
}
export function normalLink(model,f){
 const [series,frame,structure]=normalTarget(model,f);
 return {url:'shoulder-mri.html?'+new URLSearchParams({series,frame:String(frame),structure:String(structure)}),same:framePlane(f)===({'656-contraste_dp':'ax','657-contraste_dp':'sag','658-contraste_dp':'cor'}[series])};
}
export const hours={bankart:[3,6],bony:[3,6],reverse:[6,9],perthes:[3,6],alpsa:[3,6],glad:[3,5],slap1:[11,13],slap2:[10,14],slap3:[10,14],slap4:[10,14],recess:[11,13],foramen:[1,3],buford:[1,3],meniscoid:[11,13],cord:[1,3],hagl:[4,6],gagl:[4,6],kim:[7,9],polpsa:[6,9],cyst:[9.5,12],combined:[10,18]};
const reports={
 normal:['Суставная губа прилежит к краю суставной впадины, без патологической жидкостной щели. Якорь длинной головки бицепса без явных признаков отрыва.','МР-признаков разрыва губы не выявлено.'],
 bankart:['Передненижняя губа отделена от гленоида, деформирована; в зоне прикрепления определяется жидкостная щель.','Отрыв передненижней губы по типу Bankart.'],
 bony:['В передненижнем отделе суставной впадины определяется костно-лабральный фрагмент с дефектом донорского края.','Костный Bankart. При необходимости количественной оценки костной потери — КТ.'],
 reverse:['Задненижняя губа деформирована и отделена от края суставной впадины.','Повреждение задненижней губы по типу обратного Bankart.'],
 perthes:['Передненижняя губа отслоена без грубого смещения; надкостничная перемычка прослеживается.','Отрыв передненижней губы по типу Perthes, если сохранность рукава подтверждена.'],
 alpsa:['Передненижний лабрально-связочный комплекс смещён медиально на шейку лопатки; надкостничный рукав отслоен, но непрерывен.','Медиализированный отрыв передненижнего комплекса (ALPSA).'],
 glad:['В передненижней губе определяется поверхностный дефект с прилежащим дефектом суставного хряща гленоида.','Хондролабральное повреждение по типу GLAD.'],
 slap1:['Верхняя губа с неровным разволокнённым свободным краем без отчётливого отрыва якоря.','Морфология дегенеративного повреждения верхней губы (SLAP I); стабильность якоря по МРТ ограниченно оценима.'],
 slap2:['Жидкостная линия в верхней губе распространяется к зоне прикрепления длинной головки бицепса, с признаками отслоения якоря.','МР-признаки повреждения верхней губы по типу SLAP II.'],
 slap3:['Смещённый внутрисуставной фрагмент верхней губы по типу ручки лейки; явного распространения в сухожилие бицепса нет.','Морфология повреждения верхней губы по типу SLAP III.'],
 slap4:['Разрыв верхней губы со смещённым фрагментом и продолжением щели в сухожилие длинной головки бицепса.','Морфология повреждения верхней губы по типу SLAP IV.'],
 recess:['У основания верхней губы гладкая медиально направленная щель; убедительной линии в веществе губы нет.','Подгубная борозда — вариант анатомии.'],
 foramen:['Передневерхняя губа сохранена, локально гладко отделена от края гленоида, ниже вновь прикрепляется.','Подгубное отверстие — вариант анатомии.'],
 buford:['Передневерхняя губа отсутствует; средняя суставно-плечевая связка утолщена, шнуровидна.','Комплекс Буфорда. Отдельно оценить верхнюю губу и якорь бицепса.'],
 meniscoid:['Свободный край верхней губы нависает в сустав; зона прикрепления прослеживается.','Менискоидная форма верхней губы — вариант анатомии.'],
 cord:['Средняя суставно-плечевая связка шнуровидная, передневерхняя губа прослеживается.','Вариант строения средней суставно-плечевой связки, не полный комплекс Буфорда.'],
 hagl:['В зоне плечевого прикрепления нижней суставно-плечевой связки определяется прерывание волокон с деформацией аксиллярного заворота.','Отрыв нижней суставно-плечевой связки от плечевой кости (HAGL).'],
 gagl:['В области лопаточного прикрепления нижней суставно-плечевой связки определяется нарушение непрерывности волокон.','Повреждение гленоидального прикрепления нижней суставно-плечевой связки (GAGL).'],
 kim:['В задненижней губе определяется глубокая хондролабральная отслойка при относительно сохранённом свободном крае.','Повреждение задненижней губы по типу Kim; на нативной МРТ подтип может быть неразличим.'],
 polpsa:['Задний лабрально-связочный комплекс смещён медиально; отслоённый надкостничный рукав прослеживается.','Повреждение задней губы по типу POLPSA.'],
 cyst:['У верхней/задней губы жидкостное многокамерное образование; в прилежащей губе определяется подозрительная щель.','Паралабральная киста; вероятное сопутствующее повреждение губы.'],
 combined:['Разрыв верхней губы распространяется по переднему краю гленоида в передненижний отдел.','Протяжённое сочетанное повреждение верхней и передненижней губы.']
};
export function reportFor(c,f){
 if(c.id==='hagl'&&f?.file==='instability-fig11-a.jpg')return ['Аксиллярный заворот U-образный, плечевое прикрепление нижней суставно-плечевой связки прослеживается.','Контрольный пример без признаков HAGL.'];
 if(c.id==='recess-compare'&&f)return f.file.includes('recess-medial')?reports.recess:['В верхней губе определяется линия, распространяющаяся в её вещество.','Подозрение на SLAP; оценить якорь отдельно.'];
 if(c.id==='buford-slap')return [reports.buford[0]+' Дополнительно имеется линия повреждения верхней губы.', 'Комплекс Буфорда и сопутствующее повреждение верхней губы.'];
 if(c.id==='recess-coexist')return [reports.recess[0].split(';')[0]+'. Отдельно определяется патологическая линия в верхней губе.','Подгубная борозда в сочетании с повреждением верхней губы.'];
 if(c.id==='recess-compare')return ['На одном примере щель гладкая и направлена медиально; на другом линия распространяется в вещество верхней губы.','Первый пример — борозда, второй — подозрение на SLAP.'];
 if(['slap-curve','slap-branch'].includes(c.id))return ['В верхней губе определяется патологическая линия, распространяющаяся в её вещество. Стабильность якоря отдельно не установлена.','МР-признаки повреждения верхней губы; точный подтип SLAP требует уточнения.'];
 return reports[c.model];
}
export function showFrames(host,frames,onFrame=()=>{},initial=0){
 host.replaceChildren();if(!frames.length){host.textContent='Нет подтверждённого офлайн-кадра для выбранного метода.';return;}
 const make=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e;};
 const panel=make('div');panel.className='ls4-frame';const img=make('img');panel.append(img);
 const caption=make('p');caption.className='ls4-caption';caption.setAttribute('aria-live','polite');
 const buttons=make('div');buttons.className='ls4-buttons';const prev=make('button','← Кадр'),next=make('button','Кадр →'),zoom=make('button','Увеличить'),count=make('span');for(const b of [prev,next,zoom])b.type='button';buttons.append(prev,count,next,zoom);host.append(panel,buttons,caption);
 let i=Math.max(0,Math.min(frames.length-1,initial)),start=null;
 function paint(){const f=frames[i];img.src='labrum267/'+f.file;img.alt=f.label;caption.textContent=modeLabel[f.mode]+' · '+f.record.title+' · '+f.label+' — '+f.note;count.textContent=(i+1)+' / '+frames.length;prev.disabled=i===0;next.disabled=i===frames.length-1;panel.classList.remove('zoomed');zoom.textContent='Увеличить';zoom.setAttribute('aria-pressed','false');panel.scrollTo(0,0);if(f.source){const a=make('a',' · '+f.source);a.href=f.sourceUrl;caption.append(a);if(f.licenseUrl){const l=make('a',' · лицензия');l.href=f.licenseUrl;caption.append(l)}}onFrame(f,i);}
 prev.onclick=()=>{if(i>0){i--;paint();}};next.onclick=()=>{if(i<frames.length-1){i++;paint();}};zoom.onclick=()=>{const v=panel.classList.toggle('zoomed');zoom.textContent=v?'Уместить':'Увеличить';zoom.setAttribute('aria-pressed',String(v));};
 panel.addEventListener('touchstart',e=>{start=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
 panel.addEventListener('touchend',e=>{if(!start||panel.classList.contains('zoomed'))return;const dx=e.changedTouches[0].clientX-start[0],dy=e.changedTouches[0].clientY-start[1];start=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)(dx<0?next:prev).click();},{passive:true});
 buttons.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();(e.key==='ArrowLeft'?prev:next).click();}});
 paint();
}
export function sector(host,id){
 const h=hours[id],ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 220');svg.setAttribute('class','ls4-scheme');svg.setAttribute('role','img');svg.setAttribute('aria-label','Условная схема правой/левой анатомической шкалы');
 svg.innerHTML='<ellipse cx="170" cy="110" rx="59" ry="76" fill="#20384a" stroke="#85c8bd" stroke-width="8"/><g fill="#d3e8ec" text-anchor="middle" font-size="13"><text x="170" y="18">12 · верх</text><text x="285" y="115">3 · перед</text><text x="170" y="214">6 · низ</text><text x="57" y="115">9 · зад</text></g>';
 if(h){const [a,b]=h,d=b-a,pt=x=>[170+59*Math.sin(x*Math.PI/6),110-76*Math.cos(x*Math.PI/6)],path=document.createElementNS(ns,'path');path.setAttribute('d','M '+pt(a).join(' ')+' A 59 76 0 '+Number(d>6)+' 1 '+pt(b).join(' '));path.setAttribute('stroke',['recess','foramen','buford','meniscoid','cord'].includes(id)?'#e1c174':'#f19383');path.setAttribute('stroke-width','12');path.setAttribute('stroke-linecap','round');path.setAttribute('fill','none');svg.append(path);}
 host.replaceChildren(svg);
}
