import {bursaPaths} from './hip-bursa-paths.js';
import {createBursaMenu} from './hip-bursa-menu.js';
// Reuse the original atlas coordinates for potential spaces around the hip.
const bursaFilter = 1167;
const trochantericFilter = 14703;
// Preserve the original three trochanteric colours across sequences and planes.
const palette=['#D2A6FF','#72A9FF','#FF8FB6','#79D6EB','#B0A3FF','#FFC47C',
 '#8CE1AC','#FFD87C','#76DBCA','#65E0D3','#FFB17C','#EDA6EF'];

const bursae = {
  2414: {
    name:'Подкожная вертельная сумка',
    note:'Поверхностный ориентир над большим вертелом, в подкожных тканях.'
  },
  2415: {name:'Вертельная сумка большой ягодичной мышцы'},
  2416: {name:'Вертельная сумка средней ягодичной мышцы'},
  2417: {name:'Вертельная сумка малой ягодичной мышцы'},
  2418: {
    name:'Сумка грушевидной мышцы',
    note:'Ориентир вдоль сухожилия грушевидной мышцы в задней части ТБС.'
  },
  2421: {
    name:'Межмышечные сумки ягодичных мышц',
    note:'Ориентир между ягодичными мышцами в заднелатеральной области ТБС.'
  },
  2425: {
    name:'Верхняя сумка двуглавой мышцы бедра',
    note:'Ориентир у проксимального сухожилия длинной головки двуглавой мышцы бедра, рядом с седалищным бугром.'
  },
  2423: {
    name:'Подвздошно-гребешковая сумка',
    aliases:'подвздошно-гребенчатая подвздошно-поясничная iliopsoas iliopectineal bursa',
    note:'Ожидаемое положение глубже подвздошно-поясничного сухожилия, перед капсулой ТБС и вблизи подвздошно-лобкового возвышения. Бедренный сосудистый пучок расположен медиальнее. Сумка может сообщаться с полостью сустава.'
  },
  2424: {
    name:'Подсухожильная подвздошная сумка',
    aliases:'малый вертел подсухожильная сумка подвздошной мышцы bursa subtendinea iliaca',
    note:'Дистальный ориентир между подвздошно-поясничным сухожилием и малым вертелом, у прикрепления сухожилия. Подвздошно-гребешковая сумка показана выше, перед суставной капсулой.'
  },
  2419: {
    name:'Седалищная сумка внутренней запирательной мышцы',
    aliases:'малая седалищная вырезка obturator internus bursa',
    note:'Ориентир у перегиба сухожилия внутренней запирательной мышцы над малой седалищной вырезкой.'
  },
  2420: {
    name:'Подсухожильная сумка внутренней запирательной мышцы',
    aliases:'внутренняя запирательная сухожилие большой вертел obturator internus',
    note:'Дистальный ориентир глубже сухожилия внутренней запирательной мышцы вблизи его прикрепления к медиальной поверхности большого вертела.'
  },
  2422: {
    name:'Седалищная сумка большой ягодичной мышцы',
    aliases:'седалищно-ягодичная сумка седалищный бугор ischiogluteal bursa',
    note:'Ориентир между седалищным бугром и большой ягодичной мышцей вблизи начала задней группы мышц бедра.'
  }
};

function asBursa(point) {
  const bursa = bursae[point.structure];
  if (!bursa || ![bursaFilter,trochantericFilter].includes(point.filter)) return point;
  return {...point, filter:bursaFilter, name:bursa.name, shortName:'≈ '+bursa.name,
    category:'organs', approximate:true, localization:'expected-topography'};
}

