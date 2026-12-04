import {appendPelvicDiagram} from './pelvic-case-diagrams.js';
import {layouts as added} from './rectal-post-layouts338.js';
import {layouts as previous} from './case-panel-layouts.js';

function reviewedFigure(entry, panel, layout, caption = true) {
  function frame() {
    const crop = document.createElement('span');
    const [x,y,width,height] = panel.box;
    crop.className = 'reviewFrame338';
    crop.style.aspectRatio = width + '/' + height;
    const image = document.createElement('img');
    image.src = entry.file;
    image.alt = panel.label;
    image.loading = 'lazy';
    Object.assign(image.style, {
      position: 'absolute', width: layout.width/width*100+'%', height: layout.height/height*100+'%',
      left: -x/width*100+'%', top: -y/height*100+'%', maxWidth:'none', maxHeight:'none', objectFit:'fill',
    });
    crop.append(image);
    return crop;
  }

  const figure = document.createElement('figure');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'imageButton';
  button.setAttribute('aria-label','Увеличить: '+panel.label);
  button.append(frame());
  button.onclick = () => {
    const host = document.getElementById('zoomImage');
    const enlarged = frame();
    enlarged.querySelector('img').loading = 'eager';
    host.replaceChildren(enlarged);
    host.style.width = '100%';
    document.getElementById('scale').value = '1';
    document.getElementById('zoomTitle').textContent = entry.title+' · '+panel.label;
    document.getElementById('zoom').showModal();
  };
  figure.append(button);
  if (caption) {
    const label = document.createElement('figcaption');
    label.textContent = panel.label;
    figure.append(label);
  }
  return figure;
}

function reviewedLayout(entry) {
  return added[entry.file] ?? previous[entry.file];
}

export function mountReviewed(entry, old) {
  const layout = reviewedLayout(entry);
  if (!layout) throw Error('Missing reviewed layout '+entry.file);
  const gallery = document.createElement('div');
  gallery.className = 'reviewedPanels338';
  for (const panel of layout.panels) gallery.append(reviewedFigure(entry,panel,layout));
  gallery.querySelector('img').loading = 'eager';

  const original = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = 'Исходная композиция целиком';
  const fullPanel = {box:[0,0,layout.width,layout.height],label:'Исходная композиция'};
  original.append(summary,reviewedFigure(entry,fullPanel,layout,false));
  gallery.append(original,old.querySelector('figcaption').cloneNode(true));
  old.replaceWith(gallery);

  const scheme = document.createElement('div');
  const hasScheme = appendPelvicDiagram(scheme,'rectal',entry.id);
  if (hasScheme) gallery.after(scheme);
  return {gallery, scheme:hasScheme?scheme:null};
}

export function comparisonPanel(entry, index) {
  const layout = reviewedLayout(entry);
  return reviewedFigure(entry,layout.panels[index],layout);
}
