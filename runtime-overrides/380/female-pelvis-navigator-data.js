import {ovarianCases} from './ovary280-data.js';
import {stage4Cases} from './ovary-stage4-data.js';
import {cases as legacyEndo,source as legacyEndoSource} from './endometriosis-cases-data.js';
import {esurCases,legacyPanels} from './endo-stage5-data.js';
import {cases as adeno} from './adeno-stage6-data.js';
import {cases as myoma} from './myoma-stage7-data.js';
import {uterineCases,uterineSources} from './uterine281-data.js';
import {differential as ec,targets as ecTargets} from './endometrial-stage8-data.js';
import {differential as cc,targets as ccTargets} from './cervical-stage9-data.js';
import {catalog as vagina} from './vaginal-stage10.js';
import {topics as anomalies} from './anomaly-stage11-data.js';
import {floorTopics,fistTopics} from './floor-stage12-data.js';
import {topics as post} from './female-post-stage13-data.js';
import {dimensions} from './female-pelvis-navigator-dimensions.js';
import {media as legacyClinicalMedia} from './female-pelvis-clinical-media.js';
const uterineMedia=new Map(uterineCases.flatMap(c=>c.panels.map(p=>[p.src,uterineSources[c.source]])));
const clinicalMedia=new Map(Object.values(legacyClinicalMedia).map(p=>[p.image,p]));
const publishedPrefixSources={
 'adeno-stage6':['Agostinho et al., 2017','10.1007/s13244-017-0576-z'],
 'myoma-stage7':['Kubik-Huch et al., ESUR 2018','10.1007/s00330-017-5157-5'],
 'endometrial-lessons':['Ninkova et al., ESR 2026','10.1007/s00330-026-12705-2'],
 'endometrial-stage8':['Abdel Latif et al., 2021','10.1186/s43055-021-00487-0'],
 'cervical-stage9':['Otero-García et al., 2019','10.1186/s13244-019-0696-8']
};

