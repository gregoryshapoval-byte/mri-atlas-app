import {APP_VERSION} from './app-version-data.js';

document.querySelector('[data-app-version]').textContent = APP_VERSION;

const selectedCase = new URLSearchParams(location.search).get('wristCase');
if (/^[a-z][a-z0-9-]*$/.test(selectedCase ?? '')) {
  const back = document.querySelector('.viewerBack, header a[href="region.html?area=wrist"]');
  const href = 'wrist-clinical.html' + (new URLSearchParams(location.search).has('fromWristNavigator')?'?fromWristNavigator=1':'') + '#' + selectedCase;
  back.href = href;
  const clinical = document.querySelector('.quickLinks a[href="wrist-clinical.html"]');
  if (clinical) {
    clinical.href = href;
    clinical.textContent = 'Открыть выбранный пример ↗';
    const info = document.querySelector('.viewerInfo .infoContent');
    if (info) info.prepend(clinical);
  }
  back.textContent = '‹ К примеру';
  back.setAttribute('aria-label','Вернуться к клиническому примеру');
}

const tfccNormal = new URLSearchParams(location.search).get('tfccNormal');
const tfccTopics = ['disc','styloid','fovea','volar','dorsal','meniscus','ul','ut','ecu','recess'];
if (tfccTopics.includes(tfccNormal)) {
  const back = document.querySelector('.viewerBack, header a[href="region.html?area=wrist"]');
  if (back) {back.href='wrist-tfcc-normal.html#'+tfccNormal;back.textContent='‹ К анатомии ТФХК';back.setAttribute('aria-label','Вернуться к выбранной структуре ТФХК');}
}

const params=new URLSearchParams(location.search),stage=params.get('ligamentStage'),topic=params.get('ligamentTopic'),frame=params.get('ligamentFrame');
if(['6','7'].includes(stage)&&/^[a-z][a-z0-9-]*$/.test(topic??'')&&/^\d{1,2}$/.test(frame??'')){
 const back=document.querySelector('.viewerBack, header a[href="region.html?area=wrist"]');
 if(back){back.href=(stage==='6'?'wrist-interosseous.html':'wrist-instability.html')+'#'+topic+'/'+frame;back.textContent='‹ К выбранному примеру связок';back.setAttribute('aria-label','Вернуться к выбранному примеру и кадру');}
}

const tendonTopic=params.get('tendonTopic'),tendonFrame=params.get('tendonFrame');
if(/^[a-z][a-z0-9-]*$/.test(tendonTopic??'')&&/^\d{1,2}$/.test(tendonFrame??'')){
 const back=document.querySelector('.viewerBack, header a[href="region.html?area=wrist"]');
 if(back){back.href='wrist-tendon-atlas.html#'+tendonTopic+'/'+tendonFrame;back.textContent='‹ К выбранному примеру сухожилий';back.setAttribute('aria-label','Вернуться к выбранному примеру и кадру');}
}

const nerveTopic=params.get('nerveTopic'),nerveFrame=params.get('nerveFrame');
if(/^[a-z][a-z0-9-]*$/.test(nerveTopic??'')&&/^\d{1,2}$/.test(nerveFrame??'')){
 const back=document.querySelector('.viewerBack, header a[href="region.html?area=wrist"]');
 if(back){back.href='wrist-nerve-atlas.html#'+nerveTopic+'/'+nerveFrame;back.textContent='‹ К выбранному примеру нервов';back.setAttribute('aria-label','Вернуться к выбранному примеру и кадру');}
}

const boneTopic=params.get('boneTopic'),boneFrame=params.get('boneFrame');
if(/^[a-z][a-z0-9-]*$/.test(boneTopic??'')&&/^\d{1,2}$/.test(boneFrame??'')){
 const back=document.querySelector('.viewerBack, header a[href="region.html?area=wrist"]');
 if(back){back.href='wrist-bone-atlas.html#'+boneTopic+'/'+boneFrame;back.textContent='‹ К выбранному примеру костей';back.setAttribute('aria-label','Вернуться к выбранному примеру и кадру');}
}

const jointPage=params.get('jointPage'),jointTopic=params.get('jointTopic'),jointFrame=params.get('jointFrame');
if(['cartilage','arthritis'].includes(jointPage)&&/^[a-z][a-z0-9-]*$/.test(jointTopic??'')&&/^\d{1,2}$/.test(jointFrame??'')){
 const back=document.querySelector('.viewerBack, header a[href="region.html?area=wrist"]');
 if(back){back.href='wrist-'+jointPage+'-atlas.html#'+jointTopic+'/'+jointFrame;back.textContent='‹ К выбранному примеру';back.setAttribute('aria-label','Вернуться к выбранному примеру и кадру');}
}

const massTopic=params.get('massTopic'),massFrame=params.get('massFrame');
if(/^[a-z][a-z0-9-]*$/.test(massTopic??'')&&/^\d{1,2}$/.test(massFrame??'')){
 const back=document.querySelector('.viewerBack, header a[href="region.html?area=wrist"]');
 if(back){back.href='wrist-mass-atlas.html#'+massTopic+'/'+massFrame;back.textContent='‹ К выбранному примеру';back.setAttribute('aria-label','Вернуться к примеру и кадру');}
}

// Retain navigator origin through a round-trip to the normal atlas.
if(params.has('navEntry')){
 const back=document.querySelector('.viewerBack, header a[href="region.html?area=wrist"]')||document.querySelector('header a');
 if(back&&back.getAttribute('href')?.startsWith('wrist-')&&!back.getAttribute('href').startsWith('wrist-mri.html')){
  const url=new URL(back.href,location.href);url.searchParams.set('navEntry',params.get('navEntry'));url.searchParams.set('fromWristNavigator','1');
  back.href=url.pathname.split('/').pop()+url.search+url.hash;
 }
}
