import {galleryZoom} from './frame-zoom421.js';
import {ankleForm,openForms,bindViewer221,caseKey221} from './report-forms18.js';
import './atlas-references.js';
import {deltoidModel} from './deltoid3d.js';
import {syncCase} from './personal252.js';
import {joint,jointPlates,jointSources,jointFocus,model,reference,attachField,pairField} from './ankle-joint.js';
import {tracks} from './ankle-fields.js';
import {bone,boneNormals,boneFocus,boneSources,bonePlates,sifNote,stability} from './ankle-bone.js';
import {diagnostic} from './diagnostic-pairs.js';
import {switcher} from './visual-links.js';
import {review as foldCase} from './clinical-review.js';
import {pairedPlates,soft,insertion,normals,aim} from './ankle-soft.js';
import {pairs,cues,updateCues,comparePanel} from './ankle-instability.js';
import {levels,normalKey,normalURL} from './ankle-guide.js';
import {anklePages} from './ankle274-data.js';
import {ankleTopics, newCases} from './ankle-console-data.js';
import {data as ligaments} from './ankle-ligaments-data.js';
import {data as tendons} from './ankle-tendons-data.js';
import {data as talar} from './talar-olt-data.js';
import {data as impingement} from './ankle-impingement-data.js';
import {data as heel} from './heel-pain-data.js';

const page = location.pathname.split('/').pop().replace(/\.html$/, '');
const config = anklePages[page];
const schemeData = {'ankle-ligaments': ligaments, 'ankle-tendons': tendons, 'talar-olt': talar, 'ankle-impingement': impingement, 'heel-pain': heel};
const photoNotes = {
  'g6': 'На выбранных уровнях прослеживаются волокна отмеченных связок. В исходном исследовании выявлены стресс-перелом большеберцовой кости и выпот.',
  'g10': 'Ахиллово сухожилие полностью прервано на 7 см проксимальнее пяточного прикрепления. Между концами сухожилия виден жидкостный диастаз.',
  'achilles-partial': 'Ахиллово сухожилие утолщено у пяточного прикрепления, часть волокон прервана. В ретрокальканеальной сумке жидкость.',
  'heel-pain': 'Ахиллово сухожилие утолщено у пяточного прикрепления, часть волокон прервана. Ретрокальканеальная сумка растянута жидкостью. Видны реактивные изменения пяточного бугра.',
};

// Numbered legend entries with a normal anatomical counterpart in ankle-guide.
// Leave findings, measurements and unverified attachments unlinked.
const normalEntries={
 'im-stieda':[1349,1349],'joint-tibial':[7461,7469],'joint-medial':[7469,2314],
 'joint-lateral':[7472],'joint-baxter':[2321,7472],'joint-deep-fib':[7458,2356],
 'joint-super-fib':[7456],'joint-sural':[7465,1363],'joint-arthritis':[144301,144302],
 'head-line':[1335,1340],chondral:[1344],contusion:[1315,1344],enthesis:[2360,1356],
 'nav-crack':[1370],'two-cracks':[1291,1355],necrosis:[1291,1334],trigonum:[,1349],
 talocalc:[1365,1740],calcnav:[1370,1355],'ankle-oa':[1291,1344],'sub-oa':[1740],
 'olt-i':[1344],'olt-iia':[1344],'olt-iib':[1344],
 atfl:[1328,9830,1334],cfl:[1328,9828,1355],ptfl:[1315,9831,1334],
 avulsion:[,,1689],sinus:[,1752,1355],'synd-map':[1689,,1690],pitfl:[1291,1690,1315],
 'deltoid-superficial':[9826,,9825],'deltoid-deep':[1310,9829,9827],spring:[,1746,9483],
 'td-full':[2306,,2306],'td-partial':[2306,,2306],'td-achilles':[2306,2306,2306],'td-per-instability':[1315,2357], 'td-map':[9483,,2306],'td-paratenon':[2306],'td-split':[1315,9489,9484],'td-ptt':[9483],
 'hp-stress':[1355],'hp-other':[1355],'hp-insertion':[2306],'hp-haglund':[,2306,144307],
 'hp-bursae':[2306,144307,144308],'hp-fascia':[,2360],'hp-enthesis':[2306,2360],
 'im-anterior':[1291,1340,144301],'im-al':[,,1328],'im-am':[,,1310],
 'im-posterior':[1349,,9485],'im-pm':[,,1310],'im-subfib':[1315,1355],'im-talocalc':[1334,1355]
};
function normalLink(id,shot=0){
  const key=normalKey(page,id,shot);
  const a=link('Срез нормы', normalURL(key,{ankleModule:page,ankleCase:id,shot}));
  a.setAttribute('aria-label','Срез нормы · '+levels[key][2]);
  return a;
}

function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}

function link(text, href) {
  const anchor = el('a', text);
  anchor.href = href;
  return anchor;
}

