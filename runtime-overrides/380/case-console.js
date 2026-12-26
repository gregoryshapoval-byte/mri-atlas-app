import './atlas-references.js';
// Use the active topic's original fields. No inference from image content or free text.
const id=name=>document.getElementById(name);
const make=(tag,label='')=>{const el=document.createElement(tag);el.textContent=label;return el};
const action=(label,fn)=>{const b=make('button',label);b.type='button';b.onclick=fn;return b};
const css=`
.atlasCaseKeys{display:flex;gap:4px;flex-wrap:wrap;margin:5px 0}
.atlasCaseKeys{position:sticky;top:0;z-index:11;background:#101b25;padding:4px 0}
.atlasCaseKeys button{border:1px solid #33586a;border-radius:10px;min-height:44px;min-width:0;padding:4px;background:#182d3b;color:#a6e6db;cursor:pointer;font:600 clamp(11px,3.2vw,14px)/1.25 system-ui;overflow-wrap:anywhere;white-space:normal}
.atlasCaseKeys button{flex:1}
.atlasCaseBrief{font:14px/1.35 system-ui;color:#e5edf5;background:#122c31;border-left:3px solid #82ddcd;padding:8px 10px;border-radius:9px;margin:6px 0;max-height:23svh;overflow:auto;overflow-wrap:anywhere}
.atlasCaseBrief b{color:#87ead6}
.atlasCaseBrief div+div{margin-top:5px}
.atlasCaseBrief div:last-child b{color:#ffdaaa}
@media(max-height:460px){.atlasCaseKeys{position:static}}
`;
function jump(node,bar){
 if(!node)return;
 for(let p=node;p;p=p.parentElement){
   if(p.tagName==='DETAILS')p.open=true;
   if(p.hidden&&p.id)document.querySelector('.rectal-tabs [data-tab="'+p.id+'"]')?.click();
 }
 node.style.scrollMarginTop=bar.offsetHeight+12+'px';node.scrollIntoView({block:'start'});
}
function init(){
 const main=document.querySelector('main'),title=main?.querySelector('h1');
 if(!title||id('clinicalKeys')||id('caseKeys'))return;
 if(id('topic')&&id('viewer')&&id('signs')&&id('conclusion')&&/\/(optic-pathway|orbit-(muscles|inflammation|tumors|vascular|lacrimal|globe|apex))\.html$/.test(location.pathname)){
   void import('./orbit-console.js').then(m=>m.mountOrbit());return
 }
 const reports=[...main.querySelectorAll('.breast-report')];
 if(reports.length||id('report-bpe')){
   void import("./breast-console.js");
   document.head.append(make('style',css));
   return;
 }
 const orb=id('signs')&&id('diff')&&id('conclusion');
 const wrist=id('sign')&&id('pitfall');
 const labrum=id('ls4-sign');
 const post=id('postScenarioSelect');
 if(!orb&&!wrist&&!labrum&&!post)return;
 const bar=make('nav');bar.className='atlasCaseKeys';bar.id='caseKeys';bar.setAttribute('aria-label','Действия для выбранного случая');
 document.head.append(make('style',css));title.after(bar);
 // pelvis-console hides the generic bar while the dedicated case strip is active.
 // Old WebViews ignore CSS :has(). Restore the generic actions on the other tabs.
 const cases=id('cases');
 if(post&&cases&&!CSS.supports('selector(:has(*))')){
  const sync=()=>{bar.style.display=!cases.hidden&&document.body.classList.contains('pcMode')?'none':''};
  const observer=new MutationObserver(sync);
  observer.observe(cases,{attributes:true,attributeFilter:['hidden']});
  observer.observe(document.body,{attributes:true,attributeFilter:['class']});
  sync();
 }
 const report=id('ls4-report')||id('report')||main.querySelector('blockquote');
 const conclusion=id('ls4-conclusion')||id('conclusion');
 const rows=orb?[['Признак',id('signs')],['Отличия и ловушки',id('diff')],['На 1,5 Т',id('limit')]]:
  wrist?[['Признак',id('sign')],['Отличия и ловушки',id('pitfall')],['На 1,5 Т',id('limit')]]:
  labrum?[['Признак',labrum],['Ловушка',id('ls4-trap')]]:[];
 if(rows.length){
   const brief=make('div');brief.className='atlasCaseBrief';brief.setAttribute('tabindex','0');brief.setAttribute('aria-label','Ориентиры выбранной темы');
   const anchor=id('topicTitle')||id('topic')||id('ls4-rating')||bar;
   (anchor.closest('label')||anchor).after(brief);
   function render(){
    brief.replaceChildren();
    for(const [name,n] of rows){
      if(!n?.textContent.trim()||n.closest('[hidden]'))continue;
      const line=make('div');line.append(make('b',name+' · '),n.textContent);brief.append(line);
    }
    brief.scrollTop=0;brief.hidden=!brief.childElementCount;
   }
   const observer=new MutationObserver(render);
   for(const [,n] of rows)if(n)observer.observe(n,{characterData:true,childList:true,subtree:true});
   render();
 }
 const frame=()=>id('missing')&&!id('missing').hidden?id('missing'):id('viewer')||id('mri')||id('ls4-view')||id('case');
 bar.append(action('Снимки',()=>jump(frame(),bar)),action('Отличия',()=>jump(id('diff')||id('pitfall')||id('ls4-trap')||id('criteria'),bar)));
 if(report||conclusion)bar.append(action('Описание и заключение',()=>{
   for(let p=conclusion;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
   jump(report||conclusion,bar);
 }));
 if(!conclusion&&id('limit'))bar.append(action('1,5 Т',()=>jump(id('limit'),bar)));
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
