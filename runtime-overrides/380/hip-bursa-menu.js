// Display state is per panel. Isolating a ribbon never clears other anatomy filters.
const hipChapters=[
 ['Большой вертел',[2415,2416,2417,2414]],
 ['Подвздошно-поясничная область',[2423,2424]],
 ['Глубокая ягодичная область',[2418,2419,2420,2421]],
 ['Седалищный бугор',[2422,2425]]
];
const hipPlanes={'632':'Акс','633':'Кор','634':'Саг'};
function el(tag,text,cls){
 const node=document.createElement(tag);node.textContent=text;
 if(cls)node.className=cls;
 if(tag==='button')node.type='button';
 return node;
}
export function createBursaMenu(data,bursae,filter,{
 chapters=hipChapters,planeName=hipPlanes,title='Сумки ТБС',hash='#hip-bursae',alternative
}={}){
 const targets=new Map();
 for(const series of data.seriesIndex.filter(s=>s.group==='multiplanar')){
  const frames=data.seriesSlices[series.id];
  for(const id of Object.keys(bursae)){
   const indices=[];
   series.frames.forEach((f,i)=>{
    if(frames[f.annotation]?.regions?.some(r=>r.structure===Number(id)&&r.filter===filter))indices.push(i);
   });
   if(indices.length)targets.set(series.id+'/'+id,{series,index:indices[Math.floor(indices.length/2)]});
  }
 }
 function isolate(layer,on){
  if(!on&&layer.bursaeOnly)layer.leaveBursa?.();
  layer.bursaeOnly=on;
  layer.bursaSwitch.textContent=on?'Все слои':'Только сумки';
  layer.bursaSwitch.setAttribute('aria-pressed',String(on));
 }
 function focus(layer,id){
  const v=layer.v;
  if(!layer.bursaSwitch||!bursae[id]||!layer.slice(v.series.frames[v.index]).regions?.some(r=>r.structure===id))return false;
  if(layer.hipSolo)layer.hipFocusButton.click();
  layer.enterBursa?.(id);
  layer.active().add(filter);layer.hiddenStructures.delete(id);
  layer.setMode('labels',true);
  isolate(layer,true);
  layer.selected=id;
  v.focusedStructure=id;v.focusAnatomyPoint();
  layer.filtersUI();layer.render();
  return true;
 }
 function attach(v,open){
  const layer=v.ann;
  layer.controls.classList.add('hipDrawer');
  layer.modeBar.querySelector('[data-mode=points]').textContent='Ленты';
  layer.modeBar.querySelector('[data-mode=pointsPlain]').textContent='Точки';
  const bar=el('div','','hipBursaBar');
  const choose=el('button',title+' ▾'),toggle=el('button','Только сумки');
  choose.setAttribute('aria-haspopup','dialog');
  layer.bursaSwitch=toggle;isolate(layer,false);
  choose.onclick=()=>{
   layer.menuButton.click();
   layer.filterPath=[filter];layer.filtersUI();
   layer.controls.querySelector('.drawerBody').scrollTop=0;
  };
  toggle.onclick=()=>{
   if(layer.hipSolo)layer.hipFocusButton.click();
   if(!layer.bursaeOnly){
    layer.exitLandmark?.();
    layer.active().add(filter);
    if(Object.keys(bursae).every(id=>layer.hiddenStructures.has(+id)))
     for(const id of Object.keys(bursae))layer.hiddenStructures.delete(+id);
    layer.setMode('labels',true);
    // Starting outside the annotated range must not leave the viewer blank.
    const nearest=v.series.frames.map((f,index)=>({index,regions:data.seriesSlices[v.series.id][f.annotation]?.regions}))
     .filter(x=>x.regions?.some(r=>r.filter===filter&&!layer.hiddenStructures.has(r.structure)))
     .sort((a,b)=>Math.abs(a.index-v.index)-Math.abs(b.index-v.index))[0];
    if(nearest&&nearest.index!==v.index){v.reset(true);v.move(nearest.index)}
   }
   isolate(layer,!layer.bursaeOnly);layer.render();
  };
  bar.append(choose,toggle);v.stage.before(bar);
  layer.controls.addEventListener('change',e=>{
   if(layer.bursaeOnly&&e.target.closest('.compactGroup,.individualRow')){isolate(layer,false);layer.render()}
  });
  layer.controls.addEventListener('click',e=>{
   if(layer.bursaeOnly&&e.target.closest('.filterButtons,.searchResults button,.settingsReset,.shoulderGuide button')){
    isolate(layer,false);layer.render();
   }
   if(e.target.closest('.groupOpen,.groupBack'))layer.controls.querySelector('.drawerBody').scrollTop=0;
  });
  if(open)choose.click();
 }
 function render(layer,box,parent){
  const v=layer.v;
  if(!layer.bursaSwitch)return false;
  if(alternative?.(layer,box,parent,el))return true;
  if(parent===14702&&!v.series.id.endsWith('dpfs')){
   const series=data.seriesIndex.find(s=>s.sourceSeries===v.series.sourceSeries&&s.id.endsWith('dpfs'));
   const frames=series?.frames.flatMap((f,index)=>{
    const point=data.seriesSlices[series.id][f.annotation]?.points?.find(p=>p.filter===parent);
    return point?[{index,point}]:[];
   });
   if(!frames?.length)return false;
   const {index,point}=frames[Math.floor(frames.length/2)];
   box.append(el('p','В этой плоскости губа размечена на PD-SPIR.','hipBursaTip'));
   const jump=el('button','Показать на PD-SPIR · срез '+(index+1),'groupOpen hipLabrumJump');
   jump.onclick=()=>{
    if(layer.hipSolo)layer.hipFocusButton.click();
    isolate(layer,false);
    v.select.value=series.id;v.select.onchange();
    layer.active().add(parent);layer.hiddenStructures.delete(point.structure);
    layer.setMode('labels',true);v.move(index);
    v.focusedStructure=layer.selected=point.structure;v.focusAnatomyPoint();
    layer.render();layer.controls.close();
   };
   box.append(jump);return true;
  }
  if(parent!==filter)return false;
  const tip=el('p',(v.series.id.endsWith('dpfs')?'PD-SPIR':'T1')+' · Выберите плоскость и срез. Лента ≈ показывает примерное положение сумки.','hipBursaTip');
  box.append(tip);
  const pd=v.series.id.endsWith('dpfs');
  for(const [name,ids] of chapters){
   box.append(el('h3',name,'hipBursaHeading'));
   for(const id of ids){
    const row=el('div','','hipBursaItem');
    const label=el('label',bursae[id].name);
    const check=document.createElement('input');check.type='checkbox';
    check.checked=layer.active().has(filter)&&!layer.hiddenStructures.has(id);
    check.onchange=()=>{
     if(check.checked){
      if(!layer.active().has(filter))for(const key of Object.keys(bursae))layer.hiddenStructures.add(+key);
      layer.enterBursa?.(id);
  layer.active().add(filter);layer.hiddenStructures.delete(id);
      layer.on=layer.masks=layer.markers=true;layer.syncSwitches();
     }else{
      layer.hiddenStructures.add(id);
      if(layer.selected===id){layer.selected=null;layer.leaveBursa?.()}
     }
     layer.render();
    };
    const swatch=el('span','','hipBursaSwatch');
    swatch.style.backgroundColor=bursae[id].color;
    label.prepend(check,swatch);row.append(label);
    const planes=el('div','','hipBursaPlanes');
    for(const [key,caption] of Object.entries(planeName)){
     const target=targets.get(key+'-contraste_'+(pd?'dpfs':'')+'/'+id);
     if(!target){
      const disabled=el('button',caption+' · нет метки');
      disabled.disabled=true;planes.append(disabled);continue;
     }
     const {series,index}=target;
     const jump=el('button',caption+' · '+(index+1));
     jump.dataset.bursa=id;jump.dataset.series=series.id;
     jump.setAttribute('aria-label',bursae[id].name+' · '+series.title+' · срез '+(index+1));
     jump.onclick=()=>{
      if(layer.hipSolo)layer.hipFocusButton.click();
      if(series!==v.series){v.select.value=series.id;v.select.onchange()}
      v.move(index);focus(layer,id);layer.controls.close();
     };
     planes.append(jump);
    }
    row.append(planes);box.append(row);
   }
  }
  return true;
 }
 return {attach,render,focus,filter,hash,isolate};
}
