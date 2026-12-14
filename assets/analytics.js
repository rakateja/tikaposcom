// Google Analytics 4: tikaPOS property (account "Tika")
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
(function () {
  var id = 'G-06S9SQDR2D';

  // Live domain only: localhost and preview sites send no data.
  if (!/^(www\.)?tikapos\.com$/.test(location.hostname)) return;

  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(tag);

  // Short links: ?ref=linkedin etc. sets source and medium. utm_source takes priority.
  var refs = {
    linkedin:  ['linkedin', 'social'],
    facebook:  ['facebook', 'social'],
    instagram: ['instagram', 'social'],
    threads:   ['threads', 'social'],
    whatsapp:  ['whatsapp', 'social'],
    invoice:   ['invoice_link', 'referral'],
    email:     ['email', 'email']
  };
  var config = {};
  var params = new URLSearchParams(location.search);
  var ref = (params.get('ref') || '').toLowerCase();
  if (!params.has('utm_source') && Object.prototype.hasOwnProperty.call(refs, ref)) {
    config.campaign_source = refs[ref][0];
    config.campaign_medium = refs[ref][1];
  }
  gtag('js', new Date());
  gtag('config', id, config);

  // Click events.
  var events = [
    ['demo_click',     /^https:\/\/cal\.com\//],
    ['whatsapp_click', /^https:\/\/wa\.me\//],
    ['email_click',    /^mailto:/]
  ];
  var areas = [
    ['.site-header', 'navbar'],
    ['.hero', 'hero'],
    ['#kontak', 'contact'],
    ['.site-footer', 'footer']
  ];
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[href]');
    // Contact links on the privacy and account-deletion pages are support requests, not leads.
    if (!link || link.closest('main.policy')) return;
    var href = link.getAttribute('href');
    var match = events.find(function (ev) { return ev[1].test(href); });
    if (!match) return;
    var area = areas.find(function (a) { return link.closest(a[0]); });
    gtag('event', match[0], { link_location: area ? area[1] : 'page' });
  }, true);
})();
