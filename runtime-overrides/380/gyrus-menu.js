const lobeBySourceGroup = new Map([
  [979, 4202], [980, 4203], [981, 4204], [983, 4205], [982, 4206], [984, 4207],
]);

export function addGyrusMenu(viewer, box, parent, filters) {
  if (!viewer.data.maskParts?.[4500]) return;
  const lobe = lobeBySourceGroup.get(parent) ?? parent;
  const gyri = filters.filter(filter => filter.parent === lobe && filter.gyrus);
  if (!gyri.length) return;

  const button = (label, action) => {
    const item = document.createElement('button');
    item.className = 'groupOpen';
    item.textContent = label;
    item.onclick = action;
    return item;
  };

  const selectLobeDetail = (keepOverview = false) => {
    const active=viewer.active();
    if(active.delete(976))for(const part of viewer.data.maskParts[976]??[]){
      if(!part.suppressed)active.add(part.filter);
    }
    if (keepOverview) active.add(lobe);
    else active.delete(lobe);
  };

  const show = (selection, jump) => {
    const active = viewer.active();
    selectLobeDetail(lobe === 4204 && selection === gyri);
    for (const gyrus of gyri) active.delete(gyrus.id);
    for (const gyrus of selection) {
      active.add(gyrus.id);
      viewer.hiddenStructures.delete(800000 + gyrus.id);
    }
    viewer.selected = null;
    viewer.on = viewer.masks = true;
    viewer.syncSwitches();
    if (jump) {
      const candidates = selection[0].referenceSlices[viewer.v.series.id] || [];
      if (candidates.length && !viewer.slice(viewer.v.series.frames[viewer.v.index])?.points?.some(
        point => point.filter === selection[0].id,
      )) viewer.v.move(candidates[0]);
    }
    viewer.render();
    viewer.controls.close();
  };

  const title = document.createElement('h3');
  title.textContent = 'Извилины и области коры';
  box.append(title);
  const hint = document.createElement('p');
  hint.textContent = 'Выберите извилину и листайте МР-срезы. Цветные границы ориентировочные, по атласу AAL.';
  box.append(hint, button('Показать все цветные области доли', () => show(gyri, false)));
  for (const gyrus of gyri) {
    const row = document.createElement('div');
    row.className = 'compactGroup';
    const open = button('', () => show([gyrus], true));
    const swatch = document.createElement('span');
    swatch.setAttribute('aria-hidden', 'true');
    swatch.style.cssText = 'width:1rem;height:1rem;border-radius:50%;flex:0 0 1rem;margin-inline-end:.5rem';
    swatch.style.backgroundColor = gyrus.color;
    open.append(swatch, document.createTextNode(gyrus.name));
    const control = document.createElement('input');
    control.type = 'checkbox';
    control.setAttribute('role', 'switch');
    control.setAttribute('aria-label', gyrus.name);
    control.checked = viewer.active().has(gyrus.id);
    control.onchange = () => {
      if (control.checked) {
        selectLobeDetail();
        viewer.active().add(gyrus.id);
        viewer.hiddenStructures.delete(800000 + gyrus.id);
        viewer.on = viewer.masks = true;
        viewer.syncSwitches();
      } else {
        viewer.active().delete(gyrus.id);
      }
      viewer.selected = null;
      viewer.render();
    };
    row.append(open, control);
    box.append(row);
  }
}
