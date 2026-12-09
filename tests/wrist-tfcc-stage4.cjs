const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=process.env.ASSETS||path.resolve(__dirname,'../runtime-overrides/380');
const text=f=>fs.readFileSync(path.join(root,f),'utf8');
const url=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
(async()=>{
 const durl=url(text('wrist-tfcc-injuries.js')), d=await import(durl);
 const g=await import(url(text('wrist-tfcc-gallery.js').replace('./wrist-tfcc-injuries.js',durl)));
 const cases=['central','ulnar-attachment','palmer-1c','palmer-1d','palmer-2a','palmer-2b','palmer-2c','palmer-2d','palmer-2e'];
 for(const id of cases){assert.ok(d.tfccStage4Patches[id],id);assert.equal(d.tfccAssessment[id].length,2)}
 assert.equal(Object.keys(d.tfccStage4Patches).length,15);
 assert.equal(Object.keys(d.tfccStage4Photos).length,12);
 assert.equal(Object.values(d.tfccStage4Photos).filter(p=>p.kind==='native'&&p.field===1.5).length,4);
 assert.equal(d.tfccMethod('radial-avulsion').field,3);
 assert.equal(d.tfccMethod('normal').field,null);
 assert.equal(d.tfccMethod('central').kind,'mra');
 assert.match(d.tfccStage4Patches['palmer-2b'].scope,/Авторский пример 2B/);
 assert.match(d.tfccStage4Patches['palmer-2e'].scope,/перфорация не подтверждена/);
 for(const [id,p] of Object.entries(d.tfccStage4Photos)){
  assert.ok(p.width>0&&p.height>0);assert.match(p.licenseLabel,/^CC BY/);assert.match(p.source,/doi.org/);
  const box=d.tfccCrop(p.width,p.height,d.tfccFocus[p.name]);assert.ok(box[0]>=0&&box[1]>=0&&box[0]+box[2]<=p.width&&box[1]+box[3]<=p.height,id);
  if(!d.tfccFocus[p.name])assert.deepEqual(box,[0,0,p.width,p.height]);
  const media=process.env.MEDIA||path.join(root,'wrist-comparisons');
  assert.ok(fs.existsSync(path.join(media,p.name)),p.name);
 }
 const menu=text('wrist-clinical-menu.js');assert.match(menu,/mountTfccGallery\(photos,examples,photoIds,item.id/);assert.match(menu,/photos.classList.remove\('tfcc-gallery'\)/);
 assert.match(text('wrist-navigation-data.js'),/id:'peripheral-markers'/);assert.match(text('wrist-comparisons.js'),/Object.entries\(tfccStage4Patches\)/);
 class Node{
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.classList={add:()=>{}};this.hidden=false;this.textContent='';this.disabled=false;}
  setAttribute(k,v){this.attrs[k]=String(v)}
  getAttribute(k){return this.attrs[k]??null}
  append(...x){this.children.push(...x)}
  replaceChildren(...x){this.children=x}
  add(x){this.children.push(x)}
  querySelector(t){return this.image}
  closest(){return this.owner}
 }
 global.document={createElement:t=>new Node(t),createElementNS:(_,t)=>new Node(t)};
 global.Option=class{constructor(label,value){this.label=label;this.value=value}};
 const store=new Map();global.sessionStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
 function card(id){const p=d.tfccStage4Photos[id]||{name:'normal.webp',width:528,height:653};const card=new Node('article'),image=new Node('img'),button=new Node('button');card.image=image;image.owner=button;image.alt=id;image.setAttribute('src','wrist-comparisons/'+p.name);image.setAttribute('width',p.width);image.setAttribute('height',p.height);return card;}
 const ids=['nevalainen-1a','nevalainen-1b','borstel-11','joseph-3a'];
 function mount(){const host=new Node('div'),cards=ids.map(card);g.mountTfccGallery(host,cards,ids,'test','scope');const [select,bar,status]=host.children;const [prev,counter,next,full]=bar.children;return {host,cards,select,status,prev,counter,next,full}}
 let ui=mount();assert.equal(ui.counter.textContent,'1 / 3');assert.match(ui.status.textContent,/1,5 Т/);
 const svg=ui.cards[0].image.owner.children[0];assert.notEqual(svg.getAttribute('viewBox'),'0 0 742 742');ui.full.onclick();assert.equal(svg.getAttribute('viewBox'),'0 0 742 742');ui.next.onclick();assert.equal(ui.counter.textContent,'2 / 3');
 ui=mount();assert.equal(ui.counter.textContent,'2 / 3');ui.select.value='1.5';ui.select.onchange();assert.equal(ui.counter.textContent,'1 / 2');ui.next.onclick();assert.ok(ui.next.disabled);
 ui.select.value='all';ui.select.onchange();assert.equal(ui.counter.textContent,'1 / 4');ui.next.onclick();ui.next.onclick();ui.next.onclick();assert.match(ui.status.textContent,/МР-артрография/);
 // Stage 15 legacy gallery preserves other modalities and uses the same fixed-frame controls.
 const legacy=new Node('div'),legacyCards=ids.map(card);
 g.mountTfccGallery(legacy,legacyCards,ids,'legacy-check','scope',true);
 const [legacySelect,legacyBar,legacyStatus]=legacy.children;
 assert(legacySelect.hidden);assert.equal(legacyBar.children[1].textContent,'1 / 4');
 assert.equal(legacyCards.filter(c=>!c.hidden).length,1);
 legacyBar.children[2].onclick();assert.equal(legacyBar.children[1].textContent,'2 / 4');
 assert.match(legacyStatus.textContent,/Метод и источник/);
 const legacy2=new Node('div');g.mountTfccGallery(legacy2,ids.map(card),ids,'legacy-check','scope',true);
 assert.equal(legacy2.children[1].children[1].textContent,'2 / 4');
 console.log('Palmer 9 types, 15 TFCC cards, 12 assets, 4 confirmed 1.5 T panels; crop, method filter, full frame and session restore OK');
})().catch(e=>{console.error(e);process.exit(1)})
