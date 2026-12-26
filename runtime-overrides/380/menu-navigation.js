const key = () => 'atlas-scroll-v2:' + location.pathname + location.search + location.hash;
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

function save() {
  try { sessionStorage.setItem(key(), String(window.scrollY)); } catch {}
}

function restore(event) {
  // A direct target takes priority over an earlier visit to the same module.
  if (location.hash && !event.persisted) return;
  const pageKey = key();
  let y = 0;
  try { y = Number(sessionStorage.getItem(pageKey) || 0); } catch {}
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (pageKey === key()) window.scrollTo(0, y);
  }));
}

window.addEventListener('pagehide', save);
window.addEventListener('pageshow', restore);
document.addEventListener('click', event => {
  if (event.target.closest('a[href]')) save();
});
window.addEventListener('scroll', save, {passive:true});

window.addEventListener('atlas-region-ready',restore,{once:true});
