/* Star's Cafe, cookie consent banner.
   Shows once, at the bottom of the page, until the visitor picks Accept
   or Decline. The choice is saved in localStorage under "cookieConsent"
   ("accepted" or "declined") and the banner does not show again.
   The site sets no advertising or tracking cookies: it only keeps the
   details a visitor types into the contact, birthday booking and job
   forms, and uses browser storage to remember choices such as this one. */
(function () {
  'use strict';

  var KEY = 'cookieConsent';

  function readChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function saveChoice(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* storage unavailable: choice lasts for this visit only */ }
  }

  function showBanner() {
    var banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie consent');

    var inner = document.createElement('div');
    inner.className = 'cookie-banner-inner';

    var text = document.createElement('p');
    text.textContent = 'We use only the details you share in our forms and your browser storage to remember your choices. We use no advertising or tracking cookies. Read our ';
    var link = document.createElement('a');
    link.href = 'privacy.html';
    link.textContent = 'Privacy Policy';
    text.appendChild(link);
    text.appendChild(document.createTextNode('.'));

    var buttons = document.createElement('div');
    buttons.className = 'cookie-banner-buttons';

    var accept = document.createElement('button');
    accept.type = 'button';
    accept.className = 'btn';
    accept.textContent = 'Accept';

    var decline = document.createElement('button');
    decline.type = 'button';
    decline.className = 'btn secondary';
    decline.textContent = 'Decline';

    function choose(value) {
      saveChoice(value);
      hideBanner();
    }
    accept.addEventListener('click', function () { choose('accepted'); });
    decline.addEventListener('click', function () { choose('declined'); });

    buttons.appendChild(accept);
    buttons.appendChild(decline);
    inner.appendChild(text);
    inner.appendChild(buttons);
    banner.appendChild(inner);
    document.body.appendChild(banner);

    /* Keep the banner from covering page content: push the page bottom
       up by the banner's own height while it is shown. */
    document.body.style.paddingBottom = banner.offsetHeight + 'px';

    function hideBanner() {
      if (banner.parentNode) { banner.parentNode.removeChild(banner); }
      document.body.style.paddingBottom = '';
    }
  }

  function init() {
    var choice = readChoice();
    if (choice === 'accepted' || choice === 'declined') { return; }
    showBanner();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
