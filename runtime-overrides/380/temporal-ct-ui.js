// Display presets are local to each CT panel. They do not overwrite saved layer choices.
const facial = [7132,7152,7133,7134,739001,739003,739002,7926,658,7153,7155];
const inner = [641,640,7992,8025,8015,8014,8004,8010,8006,8008,644,8045,646,653,8259];
const middle = [7948,7942,7949,7947,7943,7945,7937,7940,7912,7918,7914,9783,7907,8466,9139,9138,7895,7931];
const priority = [...facial.slice(0,7),641,7992,8025,8015,8004,8010,8006,8008,
  7948,7942,7947,7937,7912,7918,7895,7907,7931,644,658,620,651,7888,7932,657,613,9683];
const modes = {overview:'Обзор', facial:'VII', inner:'Лабиринт', middle:'Среднее ухо', all:'Все'};
const match = (p, mode) => mode==='facial' ? facial.includes(p.structure) :
  mode==='inner' ? inner.includes(p.structure)||[674,675].includes(p.filter) :
  mode==='middle' ? middle.includes(p.structure)||[672,673].includes(p.filter) : true;

export function setup(layer) {
  const bar=document.createElement('div');
  bar.className='tbPresets';
  bar.setAttribute('role','group');
  bar.setAttribute('aria-label','Структуры височной кости');
  const v=layer.v;
  function set(key) {
    layer.temporalMode=key;
    layer.labelPage=0;
    for(const b of bar.children)b.setAttribute('aria-pressed',String(b.dataset.group===key));
  }
  for(const [key,name] of Object.entries(modes)){
    const b=document.createElement('button');
    b.type='button';
    b.textContent=name;
    b.dataset.group=key;
    b.onclick=()=>{
      set(key);
      layer.selected=null;
      layer.on=layer.markers=true;
      const specific=!['overview','all'].includes(key);
      const frames=v.series.frames;
      let target=v.index, distance=Infinity;
      for(const [i,f] of frames.entries()){
        const points=layer.slice(f)?.points||[];
        for(const p of points){
          if(!match(p,key))continue;
          layer.active().add(p.filter);
          layer.hiddenStructures.delete(p.structure);
          if(specific&&Math.abs(i-v.index)<distance){
            target=i;
            distance=Math.abs(i-v.index);
          }
        }
      }
      layer.syncSwitches();
      layer.filtersUI();
      if(target!==v.index)v.move(target);
      layer.render();
    };
    bar.append(b);
  }
  layer.labelPager.before(bar);
  set(layer.hiddenStructures.size || layer.active().size!==layer.filters().length ? 'all' : 'overview');
  // Manual filter edits take precedence over a preset. Search must also reveal its destination.
  layer.controls.addEventListener('change',e=>{
    if(e.target.closest('.drawerAnatomy'))set('all');
  },true);
  layer.controls.addEventListener('click',e=>{
    if(e.target.closest('.all,.none,.searchResults button,.settingsReset')){
      set('all');
      if(e.target.closest('.searchResults button')){
        layer.on=layer.markers=true;
        layer.syncSwitches();
      }
    }
  },true);
}

export function shown(layer,points) {
  const key=layer.temporalMode;
  if(key==='all')return points;
  if(key!=='overview')return points.filter(p=>match(p,key)||p.structure===layer.selected);
  // One point per structure, even when the same nerve crosses the section twice.
  const rank=p=>p.structure===layer.selected?-1:priority.includes(p.structure)?priority.indexOf(p.structure):priority.length+Number(!!p.approximate);
  const seen=new Set(),result=[];
  for(const p of [...points].sort((a,b)=>rank(a)-rank(b))){
    if(seen.has(p.structure))continue;
    seen.add(p.structure);
    result.push(p);
    if(result.length===7)break;
  }
  return result;
}

export function related(layer,selected,visible){
  // Offer a second hit target instead of displacing markers away from their anatomy.
  const nearby=visible.filter(q=>q.structure!==selected.structure&&
    Math.hypot(q.sx-selected.sx,q.sy-selected.sy)<9);
  if(!nearby.length)return;
  const list=document.createElement('div');
  list.className='tbRelated';
  list.textContent='Рядом на срезе';
  for(const q of nearby){
    const button=document.createElement('button');
    button.type='button';
    button.textContent=q.fullName||q.name;
    button.onclick=()=>{
      layer.selected=q.structure;
      layer.drawOverlay();
      layer.popup.scrollTop=0;
    };
    list.append(button);
  }
  layer.popupText.append(list);
}
