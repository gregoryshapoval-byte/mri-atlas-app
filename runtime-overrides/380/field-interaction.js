import {skullSpaceGroupFor,skullDetailVisible} from './skull-base-spaces.js';
import {limbicCortex} from './gyrus-menu.js';

export const canCompareFields = series => ['ax', 'cor', 'sag'].includes(series.id);

// Map displayed coordinates to the axial template used for mask registration.
export function setFieldOrientation(series) {
 for (const [index, frame] of series.frames.entries()) {
  if (series.id === 'cor') frame.fieldLR = [.918378, .001784, .039949*index + 15.4395];
  if (series.id === 'sag') frame.fieldLR = [.029613, .01413, 3.15075*index + 226.202];
 }
}
function lateralOffset(frame,x,y) {
 const axis = frame.fieldLR;
 const lateral = axis ? axis[0]*x + axis[1]*y + axis[2] : x;
 return lateral - (frame.fieldMidline ?? frame.width/2);
}
const isRight = (frame,x,y) => lateralOffset(frame,x,y)<0;
const arterialSide = (frame,x,y) => {
 const offset=lateralOffset(frame,x,y);
 return offset < -2 ? 1 : offset >= 2 ? 2 : 0;
};
const arterialSideSuffix = ['', ' · справа', ' · слева'];
export function arterialPointName(point,frame) {
 return point.name+arterialSideSuffix[arterialSide(frame,point.x,point.y)];
}
const isArterialTerritory = id => id>=4336 && id<=4349;

const wholeByPart = new Map([
 [4481,4223], [4482,4223], [4483,4223],
 [4421,4208], [4422,4208], [4423,4208], [4431,4212], [4432,4212],
 [4210,4209], [4211,4209], [4212,4209], [4213,4209], [4214,4209],
 [4219,989], [4220,989], [4221,989], [4224,989], [4451,4450], [4452,4450], [4453,4450]
]);
const posteriorFossaFields = new Set([4215,4216,4217,4219,4220,4221,4224,4451,4452,4453]);
const geniculateParts = [4431, 4432];
const diencephalicParts = new Set([4210, 4211, 4212, 4213, 4214, 4431, 4432]);
function showDiencephalonOverview(active) {
 return active.has(976) || active.has(4209);
}

function showTemporalOverview(active) {
 return active.has(976) || active.has(4204);
}

function wholeField(part, active) {
 if (part === 4441 || part === 4442) return showTemporalOverview(active) ? 4204 : undefined;
 if (diencephalicParts.has(part)) {
  if (showDiencephalonOverview(active)) return 4209;
  return active.has(4212) && geniculateParts.includes(part) ? 4212 : undefined;
 }
 const whole = wholeByPart.get(part);
 // Turning on an individual lentiform component shows that component on both sides.
 if ([4208,4223].includes(whole) && active && !active.has(whole) && !active.has(976)) return undefined;
 if (whole === 989 && !active.has(989) && !active.has(976)) return undefined;
 if (whole === 4450 && !active.has(4450)) return undefined;
 return whole;
}
export function compareFieldSelection(active) {
 const selected = new Set(active);
 for (const [part, whole] of wholeByPart) if (active.has(whole)) selected.add(part);
 if (active.has(4209)) for (const part of geniculateParts) selected.add(part);
 return selected;
}

export function rasterFieldSelection(active, compare) {
 let selected=compare ? compareFieldSelection(active) : active;
 if(!compare && active.has(4209))selected=new Set([...active,...geniculateParts]);
 if(selected.has(976) && !selected.has(4455))selected=new Set([...selected,4455]);
 if(!selected.has(1004) && [...selected].some(isArterialTerritory))selected=new Set([...selected,1004]);
 return selected;
}

function useGyrusOverview(parent, active) {
 if (parent === limbicCortex) return false;
 if (parent === 4204) return showTemporalOverview(active);
 if (parent === 4205) return active.has(976) || active.has(4205);
 return true;
}

