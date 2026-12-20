import {cases,sources} from './chondral326-data.js';
import {mountGallery} from './knee-gallery421.js';
export {selectCases} from './knee-gallery421.js';
const params=new URLSearchParams(location.search);const legacy=['normal','signal','shallow','deep','full','osteochondral','delamination','osteochondral'];const target=params.get('case326')||(params.has('pattern252')?legacy[Number(params.get('pattern252'))]:null);
mountGallery(326,'cartilage',cases,sources,target);
document.documentElement.dataset.chondral326='ready';
