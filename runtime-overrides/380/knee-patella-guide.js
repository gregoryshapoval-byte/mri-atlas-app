import {pairs} from './knee-pair.js';
import {photo,plate} from './knee-ligament-guide.js';
import {presets} from './patellofemoral-geometry.js';
const q=s=>document.querySelector(s);
const choice=q('#pfType');
const mpfl=plate(`<path d="M66 142Q62 65 124 105L169 129L226 101Q277 99 263 170Q257 209 211 187L165 166L125 190Q65 214 66 142Z"/>
<path d="M113 61Q157 28 216 56L196 80L168 94L119 81Z"/>
<path d="M207 64Q269 65 261 153" fill="none" stroke="#83ead5" stroke-width="8"/>`,
 [['Надколенник',152,57,7,26,'#d7eaff'],['Медиальный край',207,64,333,28,'#83ead5'],['Борозда блока',169,129,8,101,'#ffd083'],['Бедренный конец',261,153,333,212,'#83ead5']]);
export const examples=[{
 title:'Латеральный вывих · медиальные стабилизаторы',n:26,focus:[.48,.29,1.93],
 normal:'Надколенник расположен напротив борозды блока. Проследите медиальный удерживатель на соседних срезах.',
 file:'knee272/chien-fig33.jpeg',zoom:[.54,.32,1.4],note:'Латеральное смещение, повреждение у надколенника и ушиб латерального мыщелка бедра.',source:'Chien и соавт., рис. 33.',
 diagram:'<small>Схема нормы · медиальная сторона справа. Уровни прикреплений совмещены.</small>'+mpfl,
 diff:'Медиальная пателлофеморальная связка (MPFL) идёт от области между медиальным надмыщелком бедра и приводящим бугорком к верхнемедиальному краю надколенника. Проверьте оба прикрепления и среднюю часть. На примере — отрыв у надколенника.',
 tip:'Начните с аксиальных срезов, затем проверьте бедренное прикрепление коронально. Если волокна сливаются с удерживателем, укажите зону повреждения медиальных стабилизаторов. Отёк без убедительного дефекта не доказывает полный разрыв.',
 report:'У нижнемедиальной фасетки надколенника и в переднелатеральном отделе латерального мыщелка бедра определяются зоны костномозгового отёка. У медиального края надколенника волокна медиальной пателлофеморальной связки прерваны. Хрящ [ ]. Внутрисуставные фрагменты [ ].',conclusion:'МР-признаки перенесённого латерального вывиха надколенника с повреждением медиальной пателлофеморальной связки у надколенника.'
}];
if(choice){
for(const [id,p] of Object.entries(presets))choice.add(new Option(p.name,id));
choice.value='shift';
const gl=document.createElement('canvas').getContext('webgl2');
gl?.getExtension('WEBGL_lose_context')?.loseContext();
choice.onchange=()=>{
 const link='patellofemoral-model.html?preset='+choice.value;
 q('#pfFull').href=link;
 q('#pfPreview').innerHTML=gl?`<iframe title="Положение надколенника" src="${link}&preview=1"></iframe>`:'Для вращения модели нужен WebGL 2.';
};
choice.onchange();
pairs(q('#pfExample'),examples);
function calculator(id,calculate){
 const form=q(id),fields=[...form.querySelectorAll('input')],out=form.querySelector('output');
 form.onsubmit=e=>e.preventDefault();
 form.oninput=()=>{
  const values=fields.map(f=>f.value.trim().replace(',','.'));
  const invalid=values.some(v=>v!==''&&(!/^\d+(\.\d+)?$/.test(v)||!Number.isFinite(+v)||+v<=0));
  out.textContent=invalid?'Введите положительные числа в мм.':values.includes('')?'':calculate(...values.map(Number));
 };
}
const fmt=v=>v.toLocaleString('ru-RU',{maximumFractionDigits:2});
calculator('#pfCD',(a,b)=>'Индекс Caton–Deschamps = '+fmt(a/b));
calculator('#pfDepth',(a,b,c)=>'Глубина блока = '+fmt((a+b)/2-c)+' мм. '+(c>=Math.min(a,b)?'Проверьте уровень и ориентиры при плоском или выпуклом блоке.':''));
const profiles={
 'insall-salvati':[.45,.49,1.13],
 'wiberg-i':[.5,.27,1.55],'wiberg-ii':[.48,.26,1.62],'wiberg-iii':[.55,.28,1.5],
 'saupe-i':[.26,.46,1.65],'saupe-ii':[.31,.45,1.44],'saupe-iii':[.64,.35,1.38],
 incidental:[.64,.42,1.42],symptomatic:[.47,.43,1.18],diastasis:[.87,.55,2.4],fracture:[.82,.24,1.92]
};
for(const img of document.querySelectorAll('.patella-grid img[src$=".jpg"]')){
 const anchor=img.closest('a'),fig=anchor.closest('figure');
 const key=img.getAttribute('src').split('/').pop().split('.')[0];
 const panel=document.createElement('div');
 panel.className='kp';
 panel.innerHTML='<button class="kpPhoto"><span><img></span></button><div class="kpRow"><button>Весь кадр</button></div>';
 anchor.before(panel);
 anchor.textContent='Оригинал';
 panel.lastElementChild.append(anchor);
 photo(panel.firstElementChild,{file:anchor.href,note:img.alt},profiles[key],panel.querySelector('.kpRow button'));
 const svg=fig.parentElement.querySelector(':scope > img[src$=".svg"]');
 if(svg)fig.after(svg);
}
const measure=q('.patella-measure');
measure.prepend(measure.lastElementChild);

}