function frame(file, label, box, lazy = false) {
  const viewport = el('span', null, 'a274-frame a274-loading');
  const img = el('img');
  const error = el('span', 'Снимок не загрузился. Повторите выбор примера.', 'a274-image-error');
  error.hidden = true;
  error.setAttribute('role', 'status');
  img.alt = label;
  img.loading = lazy ? 'lazy' : 'eager';
  if (box) {
    viewport.dataset.box = box.join(',');
    viewport.style.aspectRatio = box[2] + '/' + box[3];
  }
  function failed() {
    viewport.classList.replace('a274-loading', 'a274-failed');
    img.hidden = true;
    error.hidden = false;
  }
  img.addEventListener('error', failed, {once: true});
  img.addEventListener('load', () => {
    if (box) {
      const [x, y, width, height] = box;
      if (x + width > img.naturalWidth || y + height > img.naturalHeight) {
        failed();
        return;
      }
      img.style.left = (-x / width * 100) + '%';
      img.style.top = (-y / height * 100) + '%';
      img.style.width = (img.naturalWidth / width * 100) + '%';
      img.style.height = (img.naturalHeight / height * 100) + '%';
    }
    viewport.classList.replace('a274-loading', 'a274-ready');
  }, {once: true});
  viewport.append(img, error);
  img.src = file;
  return viewport;
}

function makeGallery() {
  const dialog = el('dialog', null, 'a274-zoom');
  const close = el('button', 'Закрыть', 'a274-close');
  const title = el('h2');
  const body = el('div');
  const desc = el('p');
  let opener;
  close.type = 'button';
  close.onclick = () => dialog.close();
  dialog.append(close, title, body, desc);
  dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  document.body.append(dialog);
  const openZoom=galleryZoom(dialog,close,title,body);

  return (file, label, caption, box, index = 0) => {
    const figure = el('figure');
    const button = el('button', null, 'a274-image');
    button.type = 'button';
    button.setAttribute('aria-label', 'Увеличить — ' + label);
    button.append(frame(file, label, box, index > 0));
    button.onclick = () => {
      opener = button;
      title.textContent = label;
      desc.textContent = caption;
      openZoom(()=>frame(file, label, box));
    };
    figure.append(button, el('figcaption', caption));
    return figure;
  };
}

function getCases(schemes) {
  const photos = new Map([...config.photos, ...(newCases[page] ?? [])].map(photo => [photo.id, photo]));
  return ankleTopics[page].map(([label, rows]) => ({
    label,
    cases: rows.map(([id, schemeIds, conclusion, indices, title, originalId = id]) => {
      const photo = photos.get(originalId);
      const diagrams = schemeIds.map(key => schemes.get(key));
      return {
        id, photo, diagrams, conclusion,
        title: title ?? photo?.title ?? diagrams[0].title,
        panels: indices ? indices.map(index => photo.panels[index]) : photo?.panels,
      };
    }),
  }));
}

