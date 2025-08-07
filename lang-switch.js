
(function () {
  const LANG_PAGES = {
    ja: 'company_profile_ja.html',
    en: 'company_profile_en.html',
    tl: 'company_profile_tl.html'
  };
  const DEFAULT_LANG = 'en';
  const currentPage = location.pathname.split('/').pop();
  const storedLang = localStorage.getItem('preferredLang');
  if (storedLang && LANG_PAGES[storedLang] && LANG_PAGES[storedLang] !== currentPage) {
    location.replace(LANG_PAGES[storedLang]);
    return;
  }
  if (!storedLang) {
    const browserLang = navigator.language.slice(0, 2);
    const targetLang = LANG_PAGES[browserLang] ? browserLang : DEFAULT_LANG;
    localStorage.setItem('preferredLang', targetLang);
    if (LANG_PAGES[targetLang] !== currentPage) {
      location.replace(LANG_PAGES[targetLang]);
    }
  }
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[lang]');
    if (link) {
      const lang = link.getAttribute('lang');
      if (LANG_PAGES[lang]) {
        localStorage.setItem('preferredLang', lang);
      }
    }
  });
})();
