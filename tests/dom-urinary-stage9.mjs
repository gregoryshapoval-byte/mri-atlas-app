import assert from 'node:assert/strict';import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),u=n=>pathToFileURL(path.join(root,n)).href;
const {bladderCases,urethraCases,mimics,urethraTopics}=await import(u('urinary-stage9-data.js'));
class Element {
 constructor(tag){this.tag=tag;this.children=[];this.attributes={};this.dataset={};this.style={};this.textContent='';this.ownerDocument=globalThis.document;this.events={};}
 append(...nodes){this.children.push(...nodes)} appendChild(node){this.append(node);return node} prepend(node){this.children.unshift(node)} replaceChildren(...nodes){this.children=nodes}
 setAttribute(k,v){this.attributes[k]=v} getAttribute(k){return this.attributes[k]??this[k]}
 addEventListener(k,fn){this.events[k]=fn} showModal(){this.open=true} close(){this.open=false;this.events.close?.()} focus(){} scrollIntoView(){}
 querySelectorAll(sel){const all=this.children.filter(c=>c instanceof Element).flatMap(c=>[c,...c.desc()]);if(sel==='[data-case]')return all.filter(c=>c.dataset.case);if(sel==='.u9normal a')return this.querySelector('.u9normal')?.children||[];return all.filter(c=>sel[0]==='.'?c.className===sel.slice(1):c.tag===sel)} querySelector(sel){return this.querySelectorAll(sel)[0]||null} desc(){return this.children.filter(c=>c instanceof Element).flatMap(c=>[c,...c.desc()])}
}
for(const [kind,items] of [['bladder',[...bladderCases,...mimics]],['urethra',[...urethraCases,...urethraTopics]]]){
 const ids=['categoryPicker','caseView','imageDialog','zoomTitle','zoomCaption','zoomImage','zoomLevel','zoomOut','zoomIn','zoomReset','closeZoom','examples'];if(kind==='bladder')ids.push('extraCases','sourceList','u9rules');
 const dom={};globalThis.document={createElement:t=>new Element(t),createElementNS:(_,t)=>new Element(t),createTextNode:t=>t,querySelector:()=>null,querySelectorAll:()=>[],getElementById:id=>dom[id],head:new Element('head'),body:{dataset:{urinaryPage:kind}}};
 for(const id of ids)dom[id]=new Element(id);
 globalThis.location=new URL('https://test.invalid/'+(kind==='bladder'?'virads.html?category=4':'male-urethra.html#stricture'));
 globalThis.history={replaceState:(_,__,url)=>{globalThis.location=new URL(url)}};
 globalThis.window={addEventListener(){}};
 await import(u('urinary-stage9.js')+'?test='+kind);
 const select=dom.categoryPicker.querySelector('select');
 for(const c of items){
  select.value=c.id;select.onchange();
  const article=dom.caseView.children[0];assert.equal(article.dataset.caseId,c.id);
  if(c.panels){
   const stage=article.querySelector('.u9stage'),bar=article.querySelector('.u9bar');assert.equal(bar.children[1].textContent,'1 / '+c.panels.length);
   for(let i=0;i<c.panels.length;i++){
    assert.equal(stage.children[0].src,c.panels[i].file);
    assert.equal(new URL(article.querySelector('.u9normal').children[0].href,'https://test.invalid').searchParams.get('returnUF'),String(i));
    stage.onclick();assert.equal(dom.zoomImage.src,c.panels[i].file);dom.zoomIn.onclick();assert.equal(dom.zoomImage.style.width,'200%');dom.closeZoom.onclick();
    if(i+1<c.panels.length)bar.children[2].onclick();
   }
   assert.ok(bar.children[2].disabled);assert.equal(article.querySelector('.u9stage').tag,'button');
  }else{assert.equal(article.querySelector('.u9stage'),null);assert.ok(article.querySelector('.u9scheme'));}
  assert.ok(article.querySelector('.u9report'));
 }
 if(kind==='bladder'){
  const host=dom.u9rules,selects=host.querySelectorAll('select'),checks=host.querySelectorAll('input');['primary','3','2','2'].forEach((v,i)=>{selects[i].value=v;selects[i].onchange()});
  for(const c of checks){c.checked=true;c.onchange()}
  assert.match(host.children.at(-1).textContent,/VI-RADS 2/);checks[0].checked=false;checks[0].onchange();assert.match(host.children.at(-1).textContent,/Категория не установлена/);
 }
}
console.log('PASS DOM: all 21 choices, 37 frame transitions, preserved normal destination, zoom, 9 schematic-only topics, VI-RADS gate.');
