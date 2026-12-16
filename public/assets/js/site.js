/* Learn With Jesse: technique finder and copy-to-clipboard buttons. No dependencies, nothing stored or sent. */
(function () {
  'use strict';

  /* ---------- technique finder (techniques page) ---------- */
  var form = document.getElementById('finder-form');
  if (form) {
    var items = [].slice.call(document.querySelectorAll('.tlist li[data-ev]'));
    var groups = [].slice.call(document.querySelectorAll('.library .group'));
    var count = document.getElementById('finder-count'), empty = document.getElementById('finder-empty');
    var val = function (n) { var c = form.querySelector('input[name="' + n + '"]:checked'); return c ? c.value : ''; };
    var apply = function () {
      var ev = val('ev'), ai = val('ai'), dl = val('delivery'), sz = val('size'), pr = val('prep'), n = 0;
      items.forEach(function (li) {
        var d = li.dataset, ok = true;
        if (ev && d.ev !== ev) ok = false;
        if (ai === 'none' && d.ai === 'built') ok = false;
        if (ai === 'uses' && d.ai === 'none') ok = false;
        if (dl && (' ' + d.delivery + ' ').indexOf(' ' + dl + ' ') < 0) ok = false;
        if (sz === 'large' && d.size !== 'any') ok = false;
        if (pr === 'hour' && d.prep !== 'hour') ok = false;
        if (pr === 'hours' && d.prep === 'project') ok = false;
        li.hidden = !ok; if (ok) n++;
      });
      groups.forEach(function (g) { g.hidden = !g.querySelector('li[data-ev]:not([hidden])'); });
      count.textContent = n === items.length ? 'Showing all ' + n + ' techniques' : 'Showing ' + n + ' of ' + items.length + ' techniques';
      empty.hidden = n > 0;
    };
    var panel = document.getElementById('finder-filters');
    if (panel && window.matchMedia) {
      var wide = window.matchMedia('(min-width: 760px)');
      if (!wide.matches) panel.open = false;
      var widen = function (e) { if (e.matches) panel.open = true; };
      if (wide.addEventListener) wide.addEventListener('change', widen); else if (wide.addListener) wide.addListener(widen);
    }
    form.hidden = false;
    form.addEventListener('change', apply);
    form.addEventListener('reset', function () { setTimeout(apply, 0); });
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    apply();
  }

  /* ---------- copy buttons ---------- */
  var live = document.getElementById('live');
  function say(msg) { if (live) { live.textContent = ''; setTimeout(function () { live.textContent = msg; }, 30); } }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  window.LWJ = window.LWJ || {};
  window.LWJ.copyText = copyText;
  window.LWJ.say = say;

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('button.copy');
    if (!btn) return;
    var src = document.getElementById(btn.getAttribute('data-copy'));
    if (!src) return;
    var text = (src.content ? src.content.textContent : src.textContent).replace(/^\n+|\s+$/g, '');
    var label = btn.querySelector('span');
    var before = label ? label.textContent : '';
    copyText(text).then(function (ok) {
      if (label) label.textContent = ok ? 'Copied' : 'Press Ctrl+C to copy';
      btn.setAttribute('data-state', ok ? 'done' : 'fail');
      say(ok ? 'Copied to clipboard' : 'Copy failed. Select the text and copy it manually.');
      setTimeout(function () { if (label) label.textContent = before; btn.removeAttribute('data-state'); }, 2200);
    });
  });
})();
