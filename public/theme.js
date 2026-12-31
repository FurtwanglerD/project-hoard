// Loaded in <head> before first paint so the page never flashes the wrong theme.
// Kept as a file (not inline) so the Content-Security-Policy can stay strict.
(function () {
  var stored = null;
  try {
    stored = localStorage.getItem('hoard-theme');
  } catch (e) {
    /* storage can be blocked; fall back to the system setting */
  }
  if (stored === 'light' || stored === 'dark') {
    document.documentElement.setAttribute('data-theme', stored);
  }
})();
