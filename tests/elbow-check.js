window.addEventListener('error',e=>console.error('ERR '+e.message+' '+e.filename+' '+e.lineno));
window.addEventListener('load',async()=>{
const wait=ms=>new Promise(r=>setTimeout(r,ms)),q=s=>document.querySelector(s),assert=(b,msg)=>{if(!b)throw Error(msg)};
try{
 await wait(1800);
 const sel=(e,v)=>{e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}))};
 const group=q('#elbow-group'),item=q('#elbow-case');let total=0;
 for(const g of Array.from(group.options)){
  sel(group,g.value);
  for(const opt of Array.from(item.options)){
   sel(item,opt.value);await wait(100);
   const gallery=q('.elbow-lateral-gallery'),images=Array.from(gallery.querySelectorAll('img'));
   assert(images.length,opt.value+' no images');
   await Promise.all(images.map(i=>{i.loading='eager';return i.decode().catch(()=>{throw Error(i.src)})}));
   assert(q('.patternView .figurebtn'),opt.value+' diagram');
   console.log('CASE '+opt.value+' '+images.length+' '+document.documentElement.scrollWidth+'/'+innerWidth);
   total++;
  }
 }
 assert(total===39,'count '+total);
 sel(group,'elbow-neuropathy');sel(item,'cubital-tunnel');await wait(1200);
 const nerve=q('select[aria-label="Ход нерва"]');
 for(const k of 'umaspr'){
  sel(nerve,k);await wait(380);
  const c=q('.elbow-lateral-gallery canvas');
  assert(c&&c.width===640,'canvas '+k+' '+c?.width);
  assert(c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(x=>x>0),'empty '+k);
  console.log('NERVE '+k+' '+q('.elbow-lateral-gallery [role=status]').textContent);
 }
 sel(nerve,'a');await wait(650);
 const box=nerve.closest('section'),button=box.querySelector('.elbow-lateral-photo');
 assert(button,'linked case');button.click();await wait(300);assert(q('#elbow-lateral-viewer').open,'open');q('#elbow-lateral-viewer button').click();
 assert(box.querySelector('a[href*="nerveFrame=52"]'),'deep link');
 nerve.scrollIntoView();
 console.log('ENDTEST OK');
}catch(e){console.error('ENDTEST FAIL '+e.stack+' '+e)}
});