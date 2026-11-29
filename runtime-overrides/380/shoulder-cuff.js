const buttons = [...document.querySelectorAll('[data-cuff-focus]')];
const panels = [...document.querySelectorAll('[data-cuff-panel]')];

function show(id) {
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.cuffFocus === id));
  for (const panel of panels) panel.hidden = panel.dataset.cuffPanel !== id;
}

function revealAnchor() {
  const anchor = document.getElementById(location.hash.slice(1));
  const panel = anchor?.closest('[data-cuff-panel]');
  if (!panel) return;
  show(panel.dataset.cuffPanel);
  requestAnimationFrame(() => anchor.scrollIntoView({ block: 'start' }));
}
for (const button of buttons) button.onclick = () => show(button.dataset.cuffFocus);
window.addEventListener('hashchange', revealAnchor);
revealAnchor();

const gallery = document.querySelector('#cuff279');
const summary = document.querySelector('.essence260');
if (summary) gallery.after(summary);
