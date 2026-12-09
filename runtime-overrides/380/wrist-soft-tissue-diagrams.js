const bone = '#526a7c';
const tendon = '#72d4c8';
const nerve = '#f4d276';
const fluid = '#78bcff';
const lesion = '#ffae73';
const text = (x,y,value) => `<text x="${x}" y="${y}" text-anchor="middle" fill="#f3f8fd" font-size="${value.length > 23 ? 10 : 12}">${value}</text>`;
const line = (d,color,width=4) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
const oval = (x,y,rx,ry,color) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}"/>`;
const box = (x,y,w,h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${bone}"/>`;

export function tendonPanel(variant) {
  if (variant === 'six' || variant === 'quervain') {
    const channels = [[29,97,'I'],[55,117,'II'],[86,116,'III'],[115,112,'IV'],[144,106,'V'],[178,99,'VI']];
    const detail = variant === 'quervain';
    return text(105,23,detail ? 'Канал I · теносиновит и перегородка' : 'Каналы разгибателей · аксиально') +
      text(105,46,'Ладонь') + box(42,57,98,37) + box(151,57,42,33) +
      text(91,80,'Лучевая') + text(172,78,'Локтевая') +
      (detail ? oval(29,97,19,15,fluid)+line('M28 85 V109',bone,2) : '') +
      channels.map(([x,y,name])=>oval(x,y,detail && name==='I'?4:6,5,tendon)+text(x,y+21,name)).join('') +
      (detail ? oval(35,97,4,5,tendon) : '') + text(105,169,'Тыл');
  }
  if (variant === 'proximal' || variant === 'distal') {
    const proximal = variant === 'proximal';
    return text(105,24,proximal?'Проксимальный перекрёст':'Дистальный перекрёст') +
      text(105,45,proximal?'Тыльная поверхность предплечья':'Тыльная поверхность запястья')+
      '<g class="wrist-distal-up" transform="translate(0 215) scale(1 -1)">' + line('M70 160 L96 55 M85 161 L111 55',tendon) +
      oval(96,102,19,17,fluid) + line('M157 71 L54 144',lesion) +
      text(67,156,'II')+text(166,88,proximal?'I':'III')+'</g>'+text(105,176,'К кисти ↑');
  }
  if (variant === 'ecu-normal' || variant === 'ecu-split' || variant === 'ecu-unstable') {
    const split = variant === 'ecu-split';
    const unstable = variant === 'ecu-unstable';
    return text(105,23,split?'Продольное расщепление':unstable?'Повреждение влагалища':'Канал VI · норма')+
      text(105,47,'Ладонь · осевой срез') +
      '<path d="M37 78 Q57 62 105 63 Q150 63 174 88 L160 122 L136 125 Q115 102 96 128 Q58 120 37 102Z" fill="#526a7c"/>'+
      text(105,94,'Локтевая кость')+
      (unstable ? line('M89 130 L106 139 M130 140 L144 130',lesion,3)+oval(147,131,12,6,tendon)
        : line('M89 130 Q113 146 144 130','#9ab0c2',3)+
          (split?oval(110,129,7,5,tendon)+oval(126,127,7,5,tendon):oval(116,128,12,6,tendon)))+
      text(105,171,'Тыл');
  }
  const rupture = variant === 'epl-rupture';
  return text(105,23,rupture?'Разрыв в области канала III':'Длинный разгибатель большого пальца')+
    text(105,46,'Вид с тыла')+
    '<g class="wrist-distal-up" transform="translate(0 215) scale(1 -1)">'+box(57,78,100,51)+oval(107,90,8,7,'#a8b7c5')+text(105,115,'Лучевая кость')+
    (rupture ? line('M139 55 L139 78 M128 104 Q102 146 49 156',tendon)+line('M139 84 L133 97',lesion,3)
      : line('M139 55 Q145 112 106 133 Q83 151 49 156',tendon))+
    '</g>'+text(105,176,'К большому пальцу ↖');
}

export function nervePanel(variant) {
  const guy = variant.startsWith('guyon');
  const inlet = variant.endsWith('inlet');
  const compressed = variant.endsWith('compression');
  const title = guy
    ? (compressed?'Компрессия глубокой ветви':inlet?'Канал Гийона · вход':'Канал Гийона · выход')
    : (compressed?'Карпальный канал · компрессия':inlet?'Карпальный канал · вход':'Карпальный канал · выход');
  const left = inlet ? 'Ладьевидная' : 'Трапеция';
  const right = inlet ? 'Гороховидная' : 'Крючок';
  return text(105,23,title)+text(105,44,'Ладонь · осевой срез')+
    box(20,103,63,38)+box(137,103,57,38)+text(51,125,left)+text(165,125,right)+
    line('M50 104 Q103 82 164 104','#9ab0c2',3)+
    Array.from({length:9},(_,i)=>oval(77+i%5*14,115+Math.floor(i/5)*14,4,4,tendon)).join('')+
    oval(104,100,compressed&&!guy?14:9,compressed&&!guy?3:5,nerve)+
    (guy
      ? oval(169,76,6,6,'#eb8993')+(inlet?oval(181,83,7,6,nerve):
        oval(185,74,6,4,nerve)+oval(163,91,compressed?7:4,compressed?3:5,nerve))+
        (compressed?oval(148,77,13,9,fluid):'')+
        text(105,160,inlet?'Нерв и артерия рядом':'Поверхностная и глубокая ветви')
      : text(105,160,'Срединный нерв над сухожилиями'));
}

export function ganglionPanel(variant) {
  const dorsal = variant==='dorsal';
  const boneCyst = variant==='bone';
  return text(105,24,boneCyst?'Внутрикостный ганглий':dorsal?'Тыльный ганглий':'Ладонный лучевой ганглий')+
    text(105,48,'Ладонь · осевой срез')+
    box(29,81,69,57)+box(109,81,68,57)+text(63,104,'Ладьевидная')+text(143,104,'Полулунная')+
    (boneCyst ? oval(145,122,12,7,fluid) :
      dorsal ? line('M104 117 Q102 140 118 151',fluid,3)+oval(126,154,17,10,fluid) :
        line('M101 106 Q91 79 74 68',fluid,3)+oval(70,66,21,10,fluid)+oval(41,63,6,6,'#eb8993'))+
    text(105,176,'Тыл');
}

export const softTissueLegends = {
  tendon:'Зелёный — сухожилия, голубой — жидкость, оранжевый — перекрещивающееся сухожилие или участок повреждения. Номера I–VI обозначают каналы разгибателей.',
  nerve:'Жёлтый — нерв, розовый — артерия, зелёный — сухожилия сгибателей, голубой — ганглий. Схемы входа и выхода показывают разные уровни.',
  ganglion:'Голубой — ганглий и его шейка, розовый — лучевая артерия. На схеме внутрикостного ганглия шейка условно не показана.'
};
