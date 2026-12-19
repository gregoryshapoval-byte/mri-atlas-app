import {spaces,levels as original,sources} from './peritoneum262-data.js';
import {scheme} from './peritoneum262-schemes.js';
const $=s=>document.querySelector(s),byId=new Map(spaces.map(s=>[s.id,s])),params=new URLSearchParams(location.search);
const kinds={cavity:['Брюшинная полость','#d9edf9'],retro:['Забрюшинное','#f5d9c5'],extra:['Внебрюшинное','#f7e8bd'],sub:['Ткань брыжейки','#ffe9a2'],pelvic:['Подбрюшинное таза','#f9e4ac'],perineal:['Промежность','#e0d6f2'],fascia:['Фасция','#168b7b'],peritoneum:['Брюшина','#e47d26'],muscle:['Мышцы','#b2bdd0']};
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const target=params.get('level262'),pelvic=target?original.slice(6).some(l=>l.id===target):params.has('pelvisOrigin')||params.has('sex262')
const levels=pelvic?original.slice(6):original.slice(0,6)
let index=Math.max(0,levels.findIndex(l=>l.id===params.get('level262'))),sex=(params.get('sex262')??params.get('pelvisOrigin'))==='female'?'female':'male';
const quick=$('#stage10Spaces'),atlas=$('#atlas')
atlas.after(quick)
if(!pelvic){quick.remove();$('#sex').parentElement.hidden=true}
$('h1').textContent=pelvic?'Фасции и пространства таза':'Брюшина и фасции живота'
$('.lead').textContent=pelvic?'МРТ · от входа в таз до промежности':'МРТ · от диафрагмы до корня брыжейки'
atlas.querySelector('h2').textContent='МРТ и схема · 6 уровней'
$('#legend').style.display='none'
if(pelvic)document.title='Фасции и пространства таза · МРТ'

atlas.querySelector('.small').textContent='Пунктир обозначает зону поиска. Сплошной контур выделяет фрагмент ткани. Крест на животе отмечает одну позицию в трёх плоскостях. Границы спавшихся карманов и фасций условны. Живот · CHAOS MR 1, T2 и две MPR без метрической калибровки. Таз · три исходные серии без совмещения.'
const jump=document.createElement('p')
jump.innerHTML=pelvic?'<a href="peritoneum-spaces.html">К уровням живота</a>':'Тазовые уровни  ·  <a href="?pelvisOrigin=male">Мужской таз</a>  ·  <a href="?pelvisOrigin=female">Женский таз</a>'
atlas.append(jump)
$('#sex').value=sex;
function origin(){
 if(!pelvic)return
 const a=$('#origin420'),b=$('#series420');if(!a||!b)return
 a.href='region.html?area='+sex+'-pelvis';a.textContent=sex==='female'?'‹ Женский таз':'‹ Мужской таз'
 b.href=sex+'-pelvis-mri.html?pelvisOrigin='+sex
}
if($('.concept'))atlas.after($('.concept'))

