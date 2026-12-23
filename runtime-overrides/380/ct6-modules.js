// Zero-based media offsets within each verified source ZIP. A window shares
// position only with another rendering of that same section.
export const modules=[
 {id:'face',title:'Лицевой череп',area:'orbits',areaName:'Орбиты',mr:'face-neck-mri.html',hint:'Орбиты, пазухи, лицо и шея',
  aliases:['КТ орбит','КТ лицевого черепа','КТ пазух','КТ лица','КТ околоносовых пазух'],
  file:'face',size:9468961,sha:'0271f4392fd0250e10cc96b301a1e9ffa31141ad82a3036ed0640576b2e58601',
  media:[[0,210,1],[637,210,2]],mask:426,windows:['Мягкие ткани','Кость'],
  series:[['Аксиальная',121,22],['Корональная',89,26]]},
 {id:'chest',title:'Грудная клетка',area:'thorax',areaName:'Грудная клетка',hint:'Средостение, лёгкие и сегменты',
  aliases:['КТ грудной клетки','КТ лёгких','КТ ОГК','КТ средостения','сегменты лёгких'],
  file:'thorax',size:4742528,sha:'b35ff01148831f9d820676e6bc97bfc43ca5e206c7e130b0bd794398e6f470ab',
  media:[[0,87,1],[91,87,2]],mask:264,windows:['Средостение','Лёгкие'],
  series:[['Аксиальная',87,36]]},
 {id:'heart',title:'Сердце',area:'thorax',areaName:'Грудная клетка',hint:'Камеры сердца и магистральные сосуды',
  aliases:['КТ сердца','КТ анатомия сердца','камеры сердца'],
  file:'coeur',size:4564448,sha:'89b93a64725ba1354823b20e20ebd2c4b3472de2e2b685063b45826e1823eede',
  media:[[13,259,2]],series:[['Аксиальная',126,67],['Длинная ось · I',44,19],['Длинная ось · II',44,9],['Короткая ось',45,19]]},
 {id:'shoulder',title:'Плечевой сустав',area:'shoulder',areaName:'Плечевой сустав',mr:'shoulder-mri.html',hint:'КТ-артрография, 3D и рентгенограммы',
  aliases:['КТ плеча','КТ-артрография плеча','артро КТ плечо','КТ плечевого сустава'],
  file:'shoulder-ct-arthrogram',size:39957510,sha:'298949379cd212d0a54477564e2236a7aba5af142d19effcd1eeecfa46848564',
  media:[[0,752,1],[768,752,2]],windows:['Мягкие ткани','Кость'],
  series:[['Аксиальная',325,158],['Кососагиттальная',191,89],['Косокорональная',194,104],['3D · вращение',40,0,'3D'],['Рентгенография',2,0,'RX']]},
 {id:'knee',title:'Коленный сустав',area:'knee',areaName:'Коленный сустав',mr:'knee-mri.html',hint:'КТ-артрография, 3D и рентгенограммы',
  aliases:['КТ колена','КТ-артрография колена','артро КТ колено','КТ коленного сустава'],
  file:'genou-arthroscanner',size:9801541,sha:'3f4ad4afe2705e39b60a028ffd718d349021bfbec324c55f77a0bc50c671d56f',
  media:[[16,330,2]],series:[['Аксиальная',81,35],['Сагиттальная',98,43],['Корональная',107,51],['3D · вращение',40,0,'3D'],['Рентгенография',4,0,'RX']]},
 {id:'elbow',title:'Локтевой сустав',area:'elbow',areaName:'Локтевой сустав',mr:'elbow-mri.html',hint:'КТ-артрография, 3D и рентгенограммы',
  aliases:['КТ локтя','КТ-артрография локтя','артро КТ локоть','КТ локтевого сустава'],
  file:'coude-arthroscanner',size:7723092,sha:'612f31261a861600858fddc061db45e906b57ca61245b18ae5c7c58544577986',
  media:[[0,302,1],[318,335,2]],windows:['Мягкие ткани','Кость'],
  series:[['Аксиальная',130,78],['Корональная',80,40],['Сагиттальная',91,35],['3D · вращение',30,0,'3D'],['Рентгенография',4,0,'RX']]}
];
export const catalogCT=modules.map(m=>{
 const url=m.id==='face'?'ct-face.html':'ct6.html?area='+m.id;
 return {url,id:url,title:(m.mr&&m.id!=='face'?'КТ-артрография · ':'КТ · ')+m.title,area:m.areaName,
  kind:'Анатомический атлас',aliases:m.aliases,text:'Нормальная анатомия КТ '+m.hint};
});
export function sourceIndex(m,series,index,windowIndex){
 const offset=m.series.slice(0,series).reduce((n,s)=>n+s[1],0)+index;
 const extra=m.series[series][3];
 // The elbow has one duplicated radiograph after its first window.
 // Its 3D and radiographic series exist in full only in the second block.
 const block=m.id==='elbow'&&extra?1:m.windows&&!extra?windowIndex:0;
 const [start,,stride]=m.media[block];
 return {jpeg:start+offset*stride,mask:m.mask===undefined?null:m.mask+offset};
}
