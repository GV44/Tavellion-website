/* Avellion d.o.o. — self-hosted cookie consent (GDPR consent mode v2 for GA4).
   - Denies analytics by default; grants only on "Accept all".
   - Persists the choice in a 12-month cookie (avellion_consent).
   - Re-openable from the footer "Cookie settings" link (window.openConsent). */
(function () {
  var KEY = 'avellion_consent';
  function get() {
    var m = document.cookie.match(new RegExp('(?:^|;\\s)' + KEY + '=([^;]*)'));
    return m ? m[1] : null;
  }
  function set(v) {
    var d = new Date();
    d.setTime(d.getTime() + 365 * 24 * 60 * 60 * 1000);
    document.cookie = KEY + '=' + v + ';path=/;expires=' + d.toUTCString() + ';SameSite=Lax';
  }
  function show() { var b = document.getElementById('consent-banner'); if (b) b.classList.add('show'); }
  function hide() { var b = document.getElementById('consent-banner'); if (b) b.classList.remove('show'); }
  function apply(granted) {
    if (typeof gtag === 'function') {
      gtag('consent', 'default', {
        analytics_storage: granted ? 'granted' : 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }
  }
  function acceptAll()   { set('all');      hide(); apply(true); }
  function essentialOnly(){ set('essential'); hide(); apply(false); }

  window.openConsent = function () { show(); };

  var cur = get();
  apply(cur === 'all');           // re-grant if previously accepted (no banner)
  if (!cur) show();               // first visit: show the banner

  var b = document.getElementById('consent-banner');
  if (b) {
    var a = b.querySelector('#consent-all');
    var e = b.querySelector('#consent-essential');
    if (a) a.addEventListener('click', acceptAll);
    if (e) e.addEventListener('click', essentialOnly);
  }
})();
