import {clippedView,zoomButtons} from './viewer-state22.js';

// Scale only the clipped frame. The parent plate must never become scrollable.
export function frameZoom(controls,pan,close,memory){
 controls.style.cssText='display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:4px 0;position:sticky;top:0;z-index:3;background:#101b26';
 pan.style.cssText='overflow:auto;max-height:78vh;max-height:min(78dvh,100dvh - 94px);overscroll-behavior:contain;background:#03070a';
 const press=zoomButtons(controls,z=>camera.setZoom(z));
 const camera=clippedView(pan,{memory,changed:press});
 close.style.cssText='position:static;min-height:44px;padding:6px 10px;font:15px system-ui;margin-left:auto';
 controls.append(close);
 return camera;
}

export function galleryZoom(dialog,close,title,pan){
 const controls=document.createElement('div');
 title.before(controls);
 dialog.style.cssText='width:min(98vw,1100px);max-width:98vw;max-height:96vh;max-height:96dvh;padding:0 6px 6px';
 title.style.cssText='font-size:15px;line-height:1.25;margin:3px 0 6px;overflow-wrap:anywhere';
 const camera=frameZoom(controls,pan,close);
 dialog.addEventListener('close',()=>{camera.detach();camera.stop()});
 return function open(create){
  const frame=create(),img=frame.querySelector('img');
  const box=frame.dataset.box?.split(',').map(Number);
  pan.replaceChildren(frame);
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  camera.start();
  camera.show(JSON.stringify([img.src,box]),frame,img,{
   ratio:box?box[2]/box[3]:undefined,
   retry:()=>open(create)
  });
 };
}

// Dedicated hip pages open a single image at its anatomical landmark.
export function singleImageZoom(dialog){
 const pan=dialog.querySelector('#pan'),close=dialog.querySelector('button');
 const camera=frameZoom(close.parentElement,pan,close);
 close.onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{camera.detach();camera.stop()});
 return (source,point)=>{
  const img=document.createElement('img');
  img.alt=source.alt||'МРТ';img.src=source.src;
  pan.replaceChildren(img);
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;camera.start();
  const target=point?[point.x,point.y]:[.5,.5];
  camera.show(JSON.stringify([img.src,target]),img,img,{point:target,initialZoom:2});
 };
}
