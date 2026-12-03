import {sections, galleries, comparisons, patterns} from './liver-menu-data.js';
import {initOrganMenu} from './organ-menu.js';

const sources = [
  ['Moosavi et al. · ФНГ и аденома, рис. 2–3', 'https://doi.org/10.1186/s13244-020-00894-3'],
  ['Vernuccio et al. · стеатоз, цирроз, ГЦР и холангиокарцинома, рис. 5, 11, 12, 15', 'https://doi.org/10.1186/s13244-020-00928-w'],
  ['Nunes et al. · гемангиома и гиалинизация, рис. 1–3', 'https://doi.org/10.1590/S1679-45082018AI4256'],
  ['Granata et al. · очаговые образования печени', 'https://doi.org/10.3389/fonc.2025.1630424'],
  ['Bonatti et al. · имитаторы гемангиомы', 'https://doi.org/10.1186/s13244-024-01745-1'],
  ['Chenin et al. · кистозные образования', 'https://doi.org/10.1186/s13244-022-01242-3']
];
const references = [
  ['ACR · CT/MRI LI-RADS v2018', 'https://edge.sitecorecloud.io/americancoldf5f-acrorgf92a-productioncb02-3650/media/ACR/Files/RADS/LI-RADS/LI-RADS-CT-MRI-2018-Core.pdf'],
  ['ACG · Focal Liver Lesions, 2024', 'https://doi.org/10.14309/ajg.0000000000002857'],
  ['ESGAR/SAR · измерение железа, 2023', 'https://doi.org/10.1148/radiol.221856']
];

initOrganMenu({prefix: 'liver', sections, galleries, comparisons, patterns, sources, references});
document.querySelector('#liver-sections a[href="#navigator"]').href = 'liver-lesions.html#diagnosticNavigator252';
