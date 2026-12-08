const {chromium}=require('playwright'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(process.env.ASSETS||path.join(__dirname,'../build/runtime-assets'));
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.webp':'image/webp','.png':'image/png','.jpeg':'image/jpeg'};
const server=http.createServer((req,res)=>{const p=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||!fs.statSync(p).isFile()){res.writeHead(404);res.end();return}res.setHeader('Content-Type',mime[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(res)});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{
 browser=await chromium.launch({executablePath:process.env.CHROMIUM||chromium.executablePath(),args:['--no-sandbox']});
 const uri='http://127.0.0.1:'+server.address().port+'/wrist-clinical.html#peripheral-markers';
 for(const width of [320,393,852]){
  const page=await browser.newPage({viewport:{width,height:900}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(uri);await page.locator('.tfcc-gallery .tfcc-frame:visible').waitFor();
  const select=page.locator('.tfcc-gallery > select');
  await select.selectOption('1.5');
  assert.match(await page.locator('.tfcc-method-note').innerText(),/1,5 Т/);
  assert.equal(await page.locator('.tfcc-gallery-bar span').innerText(),'1 / 4');
  const src=page.locator('.tfcc-frame:visible image');const original=await src.getAttribute('href');
  const frame=page.locator('.tfcc-frame:visible');const rect=await frame.boundingBox();
  assert.ok(rect.x>=0&&rect.x+rect.width<=width+.5);
  await page.getByRole('button',{name:'Весь кадр',exact:true}).click();
  assert.equal(await frame.getAttribute('viewBox'),'0 0 742 742');
  assert.deepEqual(await frame.boundingBox(),rect);
  await page.getByRole('button',{name:'Следующий кадр'}).click();assert.notEqual(await src.getAttribute('href'),original);
  await page.reload();assert.equal(await page.locator('.tfcc-gallery-bar span').innerText(),'2 / 4');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  assert.deepEqual(errors,[]);await page.close();
 }
 }finally{await browser?.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
