// Intrinsic sizes reserve space for uncropped plates before the file is requested.
const sizes={
 'morton265/mn-t1.jpg':[2299, 938],
 'morton265/mn-t2.jpg':[1999, 938],
 'morton265/mn-ce.jpg':[1247, 1204],
 'morton265/bursa-t1.jpg':[2200, 1095],
 'morton265/bursa-t2.jpg':[2100, 1095],
 'morton265/bursa-ce.jpg':[1139, 1220],
 'morton265/landmark-mn.jpg':[615, 886],
 'morton265/distal-mn.jpg':[567, 886],
 'morton265/landmark-bursa.jpg':[620, 914],
 'morton265/distal-bursa.jpg':[563, 914],
 'knee272/chien-fig19.jpeg':[426, 420],
 'knee272/chien-fig27.jpeg':[473, 436],
 'cruciate323/chien-26.jpeg':[422, 425],
 'collateral324/cristiani-2.png':[768, 937],
 'collateral324/stener-2.jpg':[697, 731],
 'collateral324/entrapment-1.jpeg':[309, 343],
 'collateral324/lcl-partial.png':[768, 750],
 'collateral324/plc2022-7.png':[896, 888],
 'collateral324/plc2022-4.png':[896, 892],
 'stress269/knee-fig4-a.png':[744, 864],
 'stress269/knee-fig4-b.png':[745, 864],
 'stress269/knee-fig7-a.png':[744, 837],
 'stress269/knee-fig7-b.png':[745, 837],
 'stress269/on-fig12-a.png':[472, 449],
 'stress269/on-fig12-b.png':[482, 449],
 'stress269/on-fig12-c.png':[484, 449],
 'stress269/on-fig12-d.png':[482, 449],
 'sif325/malghem-4.png':[892, 702],
 'stress269/on-fig17-a.png':[672, 540],
 'stress269/on-fig17-b.png':[654, 540],
 'stress269/on-fig17-c.png':[584, 540],
 'stress269/on-fig17-d.png':[670, 543],
 'stress269/on-fig17-e.png':[667, 543],
 'stress269/on-fig17-f.png':[537, 543],
 'sif271/knee-fig5-a.png':[744, 864],
 'sif271/knee-fig5-b.png':[744, 864],
 'sif271/knee-fig6-a.png':[672, 1012],
 'sif271/knee-fig6-b.png':[662, 1012],
 'sif271/knee-fig6-c.png':[673, 1012],
 'sif271/on-fig18-a.png':[605, 567],
 'sif271/on-fig18-b.png':[530, 567],
 'sif271/on-fig15-a.png':[635, 584],
 'sif271/on-fig15-b.png':[621, 584],
 'sif271/on-fig15-c.png':[642, 584],
 'sif271/on-fig15-d.png':[635, 583],
 'stress269/knee-fig10-a.png':[744, 889],
 'stress269/knee-fig10-b.png':[745, 889],
 'stress269/on-fig27-a.png':[974, 641],
 'stress269/on-fig27-b.png':[958, 641],
 'knee272/chien-fig34.jpeg':[473, 377],
 'knee272/chien-fig35.jpeg':[418, 486],
 'knee272/chien-fig33.jpeg':[473, 433]
};
const pending=new WeakMap();
const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting||!pending.has(target))continue;
  observer.unobserve(target);
  const img=target.matches('img')?target:target.querySelector('img');
  if(img)img.src=pending.get(target);
  pending.delete(target);
 }
},{rootMargin:'480px 0px'}):null;

export function galleryImage(img,file,box,zoom=false){
 img.decoding='async';
 if(!box&&sizes[file])[img.width,img.height]=sizes[file];
 if(!observer||zoom||!box&&!sizes[file])img.src=file;
 else{
  // A cropped image is absolutely positioned. Observe its sized container instead.
  const target=box?img.parentElement:img;
  pending.set(target,file);observer.observe(target);
 }
}
