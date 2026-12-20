import {t3Substage,emviGrades,emviStatus,stations,nodeAssessment,cnOptions} from './rectal-stage6-rules.js';
const E=id=>document.getElementById(id),make=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n};
for(const [value,label] of emviGrades){const o=make('option',value+' · '+label);o.value=value;E('emviGrade').append(o)}
for(const [value,label] of stations){const o=make('option',label);o.value=value;E('nodeStation').append(o)}
for(const [value,label] of cnOptions){const o=make('option',label);o.value=value;E('cnConfidence').append(o)}
function depth(){const r=t3Substage(E('extraDepth').value);E('extraResult').textContent=r?r+' · только при доказанном выходе за мышечную оболочку без T4-инвазии':'Укажите положительную глубину экстрамурального компонента в мм.'}
E('extraDepth').addEventListener('input',depth);depth();
function emvi(event){const r=emviStatus(E('emviGrade').value);E('emviGradeResult').textContent=r||'Не оценено';
 if(!r&&event){E('emvi').value='не оценена';E('emvi').dispatchEvent(new Event('change'))}
 if(r){E('emvi').value=r==='EMVI+'?'выявлена':'не выявлена';E('emvi').dispatchEvent(new Event('change'))}}
E('emviGrade').addEventListener('change',emvi);emvi();
E('emvi').addEventListener('change',()=>{const r=emviStatus(E('emviGrade').value);if(r&&((r==='EMVI+'?'выявлена':'не выявлена')!==E('emvi').value)){E('emviGrade').value='';E('emviGradeResult').textContent='Не оценено'}});
function nodes(){const station=E('nodeStation').value;E('dentateWrap').hidden=station!=='inguinal';E('dorsalWrap').hidden=station!=='external';
 const r=nodeAssessment({station,raw:E('nodeSize').value,round:E('nodeRound').checked,irregular:E('nodeIrregular').checked,heterogeneous:E('nodeHetero').checked,hilum:E('nodeHilum').checked,elongatedDorsal:E('nodeDorsal').checked,dentate:E('dentate').value});
 E('nodeResult').textContent=(r.category==='N'?'Регионарная станция (N). ':r.category==='M'?'Нерегионарная станция (M при метастазе). ':'Регионарность не определена. ')+r.reason;
}
for(const id of ['nodeStation','nodeSize','nodeRound','nodeIrregular','nodeHetero','nodeHilum','nodeDorsal','dentate'])E(id).addEventListener(id==='nodeSize'?'input':'change',nodes);nodes();

// Keep planning visible above the normalized technical protocol instead of inside its folded original.
const planning=E('planningStage6'),normalized=E('protocol257');if(planning&&normalized)normalized.prepend(planning);
