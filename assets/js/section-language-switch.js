(() => {
  const container = document.querySelector('[data-language-sections]');
  const switchLink = document.querySelector('#site-nav .language-switch a');
  if (!container || !switchLink) return;

  const sections = Array.from(container.querySelectorAll('section[id]'));
  const masthead = document.querySelector('.masthead');
  const destination = new URL(switchLink.href);
  let pendingFrame = 0;

  function updateLink() {
    const guide = Math.max(window.innerHeight * 0.35, (masthead?.offsetHeight || 0) + 16);
    const visibleSection = sections.find((section) => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= guide && bounds.bottom > guide;
    });

    destination.hash = visibleSection ? visibleSection.id : '';
    switchLink.href = destination.href;
  }

  function scheduleUpdate() {
    if (pendingFrame) return;
    pendingFrame = requestAnimationFrame(() => {
      pendingFrame = 0;
      updateLink();
    });
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  switchLink.addEventListener('click', updateLink);
  scheduleUpdate();
})();