export function addHipBursae(data) {
  const code = 'hip-mri-3d';
  data.filters[code] = data.filters[code].filter(group=>group.id!==trochantericFilter);
  const group = data.filters[code].find(group=>group.id===bursaFilter);
  Object.assign(group,{name:'Сумки ТБС', default:true, layer:null});

  const menu=[
    [1163,'joint'],[14702,'hipLabrum','Суставная губа'],[1167,'hipBursa'],
    [14701,'tendon'],[1164,'ligament'],[1165,'muscle'],[1166,'fascia','Фасции и апоневрозы'],
    [1159,'bone'],[1160,'hipSacrum','Крестец'],[1161,'hipBone'],[1162,'hipFemur'],
    [15442,'hipSymphysis'],[15443,'hipSpine'],[15441,'hipCanal'],
    [1175,'nerve'],[1172,'vessel'],[1173,'vein'],[1174,'node'],
    [1171,'pelvis'],[1169,'hipUrinary'],[1170,'male','Мужские половые органы'],
    [1168,'digestive'],[1158,'layers']
  ];
  for(const [order,[id,key,name]] of menu.entries()){
    const item=data.filters[code].find(f=>f.id===id);
    if(item){item.menuGlyph=key;item.hipOrder=order;if(name)item.name=name}
  }
  data.filters[code].sort((a,b)=>(a.hipOrder??99)-(b.hipOrder??99));

  data.searchAliases ??= {};
  for (const [id, bursa] of Object.entries(bursae)) {
    if (bursa.aliases) data.searchAliases[id] = bursa.aliases;
    bursa.color=palette[id-2414];
    const note=bursa.note||data.structureNotes[id]?.split(' Пунктир')[0]||'';
    data.structureNotes[id]=(note+' ≈ Ориентир, не контур жидкости.').trim();
  }

  const annotations = new Set(data.seriesIndex
    .filter(series=>series.group==='multiplanar')
    .flatMap(series=>series.frames.map(frame=>frame.annotation)));
  for (const annotation of annotations) {
    const slice = data.slices[annotation];
    if (slice) slice.points = slice.points.map(asBursa);
  }

  for (const slices of Object.values(data.seriesSlices)) {
    for (const slice of Object.values(slices)) {
      if (slice.points) slice.points = slice.points.map(asBursa);
      if (slice.regions) slice.regions = slice.regions.map(asBursa);
    }
  }

  // Projection fields use the source slice coordinates. Never interpolate unlabelled slices.
  const nerves=new Set([7255,7256,7428,7412,7413,7421,7432,7449]);
  data.masksInPoints=true;
  // Mark the point and the area alike. The same source annotation can be
  // used by both T1 and PD FS, so update it only once.
  for(const id of nerves){
    const note=data.structureNotes[id]||'';
    data.structureNotes[id]='Пунктирное поле отмечает проекцию по точке атласа. Размер поля условный. '+note;
  }
  for(const id of annotations){
    const slice=data.slices[id];
    if(slice)slice.points=slice.points.map(p=>nerves.has(p.structure)
      ?{...p,approximate:true,shortName:'≈ '+(p.shortName||p.name)}:p);
  }
  for(const series of data.seriesIndex.filter(s=>s.group==='multiplanar')){
    const ss=data.seriesSlices[series.id]??={};
    for(const f of series.frames){
      const slice=ss[f.annotation]??={points:[],regions:[]};
      slice.regions??=[];
      // Join only to the same annotated image. Supplemental landmarks may exist on PD alone.
      const base=data.slices[f.annotation]?.points||[];
      const points=[...base.filter(p=>!slice.suppress?.includes(p.structure)),...(slice.points||[])];
      for(const p of points){
        if(p.filter!==bursaFilter||!bursae[p.structure])continue;
        let ribbon=slice.regions.find(r=>r.structure===p.structure);
        if(!ribbon){
          const vertices=bursaPaths[series.id]?.[f.annotation+'/'+p.structure];
          if(!vertices)continue;
          ribbon={...p,vertices,closed:false};
          slice.regions.push(ribbon);
        }
        Object.assign(ribbon,{kind:'bursa',approximate:true,color:bursae[p.structure].color,preserveColor:true,
          width:7,labelAnchor:true,shortName:p.shortName,name:p.name});
      }
      for(const p of base){
        if(!nerves.has(p.structure))continue;
        const radius=p.structure===7449?13:9;
        slice.regions.push({...p,name:'Проекция · '+p.name,color:'#FFCD72',preserveColor:true,approximate:true,
          closed:true,width:1,lineMarker:true,labelAnchor:false,vertices:Array.from({length:16},(_,i)=>{
           const t=i*Math.PI/8;return [p.x+radius*Math.cos(t),p.y+radius*Math.sin(t)]
          })});
      }
    }
  }
  data.bursaMenu=createBursaMenu(data,bursae,bursaFilter);
  try {
    const saved = JSON.parse(localStorage.getItem(data.storageKey));
    const enabled = saved?.groups?.[code];
    if (enabled?.includes(trochantericFilter)) {
      saved.groups[code] = [...new Set(enabled.map(id=>id===trochantericFilter?bursaFilter:id))];
      localStorage.setItem(data.storageKey,JSON.stringify(saved));
    }
  } catch {}
}