$('#level').innerHTML=levels.map((l,i)=>`<option value="${i}">${safe(l.title)}</option>`).join('');
$('#legend').innerHTML=Object.values(kinds).map(([name,color])=>`<span><i class="swatch" style="background:${color}"></i>${name}</span>`).join('');
$('#levelmap').innerHTML=levels.map((l,i)=>`<button data-index="${i}" type="button">${safe(l.title)}</button>`).join('');
function detail(id){const s=byId.get(id);return `<span class="tag">${kinds[s.kind][0]}</span><h4>${safe(s.name)}</h4><p><b>Границы:</b> ${safe(s.bounds)}</p><p><b>Содержимое:</b> ${safe(s.contents)}</p><p><b>Связи:</b> ${safe(s.links)}</p><p><b>Не перепутать:</b> ${safe(s.tip)}</p><p class="small">Источники: ${s.refs.map(k=>`<a href="#source-${k}">${safe(sources[k][0].split(' · ')[0])}</a>`).join(' · ')}</p>`;}
function card(level,initial){const {svg,ids}=scheme(level,sex,initial),visible=ids.filter(id=>byId.has(id)).concat(level.id==='mid-rectum'?['umbilical-fascia']:[]),selected=visible.includes(initial)?initial:visible[0];
 const article=document.createElement('div');article.className='levelcard';article.dataset.level=level.id;
 article.innerHTML=`<h3>${safe(level.title)}</h3><p class="orientation">Выберите структуру над снимком · учебные маски</p><div class="levelbody"><div><div class="diagram">${svg}<button type="button" class="zoom" aria-pressed="false">Увеличить</button></div>${level.notes.map(n=>`<p class="note">${safe(n)}</p>`).join('')}</div><div class="annotations"><div class="keys">${visible.map((id,i)=>`<button type="button" data-space="${id}" aria-pressed="${id===selected}"><b>${i+1}</b><span>${safe(byId.get(id).name)}</span></button>`).join('')}</div><div class="detail" aria-live="polite">${detail(selected)}</div></div></div>`;
 const updateMR=mountMR(article,original.indexOf(level),sex);
 const select=id=>{if(!byId.has(id))return;updateMR(id);article.querySelector('.detail').innerHTML=detail(id);for(const el of article.querySelectorAll('[data-space]')){const active=el.dataset.space===id;el.classList.toggle('active',active);if(el.classList.contains('pin'))el.classList.toggle('selected',active);if(el.tagName==='BUTTON')el.setAttribute('aria-pressed',String(active));}if(article.parentElement===$('#current'))updateURL()};
 for(const pin of article.querySelectorAll('.pin'))pin.setAttribute('aria-label',byId.get(pin.dataset.space).name);
 article.addEventListener('click',ev=>{const zoom=ev.target.closest('.zoom');if(zoom){const on=zoom.getAttribute('aria-pressed')!=='true';zoom.setAttribute('aria-pressed',String(on));zoom.textContent=on?'Уменьшить':'Увеличить';zoom.closest('.diagram').classList.toggle('zoomed',on);return;}const target=ev.target.closest('[data-space]');if(target)select(target.dataset.space);});
 article.addEventListener('keydown',ev=>{if(ev.target.classList.contains('pin')&&['Enter',' '].includes(ev.key)){ev.preventDefault();select(ev.target.dataset.space);}});select(selected);return article;
}
function updateURL(){const p=new URLSearchParams(location.search);if(pelvic)p.set('pelvisOrigin',sex);p.set('level262',levels[index].id);p.set('sex262',sex);p.set('space262',$('#current .keys [aria-pressed=true]').dataset.space);try{history.replaceState(null,'',location.pathname+'?'+p+location.hash);}catch{}}
function all(){const host=$('#allLevels');host.replaceChildren(...levels.map(l=>card(l)));}
function render(){origin();const l=levels[index];$('#level').value=String(index);$('#current').replaceChildren(card(l,new URLSearchParams(location.search).get('space262')));$('#counter').textContent=`${index+1} / ${levels.length}`;$('#prev').disabled=index===0;$('#next').disabled=index===levels.length-1;for(const el of $('#levelmap').children)el.setAttribute('aria-pressed',String(Number(el.dataset.index)===index));if(!$('#allLevels').hidden)all();updateURL();}
$('#level').addEventListener('change',e=>{index=Number(e.target.value);render();});$('#sex').addEventListener('change',e=>{sex=e.target.value;render();});$('#prev').onclick=()=>{if(index>0){index--;render();}};$('#next').onclick=()=>{if(index<levels.length-1){index++;render();}};
$('#levelmap').onclick=e=>{const b=e.target.closest('[data-index]');if(b){index=Number(b.dataset.index);render();}};
$('#showAll').onclick=()=>{const show=$('#allLevels').hidden;$('#allLevels').hidden=!show;$('.atlasgrid').hidden=show;$('#showAll').setAttribute('aria-pressed',String(show));$('#showAll').textContent=show?'Один уровень':'Все уровни';if(show)all();};window.addEventListener('beforeprint',all);
const normal=s=>s.toLowerCase().replace(/ё/g,'е');
$('#glossary').innerHTML=spaces.map(s=>`<details data-id="${s.id}"><summary>${safe(s.name)} <span class="tag">${kinds[s.kind][0]}</span></summary><div class="detail">${detail(s.id)}</div></details>`).join('');
$('#filter').oninput=e=>{let count=0;const q=normal(e.target.value.trim());for(const el of $('#glossary').children){el.hidden=!normal(el.textContent).includes(q);if(!el.hidden)count++;}$('#empty').hidden=count!==0;};
const renderSources=()=>$('#sourceList').innerHTML=Object.entries(sources).map(([k,[name,url]])=>`<li id="source-${k}"><a href="${url}" target="_blank" rel="noopener">${safe(name)}</a></li>`).join('');


