// Start this small entry point in parallel with the shared menu dependencies.
const requested=new URLSearchParams(location.search).get('area');
export const area=requested==='brachial-plexus'?'shoulder':requested;
export const profileReady=loadRegionProfile(area);

// Fixed local imports only. The same profile serves the grid, search and return links.
async function loadRegionProfile(area){
 switch(area){
  case 'brain':{
   const {brainHome,brainHits}=await import('./brain-quick.js');
   return {home:host=>brainHome(host),lookup:brainHits,placeholder:'Киари, ограничение диффузии, НТГ…'};
  }
  case 'breast':{
   const {breastHome,breastHits}=await import('./breast-quick.js');
   return {home:host=>breastHome(host),lookup:breastHits,placeholder:'Диагноз, признак, NME…'};
  }
  case 'foot':{
   const {ankleMenu,ankleHits}=await import('./ankle-menu.js');
   return {home:ankleMenu,lookup:ankleHits,placeholder:'Диагноз или признак…'};
  }
  case 'knee':{
   const {kneeHome,kneeHits}=await import('./knee-quick.js');
   return {home:host=>kneeHome(host),lookup:kneeHits,placeholder:'Корень, ПКС, отёк, SIFK…'};
  }
  case 'orbits':{
   const [q,m]=await Promise.all([import('./orbit-quick.js'),import('./orbits-region-menu.js')]);
   return {home:host=>q.orbitHome(host),lookup:q.orbitHits,placeholder:'Неврит, ретробульбарное образование…',
    groups:m.orbitsGroups,icons:m.orbitsIcons,sectionIcons:m.orbitsSectionIcons};
  }
  case 'shoulder':{
   const [q,m]=await Promise.all([import('./shoulder-quick.js'),import('./shoulder-menu.js')]);
   return {home:host=>q.shoulderHome(host),lookup:q.shoulderHits,placeholder:'Bankart, киста, отёк подостной…',
    groups:m.shoulderGroups,icons:m.shoulderIcons,sectionIcons:m.shoulderSectionIcons};
  }
  case 'wrist':{
   const [q,m]=await Promise.all([import('./wrist-quick.js'),import('./wrist-menu.js')]);
   return {home:host=>q.wristHome(host),lookup:q.wristHits,placeholder:'TFCC, локтевая боль, фовеа…',
    groups:m.wristGroups,icons:m.wristIcons,sectionIcons:m.wristSectionIcons};
  }
  case 'male-pelvis':
  case 'female-pelvis':{
   const female=area==='female-pelvis';
   const [q,m]=await Promise.all([import('./pelvis-quick.js'),
    female?import('./female-pelvis-navigation.js'):import('./male-pelvis-navigation.js')]);
   return {home:host=>q.pelvicHome(host,female),lookup:q.pelvicHits,
    placeholder:female?'Узел миометрия, высокий T1, параметрий…':'PI-RADS, ложе, свищ, VI-RADS…',
    origin:female?m.withFemalePelvisOrigin:m.withMalePelvisOrigin,
    groups:female?m.femalePelvisGroups:m.malePelvisGroups,icons:female?m.femalePelvisIcons:m.malePelvisIcons,
    sectionIcons:female?m.femalePelvisSectionIcons:m.malePelvisSectionIcons};
  }
  case 'bones':{
   const [menu,tasks]=await Promise.all([import('./bones-menu.js'),import('./bones-work.js')]);
   return {boneMenu:menu.boneMenu,icons:menu.boneIcons,work:tasks.work};
  }
  case 'elbow':{
   const {elbowFindings,elbowHits}=await import('./elbow-quick.js');
   return {findings:elbowFindings,lookup:elbowHits};
  }
  case 'hip':{
   const {hipFindings,hipHits}=await import('./hip-quick.js');
   return {findings:hipFindings,lookup:hipHits};
  }
  default:return {};
 }
}
