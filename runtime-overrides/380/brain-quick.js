const routes=[
 ['Киари','chiari','chiari-1','опущение миндалин мозжечка мальформация арнольда chiari'],
 ['Желудочки ↑','csf-disorders','aqueduct1','расширение желудочков вентрикуломегалия окклюзионная гидроцефалия стеноз водопровода'],
 ['НТГ и атрофия','csf-disorders','nph','нормотензивная гидроцефалия desh ex vacuo инпг inph атрофия и гидроцефалия'],
 ['Кавернома','vascular-malformations','series-ccm2','кавернозная мальформация swi гемосидерин ccm'],
 ['DWI ↑ · ИКД ↓','stroke','series-watershed','ограничение диффузии высокий dwi низкий adc ишемия инфаркт инсульт'],
 ['Сосуд и нерв','nvc310','v-indentation','контакт и компрессия нейроваскулярный конфликт нвк тройничный нерв'],
 ['Глиобластома','glioblastoma','gbm-henriksen-fig10','гбм gbm кольцевидное усиление'],
 ['Белое вещество','small-vessel','dwmh2','очаги белого вещества лейкоареоз fazekas фазекас микроангиопатия'],
 ['После лечения','glioma-followup','pseudo','прогрессирование и эффект лечения псевдопрогрессирование rano лучевой некроз'],
 ['Демиелинизация','demyelination','ms-pv','рс рассеянный склероз перивентрикулярные очаги'],
 ['Атрофия гиппокампов','atrophy','mta-asym0','mta медиальная височная атрофия'],
 ['Без деформации','nvc310','v-contact-fiesta','контакт без компрессии'],
 ['Дуральная АВ-фистула','dural-av-fistula','','давф фистула davf']
];
const href=([,page,id])=>page+'.html'+(id?'?case306='+id:'')+({'series-watershed':'&panel306=3','series-ccm2':'&panel306=2',pseudo:'&panel306=2'}[id]||'');
const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]+/g,' ').trim();
export function brainHits(value){
 const q=norm(value);
 if(q.length<2)return [];
 return routes.filter(([name,,,aliases])=>q.split(' ').every(w=>norm(name+' '+aliases).split(' ').some(t=>t.startsWith(w))))
 .map(row=>({title:row[0],url:href(row),kind:'К снимку'}));
}
export function brainHome(host){
 const nav=document.createElement('nav');nav.id='brainStart';nav.setAttribute('aria-label','По находке или диагнозу');
 nav.style.cssText='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;grid-column:1/-1';
 for(const route of routes.slice(0,9)){
  const a=document.createElement('a');a.textContent=route[0];a.href=href(route);
  a.style.cssText='display:grid;place-items:center;min-height:44px;background:#152e38;border:1px solid #335661;color:#b8ede7;font:600 clamp(12px,3.35vw,15px)/1.16 system-ui;text-decoration:none;border-radius:10px;text-align:center;overflow-wrap:anywhere';
  nav.append(a)
 }
 host.prepend(nav)
}