function init() {
  const main = document.querySelector('main');
  if (!config || !main) return;

  const schemes = new Map(Object.values(schemeData[page]).filter(Array.isArray).flat()
    .filter(item => item?.id && item.legend).map(item => [item.id, item]));
  const isJoint=page==='ankle-impingement';
  if(isJoint)for(const scheme of jointPlates)schemes.set(scheme.id,scheme);
  const isBone=page==='talar-olt';
  if(isBone)for(const scheme of bonePlates)schemes.set(scheme.id,scheme);
  const topics = getCases(schemes);
  const allCases = topics.flatMap(topic => topic.cases);
  const gallery = makeGallery();
  const ligamentPhotos=page==='ankle-ligaments'?new Map([...config.photos,...newCases[page]].map(p=>[p.id,p])):null;

  const section = el('section', null, 'a274');
  section.setAttribute('aria-label', 'Клинический выбор');
  const chooser = el('div', null, 'a274-chooser');
  const topicLabel = el('label');
  const topic = el('select');
  topic.id = 'ankle-topic';topic.setAttribute('aria-label','Раздел');
  topicLabel.append('Раздел · '+topics.length,topic);
  const caseLabel = el('label');
  const picker = el('select');
  picker.id = 'ankle-case';picker.setAttribute('aria-label','Пример');
  const total=document.createTextNode('');caseLabel.append(total,picker);
  topics.forEach(({label}, index) => topic.add(new Option(label, index)));
  // Keep the region navigator and expose every individual case in the other list.
  for(const section of topics){
    const group=document.createElement('optgroup');group.label=section.label;
    for(const entry of section.cases)group.append(new Option(entry.title,entry.id));
    picker.append(group);
  }
  chooser.append(topicLabel, caseLabel);
  const nav = el('nav', null, 'a274-nav');
  nav.setAttribute('aria-label', 'Переходы по примеру');
  const status = el('p', null, 'a274-live');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  const display = el('div');
  section.append(chooser, nav, status, display);

  const old = el('details', null, 'a274-reference');
  old.id = 'reference274';
  old.append(el('summary', 'Справочник · протокол, классификации и дополнительные схемы'));
  for (const node of [...main.childNodes]) {
    if (node.nodeType !== 1 || !node.matches('h1,.lead')) old.append(node);
  }
  main.append(section, old);
  const lead = main.querySelector(':scope > .lead');
  if (lead) lead.hidden=true;

  function show(selected, updateUrl = false) {
    const group = topics.findIndex(entry => entry.cases.includes(selected));
    const neighbors = topics[group].cases;
    topic.value = group;

    picker.value = selected.id;
    total.data='Пример · '+allCases.length;
    const {id, title, photo, panels, diagrams, conclusion} = selected;
    const heelCase=page==='heel-pain'&&id==='g10';
    const teaching=isBone&&id==='olt-iib';
    const learning=isJoint&&model.has(id);
    const track=isJoint&&tracks[id];
    const cue=isJoint?joint[id].slice(1,5):isBone?bone[id]:ligamentPhotos?cues[id]:heelCase?insertion:soft[id];
    if(!cue&&page==='heel-pain')updateCues(id,[photo?.sign||diagrams[0].good,diagrams[0].title,diagrams[0].trap]);
    const groupIds='lateral-complete g8 g6 partial sprain chronic|syndesmosis-anterior g7 avulsion synd-normal|deltoid-deep-partial deltoid-superficial-partial deltoid-normal|g13 spring-normal|sinus-contact sinus-injury|g10 achilles-partial td-postop|g16 g15 g17|g12 g9|r2a r2cd olt-iib r2e r2f g4|g5 g1|lavery3 im-pm|im-anterior im-al im-am|g14 g13|g19 hp-fascia|g10 hp-haglund|hp-stress g20'
      .split('|').map(s=>s.split(' ')).find(ids=>ids.includes(id)&&ids.some(k=>k!==id&&findCase(k)?.photo?.file));
    const other=id==='g6'?null:groupIds?.filter(k=>k!==id).map(findCase).find(item=>item?.photo?.file);
    function offer(index){
      if(isJoint){
        const ref=reference(id,panels,index);
        const first=panels[index];
        const refName=ref.normal?'Норма':id==='mass'?'Ганглий':'Пример';
        const peerSign=ref.normal?'Срез атласа. Уровень и плоскость могут отличаться.':id==='mass'?'Другой уровень · ганглий канала':ref.label;
        diagnostic(section,{caseId:id,sign:first?.normal?first.label:cue[0],title:refName+' · '+ref.label,axis:cue[1],limit:cue[3],
          peerSign,frame:{file:ref.file,box:ref.box,label:ref.label,method:ref.sequence,marks:pairField(ref),zoom:ref.focus}});
        return;
      }
      const pair=ligamentPhotos&&pairs[id]?.[index];
      const peer=pair&&ligamentPhotos.get(pair[0]);
      const panel=peer?peer.panels[pair[1]]:other?.panels?.[0];
      const normal=id==='hp-stress'?boneNormals.heel:isBone?boneNormals[normalKey(page,id,index)]:!ligamentPhotos&&cue&&photo&&normals[heelCase||id==='achilles-partial'?'bursa':normalKey(page,id,index)];
      if(normal||peer){
        const reference=normal||{file:peer.file,box:panel.box,label:panel.label,method:panel.sequence||peer.sequence};
        const peerTitle=normal?'Норма · '+normal.label:panel.label;
        diagnostic(section,{caseId:id,sign:cue[0],title:peerTitle,axis:cue[1],limit:cue[3],
          peerSign:normal?'Срез атласа. Уровень и плоскость могут отличаться.':panel.label,frame:reference});
        return;
      }
      diagnostic(section,{caseId:id,sign:cue?.[0]||photo?.finding||title,peerSign:other&&cues[other.id]?.[0],title:other?.title,axis:cue?.[1],limit:cue?.[3]||photo?.trap||diagrams?.[0]?.trap,
      frame:other&&{file:other.photo.file,box:panel?.box,label:panel?.label,method:panel?.sequence||other.photo.sequence}});
    }
    if(!photo)offer(0);
    if(cue){
      if(document.readyState==='loading'||!document.getElementById('clinicalBrief')){
        document.addEventListener('DOMContentLoaded',()=>{if(picker.value===id)updateCues(id,cue)},{once:true});
      }
      updateCues(id,cue);
      requestAnimationFrame(()=>{if(picker.value===id)updateCues(id,cue)});
    }
    const draft=document.getElementById('clinicalDraft');
    if(draft)draft.hidden=true;
    if (updateUrl || new URL(location.href).searchParams.get('case274')!==id) {
      const url = new URL(location.href);
      url.searchParams.set('case274', id);
      if(updateUrl)url.hash = '';
      history.replaceState(history.state, '', url);
    }
    syncCase();
    const star=document.querySelector('[data-current-case]');
    const header=document.querySelector('body > header');
    if(star&&header&&!header.contains(star))header.append(star);
    status.textContent = title;
    const card = el('article', null, 'a274-case');
    card.id = 'case274-' + id;
    const heading=main.querySelector(':scope > h1');
    heading.textContent=title;
    heading.title=config.title;
    const shots = el('section');
    shots.id = 'photos274';
    const schemeSection = el('section');
    schemeSection.id = 'scheme274';
    const level=normalKey(page,id);
    const family=[['atfl','cfl','ptfl'],['synd','back'],['deep','front','calc','nav'],['itcl','sinus'],['ach','bursa','skin','insert','heel'],['tib','spring','flex','digits','tunnel'],['ant','ext','ed','up','down'],['long','short','upper'],['fascia','heel','med'],['post','flex','posterior'],['dome','head','neck'],['midFacet','rearFacet','sinus'],['navBone','head']].find(keys=>keys.includes(level))||[];
    schemeSection.dataset.references=[level,...family].map(key=>levels[key]?.[1]).filter(Boolean).join(',');
    const description = el('section');
    description.id = 'notes274';
    nav.replaceChildren();

    if (diagrams.length) nav.append(link('Схема', '#scheme274'));

    if (neighbors.length > 1) nav.append(link('Сравнить', '#compare274'));
    const normalAction=normalLink(id);
    nav.append(normalAction);

    if (photo) {
      const note = isJoint?joint[id][5]:teaching?cue[4]:isBone&&id==='r2cd'?'В медиальном отделе блока таранной кости остеохондральное повреждение с субхондральным переломом и прилежащим костномозговым отёком.':id === 'g10' && page === 'heel-pain' ? photoNotes[page] :
        photo.id === 'g6' ? photoNotes.g6 : photoNotes[id] ?? photo.sign;
      const credit = photo.credit ?? 'Gorbachova, 2020 · рис. ' + photo.figure + ' · CC BY-NC-ND 4.0';
      (panels.length ? panels : [null]).forEach((panel, index) => {
        const label = panel?.label ?? title;
        const caption = [panel?.label, panel?.sequence ?? photo.sequence, panel?.credit??credit].filter(Boolean).join(' · ');
        const panelFigure=gallery(panel?.file||photo.file,label,caption,panel?.box,index);
        panelFigure.id='shot-'+index;
        const normal=normalLink(id,index);
        normal.textContent='Норма · '+levels[normalKey(page,id,index)][2]+' ↗';
        if(heelCase)normal.textContent='Проекция · ретрокальканеальная сумка ↗';
        if(id==='deltoid-superficial-partial')normal.textContent='Соседний пучок · большеберцово-пяточный ↗';
        if((id==='g7'||id==='synd-normal')&&index===0)normal.textContent='Ориентир · передний отдел синдесмоза ↗';
        panelFigure.querySelector('button').after(normal);
        if(isJoint){
          const box=panelFigure.querySelector('.a274-image');
          const line=el('div',null,'jointCaption');
          const modality=panel?.sequence?.startsWith('УЗИ')?'УЗИ':panel?.sequence?.startsWith('Рентген')?'Рентген':'МРТ';
          const prefix=panel?.normal?'Норма':modality;
          line.textContent=prefix+' · '+label;
          if(panel?.vertices||panel?.mark)line.textContent+=' · ≈ область поиска';
          box.before(line);
          if(id==='common'||panel?.normal&&panel.n){
            // The common fibular nerve belongs to the knee series, including
            // when the user requests its normal course from a pathological image.
            const knee=id==='common';
            const frame=panel.normal?panel.n:tracks.common[1][0];
            const series=knee?652:frame<46?541:frame<78?542:543;
            const query=new URLSearchParams({frame,series:series+'-contraste_dp',ankleModule:page,ankleCase:id,shot:index});
            if(knee||panel.k)query.set('structure',knee?7450:panel.k);
            normal.href=(knee?'knee':'foot')+'-mri.html?'+query;
            normal.textContent=(knee?'Колено · ':'Атлас · ')+'срез '+frame+' ↗';
            normal.setAttribute('aria-label','Срез нормы · '+(knee?'общий малоберцовый нерв':'стопа')+' · '+frame);
          }else if(id==='super-fib')normal.textContent=normal.textContent.replace('Норма','Другой уровень');
          else if(['im-al','im-am','arthritis','bodies','im-anterior'].includes(id))normal.textContent=normal.textContent.replace('Норма','Проекция');
          if(panel?.focus)aim(panelFigure,{file:panel.file,id,panels:[panel]},panel,{[id]:[panel.focus]});
          else aim(panelFigure,photo,panel,jointFocus);
          attachField(panelFigure,panel);
          if(panel?.normal){
            const viewport=box.querySelector('.a274-frame'),im=viewport.querySelector('img');
            const layer=viewport.querySelector('.jointField'),fit=panelFigure.querySelector('.ankleFocus');
            const applyView=()=>{
              const full=fit.textContent==='Прицельно';
              const rect=full?[0,0,im.naturalWidth,im.naturalHeight]:panel.box;
              const [x,y,w,h]=rect;
              viewport.dataset.box=rect.join(',');
              viewport.style.aspectRatio=w+'/'+h;
              Object.assign(im.style,{left:(-100*x/w)+'%',top:(-100*y/h)+'%',width:(100*im.naturalWidth/w)+'%',height:(100*im.naturalHeight/h)+'%'});
              layer?.setAttribute('viewBox',rect.join(' '));
            };
            fit.addEventListener('click',()=>{if(im.naturalWidth)applyView()});
            im.addEventListener('load',applyView,{once:true});
          }
        }else if(cue)aim(panelFigure,photo,panel,isBone?boneFocus:undefined);
        if(ligamentPhotos)comparePanel(id,index,panelFigure,ligamentPhotos,gallery);
        shots.append(panelFigure);
        if (index === 0) shots.append(el('p', note, 'a274-key'));
      });
      const original = el('details', null, 'a274-source');
      original.append(el('summary', 'Исходный рисунок целиком'), link('Открыть рисунок', photo.file));
      if(isJoint){
        const files=new Set([photo.file]);
        for(const item of panels)if(item.file&&!files.has(item.file)){
          original.append(link(item.label,item.file));files.add(item.file);
        }
      }
      shots.append(original);
      card.append(shots);
      description.append(el('h3', learning?'Учебный пример описания':teaching?'Учебное описание IIB · на снимке IIA':'Описание по МР-кадрам'), el('p', note));
      if (photo.trap) description.append(el('p', photo.trap, 'a274-trap'));
    } else {
      card.append(el('p', 'Учебный пример со схемой · клинического снимка нет', 'a274-hint'));
      description.append(el('h3',cue?.[4]?'Учебный пример описания':'Что оценить на МРТ'), el('p',cue?.[4]??diagrams[0].good));
      if (diagrams[0].trap) description.append(el('p', diagrams[0].trap, 'a274-trap'));
    }

    if(cue){
      const review=el('section',null,'ligReview');
      review.id='ligReview';
      review.append(el('h3','Как различить · 1,5 Т'),el('p',cue[3]));
      if(isBone){
        if(group===0||id==='g5')review.append(el('p','Остеохондральное повреждение таранной кости (OLT) по Hepple оценивают по хрящу, перелому, отделению и смещению фрагмента, кистам. Стадия не заменяет описание стабильности.'));
        if(['g1','infarct','stress'].includes(id))review.append(el('p',sifNote));
        if(group===0||['g5','cartilage'].includes(id)){
          review.append(el('p',stability));
          for(const [key,text] of [['r2cd','IIA · с отёком'],['olt-iib','IIB · без отёка (схема)'],['g5','Признаки нестабильности'],['g4','Кисты']])
            if(key!==id)review.append(link(text,'talar-olt.html?case274='+key));
        }
        if(['ankleOA','subOA'].includes(id))review.append(el('p',id==='ankleOA'?'Пример при подтверждённом артрозе. В медиальной части блока и на противолежащей поверхности большеберцовой кости выраженная потеря хряща, субхондральные кисты и краевые остеофиты. Заключение — голеностопный артроз с преимущественным поражением медиального отдела.':'Пример при подтверждённом артрозе. Хрящ задней фасетки неравномерно истончён с участками полного отсутствия, встречными геодами и краевыми остеофитами. Заключение — артроз заднего отдела подтаранного сустава.'));
      }
      if(learning)review.append(el('p','Описание и заключение ниже относятся к учебной ситуации. Назначение каждого сравнительного кадра указано над снимком.'));
      if(track){
        review.append(el('p','На GE Signa Voyager 1,5 Т сравните нерв выше и ниже перехода, мышечный сигнал на Т1 и сериях с подавлением жира. Отдельные фасцикулы и мелкие ветви могут не различаться. Сопоставьте с осмотром, при необходимости с электродиагностикой или УЗИ.'));
        if(id==='common')review.append(link('Проксимальный ход в модуле колена ↗','knee-nerves.html?nerve=0'));
        if(id==='super-fib')review.append(link('Сравнить с травмой обеих ветвей ↗','ankle-impingement.html?case274=common'));
        if(id==='baxter')review.append(link('Сравнить с более проксимальным поражением ↗','ankle-impingement.html?case274=lateral'));
      }
      if(isJoint&&id==='bodies')review.append(link('Смещённый остеохондральный фрагмент ↗','talar-olt.html?case274=r2f'));
      if(isJoint&&id==='mass')review.append(link('Сравнить с ганглием в канале ↗','ankle-impingement.html?case274=tibial'));
      const support=el('details');
      support.append(el('summary','Что можно сказать о стабильности'),
        el('p','На статической МРТ опишите непрерывность и натяжение волокон, конгруэнтность, смещение и сочетанные травмы. Видимый разрыв сам по себе не устанавливает динамическую нестабильность. При клиническом подозрении сопоставьте с функциональными пробами и при необходимости с нагрузочными исследованиями.'),
        el('p','Если связка исчезает на одном срезе, проверьте соседние уровни и вторую плоскость. При неубедительной визуализации укажите ограничение оценки. Не устанавливайте полный разрыв по одному повышению сигнала.'));
      if(ligamentPhotos)review.append(support);
      else {
        for(const key of new Set([level,...family])){
          const label=levels[key][2];
          const anchor=link((['bursa','skin'].includes(key)?'Проекция · ':'Норма · ')+label+' ↗',normalURL(key,{ankleModule:page,ankleCase:id}));
          anchor.dataset.normal=key;
          review.append(anchor);
        }
        if(id==='g20')review.append(link('От ствола до подошвенных ветвей ↗','ankle-impingement.html?case274=tibial'));
        if(id==='hp-stress')review.append(link('Обе зоны перелома целиком ↗','talar-olt.html?case274=stress'),link('Сравнить с отёком у энтезиса ↗','talar-olt.html?case274=reactive'));
        if(id==='g9')review.append(el('p','На исходном снимке Ach — ахиллово сухожилие, Sol — камбаловидная мышца, PL и PB — сухожилия длинной и короткой малоберцовых мышц. EHL и EDL — длинные разгибатели большого пальца и остальных пальцев, FDL — длинный сгибатель пальцев.'));
        if(id==='g12')review.append(link('Проверить подошвенную пяточно-ладьевидную связку ↗','ankle-ligaments.html?case274=g13'));
        if(id==='g15'||id==='g16')review.append(link('Сопутствующая травма латеральных связок ↗','ankle-ligaments.html?case274=lateral-complete'));
      }
      if(id.startsWith('sinus-'))review.append(link('Межкостная связка в норме ↗',normalURL('itcl',{ankleModule:page,ankleCase:id})));
      card.append(review);
    }
    if (diagrams.length) {
      schemeSection.append(el('h3', 'Схема и ориентиры'));
      const plates=pairedPlates(id,diagrams);
      const paired=plates||page==='ankle-ligaments'&&['complete','partial','sprain','chronic'].includes(diagrams[0].id);
      const choices=plates||(paired?[schemes.get('atfl'),...diagrams.filter(s=>s.id!=='atfl')]:diagrams);
      const renderPlate=scheme=>{
        const block=el('div',null,'a274-diagram');
        const folder = page === 'ankle-ligaments' ? 'ankle-ligaments' : 'hindfoot228';
        block.append(gallery(folder + '/' + scheme.id + '.svg', scheme.title, scheme.title + ' · учебная схема', null, 1));
        const legend = el('ol');
        scheme.legend.forEach((item,i)=>{
          const li=el('li',item),ref=scheme.refs?.[i]??normalEntries[scheme.id]?.[i];
          if(ref)li.dataset.atlasId=ref;
          legend.append(li);
        });
        block.append(legend);
        return block;
      };
      const box=el('div');
      if(choices.length>1){
        const shortTitles={'olt-iia':'IIA','olt-iib':'IIB','olt-grid':'Зоны','olt-measure':'Размеры','td-map':'Карта','td-sheath':'Влагалище','hp-bursae':'Сумки'};
        const labels=choices.map((s,i)=>paired&&i<2?(i?(id==='td-angle'?'Артефакт':'Патология'):'Норма'):shortTitles[s.id]||s.title);
        schemeSection.append(switcher(labels,paired?1:0,i=>box.replaceChildren(renderPlate(choices[i]))));
      }else box.append(renderPlate(choices[0]));
      schemeSection.append(box);
      card.append(schemeSection);
    }
    if (conclusion) {
      const heading=el('h3',learning?'Учебный вариант заключения':teaching?'Учебное заключение IIB':photo?'Вариант заключения':'Учебный вариант заключения');
      heading.id='ankleConclusion';
      const line=el('p',conclusion);
      description.append(heading,line);
    }
    card.append(description);

    if (neighbors.length > 1) {
      const compare = el('section');
      compare.id = 'compare274';
      compare.append(el('h3', 'Сравнить в этом разделе'));
      for (const other of neighbors.filter(entry => entry !== selected)) {
        const choice = el('button', other.title);
        choice.type = 'button';
        choice.onclick = () => {
          show(other, true);
          picker.focus({preventScroll: true});
          chooser.scrollIntoView({block: 'start'});
        };
        compare.append(choice);
      }
      card.append(compare);
    }
    if(photo)shots.querySelector('figure').after(nav);
    else schemeSection.after(nav);
    const form=ankleForm(page,id);
    let selectReport=()=>{};
    if(form){
      const tools=el('div',null,'ankTasks');
      tools.dataset.reference=form.refs.join(' ');
      if(id==='arthritis')tools.dataset.reference+=' ssrInf';
      if(id==='tibial'||id==='g20')tools.dataset.reference+=' tunnel22';
      const source=description.querySelector('p').textContent;
      const sample={...form,title,refs:tools.dataset.reference.split(' '),description:source,
        conclusion:conclusion||'В этом примере приведён анатомический ориентир. Данных для отдельного заключения недостаточно.'};
      sample.method=[cue?.[3],form.id==='foot-olt'?stability:null].filter(Boolean).join(' ');
      sample.notice=teaching?'Учебная схема Hepple IIB. На снимке для сравнения показана IIA.':learning?'Учебная ситуация. Кадры приведены для сравнения.':photo?'По материалам выбранной иллюстрации.':'Учебный вариант. Сверьте с собственным исследованием.';
      if(teaching)sample.title='Hepple IIB · учебная схема. На сравнительной МРТ — IIA';
      if(learning)sample.title=title+' · учебная ситуация, кадры для сравнения';
      const linked=caseKey221(page,id);
      if(linked)sample.id=linked;
      let currentReport=sample;
      const native=Array.from(description.childNodes);
      const neutral=el('p','Открыта нормальная анатомия. Заключение по патологии не формируется.');
      selectReport=index=>{
        const normal=!!panels?.[index]?.normal||photo?.id==='g6';
        currentReport=normal?{id:'normal274',title:'Норма',description:panels?.[index]?.label||title,
          conclusion:neutral.textContent,notice:'Анатомический ориентир.'}:sample;
        bindViewer221(card,id,currentReport,normal);
        if(normal)description.replaceChildren(neutral);
        else if(neutral.parentNode===description)description.replaceChildren(...native);
      };
      selectReport(0);
      const action=(key,label,run)=>{
        const b=el('button',label);b.type='button';b.id=key;b.onclick=()=>run(b);tools.append(b);
      };
      action('report274','Описание и заключение',b=>openForms([currentReport],document.activeElement?.closest('#clinicalKeys button')||b));
      // This mixed series alternates normal anatomy and pathology.
      if(page==='ankle-impingement'&&id==='common')tools.lastChild.style.display='inline-flex';
      action('criteria274',track?'Что проверить':'Измерения',b=>openForms([currentReport],b,null,true));
      if(form.id==='foot-olt'){
        const stages=el('div',null,'ankStages');
        stages.hidden=true;
        for(const [key,text] of [
          ['r2a','I · только хрящ'],
          ['r2cd','IIA · хрящ, субхондральный перелом и отёк'],
          ['olt-iib','IIB · тот же перелом без отёка (схема, МРТ для сравнения — IIA)'],
          ['r2e','III · фрагмент отделён, остаётся в ложе'],
          ['r2f','IV · отделённый фрагмент смещён'],
          ['g4','V · субхондральная киста']]){
          const a=link(text,'talar-olt.html?case274='+key);
          if(id===key)a.setAttribute('aria-current','page');
          stages.append(a);
        }
        action('hepple274','Hepple I–V',b=>{
          stages.hidden=!stages.hidden;b.setAttribute('aria-expanded',String(!stages.hidden));
        });
        tools.lastChild.setAttribute('aria-expanded','false');
        tools.append(stages);
      }
      card.prepend(tools);
    }
    if(photo){
      const frames=[...shots.querySelectorAll(':scope > figure')];
      const pager=el('div',null,'a274-pager');
      pager.style.cssText='display:flex;align-items:center;justify-content:center;gap:12px';
      const count=el('output');count.setAttribute('aria-live','polite');
      let current=0;
      const jump=track?el('button','Пример','jointJump'):null;
      if(jump){
        jump.type='button';
        jump.onclick=()=>change((current<track.length?track.length:0)-current);
      }
      const change=delta=>{
        current=(current+delta+frames.length)%frames.length;
        if(delta&&/^#shot-\d+$/.test(location.hash)){
          history.replaceState(history.state,'',location.pathname+location.search+'#shot-'+current);
        }
        frames.forEach((f,i)=>f.hidden=i!==current);
        if(jump){
          jump.textContent=current<track.length?'Пример':'Норма';
          frames[current].querySelector('.jointCaption').append(jump);
        }
        const image=frames[current].querySelector('img');
        if(image)image.loading='eager';
        selectReport(current);
        offer(current);
        const frameLink=frames[current].querySelector('a[aria-label^="Срез нормы"]');
        if(frameLink){
          normalAction.href=frameLink.href;
          if(id==='common')normalAction.textContent='Норма · колено';
          normalAction.setAttribute('aria-label',frameLink.getAttribute('aria-label'));
        }
        for(const a of card.querySelectorAll('a[data-normal]')){
          a.href=normalURL(a.dataset.normal,{ankleModule:page,ankleCase:id,shot:current});
        }
        count.textContent=(current+1)+' / '+frames.length;
      };
      for(const [delta,label] of [[-1,'‹'],[1,'›']]){
        const b=el('button',label);b.type='button';b.style.cssText='min-width:48px;min-height:44px';
        b.setAttribute('aria-label',delta<0?'Предыдущий кадр':'Следующий кадр');
        b.onclick=()=>change(delta);pager.append(b);
      }
      pager.firstChild.after(count);
      if(frames.length>1)shots.append(pager);
      shots.addEventListener('ankle-frame',e=>change(e.detail-current));
      change(0);
      if(diagrams.length)shots.after(schemeSection);
      const extras=[nav,shots.querySelector('.a274-key'),shots.querySelector('.a274-source'),
        ...shots.querySelectorAll('figure > :is(a,figcaption,.ligCompare,.ligPair)'),
        ...card.querySelectorAll(':scope > #ligReview,:scope > #notes274,:scope > #compare274')];
      foldCase(card,diagrams.length?schemeSection:shots,extras,id);
    }else if(diagrams.length){
      foldCase(card,schemeSection,[description,card.querySelector('#compare274'),card.querySelector('#ligReview')],id);
    }
    if(page==='ankle-ligaments' && id.startsWith('deltoid-')){
      schemeSection.prepend(deltoidModel(id,shots,target=>{
        show(findCase(target),true);
        display.querySelector('#photos274').scrollIntoView({block:'start'});
      }));
    }
    display.replaceChildren(card);
  }

  const sources = el('details', null, 'a274-source');
  sources.append(el('summary', 'Источники снимков'),
    link('Gorbachova, 2020 · CC BY-NC-ND 4.0', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7571512/'));
  if(page==='ankle-tendons'||page==='heel-pain'){
    sources.append(link('Варианты нормы и имитаторы повреждений · AJR','https://doi.org/10.2214/ajr.161.3.8352117'));
  }
  if (page === 'ankle-ligaments') {
    sources.append(
      link('Анатомия и повреждения связок · МР-обзор','https://pmc.ncbi.nlm.nih.gov/articles/PMC6319113/'),
      link('Синдесмоз · консенсус APKASS','https://doi.org/10.1177/23259671211021057'),
      link('Пазуха предплюсны · ограничения МРТ','https://pmc.ncbi.nlm.nih.gov/articles/PMC11369934/'));
    sources.append(link('González-Gutiérrez и соавт., 2025 · CC BY 4.0', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12585092/'));
  }
  if (page === 'ankle-impingement') {
    sources.append(el('p','Контуры с пунктиром обозначают область поиска. Границы нерва не сегментированы. Авторские стрелки и окружности остаются на исходниках. PD — протонная плотность, FS — подавление жира, AX — аксиально, COR — коронально.'));
    for(const [label,url] of jointSources)sources.append(link(label,url));
    sources.append(link('Gyftopoulos и Woertler, 2021 · CC BY 4.0', 'https://doi.org/10.1007/978-3-030-71281-5_8'));
  }
  if(page==='heel-pain')sources.append(link(...boneSources[0]));
  if(!isJoint)sources.append(el('p','Обозначения серий. AX — аксиально, COR — коронально, SAG — сагиттально, PD — протонная плотность, FS — подавление жира, STIR — инверсия-восстановление с коротким временем инверсии. Стрелки авторов встроены в рисунки.'));
  if(isBone)for(const [title,url] of boneSources)sources.append(link(title,url));
  for (const src of config.sources ?? []) sources.append(link(src.title, src.url));
  section.append(sources);

  const findCase = id => allCases.find(entry => entry.id === id);
  topic.onchange = () => show(topics[topic.value].cases[0], true);
  picker.onchange = () => show(findCase(picker.value), true);
  function reveal() {
    const url = new URL(location.href);
    const hash = url.hash.slice(1);
    const directCase = hash.startsWith('case274-') && findCase(hash.slice(8));
    if (directCase) show(directCase);
    else if (!display.firstChild) show(findCase(url.searchParams.get('case274')) ?? allCases[0]);
    if (hash === 'reference274' || [...url.searchParams.keys()].some(key => key !== 'case274' && key !== 'from')) old.open = true;
    const target = document.getElementById(hash);
    if (target && display.contains(target) && ['criteria274','report274','hepple274'].includes(hash)){
      history.replaceState(history.state,'',location.pathname+location.search);
      target.click();
    }
    if (target && old.contains(target)) old.open = true;
    if (directCase) target?.scrollIntoView();
    if (/^shot-\d+$/.test(hash)&&target){
      target.parentElement.dispatchEvent(new CustomEvent('ankle-frame',{detail:Number(hash.slice(5))}));
      Promise.allSettled([...display.querySelectorAll('#photos274 img')].map(img=>{
        img.loading='eager';return img.decode();
      })).then(()=>target.scrollIntoView({block:'start'}));
    }
  }
  window.addEventListener('hashchange', reveal);
  reveal();
}

init();
