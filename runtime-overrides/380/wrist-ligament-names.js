// Expand visible names without changing IDs, coordinates, masks or anatomical provenance.
const names = {
  "912701": "Ладьевидно-полулунная связка · мембранозная часть",
  "912702": "Полулунно-трёхгранная связка · мембранозная часть",
  "913003": "Ладьевидно-полулунная связка · ладонный пучок",
  "913004": "Ладьевидно-полулунная связка · тыльный пучок",
  "913005": "Полулунно-трёхгранная связка · ладонный пучок",
  "913006": "Полулунно-трёхгранная связка · тыльный пучок",
  "913001": "Ладонная лучелоктевая связка",
  "913002": "Тыльная лучелоктевая связка",
  "913007": "Удерживающий футляр сухожилия локтевого разгибателя запястья",
  "913008": "Локтево-трёхгранная связка",
  "913009": "Локтево-полулунная связка",
  "146109": "Локтево-головчатая связка",
  "146101": "Лучеладьевидно-головчатая связка",
  "146102": "Длинная лучеполулунная связка",
  "146103": "Короткая лучеполулунная связка",
  "146104": "Лучеладьевидно-полулунная связка (Тестю)",
  "146105": "Тыльная межзапястная связка",
  "1636": "Тыльная лучезапястная связка",
  "146106": "Тыльная капсулярная ладьевидно-полулунная перегородка",
  "146107": "Связки ладьевидной, трапеции и трапециевидной костей",
  "146108": "Ладонная ладьевидно-трёхгранная связка",
  "1641": "Лучевая коллатеральная связка",
  "1640": "Локтевая коллатеральная связка (условная периферия)",
  "1649": "Гороховидно-крючковидная связка",
  "1650": "Гороховидно-пястная связка",
  "912703": "Диск треугольного фиброзно-хрящевого комплекса · центральная часть",
  "912704": "Диск треугольного фиброзно-хрящевого комплекса · лучевое прикрепление",
  "912706": "Треугольный фиброзно-хрящевой комплекс · фовеальное прикрепление",
  "912707": "Треугольный фиброзно-хрящевой комплекс · шиловидное прикрепление"
};
const aliases = {
  "912701": "SL SLIL ЛПС",
  "912702": "LT LTIL ПТС",
  "913003": "SL SLIL ЛПС",
  "913004": "SL SLIL ЛПС",
  "913005": "LT LTIL ПТС",
  "913006": "LT LTIL ПТС",
  "913007": "ECU subsheath",
  "913008": "UT",
  "913009": "UL",
  "146109": "UC",
  "146101": "RSC",
  "146102": "LRL",
  "146103": "SRL",
  "146104": "RSL",
  "146105": "DIC",
  "1636": "DRC",
  "146106": "DCSS",
  "146107": "STT",
  "1641": "RCL",
  "1640": "UCL"
};
export function russianLigamentNames(data) {
 data.displayNames ??= {}; data.catalogNames ??= {}; data.shortNames ??= {}; data.searchAliases ??= {};
 for(const [id,name] of Object.entries(names)){
   for(const key of ['displayNames','catalogNames','shortNames'])data[key][id]=name;
   if(aliases[id])data.searchAliases[id]=[data.searchAliases[id],aliases[id]].filter(Boolean).join(' ');
 }
 for(const item of data.catalog??[])if(item.structures?.length===1&&names[item.structures[0]])item.name=names[item.structures[0]];
 const expand = value => typeof value === 'string' ? value
  .replace(/SL \/ LT · компоненты/g,'Ладьевидно-полулунная и полулунно-трёхгранная связки · компоненты')
  .replace(/Тыльные связки и STT/g,'Тыльные связки и связки ладьевидной, трапеции и трапециевидной костей')
  .replace(/ECU subsheath/g,'удерживающий футляр сухожилия локтевого разгибателя запястья')
  .replace(/SL-перегородка/g,'ладьевидно-полулунная перегородка')
  .replace(/\bSLIL\b|\bSL\b/g,'ладьевидно-полулунная связка')
  .replace(/\bLTIL\b|\bLT\b/g,'полулунно-трёхгранная связка')
  .replace(/\b(RSC|LRL|SRL|RSL|DIC|DRC|DCSS|STT|UT|UL|UC|RCL|UCL)\b/g,m=>names[Object.keys(aliases).find(id=>aliases[id]===m)]||m) : value;
 for(const group of Object.values(data.filters??{}))if(Array.isArray(group))for(const f of group)f.name=expand(f.name);
 for(const block of data.blocks??[])block.name=expand(block.name);
 for(const item of data.catalog??[])if(!(item.structures?.length===1&&names[item.structures[0]]))item.name=expand(item.name);
 for(const chapter of data.guideChapters??[])if(Array.isArray(chapter))chapter[0]=expand(chapter[0]);
 for(const [id,note] of Object.entries(data.structureNotes??{}))data.structureNotes[id]=expand(note);
 for(const slices of Object.values(data.seriesSlices??{}))for(const slice of Object.values(slices??{}))for(const p of [...(slice.points??[]),...(slice.regions??[])]){
   if(names[p.structure]){
    const label=(p.approximate?'≈ ':'')+names[p.structure];
    p.name=label;p.shortName=label;
   }else if(p.category==='ligaments'){p.name=expand(p.name);p.shortName=expand(p.shortName);}
 }
}
