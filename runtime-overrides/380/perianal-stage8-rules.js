// Decision support, not a diagnostic classifier of images.
export function classifyFistula({type='',extent='',complex='',height='',risk=''}={}){
 const known=['inter','trans','supra','extra'].includes(type);
 const parks=known?({inter:'I · межсфинктерный',trans:'II · транссфинктерный',supra:'III · супрасфинктерный',extra:'IV · экстрасфинктерный'})[type]:'Не установлен';
 let james='Не установлен',garg='Не установлен';
 if(!known)return {parks,james,garg};
 const review=reason=>({parks,james,garg,reason});
 if(complex==='complex'&&extent==='none')
  return review('Указаны ветви, подкова или абсцесс, но распространение исключено. Уточните пространство.');
 if(complex==='simple'&&['inter','ischio'].includes(extent))
  return review('Указан одиночный ход без полости. Уточните, есть ли дополнительная ветвь или абсцесс.');
 if(type==='inter'&&height==='high')
  return review('Сверьте тип хода и долю пересечённого наружного сфинктера.');
 const highSpace=['supra','through'].includes(extent);
 if(highSpace||type==='extra')james='5';
 else if(type==='inter'&&extent==='inter')james='2';
 else if(type==='inter'&&extent==='none'&&complex==='simple')james='1';
 else if(type==='trans'&&extent==='ischio')james='4';
 else if(type==='trans'&&extent==='none'&&complex==='simple')james='3';
 else if(type==='trans'&&extent==='inter')james='3 по основному ходу; межсфинктерную ветвь описать отдельно';
 if(highSpace||extent==='rifil'||['supra','extra'].includes(type))garg='V';
 else if(['inter','trans'].includes(type)&&['none','inter','ischio'].includes(extent)&&['simple','complex'].includes(complex)){
  const low=type==='inter'||height==='low';
  const high=type==='trans'&&height==='high';
  const complicated=complex==='complex'||extent!=='none';
  if(high)garg=complicated?'IV':'IIIA';
  else if(low&&risk==='yes')garg='IIIB';
  else if(low&&risk==='no')garg=complicated?'II':'I';
 }
 return {parks,james,garg};
}
export function followupNote(weeks,purpose){
 if(purpose==='urgent')return 'Подозрение на осложнение: не откладывать МРТ ради планового срока.';
 if(!Number.isFinite(weeks)||weeks<0)return 'Уточнить дату и тип вмешательства.';
 if(weeks<4)return 'Ранние раневые изменения затрудняют оценку; плановый контроль после лечебного EUA обычно не ранее 4 недель.';
 if(weeks<12)return 'Воспалительные изменения и грануляции могут сохраняться. Не считать остаточный высокий T2-сигнал доказательством рецидива.';
 return 'При криптогландулярном свище после 12 недель оценка заживления информативнее; решают признаки и динамика, а не срок сам по себе. Для болезни Крона сроки индивидуальны.';
}
