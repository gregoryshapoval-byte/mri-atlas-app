import { appendCaseScheme, appendCaseReview } from './case-schemes341.js';
import{cases}from './prostate-real338-data.js';
const page=location.pathname.split('/').pop().replace(/\.html$/,''),items=cases.filter(c=>c.page===page);
if(items.length){
 const el=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
 const section=el('section');section.id='real338';section.className='prostateReal338';section.append(el('h2','Реальные МР-примеры'));section.append(el('p','Опубликованные иллюстрации доступны офлайн. Кадры одной подборки не считаются независимыми пациентами.'));
 const label=el('label','Пример '),select=el('select');select.setAttribute('aria-label','Реальный пример простаты');for(const c of items){const o=el('option',c.title);o.value=c.id;select.append(o);}label.append(select);section.append(label);const host=el('div');section.append(host);
 const dialog=el('dialog'),close=el('button','Закрыть'),image=el('img'),caption=el('p');dialog.id='prostateZoom338';close.type='button';dialog.append(close,image,caption);document.body.append(dialog);let opener;
 close.onclick=()=>dialog.close();dialog.addEventListener('close',()=>opener?.focus());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 function figure(file,title){const fig=el('figure'),button=el('button'),im=el('img');button.type='button';button.setAttribute('aria-label','Увеличить: '+title);im.src=file;im.alt=title;im.loading='lazy';button.append(im);button.onclick=()=>{opener=button;image.src=file;image.alt=title;caption.textContent=title;dialog.showModal()};fig.append(button,el('figcaption',title));return fig;}
 function render(){const c=items.find(c=>c.id===select.value)||items[0];host.replaceChildren(el('h3',c.title));for(const p of c.panels)host.append(figure(p.file,p.label));appendCaseScheme(host,'prostate',c.id);appendCaseReview(host,[['На снимках',c.note]],{panelTexts:c.panels.map(p=>p.label)});const credit=el('p',c.authors+' · рис. '+c.figure+' · '),a=el('a',c.license);a.href=c.licenseUrl;a.target='_blank';a.rel='noopener';credit.append(a);const source=el('a','Исходная публикация');source.href=c.source;source.target='_blank';source.rel='noopener';credit.append(document.createTextNode(' · '),source);host.append(credit);const details=el('details');details.append(el('summary','Оригинал и авторская подпись'),figure(c.original,'Исходная композиция целиком'));if(c.caption)details.append(el('p',c.caption));host.append(details);}
 const requested = new URLSearchParams(location.search).get('case338');
 if (items.some(c=>c.id===requested)) select.value = requested;
 select.onchange = render;
 const galleryAnchor = document.getElementById('prostateShortcuts') ?? document.querySelector('main h1');
 galleryAnchor.insertAdjacentElement('afterend',section);
 render();

 const calculatorExample = document.getElementById('calcExample');
 if (calculatorExample) {
  const back = el('button','К оценке PI-RADS ↑');
  back.type = 'button';
  back.hidden = true;
  section.insertBefore(back,host);
  back.onclick = () => {
   document.getElementById('tab-lesions').click();
   document.getElementById('assessment').open = true;
   calculatorExample.focus({preventScroll:true});
   document.getElementById('calcResult').scrollIntoView({block:'center'});
  };
  calculatorExample.onclick = () => {
   const id = calculatorExample.dataset.case;
   if (!items.some(item=>item.id===id)) return;
   select.value = id;
   render();
   back.hidden = false;
   select.focus({preventScroll:true});
   section.scrollIntoView({block:'start'});
  };
 }
}
