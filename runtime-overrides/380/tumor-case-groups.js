// Only figures explicitly verified to comprise one patient's published case.
// Retain original single-panel entries and their URLs.
export const tumorCaseGroups = [
 {id:'met-1-series', title:'Метастаз рака лёгкого · рис. 1 (Т1 + КУ, FLAIR, ДВИ)', condition:'single',ids:['met-1-01','met-1-10','met-1-11']},
 {id:'met-2-series', title:'Метастазы мозжечка и моста · рис. 2', condition:'single',ids:['met-2-01','met-2-00','met-2-10','met-2-11','met-2-20','met-2-21']},
 {id:'met-3-series', title:'Множественные метастазы с кровоизлиянием · рис. 3',condition:'multiple',conditions:['blood'],ids:['met-3-11','met-3-10','met-3-20','met-3-21']}
];
export function buildTumorCaseGroups(cases) {
 return tumorCaseGroups.map(group=>{
  const members=group.ids.map(id=>cases.find(c=>c.id===id));
  if(members.some(c=>!c)||new Set(members.map(c=>c.source)).size!==1)return null;
  const first=members[0];
  return {...first,id:group.id,title:group.title,condition:group.condition,conditions:group.conditions||[],
    oldAnchor:undefined, note:'Один пациент · отдельные панели одной опубликованной фигуры; уровни и серии могут различаться.',
    panels:members.flatMap(c=>c.panels),trap:'Различные панели одного пациента не являются независимыми наблюдениями.'};
 }).filter(Boolean);
}

// Preserve original panel references and IDs while distinguishing a mass effect from an intraventricular location.
export function classifyMetastasisCases(cases){
 return cases.map(c=>['met-2-01','met-2-11'].includes(c.id)?{...c,condition:'single'}:c);
}
