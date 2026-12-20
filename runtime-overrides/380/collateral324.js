import {cases,sources} from './collateral324-data.js';
import {mountGallery} from './knee-gallery421.js';
export {selectCases} from './knee-gallery421.js';
const target=new URLSearchParams(location.search).get('case324');
mountGallery(324,'collateral',cases,sources,target);
document.documentElement.dataset.collateral324='ready';
