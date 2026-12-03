/* Mega menu + section colour strip (2026-12-02). Revert: see css/megamenu.css header. */
(function () {
  var PAL = {
    services:    [['#000039',74],['#00007D',28],['#00009C',197],['#561215',71],['#DBA3A5',11],['#3D7C3B',83]],
    library:     [['#4A7E44',28],['#0000DA',19],['#EE7230',32],['#54131E',157],['#000000',37],['#C5D1D3',189]],
    talents:     [['#C5D0D3',36],['#98A9B5',60],['#657F93',12],['#D09B9F',29],['#0E130F',44],['#20351B',76],['#C4D7D3',178],['#451A6D',6],['#0B0353',9]],
    exhibitions: [['#471B70',100],['#537E6D',34],['#E59FA7',204],['#A5E53E',17],['#4E7E70',14],['#451A6F',11],['#C5D8D3',69]]
  };
  PAL.all = PAL.services.concat(PAL.library, PAL.talents, PAL.exhibitions);
  PAL.about = PAL.all;

  function sectionOf(path) {
    var p = path.toLowerCase();
    if (/(creative-talents|archisnob)/.test(p)) return 'talents';
    if (/library/.test(p)) return 'library';
    if (/(exhibitions|power-of-three|lust-for-life|design-business-conference|archive)/.test(p)) return 'exhibitions';
    if (/(design|\/rd|rd\.html|product-|branding|portfolio-)/.test(p)) return 'services';
    return 'all';
  }
  var MENU_OF = { services: 'services', library: 'library', talents: 'talents', exhibitions: 'exhibitions' };

  function bars(key) {
    return PAL[key].map(function (s) { return '<span style="flex:' + s[1] + ' 1 0;background:' + s[0] + '"></span>'; }).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var section = sectionOf(location.pathname);

    // static colour strip: replace the scrolling one (the old inline scroll script keeps a detached node)
    var old = document.getElementById('colorStrip');
    if (old) {
      var strip = old.cloneNode(false);
      strip.classList.add('is-static');
      strip.innerHTML = PAL[section].map(function (s) {
        return '<div class="color-strip__seg" style="flex:' + s[1] + ' 1 0;width:auto;background:' + s[0] + '"></div>';
      }).join('');
      old.parentNode.replaceChild(strip, old);
    }

    var nav = document.getElementById('mmNav');
    if (!nav) return;
    nav.querySelectorAll('.mm-swatch').forEach(function (el) { el.innerHTML = bars(el.dataset.pal); });
    var current = MENU_OF[section];
    if (current) { var li = nav.querySelector('.mm-links > li[data-col="' + current + '"]'); if (li) li.classList.add('is-current'); }

    var items = nav.querySelectorAll('.mm-links > li');
    var closeT;
    function open() { clearTimeout(closeT); nav.classList.add('is-open'); items.forEach(function (li) { li.querySelector('button').setAttribute('aria-expanded', 'true'); }); }
    function close() { nav.classList.remove('is-open'); items.forEach(function (li) { li.querySelector('button').setAttribute('aria-expanded', 'false'); }); }
    items.forEach(function (li) {
      var b = li.querySelector('button');
      li.addEventListener('mouseenter', open);
      b.addEventListener('click', function () {
        if (b.dataset.href) { close(); location.href = b.dataset.href; return; }  /* e.g. "about" -> Our values */
        nav.classList.contains('is-open') ? close() : open();
      });
      b.addEventListener('focus', open);
    });
    nav.addEventListener('mouseleave', function () { closeT = setTimeout(close, 180); });
    nav.addEventListener('mouseenter', function () { clearTimeout(closeT); });
    var scrim = document.getElementById('mmScrim');
    if (scrim) scrim.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    var burger = document.getElementById('mmBurger');
    if (burger) burger.addEventListener('click', function () { nav.classList.contains('is-open') ? close() : open(); });
    nav.querySelectorAll('.mm-panel a').forEach(function (a) { a.addEventListener('click', close); });
  });
})();
