import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../runtime-overrides/380'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),load=(file,v)=>JSON.parse(vm.runInNewContext(read(file)+';JSON.stringify('+v+')'));
const data=[];
const locationRules=[
 ['Лучевая сторона',/ладьевид|лучев(?:ой|ая|ого|ую) (?:сторон|шиловид|сгибател|разгибател|артери)|де кервен|STT|перекр[её]ст|трапец/i],
 ['Локтевая сторона',/локтев|тр[её]хгран|гороховид|крючков|гийон|тфхк|tfcc|дллс|ecu/i],
 ['Тыл',/тыльн|разгибател|перекр[её]ст|листер/i],['Ладонная сторона',/ладон|сгибател|карпальн(?:ый|ого|ом) канал|тенар/i],
 ['Центральная / диффузная',/полулун|среднезапяст|лучезапяст|синов|артрит|артроз|диффуз|нестабильност|карпальн/i]
];
const featureRules=[
 ['Дефект / разрыв',/разрыв|дефект|перфорац|отрыв|ретракц|непрерывност/i],
 ['Отёк костного мозга',/костн[а-я]+(?:\s|[^.]){0,20}(?:от[её]к|реакци)|от[её]к[^.]{0,28}(?:костн|полулун|ладьевид|тр[её]хгран)|остеит/i],
 ['Низкий T1 / некроз',/низк[^.]{0,22}T1|снижен[^.]{0,22}T1|некроз|кинбек|прайзер/i],
 ['Смещение / нестабильность',/подвывих|дисконгру|диссоциац|нестабильност|смещен|DISI|VISI|коллапс/i],
 ['Жидкость / синовия',/выпот|синовит|теносиновит|жидкост|влагалищ/i],
 ['Хрящ / эрозии / кисты',/хондропат|хрящ|эрози|кист|артроз/i],
 ['Узел / образование',/образован|гангли|солидн|липом|опухол|мальформац/i],
 ['Нерв / денервация',/нерв|денервац|невропат|компресс|тенар/i],
 ['После операции',/послеоперац|после (?:восстановлен|декомпресси|реконструкц)|рубец|фиксат/i],
 ['Норма / ориентиры',/норма|нормальн|ориентир/i]
];
function tags(rules,s){return rules.filter(([,re])=>re.test(s)).map(([tag])=>tag)}
function push(page,section,t,frames){
 const group=t.group||section, corpus=[t.title,group,t.sign,...(t.aliases||[])].join(' ');
 data.push({id:page+'#'+t.id,page,topic:t.id,title:t.title,section,group,locations:tags(locationRules,corpus),features:tags(featureRules,corpus),sign:t.sign,pitfall:t.pitfall||'',scope:t.scope||'',aliases:t.aliases||[],frames:frames.map(f=>({...f,kind:f.normal?'normal':/не МРТ|^КТ|^Рентген/i.test(f.method)?'other':/артрограф/i.test(f.method)?'mra':'mri'}))});
}
function atlas(file,v,page,section,key='topics'){const d=load(file,v);const ts=key.startsWith('pages.')?d.pages[key.split('.')[1]]:d[key];for(const t of ts)push(page,section,t,t.frames.map((id,i)=>{const f=d.imgs[id];return {...f,normal:f.normal??f.src.startsWith('wrist-images/'),route:page+'#'+t.id+'/'+i}}))}
atlas('wrist-ligaments67-data.js','WRIST_LIGAMENTS','wrist-interosseous.html','Межкостные связки','pages.6');
atlas('wrist-ligaments67-data.js','WRIST_LIGAMENTS','wrist-instability.html','Наружные связки и нестабильность','pages.7');
atlas('wrist-tendon-atlas-data.js','WRIST_TENDON_ATLAS','wrist-tendon-atlas.html','Сухожилия');
atlas('wrist-nerve-atlas-data.js','WRIST_NERVE_ATLAS','wrist-nerve-atlas.html','Нервы и туннели');
atlas('wrist-bone-atlas-data.js','WRIST_BONE_ATLAS','wrist-bone-atlas.html','Кости и травмы');
atlas('wrist-joint-atlas-data.js','WRIST_JOINT_ATLAS','wrist-cartilage-atlas.html','Хрящ и артроз','cartilage');
atlas('wrist-joint-atlas-data.js','WRIST_JOINT_ATLAS','wrist-arthritis-atlas.html','Артриты и инфекции','arthritis');
atlas('wrist-mass-atlas-data.js','WRIST_MASS_ATLAS','wrist-mass-atlas.html','Образования и после операции');
const dr=read('wrist-druj.html'),start=dr.indexOf('const imgs='),end=dr.indexOf('const $=');const dd=vm.runInNewContext(dr.slice(start,end)+';({imgs,topics})');
for(const t of dd.topics)push('wrist-druj.html','Дистальный лучелоктевой сустав',t,t.frames.map((id,i)=>{const [src,w,h,crop,method,caption,credit]=dd.imgs[id];return {src,w,h,crop,method,caption,credit,normal:src.startsWith('wrist-images/'),route:'wrist-druj.html#'+t.id+'/'+i}}));
const tf=read('wrist-tfcc-normal.html'),tfStart=tf.indexOf('const frames='),tfEnd=tf.indexOf('const $=');const norm=vm.runInNewContext(tf.slice(tfStart,tfEnd)+';({frames,topics})');
for(const t of norm.topics){const [id,title,key,crop,point,anatomy,sign,pitfall,limit]=t,f=norm.frames[key];push('wrist-tfcc-normal.html','ТФХК · норма',{id,title,sign,pitfall,scope:'Нормальный анатомический МР-срез; топографический ориентир.'},[{src:"wrist-images/"+f.src,w:640,h:670,crop,method:'МРТ нормы · поле не указано',caption:title,normal:true,route:'wrist-tfcc-normal.html#'+id}])}
const {groups,scanHints}=await import(pathToFileURL(path.join(root,'wrist-navigation-data.js')));
const {tfccStage4Patches,tfccFocus,tfccCrop,tfccMethod}=await import(pathToFileURL(path.join(root,'wrist-tfcc-injuries.js')));
const {extraPhotos,comparisons}=await import(pathToFileURL(path.join(root,'wrist-comparisons.js')));
const cmp=read('wrist-comparisons.js'),sizes=vm.runInNewContext(cmp.slice(cmp.indexOf('const photoSizes'),cmp.indexOf('const native'))+';photoSizes');
const clinical=read('wrist-clinical.html'),basePhotos={};for(const m of clinical.matchAll(/<article id="([^"]+)"[^>]*>[\s\S]*?<img src="([^"]+)" width="(\d+)" height="(\d+)" alt="([^"]+)"/g))basePhotos[m[1]]={src:m[2],w:Number(m[3]),h:Number(m[4]),caption:m[5]};
for(const t of groups[0][2]){
 const cases=tfccStage4Patches[t.id],comp=comparisons[t.id],ids=cases?.photos||comp?.photos||t.photos||[];
 const frames=ids.map(id=>{const p=extraPhotos[id],b=basePhotos[id],m=tfccMethod(id);const src=p?'wrist-comparisons/'+p.name:b?.src,w=p?.width||sizes[p?.name]?.[0]||b?.w,h=p?.height||sizes[p?.name]?.[1]||b?.h;if(!src||!w||!h)throw Error(t.id+' '+id+' missing metadata');
 const method=p?.method||(m.kind==='mra'?'Прямая МР-артрография':'Нативная МРТ')+' · '+(m.field?String(m.field).replace('.',',')+' Т':'поле не указано');
 return {src,w,h,crop:tfccCrop(w,h,tfccFocus[src.split('/').pop()]),method,caption:p?.title||b.caption,credit:p?[p.author,p.source,p.licenseLabel].filter(Boolean).join(' · '):'Источник в профильной карточке.',normal:['normal','recess','bursa'].includes(id),route:'wrist-clinical.html?fromWristNavigator=1#'+t.id,photoId:id,mode:m.kind==='native'?'native':'all'};});
 push('wrist-clinical.html','ТФХК · повреждения',{id:t.id,title:t.label,sign:scanHints[t.id],pitfall:comp?.visibility||'',scope:cases?.scope||comp?.scope||'Сравнительные опубликованные материалы.'},frames);
}
const output='export const entries = '+'[\n'+data.map(x=>JSON.stringify(x)).join(',\n')+'\n]'+';\nexport const locations = '+JSON.stringify(locationRules.map(x=>x[0]))+';\nexport const features = '+JSON.stringify(featureRules.map(x=>x[0]))+';\n';
const target=path.join(root,'wrist-navigator-index.js');if(process.argv.includes('--check')){if(read('wrist-navigator-index.js')!==output)throw Error('Navigator index stale')}else fs.writeFileSync(target,output);
console.log(data.length+' cards, '+data.reduce((a,t)=>a+t.frames.length,0)+' frames');
