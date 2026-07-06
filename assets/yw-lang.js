/* /assets/yw-lang.js — yerimworks.com KO/EN routing (site-wide) */
(function () {
  var KEY = 'yw_lang';

  // (a) ?lang=ko|en overrides everything and is saved as the preference
  var q = new URLSearchParams(location.search).get('lang');
  if (q === 'ko' || q === 'en') { try { localStorage.setItem(KEY, q); } catch (e) {} }

  // (b) find this page's language counterparts — if absent, do nothing
  function alt(l) {
    var el = document.querySelector('link[rel="alternate"][hreflang="' + l + '"]');
    return el ? el.href : null;
  }
  var koUrl = alt('ko'), enUrl = alt('en');
  if (!koUrl || !enUrl) return;

  var bare = function (u) { return u.split('#')[0].split('?')[0]; };
  var here = bare(location.href);
  var pageLang = here === bare(enUrl) ? 'en' : here === bare(koUrl) ? 'ko' : null;

  // (c) desired language: saved preference, else browser primary language
  var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  var desired;
  if (saved === 'ko' || saved === 'en') {
    desired = saved;
  } else {
    var first = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    desired = /^ko\b/i.test(first) ? 'ko' : 'en'; // primary language Korean -> ko, otherwise en
  }

  // (d) redirect once, before paint
  if (pageLang && desired !== pageLang) {
    location.replace((desired === 'en' ? enUrl : koUrl) + location.hash);
    return;
  }

  // (e) wire up toggle buttons + mark the active language
  window.ywSetLang = function (l) {
    try { localStorage.setItem(KEY, l); } catch (e) {}
    location.href = (l === 'en' ? enUrl : koUrl) + location.hash;
  };
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-yw-lang]').forEach(function (a) {
      if (a.getAttribute('data-yw-lang') === pageLang) a.setAttribute('aria-current', 'true');
      a.addEventListener('click', function (e) {
        e.preventDefault();
        window.ywSetLang(a.getAttribute('data-yw-lang'));
      });
    });
  });
})();
