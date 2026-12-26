import {landmarks,landmarkUrl} from './female-pelvis-clinical-data.js';

const route = location.pathname.split('/').pop();
const sections = {
  'adenomyosis.html':['adenomyosis','Сравнить МР-примеры аденомиоза'],
  'fibroids.html':['fibroids','Сравнить МР-примеры миом'],
  'mullerian-anomalies.html':['anomalies','Сравнить аномалии на МРТ'],
  'pelvic-prolapse.html':['prolapse','Открыть примеры динамической МРТ'],
  'cervical-cancer.html':['cervix','МРТ после химиолучевой терапии'],
  'endometriosis.html':['anatomy','Анатомические ориентиры'],
  'bladder-urethra.html':['cysts','Влагалище, вульва и парауретральная область'],
};
const entry=sections[route];
if(entry){
  const main=document.querySelector('main')||document.body;
  const anchor=document.createElement('a');
  anchor.href=route==='cervical-cancer.html'?'female-post-treatment.html': 'female-pelvis-clinical.html#'+entry[0];
  anchor.textContent=entry[1];
  const container=document.createElement('p');
  container.className='femalePelvisRelated';
  container.append(anchor);
  if(route==='cervical-cancer.html'){const old=document.createElement('a');old.href='female-pelvis-clinical.html#cervix';old.textContent='Прежняя галерея после ХЛТ';container.append(' · ',old);}
  if(route==='endometriosis.html'){
    const zone=new URLSearchParams(location.search).get('zone');
    const chosen=/^[amp][rlc]$/.test(zone||'')?'&zone='+zone:'';
    const layer=document.createElement('a');
    layer.dataset.esurEntry='';
    layer.href='female-pelvis-mri.html?layers=esur&series=629-contraste_&frame=10'+chosen;
    layer.textContent='Компартменты ESUR на МРТ';
    anchor.textContent='Анатомические ориентиры';
    container.prepend(layer,' · ');
  }
  const first=main.querySelector('h1');
  if(first)first.after(container);
  else main.prepend(container);
}

if(route==='endometriosis.html'){
  const figure=document.querySelector('#featureFigure');
  const byFeature={
    endometrioma:[0],tube:[1],bladder:[2,8],usl:[3,4],douglas:[5,9],rectovag:[6,9],
    bowel:[9],ureter:[7,8],lateral:[7,10],superficial:[2,5],adenomyosis:[11],
  };
  if(figure){
    const links=document.createElement('p');
    figure.after(links);
    const redraw=()=>{
      const active=document.querySelector('[data-feature][aria-pressed="true"]')?.dataset.feature;
      links.replaceChildren();
      for(const index of byFeature[active]||[]){
        if(links.childNodes.length)links.append(' · ');
        const a=document.createElement('a');
        a.href=landmarkUrl(landmarks[index]);
        a.textContent='На МРТ нормы: '+landmarks[index][0];
        links.append(a);
      }
    };
    redraw();
    const watched=document.querySelectorAll('[data-feature]');
    const observer=new MutationObserver(redraw);
    watched.forEach(button=>observer.observe(button,{attributes:true,attributeFilter:['aria-pressed']}));
  }
}
