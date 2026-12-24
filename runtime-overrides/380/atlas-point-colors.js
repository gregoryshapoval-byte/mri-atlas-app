import {categories,paintPoint as original} from './anatomy-colors.js';

// Normal anatomy v1. Extend the existing shared table so region layers see the same keys.
export const extraCategories={
 lymph:{name:'Лимфоузлы и лимфатические сосуды',color:'#B8E65C'},
 spaces:{name:'Клетчатка и клетчаточные пространства',color:'#D6B887'},
 fascia:{name:'Фасции и перегородки',color:'#F29AC2'},
 glands:{name:'Железы',color:'#37C995'},
 air:{name:'Воздухоносные полости и пазухи',color:'#90AEC8'},
 teeth:{name:'Зубы',color:'#FFF2CA'},
 bursae:{name:'Суставные сумки',color:'#45E0DF'},
 unknown:{name:'Неидентифицированная структура',color:'#9299A5'}
};
Object.assign(categories,extraCategories);
export {categories};
export function tissue(p){
 const n=(p.name||'').toLowerCase().replaceAll('ё','е').replace(/^(≈\s*|проекция · )+/,'');
 if(p.kind==='bursa')return 'bursae';
 if(/^(?:неидентифицирован|неизвестн|неопознан)/.test(n))return 'unknown';
 if(p.category&&categories[p.category]&&p.category!=='organs')return p.category;
 if(/^(?:зона |тело |хвост |головка )?(?:правого |левого )?(?:надпочечника|поджелудочной железы|предстательной железы)/.test(n))return 'glands';
 if(p.sinonasal)return [5921,5923,5930,5931,5932].includes(p.filter)?'bones':p.filter===5948?'organs':'air';
 if(p.softTissue){
  if(p.filter===6114)return 'ligaments';
  if(p.filter===6130)return 'glands';
  if([6111,6112,6113,6120,6121,6131,6140,6141,6142,6143,6144,6155].includes(p.filter))return 'spaces';
  return 'organs';
 }
 if(p.sellar&&[6010,6011,6012].includes(p.filter))return 'glands';
 if(/лимфоуз|лимфатическ\S* (?:уз|сосуд|проток)|грудной проток|lymph node/.test(n))return 'lymph';
 if(/(?:^|[ -])(?:сумка|сумки|бурса|bursa)(?:$|[ ,·])/.test(n)&&!/сальников|суставная сумка|слезн/.test(n))return 'bursae';
 if(/^(?:фасция|перегородка|septum|fascia) |(?:^| )фасци[яи](?:$|[ ·])|межмышечная перегородка/.test(n)&&!/перегородка носа|прозрачная перегородка/.test(n))return 'fascia';
 if(/(?:^| )(?:клетчатка|жировое тело|жировая подушка)|(?:заглоточное|парафарингеальное|предпозвоночное|околопочечное|забрюшинное|околопрямокишечное|параректальное|поднижнечелюстное|жевательное|каротидное|клетчаточное|околоушное) пространство/.test(n))return 'spaces';
 if(/(?:^| )(?:железа|железы$|надпочечник|гипофиз|аденогипофиз|нейрогипофиз|эпифиз мозга)(?:$|[ (·])/.test(n)&&!/проток |ножка |артерия |вена /.test(n))return 'glands';
 if(/пазуха|решетчатые ячейки|ячейки (?:решетчатой|сосцевидного)|сосцевидные ячейки|полость носа|носовой ход|барабанная полость|просвет (?:носо|рото)глотки/.test(n))return 'air';
 if(/^(?:резец|клык|моляр|премоляр|зуб (?!осевого|c2|с2))|коренной зуб|зубная эмаль|корень зуба/.test(n))return 'teeth';
}
export function normalizeRegion(r){
 const category=tissue(r);
 return category?{...r,category,color:categories[category].color,preserveColor:true}:r;
}
export function marker(svg,p,active){
 const x=p.sx,y=p.sy;
 const circle=(r,attrs)=>svg('circle',{cx:x,cy:y,r,...attrs});
 const nodes=[circle(11,{fill:'transparent'})];
 if(active)nodes.push(circle(7,{fill:'none',stroke:'#071014','stroke-width':3}),circle(7,{fill:'none',stroke:'#fff','stroke-width':1.5}));
 nodes.push(circle(p.approximate?4.5:3.5,{fill:p.approximate?'none':p.color,stroke:p.approximate?p.color:'#08121c','stroke-width':p.approximate?2:1,'stroke-dasharray':p.approximate?'4 2':'none'}));
 return nodes;
}

// Order follows labels.groups in the embedded CT study. Mixed groups use the landmark itself.
const faceDefaults=[
 'bones','bones','organs','organs','bones','bones','bones','organs','organs','organs',
 'organs','muscles','muscles','muscles','bones','nerves','arteries','veins','organs','organs','organs'
];
export function faceCategory(g,name){
 if(!faceDefaults[g])throw new RangeError('Unknown face group '+g);
 if(g===18)return 'lymph';
 if(g===19)return 'spaces';
 if(g===20)return 'unknown';
 if(g===10)return 'glands';
 if(g===3&&!/пластинка|раковина|отросток|клиновидно-нёбное отверстие|сошник|носовая поверхность/i.test(name))return 'air';
 if(g===6&&/пазухи/i.test(name))return 'air';
 const special=tissue({name});
 if(special)return special;
 if([2,7,8].includes(g)&&/мышц|констриктор/i.test(name))return 'muscles';
 if(g===2&&!/глаз и связанные|слёзный каналец/i.test(name))return 'bones';
 if(g===3&&/пластинка|раковина|отросток|клиновидно-нёбное отверстие|сошник|носовая поверхность/i.test(name))return 'bones';
 if(g===4&&/полость|труба|ячейки/i.test(name))return 'organs';

 if(g===8&&/отверсти/i.test(name))return 'bones';
 if(g===9&&/рог$|подъязычной кости/i.test(name))return 'bones';
 if(g===9&&/надгортанник$/i.test(name))return 'cartilage';
 return faceDefaults[g];
}
export function ctColor(name,g){
 if(g!=null)return categories[faceCategory(g,name)].color;
 const key=tissue({name});if(key)return categories[key].color;
 if(/лёгочный ствол/i.test(name))return categories.arteries.color;
 if(/ячейки|желудоч|контраст|сочленение/i.test(name))return categories.organs.color;
 if(/челюст[ьи]|грудин|лопатки|ключица|акромион|ребро|отросток|мыщелок/i.test(name)&&!/пазух/i.test(name))return categories.bones.color;
 return paintPoint({name},[]).color;
}
function landmark(p){
 if(p.category&&categories[p.category])return p.category;
 const n=p.name||'';
 if(p.orbital&&p.filter===5823)return 'muscles';
 if(p.orbital)return p.filter>=5840&&p.filter<=5845?'bones':'organs';
 if(p.sellar)return p.filter===6030?'csf':p.filter===4114?'veins':p.filter>=6041&&p.filter<=6043?'arteries':'organs';
 if(/подколенно-менисковый пучок|менискобедренная связка|менискотибиальная связка|менискокапсулярная связка/.test(n))return 'ligaments';
 if(!p.preserveColor)return undefined;
 if(/сегмент лицевого канала|слуховое отверстие|слухово[йг].*проход/i.test(n))return 'bones';
 if(/сегмент VII |узла VII|нерв[ауы]?($|[ ·(\[])/i.test(n))return 'nerves';
 if(/улитка|полукружный канал|преддвери|ножка переднего и заднего каналов|мостомозжечковый угол/i.test(n))return 'organs';
 if(/цистерна/i.test(n))return 'csf';
 if(/сигмовидный синус|яремная вена/i.test(n))return 'veins';
}
export function paintPoint(p,filters){
 const category=tissue(p)||landmark(p);
 const out=original({...p,preserveColor:false,...(category?{category}:{})},filters);
 const key=category||out.category;
 return categories[key]?{...out,category:key,color:categories[key].color}:out;
}
