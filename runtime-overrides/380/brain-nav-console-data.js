import {featureDefinitions,caseEvidence} from './brain-nav-features-data.js';
import {compareCases} from './brain-nav-compare-data.js';
// Navigation aliases only, not diagnostic mappings.
export const locationGroups=[
 ['Полушария и белое вещество',['cortex','temporal','hemisphere','white','callosal','basal','thalamus']],
 ['Ствол и задняя черепная ямка',['midbrain','pons','medulla','cerebellum','fourth']],
 ['Желудочки и срединные структуры',['ventricles','pineal','sellar']],
 ['Оболочки, нервы и сосуды',['meninges','cpa','nerves','optic','vessels']]
];
export const locationAliases={
 cortex:'кора юкстакортикально извилина серое вещество кортикальный',temporal:'висок височная гиппокамп миндалина медиобазально',hemisphere:'полушарие лобная теменная затылочная объемное образование паренхима',
 white:'белое вещество перивентрикулярно субкортикально лейкоареоз полуовальный центр',callosal:'мозолистое тело каллозальный валик splenium',basal:'базальные ганглии хвостатое ядро скорлупа бледный шар внутренняя капсула',
 thalamus:'таламус зрительный бугор',midbrain:'средний мозг ножки мозга четверохолмие',pons:'мост понтинный',medulla:'продолговатый мозг краниовертебральный переход area postrema',
 cerebellum:'мозжечок червь миндалины',ventricles:'желудочки третий боковые монро водопровод',fourth:'iv четвертый желудочек люшка маджанди',pineal:'эпифиз пинеальная шишковидная',sellar:'турецкое седло гипофиз воронка супраселлярно',
 cpa:'мму мостомозжечковый угол всп внутренний слуховой проход',meninges:'оболочки дуральный субдуральный эпидуральный внеаксиальный',nerves:'черепные нервы тройничный лицевой преддверно улитковый',optic:'зрительный нерв хиазма зрительный путь',vessels:'сосуды артерии вены синусы ангиография'
};
export const consoleFeatures=[...featureDefinitions,
 {id:'massEffect',label:'Компрессия / масс-эффект',options:[['present','Есть'],['none','Нет']]},
 {id:'hydro',label:'Гидроцефалия',options:[['present','Есть'],['none','Нет']]},
 {id:'nerveDeform',label:'Деформация нерва',options:[['present','Есть'],['none','Нет']]}
];
// Each additional observation is an exact excerpt of an existing case/panel description.
// No automatic medical inference from disease names or absence of a caption.
export const supplementalAnnotations=[
 ['demyelination/ms-jc','spread','cortical','Очаг прилежит к коре.'],
 ['csf-disorders/edema1','spread','periventricular','Перивентрикулярный FLAIR-сигнал'],
 ['epilepsy/exp34-hamartoma','enhancement','none','Неусиливающееся образование серого бугра по источнику.'],
 ['brain-midline329/exp34-hypothalamic-glioma','enhancement','present','небольшой усиливающийся участок'],
 ['diffuse-gliomas/PMC10411771-f2','enhancement','present','Небольшое усиление'],
 ['meningioma/PMC3948902-Fig6','spread','meningeal','Утолщение твёрдой оболочки'],
 ['brain-trauma/PMC7192808-F9','side','right','Очаг в правой ножке мозга'],
 ['vascular-malformations/dva-cerebellum-0','side','right','Коллектор правой мозжечковой ВАР'],
 ['vascular-malformations/tel-02','swan','susceptibility','susceptibility-сигналом'],
 ['vascular-malformations/tel-11','enhancement','present','очаг с усилением'],
 ['brain-ventricular328/oa-chordoid-6913282','enhancement','homogeneous','интенсивное преимущественно однородное усиление'],
 ['brain-ventricular328/oa-chordoid-6913282','spread','cystic','небольшой кистозный компонент'],
 ['vestibular/oa-vs-10669422','spread','cystic','Крупное кистозное образование'],
 ['nvc310/stage8-viii','side','right','правого VIII нерва'],
 ['ependymal/ep-supra','massEffect','present','смещение срединных структур'],
 ['ependymal/ep-pfb','massEffect','present','компрессия ствола'],
 ['ependymal/ep-pfb','hydro','present','обструктивная гидроцефалия'],
 ['glioneuronal/exp34-rgnt','hydro','present','гидроцефалией'],
 ['brain-cysts/exp34-pineal-cyst','hydro','present','есть гидроцефалия'],
 ['brain-oncology247/pediatric-bifocal','hydro','present','пинеальный узел с гидроцефалией'],
 ['craniopharyngioma/acp','massEffect','present','Компрессия хиазмы'],
 ['brain-oncology247/exp34-import-plexus','hydro','present','с усилением и гидроцефалией'],
 ['brain-oncology247/exp34-pineoblastoma','hydro','present','с обструктивной гидроцефалией'],
 ['brain-metastases/met-2-01','massEffect','present','масс-эффектом на IV желудочек'],
 ['brain-ventricular328/oa-chordoid-6913282','massEffect','present','компрессия хиазмы'],
 ['vestibular/oa-vs-10669422','massEffect','present','с масс-эффектом'],
 ['nvc310/vii-deformity','nerveDeform','present','деформацию VII нерва позвоночной артерией']
];
const additional=new Map();
export function sourceText(key){const c=compareCases[key];return c?[c.note,...c.panels.map(p=>p.note)].filter(Boolean):[];}
export function validateAnnotation([key,field,value,quote]){return !!consoleFeatures.find(f=>f.id===field&&f.options.some(o=>o[0]===value))&&sourceText(key).some(t=>t.includes(quote));}
for(const item of supplementalAnnotations){
 if(!validateAnnotation(item))continue;
 const [key,field,value,quote]=item;if((caseEvidence[key]?.[field]||[]).some(r=>r.value===value))continue;
 if(!additional.has(key))additional.set(key,{});const old=additional.get(key);(old[field]||=[]).push({value,quote});
}
const cache=new Map();
export function evidenceFor(key){
 if(!key)return {};
 if(!cache.has(key)){const base=caseEvidence[key]||{},extra=additional.get(key)||{},out={...base};for(const [field,records] of Object.entries(extra))out[field]=[...(out[field]||[]),...records];cache.set(key,out);}
 return cache.get(key);
}
export function caseMaterial(key){return compareCases[key]||null;}
