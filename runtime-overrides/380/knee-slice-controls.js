import {paintPoint} from './atlas-point-colors.js';
import {SliceGestures} from './brain-gestures.js';
import {meniscalLandmarks} from './knee-meniscal-anatomy.js';

// Same slice gesture controller as the full perianal viewer.
export function attachSliceGestures(stage, slider, render) {
  const canvas = document.createElement('div');
  canvas.className = 'knee-slice-canvas';
  canvas.append(...stage.childNodes);
  stage.append(canvas);
  stage.tabIndex = 0;
  stage.setAttribute('aria-label', 'МР-срез. Ведите пальцем вверх или вниз, либо используйте стрелки и колесо. Двойное касание меняет масштаб.');
  stage.querySelector('img').draggable = false;
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const viewer = {
    stage, zoom: 1, x: 0, y: 0,
    get index() { return Number(slider.value); },
    move(n) {
      const next = clamp(n, Number(slider.min), Number(slider.max));
      if (next === this.index) return;
      slider.value = String(next);
      render();
    },
    transform() {
      const mx = stage.clientWidth * (this.zoom - 1) / 2;
      const my = stage.clientHeight * (this.zoom - 1) / 2;
      this.x = clamp(this.x, -mx, mx);
      this.y = clamp(this.y, -my, my);
      canvas.style.transform = `translate(${this.x}px,${this.y}px) scale(${this.zoom})`;
    },
    reset() { this.zoom = 1; this.x = this.y = 0; this.transform(); },
    toggleZoom() {
      if (this.zoom > 1.1) this.reset();
      else { this.zoom = 1.65; this.transform(); }
    },
  };
  const gestures = new SliceGestures(viewer);
  gestures.bind(stage);
  stage.onwheel = event => {
    if (!event.deltaY) return;
    event.preventDefault();
    if (event.ctrlKey) {
      viewer.zoom = clamp(viewer.zoom * (event.deltaY < 0 ? 1.1 : 1 / 1.1), 1, 5);
      viewer.transform();
    } else viewer.move(viewer.index + Math.sign(event.deltaY));
  };
  stage.onkeydown = event => {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    viewer.move(viewer.index + (['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : -1));
  };
  return viewer;
}

export function meniscalPoints(frame, seriesCode, ids) {
  return meniscalLandmarks.flatMap(item => {
    if (!ids.includes(item.id)) return [];
    return (item.expected ?? []).filter(([code, number]) => code === seriesCode && number === frame)
      .map(([, , x, y]) => ({structure: item.id, x, y, approximate: true}));
  });
}

// Keep the legend and numeric IDs fixed across slices; do not reflow the page.
export function renderSliceLegend(layer, key, points, labels, crop, dotClass, approximateClass) {
  const [left, top, width, height = width] = crop;
  const entries = Object.entries(labels);
  layer.replaceChildren();
  key.replaceChildren();
  for (const [index, [id, name]] of entries.entries()) {
    const point = points.find(p => p.structure === Number(id));
    const li = document.createElement('li');
    const visible = !!point;
    li.classList.toggle('knee-slice-inactive', !visible);
    const {color}=paintPoint({...point,name},[]);
    if(visible)li.style.color=color;
    const tentative = point?.approximate || meniscalLandmarks.some(item => item.id === Number(id) && item.expected);
    li.textContent = (tentative ? '≈ ' : '') + name;
    key.append(li);
    if (!visible) continue;
    const dot = document.createElement('span');
    dot.style.cssText='color:'+color+';background:#07141c;border:2px '+(tentative?'dashed':'solid')+' '+color+';border-radius:50%';
    dot.className = dotClass + (tentative ? ' ' + approximateClass : '');
    dot.textContent = String(index + 1);
    dot.title = li.textContent;
    dot.style.left = ((point.x - left) / width * 100) + '%';
    dot.style.top = ((point.y - top) / height * 100) + '%';
    layer.append(dot);
  }
}
