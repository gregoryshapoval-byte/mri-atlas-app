function revealSection() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target || !target.closest('main')) return;
  for (let node = target; node && node.tagName !== 'MAIN'; node = node.parentElement) {
    if (node.tagName === 'DETAILS') node.open = true;
    if (node.getAttribute('role') === 'tabpanel' && node.hidden) {
      document.getElementById(node.getAttribute('aria-labelledby'))?.click();
    }
  }
  requestAnimationFrame(() => target.scrollIntoView({block: 'start'}));
}

window.addEventListener('hashchange', revealSection);
revealSection();
