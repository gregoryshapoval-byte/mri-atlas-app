// Reuse the original atlas coordinates for potential spaces around the hip.
const bursaFilter = 1167;
const trochantericFilter = 14703;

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

  data.searchAliases ??= {};
  for (const [id, bursa] of Object.entries(bursae)) {
    if (bursa.aliases) data.searchAliases[id] = bursa.aliases;
    if (bursa.note) data.structureNotes[id] = bursa.note+' ≈ отмечает потенциальное пространство на МРТ нормы.';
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

  try {
    const saved = JSON.parse(localStorage.getItem(data.storageKey));
    const enabled = saved?.groups?.[code];
    if (enabled?.includes(trochantericFilter)) {
      saved.groups[code] = [...new Set(enabled.map(id=>id===trochantericFilter?bursaFilter:id))];
      localStorage.setItem(data.storageKey,JSON.stringify(saved));
    }
  } catch {}
}
