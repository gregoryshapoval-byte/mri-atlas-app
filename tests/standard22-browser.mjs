import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

// Use the same offline origin, request interception and Chromium as the main suite.
export async function scenarios22(context,base){
 const cases=readFileSync(new URL('./standard22-scenarios.tsv',import.meta.url),'utf8').trim().split('\n').map(line=>line.split('\t'));
 assert.equal(cases.length,100);
 const extra=readFileSync(new URL('./standard221-reports.tsv',import.meta.url),'utf8').trim().split('\n').map(line=>line.split('\t'));
 assert.equal(extra.length,43);
 cases.push(...extra);
 const failures=[];
 const index=await context.newPage();
 index.setDefaultTimeout(5000);
 index.on('pageerror',err=>failures.push('search '+err.message));
 await index.goto(base+'index.html');
 for(const [area,query,link,id] of cases){
  let page;
  try{
   await index.locator('#areaSearch').fill(query);
   const links=index.locator('.searchCard252 a');
   const hrefs=await links.evaluateAll(nodes=>nodes.slice(0,3).map(n=>n.href));
   const rank=hrefs.findIndex(h=>{
    const u=new URL(h),expected=new URL(link,base);
    if(u.searchParams.get('from')==='bones'&&!expected.searchParams.has('from'))u.searchParams.delete('from');
    return u.href===expected.href;
   });
   assert(rank>=0,'wrong result '+hrefs.map(x=>x.slice(base.length)).join(' '));
   page=await context.newPage();
   page.setDefaultTimeout(5000);
   page.on('pageerror',err=>failures.push(query+' '+err.message));
   await page.goto(hrefs[rank]);
   let pair,key=id;
   if(link.startsWith('focus21.')){
    await page.locator('#report > summary').click();
    pair=page.locator('#draft .casePair421').first();
   }else if(link.startsWith('hip-soft.')){
    await page.locator('#rep').click();
    pair=page.locator('#report [data-illustration]');
   }else if(link.startsWith('knee-navigator.html#case=')){
    key=link.split('#case=')[1];
    const reader=page.locator('#kReader[open]');
    await reader.locator('.kTabs').getByRole('button',{name:'Описание',exact:true}).click();
    pair=reader.locator('.kBody .casePair421:visible');
   }else{
    if(link.startsWith('breast-mri.html?guide419=texture419')){
     await page.locator('#textureExample22').click();
    }else if(link.startsWith('perianal-mri.')){
     const guide=new URL(link,base).searchParams.get('guide419');
     await page.locator('#perianalGuide[open] [data-guide-example="'+guide+'"]').click();
    }else if(link.endsWith('#criteria274')){
     // The measurements shortcut opens the selected case with criteria expanded.
     await page.locator('dialog.f18[open] .fBody details[open]').first().waitFor();
    }else await page.locator('#formLink18').click();
    pair=page.locator('dialog.f18[open] .casePair421');
   }
   await pair.waitFor();
   if(link.startsWith('hip-soft.'))key='hip22-'+id;
   assert.equal(await pair.locator('[data-differential]').getAttribute('data-differential'),key);
   for(const name of ['description','conclusion']){
    const block=pair.locator('[data-section="'+name+'"]');
    assert(await block.isVisible()&&(await block.innerText()).trim().length>10,name);
   }
   await pair.locator('[data-differential] > summary').click();
   assert(await pair.locator('[data-differential][open] a').isVisible(),'source');
  }catch(e){
   const failure=[area,query,page?.url().slice(base.length),e.message.slice(0,1200)].join(' | ');
   failures.push(failure);console.error('SCENARIO',failure);
  }finally{await page?.close()}
 }
 await index.close();
 console.log('MRIAtlas 2.2.1 Chromium, 143 routes, errors:',failures.length);
 return failures;
}
