import {cases,sources} from './sif325-data.js';
import {mountGallery} from './knee-gallery421.js';
export {selectCases} from './knee-gallery421.js';
const target=new URLSearchParams(location.search).get('case325')||new URLSearchParams(location.search).get('case271');
mountGallery(325,'subchondral',cases,sources,target);
document.documentElement.dataset.sif325='ready';