// AX and MPR share a voxel. Pelvic series are independent. Abdomen AX crop y=32..223, MPR 256×192. Pelvis 200×200.
const masks={
abd:{
"right-subphrenic":[[5, "53,50 61,45 77,39 72,43 63,48 55,52"], [63, "71,43 73,33 81,23 95,14 85,24 79,32"], [78, "46,36 58,28 74,23 85,23 72,26 59,32"], "Купол правой доли"],
"left-subphrenic":[[9, "215,101 218,110 215,119 207,131 211,120 213,112"], [214, "141,61 144,50 147,42 149,48 147,57"], [146, "206,33 213,42 217,52 215,65 212,56 210,45"], "Латеральная часть периспленического пространства"],
"bare":[[5, "72,134 84,128 96,118 94,123 86,131 76,135"], [86, "156,38 159,21 162,15 163,30 160,36"], [160, "71,35 83,27 96,22 99,25 89,30 77,36"], "Задняя поверхность правой доли"],
"peritoneum":[[5, "34,67 37,64 35,78 34,91 31,85"], [34, "103,19 108,25 112,41 108,37 104,31"], [108, "31,21 35,14 36,39 33,46"], "Париетальный листок у печени"],
"morison":[[13, "65,120 74,110 92,104 85,110 79,112 72,116"], [79, "133,83 138,73 147,65 152,64 144,73"], [142, "66,81 75,71 93,64 87,70 77,75"], "Интерфейс печени и правой почки"],
"lesser":[[13, "116,58 131,51 150,47 154,49 138,55 124,57"], [137, "81,65 88,68 97,68 91,73 84,75"], [85, "121,75 132,70 152,66 148,71 130,77"], "Позади желудка"],
"peritoneal":[[16, "86,56 99,51 118,47 111,51 100,55 91,58"], [100, "80,80 86,87 91,98 86,95 82,89"], [85, "90,86 108,85 116,87 105,90 91,90"], "Пример щели у висцеральной поверхности"],
"omentum":[[21, "97,57 114,56 133,55 141,57 116,60 101,60"], [117, "87,107 91,106 94,125 90,126"], [90, "102,113 126,112 131,117 105,118"], "Большой сальник перед кишечными петлями"],
"aps":[[16, "100,75 112,64 131,58 146,60 136,65 124,69 112,71"], [122, "90,86 96,81 108,82 113,88 104,94 91,92"], [98, "108,94 117,84 137,79 138,86 125,91"], "Область тела поджелудочной железы"],
"prs":[[16, "52,125 56,111 69,104 84,104 100,110 102,121 96,128 79,136 62,134"], [78, "131,100 135,83 146,66 163,60 173,68 171,91 159,112 144,119 132,111"], [154, "54,92 64,75 82,65 97,64 101,76 93,100 79,118 62,118 54,108"], "Справа, включая почку"],
"pps":[[16, "60,135 75,137 92,132 86,139 73,143 63,141"], [75, "166,104 171,82 172,74 177,82 174,98"], [171, "60,83 74,86 85,81 81,90 70,92"], "Позади правой почечной фасции"],
"renal-fascia":[[16, "58,110 74,101 89,100 84,104 74,106 63,110"], [77, "130,102 132,88 140,78 146,76 138,90"], [136, "64,94 75,86 88,81 85,86 74,91"], "Передний листок справа"],
"fusion":[[16, "81,96 90,89 101,83 99,87 89,95"], [91, "113,85 128,84 134,88 122,91 116,91"], [123, "81,96 86,87 99,82 98,87 89,93"], "Зона сращения у ДПК"],
"interfascial":[[16, "61,132 77,133 91,129 85,134 72,136"], [78, "161,100 167,78 169,83 166,94"], [166, "64,84 80,86 91,81 86,87 76,91"], "Ретроренальная плоскость справа"],
"central":[[21, "109,84 116,76 128,74 139,76 140,84 131,89 118,87"], [131, "109,138 111,117 117,97 122,91 119,116 115,137"], [113, "116,98 135,95 138,111 136,127 126,133 117,123"], "Вдоль аорты и НПВ"],
"preperitoneal":[[24, "91,61 105,57 124,55 121,58 106,61"], [106, "87,144 90,120 94,121 92,139"], [91, "93,130 104,128 120,129 114,133 96,133"], "Под передней брюшной стенкой"],
"transversalis":[[16, "47,133 59,141 76,147 63,146 52,141"], [61, "171,102 176,75 179,74 179,90"], [176, "52,79 65,89 75,93 64,93 54,86"], "Задняя стенка справа"],
"lateroconal":[[16, "40,112 51,118 56,126 48,121 41,116"], [49, "141,93 154,83 160,82 155,89 144,95"], [151, "38,83 52,87 59,93 51,92 42,89"], "Латеральнее правой почки"],
"gutter-r":[[24, "55,90 56,102 60,110 54,106 52,97"], [54, "118,128 125,125 136,131 140,136 128,134"], [131, "50,115 54,119 57,141 53,148 51,135"], "Латеральнее восходящей кишки"],
"gutter-l":[[24, "205,85 211,91 212,98 207,104 207,94"], [209, "115,136 124,128 133,127 139,132 129,134"], [127, "207,117 213,123 211,137 204,144 207,133"], "Латеральнее нисходящей кишки"],
"infra-r":[[24, "87,94 90,83 101,76 107,76 99,84"], [96, "104,137 108,127 120,126 120,134 109,140"], [114, "84,125 92,121 103,130 96,138 86,136"], "Справа от корня брыжейки"],
"infra-l":[[24, "144,77 159,75 173,81 165,85 151,81"], [157, "104,138 102,124 114,122 120,130 114,139"], [111, "150,136 147,126 155,122 167,127 165,136"], "Слева от корня брыжейки"],
"mesentery":[[24, "116,65 132,63 150,68 164,76 146,74 129,69"], [142, "95,139 94,124 106,118 109,132 103,140"], [102, "124,132 138,126 157,128 148,136 135,137"], "Корень и сосуды брыжейки"],
},
male:{
"peritoneal":[[7, "87,129 97,131 106,127 103,132 95,134"], [7, "118,40 125,39 132,36 131,42 120,44"], [51, "86,91 99,94 112,91 107,96 98,97"], "Пример брюшинной полости · прямокишечно-пузырное углубление"],
"mesentery":[[1, "105,49 114,57 117,72 112,80 110,68 103,60"], [9, "50,1 63,1 62,5 57,8 52,7"], [41, "107,52 118,54 126,62 121,67 111,64"], "Брыжеечный жир · сагиттально у верхней границы поля обзора"],
"preperitoneal":[[1, "75,32 101,30 124,33 111,35 81,35"], [9, "27,11 32,26 37,39 31,34 24,12"], [22, "81,99 93,101 109,101 102,104 85,103"], "Передний внебрюшинный жир"],
"peritoneum":[[12, "70,78 91,77 126,81 118,83 91,80"], [9, "51,52 62,52 78,43 92,41 79,45 64,55 57,55"], [32, "78,101 102,102 122,101 116,104 85,104"], "Отражение над пузырём"],
"rectovesical":[[7, "82,126 98,130 111,123 104,131 94,133"], [7, "110,40 122,40 132,36 131,42 122,44 115,43"], [51, "84,91 99,94 117,89 109,95 98,97"], "Карман между пузырём и прямой кишкой"],
"retzius":[[25, "80,79 88,73 99,71 113,76 112,80 100,76 92,78 85,81"], [9, "45,71 61,73 70,78 79,91 66,84 58,78"], [22, "70,117 83,121 96,123 112,122 105,126 92,127 80,125"], "Позади лобкового симфиза"],
"perivesical":[[12, "64,85 69,81 67,90 70,97 78,100 69,100 63,95"], [9, "39,57 45,66 60,70 73,69 69,72 54,72 43,69"], [32, "72,105 76,113 87,118 81,120 72,115 69,109"], "Вдоль стенки мочевого пузыря"],
"umbilical-fascia":[[12, "61,95 61,84 70,77 78,76 68,81 64,88 63,96"], [9, "31,36 39,57 43,71 40,71 35,57"], [32, "64,105 70,120 85,125 69,123 62,113"], "Условный ход у пузыря"],
"paravesical":[[12, "52,85 60,83 59,95 63,102 54,100"], [16, "54,65 70,63 80,69 71,71 58,69"], [32, "57,101 64,108 67,119 61,115 57,110"], "Между пузырём и стенкой таза"],
"mesorectum":[[12, "63,132 77,134 77,147 83,157 76,154 67,147"], [9, "147,60 158,51 149,65 127,79 119,90 124,77"], [62, "112,85 122,83 129,93 113,105 115,96"], "Жир по периферии прямой кишки"],
"mrf":[[12, "61,133 67,148 81,159 99,164 117,160 104,166 85,163 66,151"], [9, "160,50 151,66 130,80 118,99 119,92 128,78 149,65"], [62, "131,81 138,94 126,105 108,117 124,104 135,94"], "Латеральный и задний контур футляра"],
"retrorectal":[[12, "81,162 97,166 114,163 108,168 92,169"], [9, "165,40 169,43 159,67 134,82 155,65"], [69, "83,108 95,113 113,107 103,114 92,116"], "Между MRF и крестцом"],
"presacral-fascia":[[10, "69,161 95,168 122,163 107,170 92,171"], [9, "171,14 175,25 173,36 166,51 171,33 171,24"], [55, "73,45 95,49 115,45 96,52"], "Передняя поверхность крестца"],
"pararectal":[[12, "54,128 60,132 64,145 59,141"], [16, "117,62 130,60 128,65 119,69"], [62, "136,83 143,87 140,97 133,103 137,94"], "Латеральнее MRF"],
"dvf":[[18, "82,116 94,114 107,116 101,118 94,117 86,118"], [9, "97,62 102,59 95,69 88,83 87,79"], [51, "84,111 96,114 109,111 101,115 94,116"], "Между простатой, пузырьками и прямой кишкой"],
"rsf":[[12, "88,158 95,159 103,158 101,163 94,164 89,162"], [10, "160,40 171,39 168,44 158,43"], [72, "87,106 96,107 103,105 99,111 94,112"], "Условный мостик от крестца к MRF"],
"levator":[[25, "75,97 79,108 86,121 95,136 87,132 78,117"], [13, "101,97 114,86 130,78 126,84 113,94 106,99"], [53, "73,119 84,124 92,133 88,135 80,128"], "Леватор у аноректального перехода"],
"ischioanal":[[33, "67,111 77,105 84,124 89,137 75,137 61,139"], [16, "120,88 135,80 146,99 127,115 118,108"], [57, "64,121 78,128 87,144 73,142 64,146"], "Жир ниже леватора"],
},
female:{
"peritoneal":[[6, "91,90 101,93 113,89 105,96 98,97"], [34, "92,84 100,88 105,94 98,93 93,89"], [62, "93,88 100,89 108,88 104,93 97,94"], "Пример брюшинной полости · Дугласово пространство"],
"mesentery":[[1, "111,63 121,65 128,77 123,84 118,76 111,73"], [35, "82,74 91,78 101,75 104,82 95,86 84,82"], [59, "93,52 99,53 99,66 92,77 89,70"], "Жир между петлями"],
"preperitoneal":[[1, "77,39 100,37 124,40 110,42 81,42"], [35, "34,75 39,86 38,93 35,90 32,80"], [50, "79,95 98,92 120,95 104,96 84,98"], "Передняя стенка"],
"peritoneum":[[8, "77,57 99,55 117,58 101,58 84,60"], [35, "41,94 52,97 69,98 67,100 49,99"], [53, "77,97 100,99 117,99 102,101 82,100"], "Отражение над пузырём"],
"douglas":[[6, "88,89 101,93 113,89 108,95 101,98 94,95"], [34, "88,82 101,88 105,94 98,93 92,89"], [62, "91,87 100,89 110,87 105,93 97,94"], "Позади матки"],
"vesicouterine":[[8, "87,56 99,54 112,56 101,59 91,58"], [35, "44,94 54,96 67,97 62,100 50,99"], [53, "81,96 99,97 116,98 108,101 94,100"], "Между маткой и пузырём"],
"retzius":[[22, "90,66 101,63 112,64 118,69 113,72 107,69 97,69"], [36, "44,140 55,141 69,147 72,155 61,151 55,145"], [54, "83,140 96,145 111,144 120,140 115,147 105,151 94,148"], "Позади симфиза"],
"perivesical":[[14, "60,55 65,46 72,45 64,53 62,68 60,65"], [35, "36,106 36,122 40,134 37,133 33,123 34,111"], [54, "59,106 65,119 83,135 68,126 56,112"], "У стенки мочевого пузыря"],
"umbilical-fascia":[[14, "58,68 58,53 69,41 60,54 60,70"], [35, "36,78 36,97 32,116 30,116 33,97"], [54, "55,106 60,119 72,131 58,122 53,112"], "Условный ход у пузыря"],
"paravesical":[[14, "55,51 60,49 57,61 59,69 54,66"], [31, "33,123 37,132 46,139 39,138 32,131"], [54, "50,100 54,102 53,112 56,120 51,117"], "Клетчатка латеральнее пузыря"],
"mesorectum":[[10, "82,96 88,94 85,104 90,117 99,124 89,123 81,111"], [35, "89,118 97,122 109,117 102,128 86,137"], [62, "103,94 111,96 112,106 102,117 103,111 107,104"], "Жир вокруг прямой кишки"],
"mrf":[[10, "75,97 75,111 81,123 96,132 111,130 97,135 79,125 73,112"], [35, "128,111 110,128 89,146 94,138 110,125"], [62, "116,93 118,105 103,126 103,122 115,104"], "Граница мезоректального футляра"],
"retrorectal":[[8, "80,132 102,139 122,132 111,140 95,142"], [35, "140,77 147,97 139,111 128,114 141,100"], [67, "83,104 95,109 112,105 104,111 91,111"], "Кпереди от крестца"],
"presacral-fascia":[[8, "80,138 100,142 119,137 104,144 93,144"], [35, "134,54 149,77 153,101 149,95 146,77"], [67, "84,109 99,112 114,108 105,113 94,114"], "Вдоль крестца"],
"pararectal":[[10, "67,97 71,99 71,111 74,117 68,113"], [39, "104,96 112,97 110,101 102,101"], [62, "122,97 134,93 128,101 118,107"], "Латеральнее MRF"],
"dvf":[[10, "83,86 98,84 114,86 109,89 95,87"], [35, "95,96 84,110 79,128 79,116 84,104"], [61, "85,91 97,91 111,94 96,94 86,94"], "Ректовагинальная перегородка"],
"rsf":[[8, "95,137 104,136 103,141 97,141"], [35, "136,90 147,92 148,96 137,94"], [67, "90,103 102,105 106,110 93,108"], "Условный мостик к MRF"],
"levator":[[18, "117,75 124,76 132,90 137,102 128,91"], [37, "102,127 108,117 122,112 117,118 109,124"], [61, "131,107 125,119 117,129 118,119 124,111"], "Мышца, поднимающая задний проход"],
"ischioanal":[[18, "118,89 131,108 136,115 112,115 110,107"], [37, "113,130 124,120 131,133 116,144 111,140"], [64, "119,113 133,112 136,144 115,149 114,131"], "Жир латеральнее анального канала"],
"parametrium":[[8, "104,80 112,80 119,88 108,89 104,86"], [31, "77,100 90,100 98,107 83,111"], [59, "112,106 123,105 132,102 128,112 119,114"], "Клетчатка у шейки матки"],
},
}
const palette=['#54e6ff','#ffbf53','#a9fb79','#ff89b9','#dcaaff','#62ffd0','#ff9970','#fff37e']
const color=id=>palette[spaces.findIndex(s=>s.id===id)%palette.length]
const volume=new Image()
volume.src='abd-mr1.webp'
const loaded=volume.decode().then(()=>true,()=>false)
function reformat(canvas,axis,k){
 const ctx=canvas.getContext('2d')
 if(!axis){
  ctx.drawImage(volume,256*(k%6),256*Math.floor(k/6)+32,256,192,0,0,256,192)
  return
 }
 const raw=document.createElement('canvas')
 raw.width=256;raw.height=36
 const r=raw.getContext('2d')
 if(axis===1)r.setTransform(0,1,1,0,0,0)
 for(let z=0;z<36;z++){
  const x=z%6*256,y=Math.floor(z/6)*256
  if(axis===1)r.drawImage(volume,x+k,y,1,256,z,0,1,256)
  else r.drawImage(volume,x,y+k,256,1,0,z,256,1)
 }
 ctx.drawImage(raw,0,0,256,192)
}
function mountMR(article,n,sex){
 const diagram=article.querySelector('.diagram'),host=document.createElement('div')
 diagram.before(host)
 host.innerHTML=`<div class="mrbar"><button>МРТ</button><button>Схема</button><button>Маска</button><button>×1</button></div>
 <div class="mrbar"><button>Акс</button><button>Саг</button><button>Кор</button></div>
 <select aria-label="Структура на МРТ" style="width:100%;margin-bottom:6px"></select>
 <div class="mrscroll"><div class="mrfield" style="background:#000">
 <canvas style="display:block;width:100%;height:auto"></canvas>
 <svg style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none" aria-hidden="true"><polygon fill-opacity=".4" stroke-width=".8" stroke-linejoin="round"/><path class="anchor" fill="none" stroke="#fff" stroke-width=".75" style="filter:drop-shadow(0 0 .6px #000)"/></svg>
 </div></div><strong></strong><p class="small"></p><a></a>`
 const [mr,schemeBtn,mark,zoom,...planes]=host.querySelectorAll('button')
 const field=host.querySelector('.mrfield'),canvas=host.querySelector('canvas'),svg=host.querySelector('svg'),poly=svg.firstElementChild
 const desc=host.querySelector('p'),title=host.querySelector('strong'),link=host.querySelector('a'),choice=host.querySelector('select')
 const keys=[...article.querySelectorAll('.keys button')]
 for(const b of keys){
  const k=b.dataset.space
  choice.add(new Option(byId.get(k).name,k))
  b.style.borderLeft='4px solid '+color(k)
 }
 choice.onchange=()=>keys[choice.selectedIndex].click()
 if(n===3){const d=document.createElement('details');d.innerHTML='<summary>Передняя почечная фасция на T2</summary><img style="width:100%" src="retroperitoneum-imaging/anatomy-mr.jpg" alt="Фасция между хвостом ПЖ и левой почкой"><p>Белые наконечники — передняя почечная фасция. PT — хвост ПЖ, LK — левая почка. <a href="https://doi.org/10.1007/s00276-024-03432-8">Boekestijn и соавт., 2024, рис. 11 · CC BY 4.0</a></p>';host.append(d)}
 let axis=n===8?1:0,active,show=true,version=0,large=false
 function mode(on){
  diagram.style.display=on?'none':''
  for(const el of [...host.children].slice(1))el.style.display=on?'':'none'
  mr.setAttribute('aria-pressed',on);schemeBtn.setAttribute('aria-pressed',!on)
  zoom.disabled=mark.disabled=!on
 }
 mr.onclick=()=>mode(true);schemeBtn.onclick=()=>mode(false);mode(true)
 function visibility(){
  svg.style.visibility=show?'visible':'hidden'
  mark.setAttribute('aria-pressed',show)
 }
 mark.onclick=()=>{show=!show;visibility()};visibility()
 function focusMask(){
  const box=poly.getBBox(),scroll=field.parentElement
  scroll.scrollLeft=(box.x+box.width/2)*field.clientWidth/svg.viewBox.baseVal.width-scroll.clientWidth/2
  scroll.scrollTop=(box.y+box.height/2)*field.clientHeight/svg.viewBox.baseVal.height-scroll.clientHeight/2
 }
 zoom.onclick=()=>{
  large=!large;field.style.width=large?'200%':'100%';zoom.textContent=large?'×2':'×1'
  focusMask()
 }
 async function paint(){
  const id=active,a=axis,token=++version
  const abd=n<6||id==='central',row=masks[abd?'abd':sex][id]
  const [k,points]=row[a],tint=color(id)
  const w=abd?256:200,h=abd?192:200
  field.style.aspectRatio=w+'/'+h
  svg.setAttribute('viewBox','0 0 '+w+' '+h)
  poly.setAttribute('points',points);poly.setAttribute('fill',tint);poly.setAttribute('stroke',tint)
  // The atlas supplies landmarks, not segmentations of potential spaces.
  const tissue=['ischioanal','mesorectum','levator'].includes(id)
  const referenced=!abd && (['retzius','levator','ischioanal','peritoneal','rectovesical','vesicouterine','douglas','parametrium'].includes(id)
    || (sex==='male' && (['rsf','presacral-fascia'].includes(id) || (id==='mesentery' && a!==0))))
  poly.setAttribute('stroke-dasharray',tissue?'none':'2 1')
  poly.setAttribute('fill-opacity',tissue?'.34':'.18')
  const anchor=svg.querySelector('.anchor')
  anchor.removeAttribute('d')
  poly.style.display='none'
  canvas.width=w;canvas.height=h
  title.style.color=tint;title.textContent=(tissue?'':'Зона поиска · ')+byId.get(id).name
  for(const [i,b] of planes.entries()){
   b.textContent=['Акс','Саг','Кор'][i]+(abd&&i?' · MPR':'')
   b.setAttribute('aria-pressed',i===a)
  }
  desc.textContent='Загрузка…';link.removeAttribute('href');link.textContent=''
  let caption
  try{
   if(abd){
    if(!await loaded)throw Error('T2')
    if(token!==version)return
    reformat(canvas,a,k)
    // MPR samples an exact column/row of the untrimmed 256² slice.
    const x=row[1][0]+.5, y=row[2][0]+.5, z=(row[0][0]+.5)*192/36
    const u=a===1?y:x, v=a?z:y-32
    anchor.setAttribute('d',`M${u-4} ${v}h3m2 0h3M${u} ${v-4}v3m0 2v3`)
    link.href='abdomen-mri.html?slice='+row[0][0]
    caption=(n>=6?'Ориентир на животе · ':'')+(a?'MPR из 36 срезов T2 · масштаб условный':'T2 · срез '+(k+1))
   }else{
    const female=sex==='female',pic=new Image()
    const frame=female?k:k+[0,65,145][a],series=(female?629:312)+a
    const name=female?series+'-contraste_-'+String(k).padStart(4,'0'):['ax','sag','cor'][a]+'-'+String(k).padStart(3,'0')
    pic.src=sex+'-pelvis-mri-images/'+name+'.jpg'
    await pic.decode()
    if(token!==version)return
    canvas.width=pic.naturalWidth;canvas.height=pic.naturalHeight
    field.style.aspectRatio=canvas.width+'/'+canvas.height
    svg.setAttribute('preserveAspectRatio','none')
    canvas.getContext('2d').drawImage(pic,0,0)
    link.href=sex+'-pelvis-mri.html?series='+series+'-contraste_&frame='+frame+'&pelvisOrigin='+sex
    caption='Серия '+series+' · кадр '+frame
   }
   link.textContent=abd?'Открыть аксиальную серию ↗':'Открыть серию ↗'
   desc.textContent=row[3]+' · '+caption+' · '+(a===1?'перед слева':'правая сторона пациента слева')+'. '+(tissue?'Фрагмент ткани. ':'Зона поиска · границы условны. ')+(referenced?'Есть точка атласа.':abd?'Общий ориентир T2.':'Пример по соседним структурам.')
   canvas.setAttribute('aria-label',title.textContent+' · '+planes[a].textContent)
   poly.style.display=''
   if(large)focusMask()
  }catch(e){if(token===version)desc.textContent='Кадр недоступен. Выберите другую плоскость.'}
 }
 planes.forEach((b,i)=>b.onclick=()=>{axis=i;paint()})
 return id=>{
  active=id;choice.value=id
  if(id==="umbilical-fascia")mode(true)
  for(const pin of article.querySelectorAll(".pin circle"))pin.style.stroke=color(pin.closest(".pin").dataset.space)
  paint()
 }
}
renderSources()
render()

// Resolve repeated entries to the first level in this module.
function glossaryLinks(){
 const routes=new Map()
 for(const l of levels){
  const ids=scheme(l,sex).ids.slice()
  if(l.id==='mid-rectum')ids.push('umbilical-fascia')
  for(const id of ids)if(!routes.has(id))routes.set(id,l.id)
 }
 for(const item of $('#glossary').children){
  const id=item.dataset.id
  item.querySelector('.mask-link')?.remove()
  if(!routes.has(id))continue
  const a=document.createElement('a')
  a.className='mask-link'
  const query=new URLSearchParams({level262:routes.get(id),space262:id})
  if(pelvic)query.set('pelvisOrigin',sex)
  a.href='?'+query+'#current'
  a.textContent='МРТ · три плоскости →'
  item.querySelector('summary').after(a)
 }
}
glossaryLinks()
$('#sex').addEventListener('change',glossaryLinks)
