// Original training sketches, intentionally not registered contours or clinical images.
export function specificScheme(c){
 const wallCases={'early-t1':129,'intramural-t2':112,'t3b-depth':91,'t3d-mrf':45};
 const sideCases=['low-ias','low-eas','mucin-fatplane'];
 if(!Object.hasOwn(wallCases,c.id)&&!sideCases.includes(c.id)&&c.id!=='t4b-vesicles')return null;
 const label=c.title;
 let svg;
 if(Object.hasOwn(wallCases,c.id)){
  const reach=wallCases[c.id];
  svg='<svg viewBox="0 0 340 210" role="img" aria-label="Схема глубины инвазии"><ellipse cx="170" cy="100" rx="125" ry="78" fill="#253b46" stroke="#68cec0" stroke-width="2"/><ellipse cx="170" cy="100" rx="59" ry="52" fill="#a58e79" stroke="#e9c289" stroke-width="3"/><ellipse cx="170" cy="100" rx="47" ry="40" fill="#354a54" stroke="#95adb5" stroke-width="5"/><path d="M144 77Q125 99 144 123L'+reach+' 126Q'+reach+' 100 '+reach+' 77Z" fill="#dd7a85" stroke="#ffc6ba" stroke-width="1.5"/><text x="213" y="25">MRF</text><text x="228" y="66">Мышечный слой</text><path d="M226 72l-12 12" stroke="#d6e2ef"/><text x="233" y="178">Мезоректум</text><text x="170" y="200" text-anchor="middle">Радиальная глубина условна</text></svg>';
 }else if(sideCases.includes(c.id)){
  const marks=c.id==='low-ias'?'<path d="M126 100v39" stroke="#e97e8d" stroke-width="11"/>':c.id==='low-eas'?'<path d="M124 91l-29 37-18 18" stroke="#e97e8d" stroke-width="19" stroke-linecap="round"/>':'<ellipse cx="126" cy="91" rx="17" ry="20" fill="#e97e8d"/><path d="M101 76l-8 34" stroke="#f5d491" stroke-width="4"/>';
  svg='<svg viewBox="0 0 340 210" role="img" aria-label="Условная корональная схема анального канала"><path d="M130 20v145M210 20v145" stroke="#b7a28a" stroke-width="12"/><path d="M106 72v100M234 72v100" stroke="#8aa9ba" stroke-width="14"/><path d="M102 86L50 120M238 86l52 34" stroke="#8aa9ba" stroke-width="13"/><path d="M145 20v154M195 20v154" stroke="#dcb779" stroke-width="8"/>'+marks+'<text x="8" y="40">Леватор</text><text x="8" y="143">НС</text><text x="248" y="151">ВС</text><text x="170" y="200" text-anchor="middle">Условная COR · ВС / НС</text></svg>';
 }else{
  svg='<svg viewBox="0 0 340 210" role="img" aria-label="Условная схема инвазии семенных пузырьков"><ellipse cx="170" cy="138" rx="90" ry="60" fill="#253b46" stroke="#68cec0"/><ellipse cx="170" cy="140" rx="43" ry="33" fill="#223443" stroke="#c8a97f" stroke-width="8"/><ellipse cx="140" cy="48" rx="26" ry="14" fill="#8fb2bf"/><ellipse cx="200" cy="48" rx="26" ry="14" fill="#8fb2bf"/><path d="M143 104Q127 93 128 48L148 39 160 107Z" fill="#df818b"/><text x="170" y="22" text-anchor="middle">Семенные пузырьки</text><text x="170" y="145" text-anchor="middle">ПК</text><text x="170" y="203" text-anchor="middle">Условная топография, не маска</text></svg>';
 }
 const box=document.createElement('figure');box.className='rectal6-specific';box.innerHTML=svg;
 const caption=document.createElement('figcaption');caption.textContent='Учебная схема · '+label+'. ВС — внутренний, НС — наружный сфинктер; ПК — прямая кишка.';box.append(caption);return box;
}
