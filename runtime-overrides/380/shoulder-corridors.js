// Reviewed teaching windows on registered T1 / PD-SPIR pairs in the supplied atlas.
// Pixel coordinates 458 × 554. No extrapolation onto adjacent slices.
export const sites={
 proximal:{id:146502,name:'Вырезка лопатки',color:'#35E4CC',note:'У основания клювовидного отростка, под верхней поперечной связкой. До ветвей к надостной мышце могут страдать и надостная, и подостная.'},
 distal:{id:146503,name:'Спиногленоидальная вырезка',color:'#FF975D',note:'У основания ости, за шейкой лопатки. После отхождения ветвей к надостной мышце обычно страдает только подостная.'},
 axillary:{id:146501,name:'Четырёхстороннее отверстие',color:'#C4A2FF',note:'Подмышечный нерв идёт к хирургической шейке плеча. Проверьте малую круглую и дельтовидную мышцы.'}
};
// Frame, site, landmark, space boundary and short in-plane projection of the expected nerve.
export const windows=[
 [14,'proximal',[331,316],[[319,314],[329,308],[342,301],[350,307],[340,320],[327,320]],[[345,304],[335,313],[325,317]]],
 [15,'proximal',[336,324],[[310,320],[325,314],[343,311],[354,317],[341,327],[326,326]],[[348,313],[335,319],[317,323]]],
 [17,'distal',[292,336],[[262,343],[280,334],[301,328],[309,332],[291,346],[270,352]],[[301,331],[292,336],[274,345]]],
 [18,'distal',[280,345],[[252,349],[267,340],[292,334],[280,350],[261,364],[248,361]],[[287,338],[280,345],[265,353]]],
 [19,'distal',[267,355],[[245,357],[251,346],[261,343],[274,349],[269,367],[257,370]],[[270,349],[267,355],[262,364]]],
 [20,'distal',[267,358],[[242,361],[253,351],[263,352],[271,359],[273,374],[261,367],[243,366]],[[252,355],[267,358],[270,368]]],
 [21,'distal',[267,361],[[241,362],[252,354],[260,355],[273,361],[281,371],[266,367],[246,367]],[[250,359],[267,361],[277,368]]],
 [67,'distal',[306,161],[[291,153],[303,152],[324,143],[316,159],[314,179],[308,190],[303,165]],[[298,154],[306,161],[310,177]]],
 [68,'distal',[307,168],[[295,157],[307,151],[320,145],[313,164],[312,185],[306,178],[304,164]],[[300,156],[307,168],[309,181]]],
 [69,'distal',[312,176],[[306,163],[320,154],[315,169],[316,185],[312,193],[308,181]],[[313,161],[309,176],[313,187]]],
 [71,'proximal',[256,125],[[234,124],[249,116],[257,118],[263,134],[253,128],[242,126]],[[241,122],[254,122],[262,132]]],
 [72,'proximal',[255,126],[[232,120],[247,115],[254,118],[263,132],[257,132],[245,124]],[[237,119],[248,120],[255,126],[261,130]]],
 [93,'proximal',[240,155],[[212,142],[225,141],[246,147],[251,154],[231,154],[218,150]],[[217,143],[229,149],[243,151]]],
 [62,'axillary',[248,255],[[232,250],[250,248],[276,239],[263,257],[247,262],[235,272]],[[238,256],[248,255],[267,247]]]
];
export function seriesId(n,pd){return (n<=42?656:n<=78?657:658)+'-contraste_'+(pd?'dp':'')}
export function addCorridors(data,extra){
 const filter=14605;
 const group=data.filters.shoulder.find(f=>f.id===filter);
 group.default=true;group.name='Вырезки лопатки и ход нервов · цветные маски';
 // Enable this new layer once on upgraded installations. Honour subsequent choices.
 try{
  const key=data.storageKey,flag=key+':shoulder-corridors-1';
  if(!localStorage.getItem(flag)){
   const saved=JSON.parse(localStorage.getItem(key)||'null');
   if(Array.isArray(saved?.groups?.shoulder)){
    saved.groups.shoulder=[...new Set([...saved.groups.shoulder,filter])];
    localStorage.setItem(key,JSON.stringify(saved));
   }
   localStorage.setItem(flag,'1');
  }
 }catch{}
 data.structureLinks??={};data.searchAliases??={};
 data.structureNotes[7317]='Бирюзовая маска — вырезка лопатки, оранжевая — спиногленоидальная. Жёлтый пунктир обозначает ожидаемый ход нерва. Маски доступны в режиме «Точки + поля».';
 data.structureLinks[7317]=[];
 for(const [key,site] of Object.entries(sites)){
  extra.catalogNames[site.id]=site.name;
  data.structureNotes[site.id]='≈ Учебная зона. '+site.note;
  data.searchAliases[site.id]=[data.searchAliases[site.id],site.name,key==='distal'?'остисто-гленоидальная спиногленоидальная':''].join(' ');
  const link={title:site.name+' · МР-примеры',url:'shoulder-stage8.html?case='+key};
  data.structureLinks[site.id]=[link];
  if(key!=='axillary')data.structureLinks[7317].push(link);
 }
 for(const [n,key,[x,y],vertices,track] of windows)for(const pd of [true,false]){
  const site=sites[key],series=seriesId(n,pd);
  const slices=extra.seriesSlices[series]??={};
  const frame=slices[17777+n]??={};
  const points=frame.points??=[],regions=frame.regions??=[];
  const common={filter,category:'nerves',approximate:true,provenance:'shoulder-nerve-window'};
  const field={...common,structure:site.id,name:'≈ '+site.name,shortName:key==='distal'?'Спиногленоидальная':site.name};
  const old=points.find(p=>p.structure===site.id);
  if(old){old.name=field.name;old.shortName=field.shortName}
  else points.push({...field,x,y});
  regions.push({...field,vertices,width:5,closed:true,preserveColor:true,color:site.color});
  const ax=key==='axillary';
  regions.push({...common,structure:ax?7364:7317,name:ax?'≈ Подмышечный нерв':'≈ Надлопаточный нерв',vertices:track,width:4,preserveColor:true,color:'#FFE054',labelAnchor:false,nervePath:true});
 }
}
