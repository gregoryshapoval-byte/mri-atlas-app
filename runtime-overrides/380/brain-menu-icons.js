// Original compact anatomical pictograms for the 3D T1 menu. They are
// navigation symbols, not anatomic segmentations or diagnostic diagrams.
const NS='http://www.w3.org/2000/svg';
const glyphs={
 ear:['#E4B66C',['M6 15C3 1 27 1 25 14Q24 18 20 21C18 27 10 31 9 23','M11 13C10 6 22 7 20 14L15 20Q11 20 14 15']],
 jaw:['#8CCADB',['M5 6L8 21Q16 30 24 21L27 6L22 11L20 18Q16 22 12 18L10 11Z']],
 tooth:['#A3DCEC',['M16 7C7 1 3 10 7 16L10 26Q13 30 14 20Q16 16 18 20Q19 30 22 26L25 16C29 8 24 2 16 7Z']],
 tongue:['#E394AF',['M4 13Q16 3 28 13Q16 24 4 13Z','M10 15V21C10 29 22 29 22 21V15M16 15V21']],
 throat:['#DCA070',['M6 7Q16 10 26 7L23 18L16 22L9 18Z','M11 21V27M21 21V27M11 25H21']],
 cervical:['#CA9AED',['M6 5Q15 8 22 4L24 23L28 27M11 7Q17 15 9 26M15 10L20 23']],
 lymph:['#8FCA82',['M9 10a4 4 0 1 0 0-.1M18 20a4 4 0 1 0 0-.1M13 14L18 17M21 16L24 7M10 14L7 25']],
 overview:['#347C6C',['M7 16a9 9 0 1 1 18 0c0 6-4 10-9 10S7 22 7 16Z','M16 6v20M8 16h16','M11 12h2m6 8h2']],
 hemispheres:['#7053BA',['M15 7c-3-4-7-1-7 2-4 0-5 4-3 7-2 4 1 8 5 8 2 3 5 1 5-2Z','M17 7c3-4 7-1 7 2 4 0 5 4 3 7 2 4-1 8-5 8-2 3-5 1-5-2Z','M9 10c4 0 4 4 2 6m-5 2c3-2 7 0 7 4m10-12c-4 0-4 4-2 6m5 2c-3-2-7 0-7 4']],
 frontal:['#928B2D',['M4 17C4 9 10 5 18 7c7 1 10 6 10 11-2 5-6 7-12 7H9L4 17Z','M5 16 14 9l3 6-3 9','M8 16l4-2m-3 5 4-2']],
 parietal:['#387F74',['M4 17C4 9 10 5 18 7c7 1 10 6 10 11-2 5-6 7-12 7H9L4 17Z','M13 8l3 9 10-5M19 10l-2 3m5-1-2 3']],
 temporal:['#427DAA',['M4 17C4 9 10 5 18 7c7 1 10 6 10 11-2 5-6 7-12 7H9L4 17Z','M9 19c6-5 13-4 17-1m-13 3 8-1']],
 occipital:['#725CA8',['M4 17C4 9 10 5 18 7c7 1 10 6 10 11-2 5-6 7-12 7H9L4 17Z','M23 9c-4 5-4 10 0 15m1-10 3 2m-3 3 3 1']],
 insula:['#B17A49',['M4 17C4 9 10 5 18 7c7 1 10 6 10 11-2 5-6 7-12 7H9L4 17Z','M12 11l10 6-8 5Z','M15 15l4 2-3 2']],
 deep:['#7955A8',['M5 15C5 8 10 5 16 5s11 3 11 10c0 6-5 11-11 11S5 21 5 15Z','M16 5v6m0 10v5','M8 15c0-4 5-5 6-1 1 3-2 5-4 4-1-1-2-2-2-3Zm10-1c1-4 6-3 6 1 0 2-1 3-2 3-2 1-5-1-4-4Z','M14 20h4']],
 white:['#6376B6',['M6 9c7 0 11 8 20 8M6 16c8 0 12-9 20-9M6 23c7 0 12-9 20-9M6 13c9 0 11 11 20 11','M6 7v18m20-20v21']],
 brainstem:['#2F7D9C',['M12 5c2 0 3 3 4 5s5 1 7 4c3 6-4 8-6 8l-1 5h-5l1-7c-3-3-5-6-3-9l3-6Z','M10 12c4 2 7 2 12 2m-10 7h5']],
 cerebellum:['#398F82',['M16 9C7 3 3 10 5 17c-1 6 5 10 11 7 6 3 12-1 11-7 2-7-2-14-11-8Z','M16 9v15M7 12c3-2 6 0 8 1m-9 3c3-2 6-1 9 1m-8 3c4-1 6 0 8 1m2-8c3-2 5-3 8-1m-8 5c3-2 6-3 9-1m-9 5c3-1 6-2 8-1']],
 fluid:['#267EA8',['M16 12c-2-4-7-6-10-3-3 3 1 9 5 9l3-2 2 4 2-4 3 2c4 0 8-6 5-9-3-3-8-1-10 3Z','M16 20v4m-3 2h6']],
 meninges:['#A16B3F',['M5 23C4 7 9 4 16 4s12 3 11 19','M8 23C7 11 11 7 16 7s9 4 8 16','M11 23c-1-8 1-12 5-12s6 4 5 12','M16 11v14']],
 nerves:['#AE791D',['M16 6v9m0 0-8 7m8-7 8 7m-8-7v10M8 22l-3-1m3 1-1 4m17-4 3-1m-3 1 1 4','M16 6l-4 3m4-3 4 3']],
 muscles:['#885DA6',['M5 24c6-6 2-11 9-16 4-3 8-3 13-4-1 5-1 9-4 13-5 7-10 3-16 9Z','M9 21 21 9m-9 14 12-12m-14 7 8-8']],
 orbits:['#3B849D',['M4 16c5-8 19-8 24 0-5 8-19 8-24 0Z','M16 10a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z','M16 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z']],
 sinonasal:['#458B84',['M9 6c-5 3-5 11-3 16 3 5 7 4 10 4s7 1 10-4c2-5 2-13-3-16','M8 9c0 4 5 4 6 0m4 0c1 4 6 4 6 0','M14 13l-3 8h10l-3-8M7 17c4-3 6 0 4 5m14-5c-4-3-6 0-4 5']],
 sellar:['#B65C85',['M7 8c4-3 11-3 18 0M16 9v7','M9 16c-3 1-3 6 0 8 4 3 10 3 14 0 3-2 3-7 0-8-4-1-5 1-7 1s-3-2-7-1Z','M19 18l3 4M7 26h18']],
 soft:['#BD8763',['M21 5c-7-2-15 2-15 10l-2 4 4 2v6h8v-5c7-2 9-8 5-17Z','M11 12h2m9-4c3 3 4 7 2 11-1 3-4 4-6 5','M10 20c2 0 4-1 5-3']],
 bones:['#8C7953',['M6 15C4 5 28 4 27 15l-2 5-4 1v4h-4v3h-4v-3H9v-4l-3-1Z','M10 17a3 3 0 1 0 0 .1m12-.1a3 3 0 1 0 0 .1M16 19l-2 3h4Z']],
 base:['#64857E',['M16 5C9 5 4 10 4 16s5 11 12 11 12-5 12-11S23 5 16 5Z','M5 11c4 3 7 3 11 1 4 2 7 2 11-1M5 21c4-3 7-3 11-1 4-2 7-2 11 1','M16 12v8m-3-4h6']],
 vessels:['#B65054',['M16 27V14l-7-6m7 6 7-6M9 8 5 5m4 3 1-4m13 4 4-3m-4 3-1-4','M16 20l-9-4m9 4 9-4']],
 additional:['#65778B',['M6 7h20v18H6Z','M6 13h20M6 19h20M13 7v18m6-18v18']],
 basal:['#845CB6',['M5 15c1-6 6-9 11-9s10 3 11 9c-2 7-7 10-11 10S7 22 5 15Z','M10 11c-4 2-3 8 1 9 3-2 4-6 2-9Zm12 0c4 2 3 8-1 9-3-2-4-6-2-9Z','M16 12v8']],
 thalamus:['#6875BE',['M13 8c-5-3-9 3-8 8 1 5 5 9 9 6V8Zm6 0c5-3 9 3 8 8-1 5-5 9-9 6V8Z','M14 16h4','M16 20v6']],
 mesial:['#9A699E',['M5 10c3-4 8-4 11 0 3-4 8-4 11 0M6 12c0 7 2 12 8 13 2-2 1-5-2-7-2-1-3-4-2-6m16 0c0 7-2 12-8 13-2-2-1-5 2-7 2-1 3-4 2-6','M12 10a2 2 0 1 0 0 .1m8-.1a2 2 0 1 0 0 .1']],
 artery:['#B54B4B',['M10 26V15l6-6 6 6v11M16 9V4','M10 16l-5-5m17 5 5-5M10 22l-6-4m18 4 6-4']],
 sinus:['#6468B1',['M5 7h22L16 27Z','M9 10 16 23 23 10M16 7v16']],
 vein:['#407CA5',['M16 27V9m0 13-8-4m8 4 8-4M16 15 7 8m9 7 9-7M16 9l-4-5m4 5 4-5']],
 territories:['#AC6C3F',['M5 14C5 8 10 5 16 5s11 3 11 9c0 8-6 13-11 13S5 22 5 14Z','M16 5v22M5 14h22M9 22l7-8 7 8']],
 caudate:['#AA5688',['M10 8c-5 0-6 6-3 9 3 2 7 0 7 4 0 3-1 4-3 5M22 8c5 0 6 6 3 9-3 2-7 0-7 4 0 3 1 4 3 5']],
 lentiform:['#458D88',['M5 16 14 7v18ZM27 16 18 7v18Z','M9 16l5-4m9 4-5-4']],
 capsule:['#637AB6',['M7 7 14 16 8 25m17-18-7 9 6 9','M10 5 17 16 12 27m10-22-5 11 3 11']],
 commissure:['#657DB7',['M5 21C3 9 11 5 16 5s13 4 11 16l-5 1c2-7-1-11-6-11s-8 4-6 11Z','M16 5v6']],
 peduncle:['#4A9AA3',['M7 6 14 14v13m11-21-7 8v13','M5 13l9 5m13-5-9 5M6 21l8 2m12-2-8 2']],
 midbrain:['#4C879F',['M11 5h10l2 9-3 7v6h-8v-6l-3-7Z','M9 14h14m-9-6v4m4-4v4']],
 pons:['#378A9E',['M12 5h8v6c5 1 7 4 5 8-1 3-4 4-5 4v4h-8v-4c-5-1-7-4-5-8 1-3 4-4 5-4Z','M8 17h16m-14 3h12']],
 medulla:['#387C92',['M10 5h12l-2 10-2 12h-4l-2-12Z','M16 5v22M12 15h8']],
 spinal:['#5E86A3',['M12 4h8v24h-8Z','M16 4v24M12 9 7 7m13 2 5-2m-13 9-5-2m13 2 5-2m-13 9-5-2m13 2 5-2']],
 lobule:['#3B9183',['M5 16c0-8 5-11 11-10s11 3 11 10-5 10-11 10S5 23 5 16Z','M6 12c6-3 14-3 20 0M5 16c7-3 15-3 22 0M8 21c5-2 11-2 16 0']],
 vermis:['#388D87',['M11 6c3-3 7-3 10 0l-1 4 2 4-2 4 1 5-5 4-5-4 1-5-2-4 2-4Z','M12 10h8m-9 4h10m-9 4h8m-8 4h8']],
 skullcap:['#8E7B55',['M5 21v-3C5 10 10 5 16 5s11 5 11 13v3','M9 21v-3c0-5 3-9 7-9s7 4 7 9v3','M4 22h24']],
 suture:['#9B8053',['M5 5h22v22H5Z','M16 5l-3 4 6 3-6 4 6 4-3 3v4']],
 foramen:['#8C8C64',['M5 6h22v20H5Z','M10 11a3 3 0 1 0 0 .1m12-.1a3 3 0 1 0 0 .1M16 20a4 4 0 1 0 0 .1']],
 tear:['#B96587',['M16 4c-4 6-8 11-8 15a8 8 0 0 0 16 0c0-4-4-9-8-15Z','M12 20c0 2 2 4 4 4']],
 parotid:['#BD658A',['M20 5c-8-2-14 4-13 11 0 6 4 11 9 11l-1-7c5-1 8-7 5-15Z','M17 13c5-4 10 0 9 4s-5 5-10 3','M16 16h-6']],
 nose:['#488C82',['M12 6v6l-6 10c2 2 5 1 7-1 2 3 4 3 6 0 2 2 5 3 7 1l-6-10V6','M16 8v12']],
 neck:['#568D9F',['M9 5c-4 4-4 9 0 12l2 10h10l2-10c4-3 4-8 0-12','M16 12v15m-5-7h10']],
 space:['#7BA08C',['M5 8h22v16H5Z','M11 8v16m10-16v16M5 16h22']],
 lens:['#458FA3',['M5 9c9-4 21-4 22 7-1 11-13 11-22 7 5-5 5-9 0-14Z','M10 8c6 4 6 12 0 16']]
};
const rootMap={
 overview:'overview',hemispheres:'hemispheres',deep:'deep','white-matter':'white',brainstem:'brainstem',cerebellum:'cerebellum',fluid:'fluid',meninges:'meninges',nerves:'nerves',muscles:'muscles',orbits:'orbits',sinonasal:'sinonasal','sellar-anatomy':'sellar','head-soft-tissues':'soft','skull-bones':'bones','skull-base':'base',other:'vessels',additional:'additional',
 'deep-basal':'basal','deep-diencephalon':'thalamus','deep-mesial':'mesial'
};
const filterMap={
 4202:'frontal',4203:'parietal',4204:'temporal',4205:'occipital',4206:'insula',4207:'mesial',
 976:'overview',977:'hemispheres',4223:'caudate',4208:'lentiform',4424:'basal',4476:'capsule',986:'basal',4209:'thalamus',4210:'thalamus',4211:'thalamus',4212:'thalamus',4213:'deep',4214:'sellar',988:'deep',4441:'mesial',4442:'mesial',
 4215:'midbrain',4216:'pons',4217:'medulla',995:'midbrain',996:'pons',997:'medulla',1000:'nerves',4222:'spinal',
 4219:'lobule',4220:'cerebellum',4221:'lobule',4224:'lobule',991:'cerebellum',992:'vermis',990:'lobule',993:'white',4450:'peduncle',
 1003:'artery',1004:'territories',1005:'vein',1006:'sinus',1007:'vein',1008:'vein',1009:'vein',1010:'vein',
 4455:'white',1012:'white',5400:'commissure',5401:'capsule',5402:'mesial',4460:'commissure',4470:'capsule',4490:'fluid',1001:'fluid',1011:'additional',
 5000:'muscles',5001:'orbits',5002:'soft',5003:'neck',5004:'spinal',5005:'neck',
 5300:'base',5301:'space',5302:'cerebellum',5303:'soft',
 5600:'skullcap',5601:'base',5602:'skullcap',5603:'skullcap',5604:'skullcap',5605:'bones',5606:'base',5607:'sinonasal',5608:'suture',5609:'foramen',
 5800:'orbits',5801:'space',5802:'muscles',5803:'nerves',5804:'tear',5805:'foramen',
 5900:'sinonasal',5901:'nose',5902:'nose',5903:'space',
 6000:'sellar',6001:'base',6002:'orbits',6003:'sinus',
 6100:'skullcap',6101:'soft',6102:'parotid',6103:'space',6104:'neck'
};
export function brainMenuIconSpec(key){
 const kind=typeof key==='string'?(rootMap[key]??(Object.hasOwn(glyphs,key)?key:null)):filterMap[key]??(key>=4901&&key<=4918?'nerves':key>=5500&&key<=5511?'meninges':null);
 if(!kind)return null;
 const [color,paths]=glyphs[kind];return {kind,color,paths};
}
export function makeBrainMenuIcon(key){
 const spec=brainMenuIconSpec(key);if(!spec)return null;
 return drawMenuGlyph(spec);
}
function drawMenuGlyph(spec){
 const svg=document.createElementNS(NS,'svg');
 for(const [k,v]of Object.entries({viewBox:'0 0 32 32',class:'brainMenuGlyph','aria-hidden':'true',focusable:'false','data-icon':spec.kind}))svg.setAttribute(k,v);
 const tile=document.createElementNS(NS,'rect');
 for(const [k,v]of Object.entries({x:'0',y:'0',width:'32',height:'32',rx:'9',fill:spec.color,'fill-opacity':'.12'}))tile.setAttribute(k,v);
 svg.append(tile);
 for(const d of spec.paths){
  const p=document.createElementNS(NS,'path');
  for(const [k,v]of Object.entries({d,fill:'none',stroke:spec.color,'stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round'}))p.setAttribute(k,v);
  svg.append(p);
 }
 return svg;
}

