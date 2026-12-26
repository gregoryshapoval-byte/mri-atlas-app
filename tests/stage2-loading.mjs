import assert from 'node:assert/strict';
import {catalog as routes} from '../build/runtime-assets/search252-routes.js';
import {catalog} from '../build/runtime-assets/search252-catalog.js';
import {catalog as bones} from '../build/runtime-assets/bone-index.js';
import {searchEntries} from '../build/runtime-assets/search252-data.js';
import {groups} from '../build/runtime-assets/groups23.js';
import {hasRelated} from '../build/runtime-assets/related-entry23.js';

assert.deepEqual(catalog,searchEntries.map(({text,...row})=>row));
assert.deepEqual(routes,catalog.map(({id,url,title,area,kind})=>({
 id,url,title,...(area===undefined?{}:{area}),...(kind===undefined?{}:{kind})
})));
assert.deepEqual(bones,catalog.filter(row=>row.url.startsWith('bone-')));

const previous=globalThis.location;
globalThis.location=new URL('https://appassets.androidplatform.net/assets/region.html');
try{
 const {related,routeKey}=await import('../build/runtime-assets/related23.js');
 const urls=new Set(groups.flatMap(([, ,items])=>items.map(([,url])=>url)));
 urls.add('missing.html');
 for(const url of urls){
  for(const origin of ['', 'male', 'female']){
   const u=new URL(url,location.href);
   if(origin)u.searchParams.set('pelvisOrigin',origin);
   const key=routeKey(u);
   const expected=related(u).some(([, ,items])=>items.some(([,to])=>routeKey(to)!==key));
   assert.equal(hasRelated(u),expected,u.href);
  }
 }
 console.log('PASS route index, bone tasks and related links',catalog.length,bones.length,groups.length,urls.size-1);
}finally{
 if(previous===undefined)delete globalThis.location;
 else globalThis.location=previous;
}
