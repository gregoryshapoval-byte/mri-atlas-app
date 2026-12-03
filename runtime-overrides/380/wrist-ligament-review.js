// Source-frame numbers and pixel coordinates refer to the untransformed PD series.
// These points mark capsular or attachment topography. The JPEG series does not
// support consistent delineation of the individual fibres at these locations.
const axial = '667-contraste_dpfs';
const coronal = '668-contraste_dpfs';
const sagittal = '669-contraste_dpfs';

const pisotriquetral = 39001;
const deepCarpometacarpal = 39002;
const intermetacarpal = 39003;
const carpometacarpal = 15605;

const structures = [
  [390101, pisotriquetral, 'Лучевая гороховидно-трёхгранная связка', 'Лучевой край гороховидно-трёхгранного сустава', axial, [[12, 439, 321], [13, 438, 329]]],
  [390102, pisotriquetral, 'Локтевая гороховидно-трёхгранная связка', 'Локтевой край гороховидно-трёхгранного сустава', axial, [[12, 509, 338], [13, 512, 333]]],
  [156231, carpometacarpal, 'Тыльные запястно-пястные связки II луча', 'Тыльный край сочленения трапециевидной кости с основанием II пястной', sagittal, [[63, 419, 402], [64, 416, 402]]],
  [156235, carpometacarpal, 'Ладонные запястно-пястные связки II луча', 'Ладонный край сочленения трапециевидной кости с основанием II пястной', sagittal, [[63, 323, 397], [64, 323, 395]]],
  [156232, carpometacarpal, 'Тыльные запястно-пястные связки III луча', 'Тыльный край сочленения головчатой кости с основанием III пястной', sagittal, [[57, 431, 406], [58, 432, 394]]],
  [156236, carpometacarpal, 'Ладонные запястно-пястные связки III луча', 'Ладонный край сочленения головчатой кости с основанием III пястной', sagittal, [[57, 332, 398], [58, 326, 398]]],
  [156233, carpometacarpal, 'Тыльные запястно-пястные связки IV луча', 'Тыльный край сочленения крючковидной кости с основанием IV пястной', sagittal, [[53, 422, 403], [54, 427, 404]]],
  [156237, carpometacarpal, 'Ладонные запястно-пястные связки IV луча', 'Ладонный край сочленения крючковидной кости с основанием IV пястной', sagittal, [[53, 342, 399], [54, 343, 399]]],
  [156234, carpometacarpal, 'Тыльные запястно-пястные связки V луча', 'Тыльный край сочленения крючковидной кости с основанием V пястной', sagittal, [[48, 403, 415], [50, 412, 413]]],
  [156238, carpometacarpal, 'Ладонные запястно-пястные связки V луча', 'Ладонный край сочленения крючковидной кости с основанием V пястной', sagittal, [[48, 334, 372], [49, 329, 379], [50, 329, 379]]],
  [390111, deepCarpometacarpal, 'Лучевая коллатеральная связка II–V запястно-пястных суставов', 'Лучевой край общего запястно-пястного комплекса у основания II пястной', coronal, [[35, 231, 425], [36, 233, 418]]],
  [390112, deepCarpometacarpal, 'Локтевая коллатеральная связка II–V запястно-пястных суставов', 'Локтевой край общего запястно-пястного комплекса у основания V пястной', coronal, [[35, 506, 388], [36, 506, 389]]],
  [390113, deepCarpometacarpal, 'Головчато-пястная связка III луча', 'Глубокая область между головчатой костью и основанием III пястной', coronal, [[36, 365, 414], [37, 365, 421]]],
  [390121, intermetacarpal, 'Ладонная межпястная связка II–III', 'Ладонный край промежутка между основаниями II и III пястных', axial, [[19, 297, 329], [20, 294, 338]]],
  [390122, intermetacarpal, 'Межкостная межпястная связка II–III', 'Глубокая часть промежутка между основаниями II и III пястных', axial, [[19, 295, 377], [20, 300, 385]]],
  [390123, intermetacarpal, 'Тыльная межпястная связка II–III', 'Тыльный край промежутка между основаниями II и III пястных', axial, [[19, 299, 432], [20, 293, 433]]],
  [390124, intermetacarpal, 'Ладонная межпястная связка III–IV', 'Ладонный край промежутка между основаниями III и IV пястных', axial, [[19, 391, 342], [20, 384, 348]]],
  [390125, intermetacarpal, 'Межкостная межпястная связка III–IV', 'Глубокая часть промежутка между основаниями III и IV пястных', axial, [[19, 378, 394], [20, 387, 395]]],
  [390126, intermetacarpal, 'Тыльная межпястная связка III–IV', 'Тыльный край промежутка между основаниями III и IV пястных', axial, [[19, 394, 435], [20, 394, 428]]],
  [390127, intermetacarpal, 'Ладонная межпястная связка IV–V', 'Ладонный край промежутка между основаниями IV и V пястных', axial, [[19, 450, 337], [20, 454, 331]]],
  [390128, intermetacarpal, 'Межкостная межпястная связка IV–V', 'Глубокая часть промежутка между основаниями IV и V пястных', axial, [[19, 460, 367], [20, 467, 367]]],
  [390129, intermetacarpal, 'Тыльная межпястная связка IV–V', 'Тыльный край промежутка между основаниями IV и V пястных', axial, [[19, 487, 398], [20, 486, 387]]]
];

const groupNames = {
  [pisotriquetral]: 'Гороховидно-трёхгранные связки',
  [deepCarpometacarpal]: 'Запястно-пястные II–V · краевые и глубокая',
  [intermetacarpal]: 'Межпястные связки между основаниями II–V'
};

export function addWristLigamentReview(data) {
  const groups = data.filters['wrist-mri-3d'];
  for (const [id, name] of Object.entries(groupNames)) {
    groups.push({id:Number(id), name, parent:91270, default:true, icon:'wrist-mri-source/group-1259.png'});
  }

  for (const [structure, filter, name, location, seriesId, positions] of structures) {
    const reason = location+'. ≈ — ориентир по костным границам и капсуле. Отдельные волокна здесь уверенно не выделяются.';
    const previous = data.catalog.find(item=>item.structures.length===1 && item.structures[0]===structure);
    if (previous) {
      previous.name = name;
      previous.reason = reason;
      previous.preferredSeries = seriesId;
    } else {
      data.catalog.push({id:'wrist-ligament-'+structure, name, filter, structures:[structure], reason, preferredSeries:seriesId});
    }
    data.structureNotes[structure] = reason;
    const series = data.seriesIndex.find(row=>row.id===seriesId);
    for (const [sourceFrame, x, y] of positions) {
      const frame = series.frames.find(row=>row.sourceFrame===sourceFrame);
      const slice = data.seriesSlices[seriesId][frame.annotation] ??= {};
      slice.points ??= [];
      slice.points.push({
        id: structure*100+sourceFrame, structure, filter, x, y, name:'≈ '+name,
        category:'ligaments', approximate:true, localization:'expected-topography',
        observedFibres:false, provenance:'wrist-ligament-review'
      });
    }
  }
}
