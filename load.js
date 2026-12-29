// Reveal the first screen automatically, including on slow connections.
(() => {
  const cover = document.querySelector('.pre');
  if (!cover || location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cover?.remove();
    return;
  }

  const root = document.documentElement;
  root.classList.add('loading');
  const fallback = setTimeout(finish, 4500);

  function finish() {
    clearTimeout(fallback);
    root.classList.remove('loading', 'revealing', 'opening');
    cover.remove();
  }

  function reveal() {
    if (cover.isConnected) root.classList.add('revealing');
  }

  function waitForPage() {
    if (document.readyState === 'complete') {
      reveal();
      return;
    }
    const deadline = setTimeout(reveal, 1600);
    addEventListener('load', () => {
      clearTimeout(deadline);
      reveal();
    }, { once: true });
  }

  cover.addEventListener('animationend', event => {
    if (event.animationName === 'intro-vanish') root.classList.add('opening');
    if (event.animationName === 'intro-border') finish();
  });
  document.addEventListener('DOMContentLoaded', waitForPage, { once: true });
})();
