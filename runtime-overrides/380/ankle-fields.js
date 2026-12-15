// Pixel positions copied from foot-mri-labels.json. Fields denote search areas, not nerve margins.
import {field as kneeField} from './knee-nerve-levels.js';
export const tracks={"tibial": [[10, 7461], [16, 7461], [19, 7469], [19, 7472]], "medial": [[19, 7469], [26, 7469], [34, 7469]], "lateral": [[19, 7472], [26, 7472], [32, 7472]], "baxter": [[23, 7472], [30, 7472], [39, 2321]], "deep-fib": [[8, 7458], [14, 7458], [20, 7458]], "super-fib": [[6, 7456], [13, 7456], [23, 7456]], "sural": [[8, 7465], [15, 7465], [20, 7465]], "common": [[39, 7450], [43, 7450], [46, 7450]]};
const points={
 '10-7461':[300,487],
 '16-7461':[309,486],
 '19-7469':[318,487],
 '19-7472':[304,493],
 '26-7469':[327,468],
 '34-7469':[305,353],
 '26-7472':[310,479],
 '32-7472':[304,449],
 '23-7472':[307,485],
 '30-7472':[305,455],
 '39-2321':[202,374],
 '8-7458':[245,364],
 '14-7458':[256,341],
 '20-7458':[301,293],
 '6-7456':[211,418],
 '13-7456':[198,408],
 '23-7456':[201,377],
 '8-7465':[228,537],
 '15-7465':[227,528],
 '20-7465':[227,522]
};
export const images={
 '10':'foot-mri-source/026fe805a479be61d80effcb0ff358cab624dc11ead4774bf2ceb9403a8c7fcd.jpg',
 '16':'foot-mri-source/a0d9a1e1842e9232b14c73cfb755e9779f0d34ff6dbcbfdf6ce7da188752dce7.jpg',
 '19':'foot-mri-source/c219f4585b071751b9fd7f3475052a6cd4da5b86b2a98e2f387a9c0830d722c4.jpg',
 '26':'foot-mri-source/a6536a5248914c98459f34c767230d0f4fd7675822c8a13c2a6b4c28d4d934e5.jpg',
 '34':'foot-mri-source/5f772009134114739bb6b2bdde034b181d6d41d30e3b9baa1fd6001f8a903dbf.jpg',
 '32':'foot-mri-source/67139d92af30d25b2c1b953bcb00da12c64d3162ba847e58b0fce4504aa50f61.jpg',
 '23':'foot-mri-source/84b34684d23c6c15805064b9664aa20dbc8b45c6b8b8969fa6036e0928385b61.jpg',
 '30':'foot-mri-source/73d3c6dc250726b6f8ba2d6b7eb6dc1075f63e52603d3470f1256e1e24cec286.jpg',
 '39':'foot-mri-source/a8ae9e5056a8fa9e3e6d8656228927859b2ad76119b855601776bc3689307ad6.jpg',
 '8':'foot-mri-source/4ad798e3c059f598e81e0137c9b5aeb4f1788ef6beec11f6d14793ee19c049bd.jpg',
 '14':'foot-mri-source/afea4c5e7e89f34291a2db8cc1a3680b4a68cfec2f85bac13c68d912098c4d06.jpg',
 '20':'foot-mri-source/831b431ecae1523aba9c18a998510fcc40b975c9ef166c3cb48b9edd7bc1d095.jpg',
 '6':'foot-mri-source/1e27fbac88eed3b4c5954329e42426cd6f44dc40edccf7074c6f196e25ebfd16.jpg',
 '13':'foot-mri-source/944d9087ebce75bedfe95e030aaf0d596590d7a704edfebf15a60434738788eb.jpg',
 '15':'foot-mri-source/a5123e7f4de716daf79a2be9030cef353b9fb4e120f8fcd2e86e102d6c4693e5.jpg',
 '12':'foot-mri-source/de6fbbd53aa9770876a3f313c9ca126d0432462c887647ced0065a8b915d7467.jpg',
 '65':'foot-mri-source/654790927def343367a5792b5a71a417a2b497168a803546a5a5d4e7744114f2.jpg',
 '66':'foot-mri-source/35c73c104c740941de86dd815ec82dc296c212df85fed7bec65f057bc5560765.jpg',
 '70':'foot-mri-source/cb85ef41cd2179d21c5d7e3206a95bddca26a51d9733c82ed080bc41726f56df.jpg',
 '123':'foot-mri-source/24714801ddd43b5907572aa03f07f8d6c3b4370aebc539186fca54369cf0286a.jpg',
 '124':'foot-mri-source/980306654f41c2f5f6d15e2910f4eaf68bb16817efdc4bcd43b0c0d3b7080fd7.jpg',
 '128':'foot-mri-source/69753422e8252266f800796dd0c0876a739948367a48dc9f4eed642845e41f18.jpg',
 'k39':'knee-mri-source/3dae80c996d0d952c07eec7ccb73c283d5656c1597467d5129a08cc221a79029.jpg',
 'k43':'knee-mri-source/de2bc8655cf6c72d9c95e72342cb072d079195b711d9ad6834ba3c1f885b99b7.jpg',
 'k46':'knee-mri-source/21bbcdef663e74cbf0bb7fd4a856e66d9da4fbe90fafbbdad61cc835bec6cac3.jpg'
};
export const colors={7450:'#60E4D1',7461:'#FFAC62',7469:'#FAD569',7472:'#AB91FF',7456:'#F79AD2',7458:'#62DFB0',7465:'#65CCFF',2321:'#FAAB72'};
export function zone(x,y,r=12){
 return [[-1,-.2],[-.65,-.8],[.25,-1],[1,-.3],[.85,.58],[.18,1],[-.76,.7]].map(([u,v])=>[x+Math.round(r*u),y+Math.round(r*v)]);
}
export function geometry(n,k){
 if(k===7450)return kneeField(n,k);
 const [x,y]=points[n+'-'+k];
 return {x,y,vertices:zone(x,y,k===2321?19:k===7469||k===7472?8:11)};
}
export function installFields(data){
 const rows=new Map(Object.values(tracks).flat().filter(([,k])=>k!==7450).map(([n,k])=>[n+'-'+k,[n,k]]));
 for(const series of ['541-contraste_','541-contraste_dp']){
  const extra=data.seriesSlices[series]??={};
  for(const [n,k] of rows.values()){
   const ref=String(11826+n),point=data.slices[ref]?.points.find(p=>p.structure===k);
   const {x,y,vertices}=geometry(n,k);
   if(!point||x!==point.x||y!==point.y)continue;
   const slice=extra[ref]??={};
   (slice.regions??=[]).push({structure:k,name:point.name,vertices,color:colors[k],filter:point.filter,category:'nerves',width:4,closed:true,approximate:true,preserveColor:true,labelAnchor:false});
  }
 }
}
