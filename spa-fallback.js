/**
 * Strict-CSP Static-Host SPA Fallback (no inline scripts).
 *
 * Redirects ONLY explicitly allowlisted reader routes (`/read/...`, `/book/...`,
 * `/study/...`, `/about`) back to `/` with the intended path saved in sessionStorage
 * so direct deep-links and browser refreshes work cleanly on GitHub Pages and other
 * static hosts. All non-reader, unknown, or legacy admin paths remain on 404.
 */
(function () {
  var pathname = window.location.pathname || '';
  var allowlist = /^\/(read|book|study|about)(\/|$)/;

  if (
    !allowlist.test(pathname) ||
    pathname.indexOf('..') !== -1 ||
    pathname.indexOf('\\') !== -1 ||
    /\.json$/i.test(pathname)
  ) {
    return;
  }

  var target = pathname + (window.location.search || '') + (window.location.hash || '');
  try {
    window.sessionStorage.setItem('tte.spaRedirectPath', target);
  } catch (e) {
    return;
  }
  window.location.replace('/');
})();
