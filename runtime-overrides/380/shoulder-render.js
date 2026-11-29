// OrbitControls emits change during input and while damping moves the camera.
export function renderShoulderOnDemand(host, controls, draw) {
  let pending = 0;
  let inView = true;

  function invalidate() {
    if (pending || !inView || document.hidden) return;
    pending = requestAnimationFrame(() => {
      pending = 0;
      if (!inView || document.hidden) return;
      controls.update();
      draw();
      if (controls.autoRotate) invalidate();
    });
  }

  controls.addEventListener('change', invalidate);
  document.addEventListener('visibilitychange', invalidate);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView) invalidate();
  }).observe(host);
  return invalidate;
}