export const filters=[
 ['Контекст',[['normal','Норма / анатомия'],['adnexal','Придатки / O-RADS'],['endo','Эндометриоз'],['myometrium','Миометрий'],['primary','Первичная онкогинекология'],['differential','Доброкачественные и воспалительные имитаторы'],['vaginal','Вульва / влагалище / уретра'],['anomaly','Аномалии развития'],['functional','Тазовое дно / динамика'],['fistula','Свищ / воспаление'],['postop','После операции'],['rt','После ЛТ / ХЛТ'],['recurrence','Рецидив / остаточная опухоль']]],
 ['Локализация',[['ovary','Яичники / трубы'],['uterus','Миометрий / тело матки'],['endometrium','Эндометрий'],['cervix','Шейка / параметрий'],['vagina','Влагалище / вульва'],['urinary','Мочевые пути'],['rectum','Кишечник / сфинктеры'],['floor','Тазовое дно'],['nodes','Лимфоузлы'],['nerves','Нервы / боковая стенка'],['bone','Кости'],['extra','Брюшина / вне таза']]],
 ['Доступные серии (по подписи)',[['t1','T1'],['t1fs','T1 FS'],['t2','T2'],['dwi','DWI'],['adc','ADC'],['dce','DCE / TIC'],['postcontrast','Постконтрастная T1 / усиление']]],
 ['Сигнал / диффузия',[['blood','Геморрагическое содержимое'],['fat','Жир'],['dark','Низкий T2'],['shading','T2 shading'],['restriction','Высокий DWI + низкий ADC'],['enhance','Усиление ткани']]],
 ['Морфология',[['mass','Узел / ткань'],['cyst','Киста / жидкостная полость'],['tract','Свищевой ход'],['invasion','Инвазия / распространение'],['scar','Рубец / фиброз'],['stenosis','Стеноз / обструкция'],['descent','Пролапс / опущение'],['anomalous','Аномальная геометрия']]]
];
const words=s=>s?s.split(' '):[];
const name=p=>[p.label,p.sequence,p.caption,p.clue].filter(Boolean).join(' · ');
const method=p=>p.modality||(/^TIC$/i.test(p.label||'')||/Опубликованный график/i.test(name(p))?'График DCE / TIC':(/(?<![\p{L}])(?:КТ|УЗИ|гистологический препарат|макропрепарат|схема)(?![\p{L}])/iu.test(name(p))?(/T[12]|МРТ|DWI|ADC/i.test(name(p))?'Смешанная композиция':'Другой метод'):'МРТ'));
function frame(p,units,targets={}){
 const [w,h]=dimensions[p.src]||[1,1];let [x,y,cw,ch]=p.crop||p.box||[0,0,1,1];
 if(units==='pixel'&&p.box&&!p.crop){x/=w;cw/=w;y/=h;ch/=h;}
 const fullCrop=[w,h,x*w,y*h,cw*w,ch*h],f=p.focus||targets[p.src];
 if(f?.length===4){const [a,b,c,d]=f;x+=a*cw;y+=b*ch;cw*=c;ch*=d;}
 else if(f){const [cx,cy,z]=f;x+=Math.max(0,Math.min(cw*(1-z),cw*(cx-z/2)));y+=Math.max(0,Math.min(ch*(1-z),ch*(cy-z/2)));cw*=z;ch*=z;}
 return {file:p.src,label:name(p)||'Клинический кадр',method:method(p),sequence:p.sequence||(/[TТ][12]|DWI|ADC|DCE|TIC|STIR/i.test(p.label||'')?p.label:(p.caption||'').split(':')[0]),crop:[w,h,x*w,y*h,cw*w,ch*h],fullCrop,credit:p.credit||'',source:p.url||'',licenseUrl:p.licenseUrl||''};
}
const url=(page,p,hash='')=>page+'?'+new URLSearchParams({pelvisOrigin:'female',fromNavigator14:'1',...p})+hash;
const seriesTags=frames=>{const s=frames.filter(f=>(f.method==='МРТ'||f.method==='График DCE / TIC')).map(f=>f.sequence).join(' ');return [['t1',/[TТ]1\b/i],['t1fs',/[TТ]1\s*(?:FS|с подавлением жира)/i],['t2',/[TТ]2\b/i],['dwi',/\bDWI\b/i],['adc',/\bADC\b/i],['dce',/\b(?:DCE|TIC)\b/i],['postcontrast',/postcontrast|постконтраст|после контраст|T1\s*\+\s*C/i]].filter(([,re])=>re.test(s)).map(([k])=>k)};
export const cases=[];
function add(prefix,c,context,loc,route,{units='norm',targets={},signs='',negative='',title,source}={}){
 const frames=(c.panels||[]).map(p=>{
  const f=frame(p,units,targets);
  let provenance=typeof c.source==='object'?c.source:null;
  if(prefix==='stage')provenance=uterineSources[c.source];
  if(prefix==='ov'&&!provenance&&c.original)provenance={author:'Mansour et al. · BJR',url:'https://doi.org/10.1259/bjr.20211325'};
  if(p.src.startsWith('endometriosis-cases/'))provenance=legacyEndoSource;
  if(p.src.startsWith('endo-stage5/esur'))provenance={author:'ESUR 2025',url:'https://doi.org/10.1007/s00330-025-11611-3',license:'https://creativecommons.org/licenses/by/4.0/'};
  if(p.src.startsWith('endo-stage5/nerve'))provenance={author:'Bourg et al., 2025',url:'https://doi.org/10.1186/s13244-025-02005-6',license:'https://creativecommons.org/licenses/by/4.0/'};
  if(uterineMedia.has(p.src))provenance=uterineMedia.get(p.src);
  if(clinicalMedia.has(p.src)){const m=clinicalMedia.get(p.src);provenance={author:m.credit,url:m.url,license:m.licenseUrl};}
  const published=publishedPrefixSources[p.src.split('/')[0]];
  if(published)provenance={author:published[0],url:'https://doi.org/'+published[1],license:'https://creativecommons.org/licenses/by/4.0/'};
  if(p.src.startsWith('female-pelvis-mri-images/'))f.credit='Исходная нормальная анатомия MRIAtlas';
  if(provenance){f.credit ||= provenance.credit||provenance.author||provenance.authors||'';f.source ||= provenance.url||'';f.licenseUrl ||= provenance.license?.startsWith('http')?provenance.license:provenance.license==='CC BY 4.0'?'https://creativecommons.org/licenses/by/4.0/':'';}
  return f;
 });
 const verified=({ 'adeno-diffuse':'dark','adeno-external':'dark','endo-tube':'dark','endo-scar':'blood mass enhance','endo-nerve-femoral':'blood enhance','myoma-myxoid':'mass enhance','myoma-adenomyoma':'dark mass','vag-abscess-clitoris':'restriction enhance','vag-vulva-scc':'restriction enhance','vag-angiomyxoma':'mass enhance invasion','vag-angiomyofibroblastoma':'mass enhance','post-complete':'dark','post-radiation-edema':'restriction','fist-recto':'enhance'})[prefix+'-'+c.id]||'';
 if(prefix==='post'&&c.id==='complete')negative='restriction mass';
 if(!frames.some(f=>f.method==='МРТ')){signs=words(signs).filter(x=>['mass','cyst','tract','invasion','scar','stenosis','descent','anomalous'].includes(x)).join(' ');}
 cases.push({id:prefix+'-'+c.id,title:title||c.title,context,location:words(loc),positive:[...new Set([...seriesTags(frames),...words(signs),...words(verified)])],negative:words(negative),description:c.finding||c.signs||c.key||c.why||c.report||'См. исходную карточку.',trap:c.trap||c.limit||'',frames,dest:route,source:source||c.credit||frames.find(f=>f.credit)?.credit||'Источник и атрибуция в профильной карточке'});
}
const direct=(page,key,c,hash='',extra={},frameKey='frame')=>i=>url(page,{[key]:c.id,[frameKey]:i,...extra},hash);
const curated={endo:'blood cyst',hydrosalpinx:'cyst',hematosalpinx:'blood cyst',pyosalpinx:'cyst',fibroma:'dark mass','dermoid-confirmed':'fat cyst','immature-teratoma':'fat mass',mucinous:'cyst',inclusion:'cyst','esur-ovaries':'blood shading cyst','esur-usl-blood':'blood mass','esur-bladder':'mass','esur-rectum':'mass invasion','esur-multibowel':'mass','esur-vagina':'mass','esur-rvs':'mass',ovary:'blood cyst',tube:'blood cyst',ureter:'stenosis',hemorrhagic:'blood',adenomyoma:'mass',cystic:'cyst','swiss-cheese':'cyst','focal-thin-jz':'cyst',polyp:'mass',blood:'blood',fibroid:'mass',myoma:'mass',nabothian:'cyst',gartner:'cyst',bartholin:'cyst',skene:'cyst',diverticulum:'cyst',mullerian:'cyst','abscess-bartholin':'cyst','abscess-clitoris':'cyst','vulva-scc':'mass','vaginal-scc':'mass','vulva-urethra':'invasion','vulva-nodes':'mass',melanoma:'mass','vaginal-rectum':'invasion',cystocele:'descent',uterine:'descent',vault:'descent',rectocele:'descent',enterocele:'descent',descent:'descent',intussusception:'descent',lymphocele:'cyst',hematoma:'blood',abscess:'cyst',granulation:'scar',fistula:'tract','urinary-fistula':'tract',proctitis:'stenosis'};
for(const c of [...ovarianCases,...stage4Cases])add('ov',c,c.id==='normal-atlas'?'normal':'adnexal','ovary',direct('orads-mri.html','ovcase',c,'#real'),{signs:curated[c.id]});
for(const c of [...legacyEndo.map(c=>({...c,panels:legacyPanels[c.id]})),...esurCases]){
 const loc=c.group.includes('Яичники')?'ovary':c.id.startsWith('nerve')||['nerve','ureter'].includes(c.id)?'nerves cervix'+(c.id==='ureter'?' urinary':''): /bladder|anterior/.test(c.id)?'urinary':/rectum|bowel|mushroom|cecum|appendix/.test(c.id)?'rectum':/vagina|rvs/.test(c.id)?'vagina rectum':/scar|inguinal|umbilical/.test(c.id)?'extra':/adenomyosis|contraction/.test(c.id)?'uterus':'cervix';
 add('endo',c,'endo',loc,direct('endometriosis.html','endocase',c,'',{tab:'cases'}),{units:'pixel',signs:curated[c.id]});
}
for(const c of adeno)add('adeno',c,c.id==='normal'?'normal':'myometrium','uterus',direct('adenomyosis.html','caseAdeno',c),{units:'pixel',signs:curated[c.id]});
for(const c of myoma)add('myoma',c,'myometrium',c.id==='ovarian-fibroma'?'ovary':'uterus',direct('fibroids.html','caseMyoma',c),{units:'pixel',signs:c.panels.length?(c.id.startsWith('figo')?'mass':({hemorrhage:'blood mass',cystic:'cyst mass','large-cystic':'cyst mass','lipoleiomyoma':'fat mass',typical:'dark mass'}[c.id]||'')):''});
for(const c of uterineCases){const isEC=c.organ==='endometrial',p=isEC?'endometrial':'cervical';add('stage',c,'primary',(isEC?'endometrium uterus':'cervix')+(/лимфоуз/i.test(c.why)?' nodes':''),direct(p+'-cancer.html','ucase281',c,'#real281'),{title:(isEC?'Рак эндометрия':'Рак шейки')+' · '+c.stage+' · '+c.id,targets:isEC?ecTargets:ccTargets,signs:'',source:'Опубликованный случай · стадия из оригинальной публикации'});}
for(const c of ec)add('ec',c,c.id.startsWith('normal')?'normal':'differential','endometrium uterus',direct('endometrial-cancer.html','ecdiff',c,'#ec8-differential',{},'diffFrame'),{targets:ecTargets,signs:curated[c.id]});
for(const c of cc)add('cc',c,c.id==='normal'?'normal':'differential','cervix',direct('cervical-cancer.html','ccdiff',c,'#cc9-diff',{},'diffFrame'),{targets:ccTargets,signs:curated[c.id]});
for(const c of vagina)add('vag',c,c.id==='normal'?'normal':'vaginal','vagina'+(/urethra|diverticulum|skene/.test(c.id)?' urinary':/rectum/.test(c.id)?' rectum':/nodes/.test(c.id)?' nodes':''),direct('female-pelvis-clinical.html','vagcase',c,'#cysts'),{signs:curated[c.id]});
for(const c of anomalies)add('anomaly',c,c.id==='plane'?'normal':'anomaly',/longitudinal|transverse|distal|ohvira/.test(c.id)?'vagina uterus':'uterus cervix',direct('mullerian-anomalies.html','anomaly',c),{signs:c.id!=='plane'?'anomalous':''});
for(const c of floorTopics)add('floor',c,c.id==='normal'||c.id==='levator'?'normal':'functional','floor'+(c.id==='cystocele'?' urinary':/rectocele|intussusception|dyssynergia/.test(c.id)?' rectum':c.id==='vault'?' vagina':c.id==='uterine'?' uterus':''),direct('pelvic-prolapse.html','floorCase',c),{signs:curated[c.id]});
for(const c of fistTopics)add('fist',c,'fistula','vagina '+(/urethra|vesico|ureter|bladder/.test(c.id)?'urinary':'rectum'),direct('perianal-cases.html','fistCase',c,'#vaginal',{},'fistFrame'),{signs:c.id==='sinus'?'':'tract'});
for(const c of post){const loc={vagina:'vagina',urinary:'urinary',rectum:'rectum',cervix:'cervix',anal:'rectum',floor:'floor'}[c.target]||'cervix';add('post',c,c.group==='Рецидив'||c.id==='residual'?'recurrence':c.group==='Ответ на ХЛТ'||/radiation|cystitis|proctitis|fracture/.test(c.id)?'rt':'postop',/fracture/.test(c.id)?'bone':c.id==='sidewall'?'nodes nerves':loc,direct('female-post-treatment.html','postCase',c),{signs:curated[c.id]});}
export function classify(c,selection){
 const [ctx,loc,...groups]=selection;
 if(ctx.length&&!ctx.includes(c.context)||loc.length&&!loc.some(l=>c.location.includes(l)))return null;
 const wanted=groups.flat(),matched=wanted.filter(x=>c.positive.includes(x)),different=wanted.filter(x=>c.negative.includes(x)),unknown=wanted.filter(x=>!matched.includes(x)&&!different.includes(x));
 return {matched,different,unknown,rank:different.length?3:!wanted.length||matched.length===wanted.length?0:matched.length?1:2};
}
const lead={'ov-endo':2,'ov-inclusion':2,'stage-ec-nodes':4,'floor-multiphase':2,'floor-effort':1,'floor-late':1,'fist-progress':4,'vag-angiomyxoma':6,'floor-cystocele':1,'floor-vault':1,'floor-rectocele':1,'floor-enterocele':1,'floor-descent':1,'floor-intussusception':3,'floor-dyssynergia':2,'post-complete':1,'post-residual':2};
export const leadingFrame=c=>Number.isInteger(lead[c.id])?lead[c.id]:Math.max(0,c.frames.findIndex(f=>f.method==='МРТ'));
const targets={ovary:[3410,'adnexa',[5,29,59]],uterus:[8315,'uterus',[5,35,54]],endometrium:[3482,'uterus',[5,35,54]],cervix:[3466,'cervix',[7,34,58]],vagina:[3492,'vagina',[16,35,58]],urinary:[3545,'urinary',[21,36,56]],rectum:[2822,'rectum',[10,37,64]],floor:[9249,'rectum',[18,36,60]],bone:[957,'bones',[2,36,65]]};
export function normalLinks(c){
 const t=targets[c.location.find(l=>targets[l])];
 return ['629-contraste_','630-contraste_','631-contraste_'].map((series,i)=>url('female-pelvis-mri.html',{series,frame:t?t[2][i]:[9,35,59][i],profile:t?t[1]:c.location.includes('nerves')?'nerves':'overview',...(t?{structure:t[0]}:{}),returnNavigator14:'1'}));
}
