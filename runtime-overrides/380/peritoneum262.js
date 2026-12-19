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

atlas.querySelector('.small').textContent='Цветом показана ориентировочная топография на отдельных кадрах. Границы спавшихся карманов и фасций условны. Живот · CHAOS MR 1, T2 и две MPR без метрической калибровки. Таз · три исходные серии без совмещения.'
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


// One independent teaching polygon per plane. Abdomen AX crop y=32..223, MPR 256×192. Pelvis 200×200.
const masks={
abd:{
"right-subphrenic":[[5, "41,58 55,46 81,36 96,37 78,41 60,48 44,61"], [62, "81,20 97,6 122,1 144,8 154,16 137,10 119,6 100,10"], [110, "38,17 53,7 75,4 94,10 71,8 53,11"], "Купол правой доли"],
"left-subphrenic":[[9, "215,93 218,108 211,127 202,137 208,125 214,109"], [207, "129,39 137,28 150,28 162,36 149,32 139,32"], [153, "176,38 182,28 196,25 206,30 213,47 203,34 191,29 182,33"], "Верхнелатеральный край селезёнки"],
"bare":[[5, "63,137 81,132 94,121 102,108 99,122 83,136 66,141"], [81, "173,23 180,36 177,55 169,62 173,48 175,36"], [162, "56,52 78,47 96,35 94,42 77,51 57,56"], "Задняя поверхность правой доли"],
"peritoneum":[[5, "32,90 35,67 45,53 59,44 47,55 38,69 35,91"], [62, "69,42 70,65 77,79 73,63 72,40"], [110, "33,41 33,73 40,96 36,71 36,39"], "Париетальный листок у печени"],
"morison":[[13, "61,131 65,119 81,109 96,103 82,106 62,117 58,130"], [81, "141,79 151,64 164,59 153,60 143,69 137,80"], [153, "53,87 64,74 78,67 95,58 83,69 67,77 57,89"], "Интерфейс печени и правой почки"],
"lesser":[[13, "115,57 133,49 155,46 161,49 135,53 119,61"], [150, "86,63 95,57 110,56 101,61 89,66"], [90, "125,63 143,58 160,53 167,54 148,60 130,67"], "Позади желудка"],
"peritoneal":[[16, "84,55 107,49 130,45 122,49 99,54 90,59"], [81, "72,89 81,99 87,115 82,111 76,100"], [90, "85,75 101,70 112,65 102,74 87,79"], "Пример щели у висцеральной поверхности"],
"omentum":[[21, "93,57 120,54 148,55 164,57 161,61 136,58 110,59 93,62"], [150, "80,95 86,113 90,137 85,136 81,115 76,96"], [90, "112,100 141,96 163,97 156,104 136,102 116,106"], "Большой сальник перед кишечными петлями"],
"aps":[[16, "93,79 108,62 134,55 157,58 169,67 150,65 131,63 112,71 99,85"], [150, "103,67 117,62 128,66 124,78 109,75"], [110, "93,69 109,58 130,53 153,54 145,62 116,65 101,78"], "Область тела поджелудочной железы"],
"prs":[[16, "54,128 57,112 72,104 91,99 105,111 98,127 80,136 62,134"], [81, "128,104 135,81 149,63 170,61 176,75 168,105 155,117 136,117"], [153, "54,88 73,68 95,58 101,70 93,97 81,117 62,117 54,106"], "Справа, включая почку"],
"pps":[[16, "57,136 81,138 94,132 90,140 70,146 57,143"], [81, "177,73 179,93 168,113 161,118 171,97"], [162, "55,98 68,118 81,117 75,125 60,119"], "Позади правой почечной фасции"],
"renal-fascia":[[16, "53,125 55,112 70,102 90,97 92,100 71,105 58,114"], [81, "129,110 129,94 140,72 154,60 142,75 132,95"], [153, "53,104 53,87 74,65 94,58 74,69 56,89"], "Передний листок справа"],
"fusion":[[16, "79,94 92,88 101,80 110,77 101,85 91,92 81,97"], [81, "114,88 125,82 139,78 129,87 117,91"], [136, "67,97 79,84 94,81 79,88 70,101"], "Зона сращения у ДПК"],
"interfascial":[[16, "58,132 73,136 89,134 97,128 90,137 72,139"], [81, "175,77 171,101 159,117 165,115 175,101"], [153, "55,108 62,118 80,119 75,122 60,121"], "Ретроренальная плоскость справа"],
"central":[[21, "109,84 116,74 134,73 141,83 131,91 114,91"], [121, "124,86 131,82 119,126 116,153 109,151 114,119"], [136, "116,67 133,66 136,112 124,135 115,114"], "Вдоль аорты и НПВ"],
"preperitoneal":[[24, "97,58 122,55 151,56 161,58 136,58 104,61"], [121, "85,122 84,142 80,165 84,166 88,141 90,122"], [90, "88,125 109,122 130,122 124,127 91,130"], "Под передней брюшной стенкой"],
"transversalis":[[16, "45,128 58,142 78,148 60,146 46,135"], [62, "177,94 175,113 166,130 172,126 179,110"], [162, "43,98 51,117 61,128 52,122 42,106"], "Задняя стенка справа"],
"lateroconal":[[16, "40,111 53,120 57,128 50,122 39,115"], [45, "131,116 150,107 158,100 152,111 136,118"], [136, "39,110 51,116 62,116 53,120 41,115"], "Латеральнее правой почки"],
"gutter-r":[[24, "55,85 54,99 61,113 54,109 50,96"], [45, "103,119 117,123 129,120 118,129 105,126"], [110, "52,124 51,143 57,160 51,156 47,138"], "Латеральнее восходящей кишки"],
"gutter-l":[[24, "204,81 209,94 205,105 213,96 209,84"], [207, "100,115 113,121 124,114 116,125 103,122"], [110, "206,114 209,133 199,149 206,144 214,128"], "Латеральнее нисходящей кишки"],
"infra-r":[[24, "84,94 92,79 108,74 100,85 89,96"], [81, "99,132 109,119 119,119 110,130 104,140"], [110, "79,113 98,112 105,120 87,132 80,126"], "Справа от корня брыжейки"],
"infra-l":[[24, "142,76 161,76 176,84 165,89 151,83"], [150, "98,110 113,104 119,119 104,132"], [100, "147,107 169,102 177,118 159,129"], "Слева от корня брыжейки"],
"mesentery":[[24, "111,68 125,64 150,69 166,77 149,74 133,72 115,77"], [135, "100,109 112,100 111,122 102,142 96,133"], [100, "108,111 132,106 158,114 140,119 116,132"], "Корень и сосуды брыжейки"],
},
male:{
"peritoneal":[[1, "57,36 81,33 99,38 86,38 61,40"], [9, "44,41 63,46 76,40 68,49 57,50"], [41, "74,95 102,97 128,93 113,99 84,99"], "Над мочевым пузырём"],
"mesentery":[[1, "84,52 109,42 120,61 105,79 95,73"], [13, "51,16 79,10 91,23 75,30 63,25"], [41, "72,54 89,49 108,62 94,75 78,71"], "Между петлями кишки"],
"preperitoneal":[[1, "75,32 101,30 124,33 111,35 81,35"], [9, "27,11 32,26 37,39 31,34 24,12"], [22, "85,96 108,98 124,99 102,102 86,100"], "Передний внебрюшинный жир"],
"peritoneum":[[12, "70,78 91,77 126,81 118,83 91,80"], [9, "49,49 64,50 79,41 94,42 78,44 65,53"], [32, "78,101 102,102 122,101 116,104 85,104"], "Отражение над пузырём"],
"rectovesical":[[7, "82,126 98,130 111,123 104,131 94,133"], [7, "98,37 113,40 131,37 128,42 111,44"], [51, "84,91 99,94 117,89 109,95 98,97"], "Карман между пузырём и прямой кишкой"],
"retzius":[[18, "79,51 103,43 122,54 103,50 84,56"], [9, "42,71 61,72 74,80 80,97 68,85 51,76"], [22, "71,116 88,123 111,123 118,120 108,128 87,127"], "Позади лобкового симфиза"],
"perivesical":[[12, "64,88 66,79 78,78 71,84 69,94 76,99 65,97"], [9, "39,55 44,67 61,71 77,68 67,74 45,72 38,66"], [32, "71,104 77,115 87,120 73,119 68,110"], "Вдоль стенки мочевого пузыря"],
"umbilical-fascia":[[12, "60,94 66,78 84,74 68,80 62,96"], [9, "31,36 39,57 43,71 40,71 35,57"], [32, "64,105 70,120 85,125 69,123 62,113"], "Условный ход у пузыря"],
"paravesical":[[12, "51,87 63,80 60,95 65,106 52,101"], [16, "44,68 66,65 79,77 61,74 47,73"], [32, "57,97 64,107 69,123 61,117 55,105"], "Между пузырём и стенкой таза"],
"mesorectum":[[12, "61,130 77,133 78,152 89,163 79,162 63,150"], [9, "146,64 164,42 154,64 127,83 118,105 114,94"], [62, "107,83 123,78 132,94 111,111 108,102 116,93"], "Жир по периферии прямой кишки"],
"mrf":[[12, "57,128 65,149 83,162 107,164 128,157 111,167 84,165 63,153"], [9, "165,43 154,67 129,85 118,106 116,103 127,83 151,65"], [62, "131,81 138,94 126,105 108,117 124,104 135,94"], "Латеральный и задний контур футляра"],
"retrorectal":[[12, "73,161 97,167 121,163 108,171 88,171"], [9, "165,40 169,43 159,67 134,82 155,65"], [69, "72,106 94,114 122,103 113,112 94,118"], "Между MRF и крестцом"],
"presacral-fascia":[[10, "69,161 95,168 122,163 107,170 92,171"], [9, "172,15 176,32 167,54 173,31"], [55, "73,45 95,49 115,45 96,52"], "Передняя поверхность крестца"],
"pararectal":[[12, "51,125 59,129 65,150 54,143"], [16, "121,73 145,64 132,81 120,89"], [62, "136,81 147,83 142,102 132,108 139,93"], "Латеральнее MRF"],
"dvf":[[18, "78,115 96,113 117,117 97,116 80,118"], [9, "96,61 108,54 96,67 85,86 84,81"], [51, "81,112 96,115 113,110 105,116 94,118"], "Между простатой, пузырьками и прямой кишкой"],
"rsf":[[12, "85,158 99,161 108,160 104,164 92,164"], [10, "160,40 171,39 168,44 158,43"], [72, "83,106 95,109 107,106 99,112 88,111"], "Условный мостик от крестца к MRF"],
"levator":[[25, "120,86 127,95 113,121 99,142 103,130 116,108"], [13, "77,82 88,88 105,111 93,104"], [53, "73,120 88,127 91,136 82,132"], "Леватор у аноректального перехода"],
"ischioanal":[[33, "65,108 78,98 85,121 94,138 76,133 56,142"], [16, "115,83 137,74 156,101 123,123 113,111"], [57, "59,117 80,125 91,146 74,143 62,151"], "Жир ниже леватора"],
},
female:{
"peritoneal":[[6, "76,63 94,59 109,66 99,65 91,63"], [35, "44,74 61,78 76,76 65,81 47,78"], [53, "72,72 91,68 106,71 91,72 75,76"], "Над маткой"],
"mesentery":[[1, "110,64 121,58 133,78 117,91 110,82"], [35, "82,60 100,53 115,71 103,78 93,69"], [59, "81,51 101,45 106,68 91,72 84,63"], "Жир между петлями"],
"preperitoneal":[[1, "77,39 100,37 124,40 110,42 81,42"], [35, "34,61 40,77 40,95 36,87 31,64"], [50, "79,95 98,92 120,95 104,96 84,98"], "Передняя стенка"],
"peritoneum":[[8, "77,57 99,55 117,58 101,58 84,60"], [35, "41,94 52,97 69,98 67,100 49,99"], [53, "77,97 100,99 117,99 102,101 82,100"], "Отражение над пузырём"],
"douglas":[[6, "86,90 101,96 114,89 109,96 100,99"], [34, "85,79 101,87 107,95 98,91 86,85"], [62, "87,88 100,91 113,87 104,94 94,94"], "Позади матки"],
"vesicouterine":[[8, "80,55 99,54 113,57 101,60 86,58"], [35, "40,91 56,96 74,96 61,100 47,98"], [53, "74,95 96,97 117,97 109,101 85,99"], "Между маткой и пузырём"],
"retzius":[[18, "80,46 99,41 119,45 107,47 86,49"], [36, "40,139 55,140 69,145 76,155 61,148"], [54, "80,138 101,145 121,139 109,148 96,149"], "Позади симфиза"],
"perivesical":[[14, "60,55 66,45 81,42 70,46 64,58 65,73 60,69"], [35, "36,101 35,127 43,138 38,137 32,128"], [54, "59,106 65,119 83,135 68,126 56,112"], "У стенки мочевого пузыря"],
"umbilical-fascia":[[14, "58,68 58,53 69,41 60,54 60,70"], [35, "36,78 36,97 32,116 30,116 33,97"], [54, "54,105 60,120 72,131 58,122 52,111"], "Условный ход у пузыря"],
"paravesical":[[14, "53,48 60,49 56,65 61,78 51,70"], [31, "33,113 37,128 48,141 35,137 30,125"], [54, "47,97 55,100 52,114 57,124 48,118"], "Клетчатка латеральнее пузыря"],
"mesorectum":[[10, "85,92 95,90 86,102 92,120 104,127 87,124 79,110"], [35, "91,112 99,120 121,108 105,131 86,138"], [62, "102,92 114,94 114,107 102,122 99,114 106,105"], "Жир вокруг прямой кишки"],
"mrf":[[10, "78,91 73,108 79,124 97,135 116,129 96,138 77,126 71,108"], [35, "136,107 111,127 86,149 92,140 110,124"], [62, "116,93 118,105 103,126 103,122 115,104"], "Граница мезоректального футляра"],
"retrorectal":[[8, "80,132 102,139 122,132 111,140 95,142"], [35, "140,77 147,97 139,111 128,114 141,100"], [67, "72,102 93,107 120,104 108,110 85,110"], "Кпереди от крестца"],
"presacral-fascia":[[8, "80,138 100,142 119,137 104,144 93,144"], [35, "134,54 149,77 153,101 149,95 146,77"], [67, "80,108 100,111 120,106 105,113 91,113"], "Вдоль крестца"],
"pararectal":[[10, "66,95 72,96 70,111 77,125 65,116"], [39, "110,109 133,103 124,115 106,122"], [62, "121,97 137,91 129,105 115,114"], "Латеральнее MRF"],
"dvf":[[10, "83,86 98,84 114,86 109,89 95,87"], [35, "96,96 83,112 79,134 78,115 86,101"], [61, "85,91 97,91 111,94 96,94 86,94"], "Ректовагинальная перегородка"],
"rsf":[[8, "92,135 104,135 103,142 96,141"], [35, "136,90 147,92 148,96 137,94"], [67, "90,103 102,105 106,110 93,108"], "Условный мостик к MRF"],
"levator":[[18, "119,77 129,83 143,111 134,102"], [37, "96,128 107,119 120,114 105,125 98,139"], [61, "122,108 115,121 112,146 109,134 114,115"], "Мышца, поднимающая задний проход"],
"ischioanal":[[18, "117,84 134,108 142,119 110,120 106,107"], [37, "111,127 129,115 136,136 111,152"], [64, "118,112 133,110 140,148 111,155 112,130"], "Жир латеральнее анального канала"],
"parametrium":[[8, "72,70 82,75 80,88 67,93 63,85"], [31, "73,98 90,97 100,105 82,109"], [59, "66,90 80,99 81,111 66,106"], "Клетчатка у шейки матки"],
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
 <svg style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none" aria-hidden="true"><polygon fill-opacity=".4" stroke-width=".8" stroke-linejoin="round"/></svg>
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
  poly.style.display='none'
  canvas.width=w;canvas.height=h
  title.style.color=tint;title.textContent=byId.get(id).name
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
   desc.textContent=row[3]+' · '+caption+' · '+(a===1?'перед слева':'правая сторона пациента слева')+'. Отдельный пример · границы условны.'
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
