// Preserve every published destination; apply explicit, reviewable additions.
// Never run historical recursive data flattening over the recovered runtime.
import fs from 'node:fs';import path from 'node:path';import {execFileSync} from 'node:child_process';import {fileURLToPath,pathToFileURL} from 'node:url';
const repo=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const option=(key,fallback)=>process.argv.includes(key)?process.argv[process.argv.indexOf(key)+1]:fallback;
const root=path.resolve(option('--root',path.join(repo,'build/runtime-assets'))),base=option('--base',process.env.ATLAS_BASE_APK);
function readBase(name) {
 const args=[path.join(repo,'tools/runtime_current.py'),'--read-asset',name];
 if(base)args.push('--base',base);
 return execFileSync('python3',args,{maxBuffer:16*1024*1024,encoding:'utf8'});
}
const original=readBase('search252-data.js');
if(!/^export const searchEntries\s*=/.test(original))throw Error('Unexpected pinned index format');
const published=JSON.parse(original.replace(/^export const searchEntries\s*=/,'').trim().replace(/;$/,''));
const routes=JSON.parse(fs.readFileSync(path.join(repo,'release-inputs/search-routes.json'),'utf8'));
const publishedCatalog=readBase('search252-catalog.js');
const catalogRows=JSON.parse(publishedCatalog.replace(/^export const catalog\s*=/,'').trim().replace(/;$/,''));
for (const row of routes.existing) {
 const entry = published.find(e => e.url === row.url);
 const catalogEntry = catalogRows.find(e => e.url === row.url);
 if (!entry || !catalogEntry) throw Error('Missing existing destination '+row.url);
 for (const field of ['title', 'aliases']) {
  if (Object.hasOwn(row, field)) entry[field] = catalogEntry[field] = row[field];
 }
 if (Object.hasOwn(row, 'text')) entry.text = row.text;
 if (row.prependText) entry.text = row.prependText + entry.text;
}
const clean=s=>s.replace(/<script\b[\s\S]*?<\/script>/gi,' ').replace(/<style\b[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&(?:nbsp|amp|lt|gt|quot);/g,' ').replace(/\s+/g,' ').trim();
const additions=[];
for(const row of routes.additions){
 if (Object.hasOwn(row, 'text')) {
  const {url, title, kind, area, text, aliases} = row;
  additions.push({id:url,url,title,kind,area,text,...(aliases?.length?{aliases}:{})});
  continue;
 }
 const html=fs.readFileSync(path.join(root,row.source),'utf8');const marker='id="'+row.sourceAnchor+'"';const start=html.indexOf(marker),end=html.indexOf('</details>',start);
 if(start<0||end<start)throw Error('Missing source block '+row.sourceAnchor);
 const {source,sourceAnchor,...fields}=row;additions.push({id:row.url,...fields,text:clean(html.slice(start+marker.length+1,end))});
}
const combine = (originalRows, newRows) => routes.prependAdditions ? [...newRows, ...originalRows] : [...originalRows, ...newRows];
const list=combine(published,additions);
const combinedCatalog=combine(catalogRows,additions.map(({text,...entry}) => entry));
const ids=new Set();for(const e of list){if(ids.has(e.id))throw Error('Duplicate search id '+e.id);ids.add(e.id);const file=e.url.split(/[?#]/)[0];if(!fs.existsSync(path.join(root,file)))throw Error('Missing route '+e.url);}
// Keep one copy of each route. Validate the join before writing either module.
const metadata=list.map(({text,...row})=>row);
const {isDeepStrictEqual}=await import('node:util');
if(!isDeepStrictEqual(metadata,combinedCatalog)||list.some(row=>typeof row.text!=='string'))
 throw Error('Search and catalogue metadata diverged');
// Keep stable ids, titles and scopes available to offline favourites. Aliases, tags
// and full search text stay off the initial load path of clinical documents.
const pages=[],kinds=[],areas=[],extra={};
function code(values,value){
 if(value===undefined)return -1;
 if(!values.includes(value))values.push(value);
 return values.indexOf(value);
}
const rows=combinedCatalog.map(({id,url,title,area,kind,...detail},i)=>{
 if(Object.keys(detail).length)extra[i]=detail;
 const page=url.split(/[?#]/)[0];
 const row=[code(pages,page),url.slice(page.length),title,code(areas,area),code(kinds,kind)];
 if(id!==url)row.push(id);
 return row;
});
const json=JSON.stringify;
const directory=`const pages=${json(pages)},areas=${json(areas)},kinds=${json(kinds)};
export const catalog=${json(rows)}.map(([page,tail,title,a,k,id])=>{
 const url=pages[page]+tail;
 const entry={id:id??url,url,title};
 if(a!==-1)entry.area=areas[a];
 if(k!==-1)entry.kind=kinds[k];
 return entry;
});
`;
const catalog=`import {catalog as routes} from './search252-routes.js';
const extra=${json(extra)};
export const catalog=routes.map((r,i)=>({...r,...extra[i]}));
`;
// The bone task selector uses only its own modules, including their search aliases.
const boneRows=combinedCatalog.filter(e=>e.url.startsWith('bone-'));
const bones='export const catalog='+json(boneRows)+';\n';
const moduleAt=name=>import(pathToFileURL(path.join(root,name)).href);
const {groups}=await moduleAt('groups23.js'),{routeKey}=await moduleAt('related-key.js');
const availability=Object.create(null);
for(const [area,,items] of groups){
 const keys=new Set(items.map(([,url])=>routeKey(url,'https://local.invalid/assets/')));
 if(keys.size<2)continue;
 const flag=area==='male-pelvis'?2:area==='female-pelvis'?4:1;
 for(const key of keys){
  const page=key.split(/[?#]/)[0],suffix=key.slice(page.length);
  const scope=availability[page]??=Object.create(null);
  scope[suffix]=(scope[suffix]||0)|flag;
 }
}
const related='export const availability='+json(availability)+';\n';
const data="import {catalog} from './search252-catalog.js';\nexport const searchEntries="+
 JSON.stringify(list.map(row=>row.text))+".map((text,i)=>({...catalog[i],text}));\n";
for(const [name,text] of [
 ['search252-routes.js',directory],['search252-data.js',data],['search252-catalog.js',catalog],
 ['bone-index.js',bones],['related-index23.js',related]
]){
 const file=path.join(root,name);
 if(process.argv.includes('--check')){if(fs.readFileSync(file,'utf8')!==text)throw Error('Stale search index '+name);}
 else fs.writeFileSync(file,text);
}
console.log(JSON.stringify({entries:list.length,preservedPublishedEntries:list.length-routes.additions.length,added:routes.additions.length}));
