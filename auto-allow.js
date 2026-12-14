/* Auto Allow — bookmarklet
   Page-er bhitore Allow / Accept / Agree jatiyo button ele nije thekei
   click kore dey. Dan pashe ON/OFF toggle thake.
   Browser-er asol permission popup (notification/camera) eta chhute pare na. */
(function () {
  'use strict';
  if (window.__autoAllow) { window.__autoAllow.toggle(); return; }

  var PATTERNS = [
    /^allow( all)?$/i, /^accept( all)?$/i, /^agree$/i, /^i agree$/i,
    /^consent$/i, /^allow cookies$/i, /^accept cookies$/i,
    /^অনুমতি( দিন)?$/, /^সম্মতি( দিন)?$/, /^ঠিক আছে$/, /^হ্যাঁ$/,
    /allow/i, /accept/i
  ];
  var on = true, count = 0, timer = null, observer = null;

  var box = document.createElement('div');
  box.id = '__autoAllowBox';
  box.style.cssText = 'position:fixed;right:10px;top:50%;transform:translateY(-50%);' +
    'z-index:2147483647;font-family:system-ui,sans-serif;text-align:center;' +
    'background:rgba(20,26,32,.92);border-radius:16px;padding:10px 8px;' +
    'box-shadow:0 6px 24px rgba(0,0,0,.35);color:#fff;user-select:none;opacity:.88;pointer-events:none';
  box.innerHTML =
    '<div style="font-size:10px;font-weight:700;letter-spacing:.4px;margin-bottom:6px">AUTO<br>ALLOW</div>' +
    '<button id="__autoAllowBtn" style="border:0;cursor:pointer;border-radius:999px;' +
    'padding:7px 14px;font-size:13px;font-weight:800;color:#fff;background:#00a651;pointer-events:auto">ON</button>' +
    '<div id="__autoAllowCount" style="font-size:10px;margin-top:6px;opacity:.85">0 click</div>';
  document.body.appendChild(box);
  var btn = box.querySelector('#__autoAllowBtn');
  var label = box.querySelector('#__autoAllowCount');

  function visible(el) {
    if (!el || el.disabled) return false;
    var r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return false;
    var s = getComputedStyle(el);
    return s.display !== 'none' && s.visibility !== 'hidden' && s.opacity !== '0';
  }
  function textOf(el) {
    return String(el.innerText || el.value || el.getAttribute('aria-label') || '')
      .replace(/\s+/g, ' ').trim();
  }
  function matches(t) {
    if (!t || t.length > 40) return false;
    for (var i = 0; i < PATTERNS.length; i++) if (PATTERNS[i].test(t)) return true;
    return false;
  }
  function scan() {
    if (!on) return;
    var els = document.querySelectorAll(
      'button, a, input[type="button"], input[type="submit"], [role="button"]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (box.contains(el) || el.dataset.__aaClicked) continue;
      if (!visible(el) || !matches(textOf(el))) continue;
      el.dataset.__aaClicked = '1';
      count++; label.textContent = count + ' click';
      try { el.click(); } catch (e) {}
      break; /* ekbare ekta, porer scan-e porerta */
    }
  }
  function start() {
    scan();
    timer = setInterval(scan, 800);
    observer = new MutationObserver(function () { scan(); });
    observer.observe(document.body, { childList: true, subtree: true });
  }
  function stop() {
    if (timer) clearInterval(timer);
    if (observer) observer.disconnect();
    timer = observer = null;
  }
  function render() {
    btn.textContent = on ? 'ON' : 'OFF';
    btn.style.background = on ? '#00a651' : '#5b6770';
  }
  function toggle() {
    on = !on; render();
    if (on) start(); else stop();
  }
  btn.addEventListener('click', toggle);
  window.__autoAllow = { toggle: toggle };
  render(); start();
})();
