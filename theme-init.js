(function () {
  try {
    var raw = localStorage.getItem('tte_reader_preferences_v1');
    var prefs = raw ? JSON.parse(raw) : null;
    var prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme =
      prefs && (prefs.theme === 'dark' || prefs.theme === 'light')
        ? prefs.theme
        : prefersDark
          ? 'dark'
          : 'light';
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    }
    var scaleMap = {sm: '0.9375', md: '1', lg: '1.15', xl: '1.3'};
    var scale = prefs && scaleMap[prefs.fontScale] ? scaleMap[prefs.fontScale] : '1';
    document.documentElement.style.setProperty('--reading-scale', scale);
    var leadingMap = {standard: '1.68', relaxed: '1.9'};
    var leading = prefs && leadingMap[prefs.lineSpacing] ? leadingMap[prefs.lineSpacing] : '1.68';
    document.documentElement.style.setProperty('--reading-leading', leading);
  } catch (e) {
    // Ignore storage read errors in restricted contexts
  }
})();
