// Split a composite source mask by its documented colour palette on demand.
export function visibleRasterMasks(masks, active, maskParts, hidden = new Set()) {
  const visible = [];
  for (const mask of masks) {
    if (mask.filter === 1011 && maskParts?.[1011]) {
      if (!active.has(1011)) continue;
      const parts = maskParts[1011];
      const selected = parts.filter(part => !hidden.has(part.filter)).map(part => part.filter);
      if (selected.length) visible.push({...mask, parts, selected, cacheKey: mask.src + ':' + selected.join(',')});
      continue;
    }
    if (active.has(mask.filter)) {
      const parts=maskParts?.[mask.filter];
      if(parts?.some(part=>part.displayColor))visible.push({...mask,parts,selected:parts.filter(part=>!part.suppressed).map(part=>part.filter),full:true});
      else visible.push(mask);
      continue;
    }
    const parts = maskParts?.[mask.filter];
    const selected = parts?.filter(part => !part.suppressed && (active.has(part.filter) || part.also?.some(id => active.has(id)))).map(part => part.filter);
    if (selected?.length) {
      visible.push({...mask, parts, selected, cacheKey: mask.src + ':' + selected.join(',')});
    }
  }
  return visible;
}

let subsetReadback;
export function drawMaskSubset(image, {parts, selected, full=false, strictPalette=false, asPixels=false}) {
  const canvas = asPixels ? subsetReadback ??= document.createElement('canvas') : document.createElement('canvas');
  if (canvas.width !== image.naturalWidth) canvas.width = image.naturalWidth;
  if (canvas.height !== image.naturalHeight) canvas.height = image.naturalHeight;
  const context = canvas.getContext('2d', {willReadFrequently: true});
  if (asPixels) context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0);
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
  const rgba = pixels.data;
  const chosen = new Set(selected);
  const palette = parts.flatMap(part => part.colors.map(([r,g,b]) => {
    const shared = part.sharedColors?.find(item =>
      item.rgb[0] === r && item.rgb[1] === g && item.rgb[2] === b && chosen.has(item.filter));
    const owner = chosen.has(part.filter) ? part : parts.find(item => item.filter === shared?.filter);
    return {r,g,b,visible:!!owner && !owner.suppressed && (full || !owner.nativeCompositeOnly),color:owner?.displayColor,filter:owner?.filter};
  }));
  const ids = asPixels ? new Uint16Array(canvas.width * canvas.height) : null;
  const lookup = new Map();
  for (let i = 0; i < rgba.length; i += 4) {
    if (!rgba[i + 3]) continue;
    const red = rgba[i], green = rgba[i + 1], blue = rgba[i + 2];
    const rgb = (red << 16) | (green << 8) | blue;
    let show = lookup.get(rgb);
    if (show === undefined) {
      show = {visible:full && !strictPalette};
      let nearest = 13 ** 2;
      for (const entry of palette) {
        const distance = (red-entry.r)**2 + (green-entry.g)**2 + (blue-entry.b)**2;
        if (distance >= nearest) continue;
        nearest = distance;
        show = entry;
      }
      lookup.set(rgb, show);
    }
    if (ids && show.visible) ids[i / 4] = show.filter || 0;
    if (!show.visible) rgba[i + 3] = 0;
    else if(show.color){
      [rgba[i],rgba[i+1],rgba[i+2]]=show.color;
      rgba[i+3]=Math.min(255,Math.round(rgba[i+3]*1.65));
    }
  }
  if (asPixels) return {data:rgba, fieldIds:ids};
  context.putImageData(pixels, 0, 0);
  return canvas;
}

export function setMaskFamily(active, enabledIds, maskParts) {
  for (const [source, parts] of Object.entries(maskParts || {})) {
    const sourceId = Number(source);
    if (enabledIds.includes(sourceId)) {
      for (const part of parts) if (!part.suppressed) active.delete(part.filter);
    } else if (parts.some(part => !part.suppressed && enabledIds.includes(part.filter))) {
      active.delete(sourceId);
    }
  }
}
