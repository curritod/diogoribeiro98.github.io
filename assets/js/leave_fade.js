// Welcome page: when following a link to another page of the site, fade the
// live scene out first (the stars keep moving), then navigate. The next page
// then fades in through the view transition in _base.scss.
(() => {
  const FADE_MS = 400; // keep in sync with html.leaving in _home.scss
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const root = document.documentElement;

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 ||
        e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ||
        (a.target && a.target !== '_self') || a.hasAttribute('download') ||
        a.origin !== location.origin ||        // external, mailto:, javascript:
        a.pathname === location.pathname ||    // link to this same page
        a.closest('#dropdownMenu')) {          // phone menu covers the scene anyway
      return;
    }
    e.preventDefault();
    if (root.classList.contains('leaving')) return; // already on its way out
    root.classList.add('leaving');

    // Start downloading the next page now, so it is ready when the fade ends
    const prefetch = document.createElement('link');
    prefetch.rel = 'prefetch';
    prefetch.href = a.href;
    document.head.appendChild(prefetch);

    setTimeout(() => { location.href = a.href; }, FADE_MS);
  });

  // The back button can restore this page exactly as it was left (faded out)
  addEventListener('pageshow', (e) => {
    if (e.persisted) root.classList.remove('leaving');
  });
})();
