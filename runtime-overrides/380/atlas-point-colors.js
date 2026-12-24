import {categories,paintPoint as original} from './anatomy-colors.js';

// Order follows labels.groups in the embedded CT study. Mixed groups use the landmark itself.
const faceDefaults=[
 'bones','bones','organs','organs','bones','bones','bones','organs','organs','organs',
 'organs','muscles','muscles','muscles','bones','nerves','arteries','veins','organs','organs','organs'
];
export function faceCategory(g,name){
 if(!faceDefaults[g])throw new RangeError('Unknown face group '+g);
 if([2,7,8].includes(g)&&/мышц|констриктор/i.test(name))return 'muscles';
 if(g===2&&!/глаз и связанные|слёзный каналец/i.test(name))return 'bones';
 if(g===3&&/пластинка|раковина|отросток|клиновидно-нёбное отверстие|сошник|носовая поверхность/i.test(name))return 'bones';
 if(g===4&&/полость|труба|ячейки/i.test(name))return 'organs';
 if(g===6&&/пазухи/i.test(name))return 'organs';
 if(g===8&&/отверсти/i.test(name))return 'bones';
 if(g===9&&/рог$|подъязычной кости/i.test(name))return 'bones';
 if(g===9&&/надгортанник$/i.test(name))return 'cartilage';
 return faceDefaults[g];
}
export function ctColor(name,g){
 if(g!=null)return categories[faceCategory(g,name)].color;
 if(/лёгочный ствол/i.test(name))return categories.arteries.color;
 if(/ячейки|желудоч|контраст|сочленение/i.test(name))return categories.organs.color;
 if(/челюст[ьи]|грудин|лопатки|ключица|акромион|ребро|отросток|мыщелок/i.test(name)&&!/пазух/i.test(name))return categories.bones.color;
 return paintPoint({name},[]).color;
}
function landmark(p){
 if(p.category&&categories[p.category])return p.category;
 const n=p.name||'';
 if(p.orbital)return p.filter>=5840&&p.filter<=5845?'bones':'organs';
 if(p.sellar)return p.filter===6030?'csf':p.filter===4114?'veins':p.filter>=6041&&p.filter<=6043?'arteries':'organs';
 if(!p.preserveColor)return undefined;
 if(/сегмент лицевого канала|слуховое отверстие|слухово[йг].*проход/i.test(n))return 'bones';
 if(/сегмент VII |узла VII|нерв[ауы]?($|[ ·(\[])/i.test(n))return 'nerves';
 if(/улитка|полукружный канал|преддвери|ножка переднего и заднего каналов|мостомозжечковый угол/i.test(n))return 'organs';
 if(/цистерна/i.test(n))return 'csf';
 if(/сигмовидный синус|яремная вена/i.test(n))return 'veins';
}
export function paintPoint(p,filters){
 const category=landmark(p);
 const out=original({...p,preserveColor:false,...(category?{category}:{})},filters);
 const key=category||out.category;
 return categories[key]?{...out,category:key,color:categories[key].color}:out;
}
