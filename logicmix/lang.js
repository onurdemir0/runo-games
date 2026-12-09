// Varsayılan İngilizce. ?lang=tr ya da seçilen dil hatırlanır (localStorage yoksa yine çalışır).
(function () {
  var q = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('lm-lang'); } catch (e) {}
  set(q === 'tr' || q === 'en' ? q : saved === 'tr' ? 'tr' : 'en');

  function set(l) {
    document.documentElement.lang = l;
    var b = document.querySelectorAll('.switch button');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', String(b[i].dataset.l === l));
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
  }
  document.addEventListener('DOMContentLoaded', function () {
    set(document.documentElement.lang);
    document.querySelectorAll('.switch button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        set(btn.dataset.l);
        try { localStorage.setItem('lm-lang', btn.dataset.l); } catch (e) {}
      });
    });
  });
})();
