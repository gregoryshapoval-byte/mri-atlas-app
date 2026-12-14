(() => {
 const panel=document.getElementById('primaryVolume');
 const rows=['1–2','3','4–5'];
 const bands=['< 0,10','0,10–< 0,15','0,15–0,20','> 0,20'];
 const levels=['Низкая','Умеренно низкая','Умеренно высокая','Высокая'];
 const risk=[[3,7,8,18],[4,13,29,29],[31,54,69,77]];
 const field=(id,label)=>`<label>${label}<input id="pd-${id}" type="text" inputmode="decimal" autocomplete="off" maxlength="14" placeholder="—"></label>`;
 panel.insertAdjacentHTML('beforeend',`
 <style>
 #primaryVolume{box-sizing:border-box;max-width:620px;margin:8px auto;padding:12px;background:#102330;color:#ecf6ff;border:1px solid #33586a;border-radius:14px;font:15px/1.45 system-ui,sans-serif;scroll-margin-top:65px}
 #primaryVolume *{box-sizing:border-box}
 #primaryVolume [hidden]{display:none!important}
 #primaryVolume summary,#primaryVolume a{color:#8be8d6;font-weight:650;cursor:pointer}
 #primaryVolume summary{font-size:16px}
 #primaryVolume p{margin:8px 0}
 #primaryVolume label{display:block;color:#ccdeea;font-size:13px;margin:6px 0;min-width:0}
 #primaryVolume input,#primaryVolume select,#primaryVolume button{font:inherit;font-size:16px;padding:8px 6px;border:1px solid #42657b;border-radius:8px;background:#091923;color:#fff;min-height:44px;width:100%;margin:4px 0;min-width:0}
 #primaryVolume button{font-size:14px;cursor:pointer}
 #primaryVolume [aria-pressed=true],#primaryVolume .hit{color:#052c30;background:#82e7d0;font-weight:bold}
 #primaryVolume .pair,#primaryVolume .trio{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
 #primaryVolume .trio{grid-template-columns:repeat(3,minmax(0,1fr))}
 #primaryVolume output{display:block;border-radius:10px;padding:12px;background:#1a3947;margin:4px 0 10px;overflow-wrap:anywhere}
 #primaryVolume strong{font-size:24px;color:#90f4df}
 #primaryVolume table{table-layout:fixed;border-collapse:separate;width:100%;min-width:0;border-spacing:2px;display:table;font-size:14px}
 #primaryVolume td,#primaryVolume th{padding:7px 1px;text-align:center;background:#1a3344;border:0;border-radius:5px;color:#dcebf4;white-space:normal}
 #primaryVolume th{font-size:12px}
 #primaryVolume .band:not(.hit){background:#245563}
 #primaryVolume small{display:block;color:#c1d4e4;font-size:13px}
 #primaryVolume details{margin:10px 0;padding:6px 0;background:none}
 #primaryVolume #pd-report{user-select:text;-webkit-user-select:text}
 </style>
 <div class="pair"><button type="button" id="pd-direct">Готовый объём</button><button type="button" id="pd-calc">Три размера</button></div>
 <div class="pair">${field('psa','Общий ПСА, нг/мл')}${field('volume','Вся железа, мл')}
 <label id="pd-derived" hidden>Объём, мл<b style="display:block;font-size:21px;padding-top:9px" id="pd-ml"></b></label></div>
 <div id="pd-measures" hidden><div class="trio">${field('ap','ПЗ, мм')}${field('tr','Ширина, мм')}${field('cc','КК, мм')}</div>
 <small>ПЗ и краниокаудальный размер измеряй на срединном сагиттальном Т2, ширину — на аксиальном Т2.</small></div>
 <label>Итоговая PI-RADS по исследованию<select id="pd-score"><option value="">Не выбрана</option>${rows.map((n,i)=>'<option value="'+i+'">PI-RADS '+n+'</option>').join('')}</select></label>
 <output id="pd-result" aria-live="polite"></output>
 <div id="pd-text" hidden><small>Для описания МРТ</small><p id="pd-report"></p><small>Укажи дату анализа, если известна. В заключении PSAD можно повторить при PI-RADS 1–3; балл PI-RADS не пересчитывается.</small></div>
 <div class="pair"><button id="pd-example" type="button">Пример 6 / 40</button><button id="pd-clear" type="button">Очистить</button></div>
 <p><b>Частота выявления РПЖ ISUP ≥ 2</b></p>
 <small>До первой биопсии · EAU 2026, таблица 5.5. В строках PI-RADS, в столбцах плотность ПСА.</small>
 <table aria-label="Частота выявления клинически значимого рака до первой биопсии"><thead><tr><th scope="col">PI-RADS</th>${['&lt; 0,10','0,10–<br>&lt; 0,15','0,15–<br>0,20','&gt; 0,20'].map((v,i)=>'<th data-col="'+i+'" scope="col">'+v+'</th>').join('')}</tr></thead>
 <tbody>${rows.map((n,i)=>'<tr><th scope="row">'+n+'</th>'+risk[i].map((r,j)=>'<td data-col="'+j+'" data-row="'+i+'">'+r+'%</td>').join('')+'</tr>').join('')}</tbody></table>
 <small>Это групповые частоты у мужчин с подозрением на РПЖ. Не применяй проценты после биопсии или лечения. Плотность ПСА не меняет PI-RADS.</small>
 <details><summary>Как понимать значение</summary>
 <p>Плотность ПСА (PSAD) показывает, сколько общего ПСА в крови приходится на 1 см³ всей железы. При одинаковом ПСА и большем объёме плотность ниже.</p>
 <p>При PI-RADS 1–2 высокая плотность усиливает подозрение даже при отрицательной МРТ. При PI-RADS 3 разница между &lt; 0,10 и ≥ 0,15 особенно важна. При PI-RADS 4–5 даже низкое значение не исключает клинически значимый рак.</p>
 <p>EAU 2026: при PI-RADS 1–2 и PSAD &lt; 0,20 на фоне низкого клинического подозрения и отсутствия семейного анамнеза допустим контроль ПСА без биопсии. При PI-RADS 3 аналогичный подход допустим лишь при очень низком подозрении, PSAD &lt; 0,10 и отсутствии семейного анамнеза; иначе обсуждают прицельную биопсию с перилезионным забором. При PI-RADS 4–5 низкая PSAD не отменяет показания к прицельной биопсии с перилезионным забором. Рекомендации слабые; не автоматическое решение калькулятора.</p>
 <p>Учитывай семейный анамнез, данные пальцевого исследования, воспаление, задержку мочи и приём финастерида или дутастерида. Решение о биопсии требует клинической оценки.</p>
 <p>В протоколе объём всей железы указывай в мл (1 мл = 1 см³), общий ПСА — в нг/мл, PSAD — в нг/мл/см³. Если ПСА не предоставлен, укажи только объём, PSAD не рассчитывай.</p>
 <p>Объём по эллипсоиду в мл = 0,52 × ПЗ × ширина × КК в мм / 1000. При наличии сегментации введи готовый объём. Используй общий ПСА, а не свободную фракцию.</p>
 <p>Диапазон определяется до округления. На общей границе интервалов EAU значение 0,15 отнесено к третьей группе. Ровно 0,20 также в третьей. Это условные границы, и небольшая разница измерений может изменить группу.</p>
 <a href="https://uroweb.org/guidelines/prostate-cancer/chapter/diagnostic-evaluation">EAU · Diagnostic Evaluation</a> · <a href="https://geiselmed.dartmouth.edu/radiology/wp-content/uploads/sites/47/2024/04/PIRADS-V2.1_2019.pdf">PI-RADS v2.1</a></details>`);
 const $=id=>document.getElementById('pd-'+id);
 const num=id=>{
  const s=$(id).value.trim().replace(',','.');
  return /^(?:\d+(?:\.\d+)?|\.\d+)$/.test(s)?Number(s):NaN;
 };
 const fmt=(n,d)=>n.toFixed(d).replace('.',',');
 let measured=false;
 function update(){
  const psa=num('psa'),dims=['ap','tr','cc'].map(num);
  const v=measured?dims[0]*dims[1]*dims[2]*0.52/1000:num('volume');
  const score=$('score').value;
  const valid=v>0&&Number.isFinite(v);
  $('ml').textContent=valid?fmt(v,1):'—';
  $('text').hidden=true;
  $('report').textContent='';
  const out=$('result');
  let col=-1;
  if(!valid)out.textContent=measured?'Укажи три положительных размера в мм.':'Введи объём всей железы больше нуля.';
  else if(!(psa>0))out.textContent='Объём '+fmt(v,1)+' мл. Введи положительное значение общего ПСА без знаков < и >.';
  else{
   const d=psa/v;
   const near=t=>Math.abs(d-t)<1e-12;
   col=d<.1&&!near(.1)?0:d<.15&&!near(.15)?1:d>.2&&!near(.2)?3:2;
   let shown=fmt(d,3);
   if([.1,.15,.2].some(t=>!near(t)&&Number(shown.replace(',','.'))===t))shown=fmt(d,6);
   if(d<.000001)shown='< 0,000001';
   const label=levels[col]+' плотность · '+bands[col];
   const message=score===''?'Выбери PI-RADS для сопоставления с таблицей.':
    'При первой биопсии в этой группе РПЖ ISUP ≥ 2 выявляли у <b>'+risk[score][col]+'%</b> мужчин. '+
    [col===3?'Отрицательная МРТ не снимает подозрение.':'Низкая категория МРТ не исключает рак.',
     col===0?'При низкой плотности риск в этой группе ниже.':col===1?'Учитывай и другие факторы риска.':'При неопределённой МР-картине подозрение повышено.',
     'Даже низкая плотность не отменяет подозрительную МР-картину.'][score];
   out.innerHTML='<strong>'+shown+'</strong> нг/мл/см³<br>'+label+'<p>'+message+'</p>';
   $('text').hidden=false;
   $('report').textContent='Объём предстательной железы '+fmt(v,1)+' мл. Общий ПСА '+String(psa).replace('.',',')+' нг/мл. Плотность ПСА '+shown+' нг/мл/см³.';
  }
  panel.querySelectorAll('[data-col]').forEach(cell=>{
   const match=+cell.dataset.col===col;
   cell.classList.toggle('band',match);
   cell.classList.toggle('hit',match&&cell.dataset.row===score);
  });
 }
 function mode(flag){
  measured=flag;
  $('measures').hidden=$('derived').hidden=!flag;
  $('volume').parentElement.hidden=flag;
  $('calc').setAttribute('aria-pressed',String(flag));
  $('direct').setAttribute('aria-pressed',String(!flag));
  update();
 }
 $('direct').onclick=()=>mode(false);
 $('calc').onclick=()=>mode(true);
 panel.querySelectorAll('input').forEach(el=>el.oninput=update);
 $('score').onchange=update;
 $('clear').onclick=()=>{
  panel.querySelectorAll('input,select').forEach(el=>el.value='');
  mode(false);
 };
 $('example').onclick=()=>{
  $('clear').click();
  $('psa').value='6';$('volume').value='40';$('score').value='1';update();
 };
 mode(false);
 const open=()=>{panel.open=true;panel.scrollIntoView({block:'start'})};
 document.getElementById('psadJump')?.addEventListener('click',open);
 if(location.hash==='#primaryVolume')open();
})();
