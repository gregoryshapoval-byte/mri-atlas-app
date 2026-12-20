import {cases,sources} from './cruciate323-data.js';
import {mountGallery} from './knee-gallery421.js';
export {selectCases} from './knee-gallery421.js';
const target=new URLSearchParams(location.search).get('case323');
mountGallery(323,'cruciate',cases,sources,target);
document.documentElement.dataset.cruciate323='ready';
