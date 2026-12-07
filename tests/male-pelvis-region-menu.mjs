import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const root=path.resolve(process.argv[2]||'build/runtime-assets');
const imp=(name,suffix='')=>import(pathToFileURL(path.join(root,name)).href+suffix);
const {regions}=await imp('anatomy-regions.js');
const {malePelvisGroups,malePelvisNodesUrl,malePelvisIcons,malePelvisSectionIcons,withMalePelvisOrigin,setMalePelvisBreadcrumbs}=await imp('male-pelvis-navigation.js');
const male=regions.find(r=>r.id==='male-pelvis');
const routes=male.items.map(i=>i.url);
const grouped=malePelvisGroups.flatMap(g=>g.urls);
const prior=['male-pelvis-mri.html','testis-benign.html','prostate-cancer.html','prostate-recurrence.html','perianal-mri.html','pilonidal-sinus.html?from=pelvis','sacroiliitis.html?from=pelvis','rectal-cancer.html','rectal-post-treatment.html','bladder-urethra.html','virads.html','male-urethra.html','presacral-masses.html','bone-marrow.html?from=pelvis','bone-lesions.html?from=pelvis','peritoneum-spaces.html','pelvis-stress.html','perianal-mri.html?fistula=parks-1','perianal-cases.html#cases','perianal-cases.html#followup'];
assert.equal(malePelvisGroups.length,13);assert.equal(grouped.length,24);assert.equal(new Set(grouped).size,24);
assert.deepEqual([...grouped].sort(),[...routes].sort());
assert.deepEqual([...grouped].sort(),[...prior,malePelvisNodesUrl,'prostate-comparisons.html','prostate-adt.html','male-pelvis-navigator.html'].sort());
assert.deepEqual([...malePelvisSectionIcons.keys()].sort(),[...routes].sort());
for(const g of malePelvisGroups){assert.ok(malePelvisIcons[g.icon]);assert.ok(g.direct ? g.urls.length===1 : g.urls.length>1)}
for(const url of grouped)assert.ok(fs.existsSync(path.join(root,url.split(/[?#]/)[0])),url);
assert.equal(withMalePelvisOrigin('perianal-cases.html#followup'),'perianal-cases.html?pelvisOrigin=male#followup');
assert.equal(withMalePelvisOrigin('prostate-comparisons.html#rp'),'prostate-comparisons.html?pelvisOrigin=male#rp');
assert.equal(withMalePelvisOrigin('rectal-post-treatment.html?scenario=postoperative#cases'),'rectal-post-treatment.html?scenario=postoperative&pelvisOrigin=male#cases');
assert.equal(withMalePelvisOrigin('https://example.test'),'https://example.test');
assert.equal(withMalePelvisOrigin('prostate-adt.html?pelvisOrigin=male'),'prostate-adt.html?pelvisOrigin=male');
const {searchEntries}=await imp('search252-data.js');
for(const url of [malePelvisNodesUrl,'prostate-comparisons.html','prostate-adt.html','male-pelvis-navigator.html'])assert.ok(searchEntries.some(row=>row.url===url),'indexed '+url);
class Element{
 constructor(tag='div'){this.tagName=tag;this.children=[];this.listeners={};this.dataset={};this.attributes={};this.classes=new Set();this.classList={add:x=>this.classes.add(x),contains:x=>this.classes.has(x)};this.value='';this.isConnected=true;}
 append(...children){this.children.push(...children)}
 replaceChildren(...children){this.children=children}
 addEventListener(name,fn){this.listeners[name]=fn}
 setAttribute(key,value){this.attributes[key]=value}
 get textContent(){return (this.text??'')+this.children.map(c=>c.textContent??'').join('')}
 set textContent(value){this.text=value;this.children=[]}
}
const walk=e=>[e,...e.children.flatMap(walk)],memory=new Map();
const setup=area=>{
 const elements=new Map(['#cards','#moduleSearch','#sectionCount','#noModules','#heading','#regionDescription','#regionImage','#crumb'].map(id=>[id,new Element()]));
 globalThis.location={search:'?area='+area,hash:''};
 globalThis.sessionStorage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};
 globalThis.document={body:new Element('body'),querySelector:s=>elements.get(s),createElement:t=>new Element(t)};
 return elements;
};
const el=setup('male-pelvis');await imp('regions.js','?male-menu');
const host=el.get('#cards'),search=el.get('#moduleSearch');
assert.equal(host.children.length,13);
assert.ok(document.body.classes.has('brainAreaMenu'));
assert.equal(host.children[0].href,withMalePelvisOrigin('male-pelvis-navigator.html'));
assert.equal(host.children[1].href,withMalePelvisOrigin("male-pelvis-mri.html"));
assert.equal(host.children[2].href,withMalePelvisOrigin(malePelvisNodesUrl));
const anchors=walk(host).filter(e=>e.tagName==='a');
assert.deepEqual(anchors.map(e=>e.href),grouped.map(withMalePelvisOrigin));
const pictures=[el.get('#regionImage'),...anchors.map(a=>a.children[0]),...host.children.filter(e=>e.tagName==='details').map(e=>e.children[0].children[0])];
assert.equal(new Set(pictures.map(p=>p.src)).size,31);
for(const p of pictures){assert.ok(p.src.startsWith('data:image/svg+xml,'));assert.ok(decodeURIComponent(p.src).includes('fill="#101d2b"'));}
const groups=host.children.filter(e=>e.tagName==='details');assert.equal(groups.length,6);
for(const g of groups.slice(0,2)){g.open=true;g.listeners.toggle();}
assert.equal(JSON.parse(memory.get('mriatlas-male-pelvis-menu-v1')).groups.length,2);
function searchFor(term){search.value=term;search.listeners.input();return walk(host).filter(e=>e.tagName==='a').map(e=>e.href)}
assert.deepEqual(searchFor('Предстательная железа'),malePelvisGroups[3].urls.map(withMalePelvisOrigin));
for(const [term,url] of [['АДТ','prostate-adt.html'],['ДГПЖ','prostate-comparisons.html'],['лимфоузлы',malePelvisNodesUrl],['VI-RADS','virads.html'],['свищи','perianal-cases.html#cases'],['ЭКХ','pilonidal-sinus.html?from=pelvis']])assert.ok(searchFor(term).includes(withMalePelvisOrigin(url)),term);
assert.equal(searchFor('неcуществующая тема').length,0);assert.equal(el.get('#noModules').hidden,false);
searchFor('АДТ');
const filtered=setup('male-pelvis');await imp('regions.js','?male-filtered-return');
assert.equal(filtered.get('#moduleSearch').value,'АДТ');
assert.ok(walk(filtered.get('#cards')).some(e=>e.href===withMalePelvisOrigin('prostate-adt.html')));
filtered.get('#moduleSearch').value='';filtered.get('#moduleSearch').listeners.input();
assert.equal(filtered.get('#cards').children.filter(e=>e.tagName==='details'&&e.open).length,2);
const other=setup('female-pelvis');await imp('regions.js','?female-regression');assert.equal(other.get('#moduleSearch').value,'');
assert.ok(walk(other.get('#cards')).some(e=>e.href==='perianal-cases.html?pelvisOrigin=female#cases'));
const brain=setup('brain');await imp('regions.js','?brain-regression');assert.equal(brain.get('#cards').children[0].href,'brain-oncology247.html');
const shoulder=setup('shoulder');await imp('regions.js','?shoulder-regression');assert.equal(shoulder.get('#cards').children[0].href,'shoulder-navigator.html');
const links=[{href:'region.html?area=pelvis',textContent:'‹ Малый таз',childElementCount:0},{href:'prostate-comparisons.html#rp',textContent:'Сравнения'}];
for(const a of links)a.getAttribute=()=>a.href;
globalThis.location={search:'?pelvisOrigin=male'};
globalThis.document={querySelectorAll:()=>links};
setMalePelvisBreadcrumbs();
assert.equal(links[0].href,'region.html?area=male-pelvis');assert.equal(links[0].textContent,'‹ Мужской таз');
assert.equal(links[1].href,'prostate-comparisons.html?pelvisOrigin=male#rp');
console.log('PASS: 13 groups, all prior routes + navigator, 31 different icons, local/global search, independent state, male context, female/brain/shoulder regression');
