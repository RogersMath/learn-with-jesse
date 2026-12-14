/* Learn With Jesse — shared behavior: menu dialog and copy-to-clipboard buttons. No dependencies. */
(function () {
  'use strict';

  /* ---------- menu ---------- */
  var dlg = document.getElementById('menu'), open = document.getElementById('menuOpen'), close = document.getElementById('menuClose');
  if (dlg && open && close) {
    if (typeof dlg.showModal !== 'function') { open.hidden = true; }
    else {
      open.addEventListener('click', function () { dlg.showModal(); open.setAttribute('aria-expanded', 'true'); });
      var shut = function () { if (dlg.open) dlg.close(); };
      close.addEventListener('click', shut);
      dlg.addEventListener('close', function () { open.setAttribute('aria-expanded', 'false'); open.focus(); });
      dlg.addEventListener('click', function (e) { if (e.target === dlg) shut(); });
      Array.prototype.forEach.call(dlg.querySelectorAll('a'), function (a) { a.addEventListener('click', shut); });
    }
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
