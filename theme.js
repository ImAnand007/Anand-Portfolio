// Applies the saved colours before the page is drawn, so there is no flash.
(() => {
  const root = document.documentElement;
  const options = ['petal', 'lotus', 'tide', 'ember', 'pine', 'plum'];
  function apply() {
    let saved;
    try { saved = localStorage.getItem('tone'); } catch { /* Use Graphite. */ }
    const tone = options.includes(saved) ? saved : 'petal';
    if (root.dataset.tone === tone) return;
    root.dataset.tone = tone;
    window.dispatchEvent(new Event('portfolio-tone-change'));
  }
  apply();
  if (document.currentScript.hasAttribute('data-follow-tone')) {
    window.addEventListener('pageshow', apply);
    window.addEventListener('storage', event => {
      if (event.key === 'tone' || event.key === null) apply();
    });
  }
})();