export function fieldPointVisible(point, frame, filters, active) {
 if(skullSpaceGroupFor(point.filter)&&!skullDetailVisible(point.filter,active,frame,point.x,point.y))return false;
 const field = filters.find(candidate => candidate.id === point.filter);
 const right = isRight(frame,point.x,point.y);
 if(right&&point.filter===4223&&[6834,6835,6836].includes(point.structure)&&(active.has(4223)||active.has(976)))return false;
 const mesialFilter = point.structure === 6760 ? 4441 : point.structure === 6784 ? 4442 : point.filter;
 const compareGyrus = field?.gyrus && useGyrusOverview(field.parent, active);
 return !right || !(compareGyrus || wholeField(mesialFilter, active));
}

export function fieldCoordinates(clientX, clientY, bounds, frame, view) {
 const scale = Math.min(bounds.width / 700, bounds.height / 760) * view.zoom;
 if (!scale) return null;
 const x = (clientX - bounds.left - bounds.width / 2 - view.x) / scale;
 const y = (clientY - bounds.top - bounds.height / 2 - view.y) / scale;
 const angle = view.rotation * Math.PI / 180;
 const cos = Math.cos(angle), sin = Math.sin(angle);
 const px = Math.floor(frame.width / 2 + (x * cos + y * sin) * view.flipX * frame.width / 400);
 const py = Math.floor(frame.height / 2 + (-x * sin + y * cos) * view.flipY * frame.width / 400);
 return px >= 0 && py >= 0 && px < frame.width && py < frame.height ? [px, py] : null;
}

function layerPriority(filter) {
 if ([4201, 4209, 976].includes(filter)) return 1;
 if (filter >= 4202 && filter <= 4207) return 2;
 return 3;
}

function decodeBoundaryRuns(encoded, pixelCount) {
 if(!encoded)return null;
 const runs=atob(encoded), excluded=new Uint8Array(pixelCount);
 let byte=0,end=0;
 const read=()=>{
  let value=0,shift=0,part;
  do{
   part=runs.charCodeAt(byte++);
   value|=(part&127)<<shift;
   shift+=7;
  }while(part&128);
  return value;
 };
 while(byte<runs.length){
  const start=end+read();
  const lengthAndFlags=read();
  end=start+(lengthAndFlags>>>2);
  excluded.fill(lengthAndFlags&3,start,end);
 }
 return excluded;
}