// Shared 32-unit anatomy glyphs. Shape identifies the group, never a mask.
const symbols19={
 tfccDisc:['#7aead4','M5 8Q16 14 27 7L20 21Q14 18 5 8ZM5 15Q12 25 20 24L27 17'],
 wristSheath:['#c4a0ff','M12 3L18 29M16 3L22 28M10 8Q13 11 21 6L24 22Q20 26 13 24Z'],
 wristTunnel:['#7ce4ca','M4 13Q16 5 28 13M4 17Q6 28 16 26Q25 27 28 17M10 17a3 3 0 1 0 6 0a3 3 0 1 0-6 0M22 15v5'],
 carpus:['#99d6ff','M5 7L13 5L15 14L7 16ZM17 6L25 8L24 15L18 14ZM9 19L16 17L18 25L10 27ZM20 18L27 17L26 25L21 24Z'],
 metacarpal:['#b9d1ff','M6 7L10 27M13 4L15 26M20 5V26M27 8L25 26M4 10L28 11'],
 radioulnar:['#f6c884','M5 5V26H12L10 5M21 5L19 25H27V5M10 12L21 17M11 20L20 10'],
 volar:['#ebbb79','M5 6L15 26L26 6M10 4L15 18L21 4'],
 dorsal:['#8cb9f6','M6 6L24 16L6 26M5 11L16 16L5 21'],
 wristBand:['#75daba','M6 6L10 15L26 8M9 26L10 15L24 24'],
 wristTriad:['#e4ad85','M6 8H26L16 26ZM16 8V26'],
 radialColumn:['#b9b2ef','M7 6H14V14H7ZM17 4H24V12H17ZM10 18H21V27H10ZM13 14L16 18L20 12'],
 carpalPair:['#ffce94','M5 6L25 16L5 26ZM6 16H25'],
 thumb:['#ffbe81','M6 8L12 5L21 17L15 21ZM15 25L24 19L27 25L19 28Z'],
 pisiform:['#85d5c9','M8 5L24 8L22 23L6 22ZM11 16a6 6 0 1 0 12 0a6 6 0 1 0-12 0'],
 deepBand:['#bbbef7','M5 25L8 6M14 26V5M21 26L19 5M28 25L25 7M7 12L26 18L6 20'],
 intermetacarpal:['#8cddf3','M6 6L8 27M16 5V27M26 6L24 27M7 15H25M6 9L25 21M26 9L7 21'],
 elbow:['#8de1cf','M9 3L7 15Q4 22 12 23L27 25M15 3L13 14Q20 21 12 20Q7 19 10 15M19 18L28 19M18 14L28 15'],
 medialElbow:['#ffbd73','M11 4L9 12Q16 16 22 12L21 4M10 28L12 20L22 18L21 28M8 12L5 22L12 24Z'],
 lateralElbow:['#cba6ff','M11 4L9 12Q16 16 22 12L21 4M10 28L12 20L22 18L21 28M22 12L27 21L20 24Z'],
 humerus:['#bfdaff','M12 5Q17 1 20 6L19 19Q28 26 20 27L16 25Q6 30 9 22L12 19Z'],
 radius:['#94dfff','M10 5Q16 3 21 5L20 9Q15 11 11 9ZM13 10L14 18L10 26L23 27L18 17L18 10'],
 ulna:['#aae7ed','M12 27L8 9Q7 3 18 4L19 7Q10 10 21 14L17 16L16 27Z'],
 hipBursa:['#ff9fc2','M5 23Q12 11 26 15M4 17Q12 5 27 9M6 19Q13 10 26 12Q15 8 6 19ZM18 20Q25 18 27 26'],
 hipSymphysis:['#74e3cf','M4 8Q9 9 13 13V22L5 26M28 8Q23 9 19 13V22L27 26M16 12V23M5 15L10 17M27 15L22 17'],
 hipCanal:['#a6cfff','M4 16a8 10 0 1 0 16 0a8 10 0 1 0-16 0M9 16a3 5 0 1 0 6 0a3 5 0 1 0-6 0M12 6L20 4Q28 4 28 14T20 24L12 26'],
 hipSpine:['#a9c8ee','M8 5L24 6L23 12L8 11ZM8 20L23 19L24 26L8 27ZM9 15Q16 17 23 15M5 10V22'],
 hipLabrum:['#7ae2ce','M21 21a9 9 0 1 0-6 4L23 29M5 14Q7 4 18 3L14 8M18 3L22 8M21 21L27 25'],
 hipSacrum:['#bfd7ee','M5 6L13 8L19 8L27 6L23 17L16 28L9 17ZM11 12H13M19 12H21M13 17H14M18 17H19'],
 hipFemur:['#bad8ff','M17 28L16 19L10 14a5 5 0 1 1 5-6L21 12Q27 8 26 16L23 28M16 19L22 16'],
 hipBone:['#bdd7f1','M15 5Q6 1 4 10Q12 12 11 19Q10 25 19 26L27 20L21 16Q24 6 15 5ZM17 19a3 3 0 1 0 5 3a3 3 0 1 0-5-3'],
 hipUrinary:['#84daba','M11 5Q4 2 4 10T11 14L10 10L13 9ZM21 5Q28 2 28 10T21 14L22 10L19 9ZM10 12L13 21M22 12L19 21M11 22Q16 19 21 22Q21 27 16 27T11 22ZM16 27V30'],
 vein:['#76b5ff','M16 28V10L9 4M16 10L23 4M16 20L7 13M16 20L25 13M12 24L16 21L20 24'],
 fascia:['#d8abf7','M5 10Q13 3 27 9M5 15Q13 8 27 14M5 20Q13 13 27 19M5 25Q13 18 27 24'],
 male:['#8abcf7','M6 19a7 7 0 1 0 14 0a7 7 0 1 0-14 0M18 14L27 5M19 5H27V13'],
 urethra:['#8cdbc2','M7 5Q7 13 14 14V27M25 5Q25 13 18 14V27M11 5H21'],
 'prostate-zones':['#8dc8ff','M4 16a12 9 0 1 0 24 0a12 9 0 1 0-24 0M9 14a7 5 0 1 0 14 0a7 5 0 1 0-14 0M16 10V25'],
 digestive:['#f4bb83','M6 24V9Q6 6 10 6H23Q27 6 27 11V20Q27 23 22 23H16V28M11 19V12H21V17H16'],
 'pelvic-floor':['#c6a6ed','M4 9Q16 28 28 9M4 15Q16 33 28 15M16 5V14M13 11L16 14L19 11'],
 bone:['#b6d6ef','M10 6C5 2 1 9 7 12L20 25C23 32 31 26 26 22C31 17 25 12 21 18L14 11C18 6 13 2 10 6Z'],
 joint:['#6fdaca','M9 4L8 12Q16 16 24 12L23 4M8 28L9 20Q16 16 23 20L24 28M9 16H23'],
 ligament:['#ffbf79','M7 5L24 27M11 5L28 27M25 5L8 27M21 5L4 27'],
 tendon:['#99c8ff','M8 5Q21 13 10 27M13 5Q26 13 15 27M18 5Q31 13 20 27'],
 muscle:['#f897aa','M5 27L9 21Q6 10 21 9L27 4M6 28L12 24Q24 26 24 12L28 6M11 21L21 12M14 22L22 14'],
 nerve:['#f5da79','M15 4V15L7 23V28M15 14L24 20V27M15 15V27M10 5L15 10L22 5'],
 vessel:['#ff92a2','M10 27Q19 16 14 4M15 13L25 6M16 17L24 22M14 10L7 7M12 22L6 18'],
 organ:['#80dfbf','M6 17C4 6 12 5 16 9C21 4 28 7 26 17Q24 24 16 25Q8 24 6 17ZM16 25V29'],
 pelvis:['#bfa4ef','M13 13Q6 2 4 9Q2 14 9 18Q12 29 16 25Q20 29 23 18Q30 14 28 9Q26 2 19 13M13 13L16 19L19 13Z'],
 uterus:['#f9a6c4','M12 11Q16 8 20 11Q23 16 18 21V27H14V21Q9 15 12 11ZM12 12Q2 3 5 15M20 12Q30 3 27 15M5 18H8M24 18H27'],
 prostate:['#9ebcfc','M5 16Q5 8 16 9Q27 8 27 16Q26 24 16 25Q6 24 5 16ZM16 5V27M10 12Q16 22 22 12'],
 ring:['#baafff','M5 16a11 9 0 1 0 22 0a11 9 0 1 0-22 0M11 16a5 4 0 1 0 10 0a5 4 0 1 0-10 0'],
 layers:['#71d5ce','M4 11L16 5L28 11L16 17ZM5 16L16 22L27 16M5 21L16 27L27 21'],
 node:['#80dfbc','M17 5C5 6 4 17 7 23S19 27 20 20C19 14 29 16 26 9Q23 4 17 5ZM12 20Q10 12 19 11'],
 eye:['#7cccf8','M3 16Q16 0 29 16Q16 32 3 16ZM11 16a5 5 0 1 0 10 0a5 5 0 1 0-10 0']
};
export function anatomyGlyph19(key,name){
 const kind=/нерв|сплетен/i.test(name)?'nerve':
  Object.hasOwn(symbols19,key)?key:
  /ligament|collateral|interosseous|palmar|dorsal/.test(key)?'ligament':
  /sheath|tendon|insertion/.test(key)?'tendon':
  /disc|labrum|tfcc|capsule|bursa|recess/.test(key)?'ring':
  /artery|vein|sinus/.test(key)?'vessel':/plexus|nerve/.test(key)?'nerve':
  /compartments/.test(key)?'muscle':
  key==='female'?'uterus':key==='urinary'?'organ':
  /pelv/.test(key)?'pelvis':/bone|radius|ulna|hand|forearm|sacrum|vertebra/.test(key)?'bone':
  /глаз|орбит/.test(name.toLowerCase())?'eye':'layers';
 const [color,d]=symbols19[kind];
 return drawMenuGlyph({kind,color,paths:[d]});
}