export function composeFields(layers, data, frame, compare, active, filters, points) {
 const canvas = document.createElement('canvas');
 canvas.width = frame.width;
 canvas.height = frame.height;
 const context = canvas.getContext('2d');
 const pixels = context.createImageData(canvas.width, canvas.height);
 const labels = new Uint16Array(canvas.width * canvas.height);
 const lobeClips = Object.create(null);
 for (const [id, frames] of Object.entries(data.lobeBoundaries ?? {})) {
  const lobe = Number(id);
  const correction = frames[frame.annotation];
  if (correction && (active.has(976) || active.has(lobe) ||
   filters.some(f => f.gyrus && f.parent===lobe && active.has(f.id)))) {
   lobeClips[lobe] = decodeBoundaryRuns(correction, labels.length);
  }
 }
 const hindbrainCorrection = data.hindbrainBoundaries?.[frame.annotation];
 const hindbrainSelected = hindbrainCorrection && (active.has(976) || active.has(989) ||
  active.has(4450) || [...active].some(id=>posteriorFossaFields.has(id)));
 const hindbrain = hindbrainSelected ? decodeBoundaryRuns(hindbrainCorrection, labels.length) : null;
 const whiteMatter = active.has(976) || active.has(4455)
  ? decodeBoundaryRuns(data.deepWhiteBoundaries?.[frame.annotation], labels.length) : null;
 const underlying = new Uint16Array(labels.length);
 const priority = new Uint8Array(labels.length);
 const metadata = [null], indices = new Map();
 const availableLayers=new Set();
 const names = new Map(filters.map(f => [f.id, f]));
 const pointNames = new Map(points.map(p => [p.structure, p.name]));
 const broadColors = new Map(data.maskParts[976].map(p => [p.filter, p.displayColor]));
 broadColors.set(989,[138,160,235]);
 broadColors.set(4450,[91,197,202]);
 const gyri = new Map(data.maskParts[4500].map(p => {
  const enabled = [p.filter,...(p.also??[])].filter(id=>active.has(id));
  return [p.filter, {
   first: enabled[0],
   byLobe: new Map([...enabled].reverse().map(id=>[names.get(id)?.parent,id]))
  }];
 }));

 const namedColors = data.namedCompositeColors ?? {};
 const metadataIndex = (id, mask, color, side) => {
  const structure = id === mask.filter ? (mask.structure ?? id)
   : mask.filter === 1011 || namedColors[mask.filter] ? id : 800000 + id;
  const name = data.fieldNames?.[structure] ?? pointNames.get(structure) ?? names.get(id)?.name;
  if (!name) return 0;
  const key=structure*3+side;
  if (!indices.has(key)) {
   indices.set(key, metadata.length);
   metadata.push({structure, name:name+arterialSideSuffix[side], color:'rgb('+color.join(',')+')'});
  }
  return indices.get(key);
 };

 // Reuse one readback surface for layers that have no decoded subset canvas.
 const readback = document.createElement('canvas');
 readback.width=canvas.width;
 readback.height=canvas.height;
 const readbackContext=readback.getContext('2d',{willReadFrequently:true});
 const ordered = [...layers.filter(l=>l.mask.filter!==4500), ...layers.filter(l=>l.mask.filter===4500)];
 const overviewDiencephalon = compare && showDiencephalonOverview(active);
 for (const {mask, image, opacity} of ordered) {
  let rgba = image.data;
  if (!rgba) {
   readbackContext.clearRect(0, 0, canvas.width, canvas.height);
   readbackContext.drawImage(image, 0, 0, canvas.width, canvas.height);
   rgba = readbackContext.getImageData(0, 0, canvas.width, canvas.height).data;
  }
  const arterial=mask.filter===1004 && data.arterialFields;
  const gyrus = mask.filter === 4500;
  const composite = mask.filter === 976 || gyrus;
  const broadMask = mask.filter === 976 && !mask.src.startsWith('mesial-fields/');
  const colors = new Map();
  for (const part of mask.parts ?? []) for (const color of part.displayColor ? [part.displayColor] : part.colors) {
   const shown = [part.filter, ...(part.also ?? [])].find(id => active.has(id) || mask.selected.includes(id));
   if (shown) colors.set((color[0] << 16) | (color[1] << 8) | color[2], shown);
  }
  const catalog = new Map();
  for (let i = 0; i < rgba.length; i += 4) {
   if (rgba[i + 3] < 12) continue;
   const pixel = i / 4;
   const key = (rgba[i] << 16) | (rgba[i + 1] << 8) | rgba[i + 2];
   let part = image.fieldIds?.[pixel] || colors.get(key) || mask.filter;
   if (namedColors[mask.filter]) {
    let resolved = colors.get(key);
    if (resolved === undefined) {
     let best = 9*9;
     resolved = mask.filter;
     for (const entry of namedColors[mask.filter]) {
      for(const [r,g,b] of entry.colors){
       const distance=(r-rgba[i])**2+(g-rgba[i+1])**2+(b-rgba[i+2])**2;
       if(distance<best){best=distance;resolved=entry.filter;}
      }
     }
     colors.set(key,resolved);
    }
    part=resolved;
   }
   if ((hindbrain?.[pixel]&1) && posteriorFossaFields.has(part)) continue;
   if (part===4455 && (whiteMatter?.[pixel]&2)) continue;
   if(mask.onlyStructures && !mask.onlyStructures.has(mask.structure??part))continue;
   if(arterial && !active.has(1004) && !active.has(part))continue;
   const sided = arterial && isArterialTerritory(part);
   const lateral = compare || sided
    ? lateralOffset(frame, pixel % frame.width, Math.floor(pixel / frame.width)) : 0;
   const side = sided ? (lateral < -2 ? 1 : lateral >= 2 ? 2 : 0) : 0;
   const right = compare && lateral < 0;
   if(skullSpaceGroupFor(part)&&!skullDetailVisible(part,active,frame,pixel%frame.width,Math.floor(pixel/frame.width)))continue;
   // The right-side overview uses the reviewed contour. Detailed masks remain on the left.
   const geniculate = geniculateParts.includes(part);
   if (right && overviewDiencephalon && diencephalicParts.has(part) && !geniculate) continue;
   if (gyrus) {
    const choices = gyri.get(part);
    part = choices ? choices.byLobe.get(underlying[pixel]) ?? choices.first : active.has(part) ? part : undefined;
    if (!part) continue;
    const parent=names.get(part)?.parent;
    if ((right && useGyrusOverview(parent, active)) || (lobeClips[parent]?.[pixel]&2)) continue;
   } else if (lobeClips[part]?.[pixel]&1) continue;
   const partAndSide = (part * 2 + Number(right))*3 + side;
   const caseKey = mask.parts ? partAndSide : partAndSide * 0x1000000 + key;
   let style = catalog.get(caseKey);
   if (!style) {
    const whole = wholeField(part, active);
    // Complete the overview with the registered geniculate contours, even on
    // slices where the general raster has no geniculate coverage.
    const geniculateOverview = geniculate && (right && overviewDiencephalon ||
     !compare && active.has(4209) && !active.has(4212) && !active.has(part));
    const id = geniculateOverview ? 4209 : right && whole ? whole : part;
    const color = (id !== part ? broadColors.get(id) : null) ??
     [rgba[i], rgba[i + 1], rgba[i + 2]];
    const rank = geniculateOverview || mask.lobeFallback ? 0 : mask.filter === 4454 && active.has(976) ? 1
     : composite ? layerPriority(part) + Number(wholeByPart.has(part) || [4441,4442].includes(part)) : 5;
    style = {index: metadataIndex(id, mask, color, side), color, rank, geniculateOverview};
    if(style.index){
     availableLayers.add(mask.filter);
     availableLayers.add(mask.structure??part);
    }
    // The key for direct masks includes the pixel's authored RGB shade.
    catalog.set(caseKey, style);
   }
   if (!style.index || style.rank < priority[pixel]) continue;
   priority[pixel] = style.rank;
   if (!gyrus) underlying[pixel] = part;
   labels[pixel] = style.index;
   pixels.data[i]=style.color[0];
   pixels.data[i+1]=style.color[1];
   pixels.data[i+2]=style.color[2];
   const broad = style.geniculateOverview || broadMask && rgba[i+3]>=70 && part !== 976;
   pixels.data[i + 3] = gyrus ? Math.round(Math.min(rgba[i+3],210) * (compare ? .6 : opacity)) : Math.round((broad ? 148 : Math.min(rgba[i + 3], mask.filter === 976 ? 169 : 255)) * opacity);
  }
 }
 if (hindbrain && (active.has(976) || active.has(4216)) && frame.src.startsWith('brain-images/cor-')) {
  const color = broadColors.get(4216);
  const pons = metadataIndex(4216, {filter:976}, color, 0);
  for (let pixel=0; pixel<labels.length; pixel++) {
   if (!(hindbrain[pixel]&2) || labels[pixel]) continue;
   labels[pixel]=pons;
   pixels.data.set(color,4*pixel);
   pixels.data[4*pixel+3]=126;
   availableLayers.add(4216);
  }
 }
 if (whiteMatter) {
  const color = broadColors.get(4455);
  const whiteIndex = metadataIndex(4455, {filter:4455}, color, 0);
  for (let pixel=0; pixel<labels.length; pixel++) {
   if (!(whiteMatter[pixel]&1) || labels[pixel]) continue;
   labels[pixel]=whiteIndex;
   pixels.data.set(color,4*pixel);
   pixels.data[4*pixel+3]=104;
   availableLayers.add(4455);
  }
 }
 context.putImageData(pixels, 0, 0);
 return {canvas, labels, metadata, frame, availableLayers};
}

export function addFieldComparison(layer, box) {
 if (!layer.data.interactiveFields || !canCompareFields(layer.v.series)) return;
 const row = document.createElement('label');
 const input = document.createElement('input');
 input.type = 'checkbox';
 input.checked = !!layer.fieldComparison;
 input.onchange = () => {
  layer.fieldComparison = input.checked;
  layer.fieldComparisonOverride = input.checked;
  layer.fieldSelection = null;
  layer.render();
 };
 row.append(input, document.createTextNode('Справа общая маска, слева подструктуры (стороны пациента)'));
 box.append(row);
}
