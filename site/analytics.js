/* Google Analytics 4 + Consent Mode (analytics negado até "Ok, entendi") */
(function () {
  var GA_ID = 'G-ZS5SEC966K';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  var c = 'denied';
  try { if (localStorage.getItem('ct-consent') === 'granted') c = 'granted'; } catch (e) {}
  gtag('consent', 'default', { analytics_storage: c, ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  var s = document.createElement('script'); s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  gtag('config', GA_ID);
})();
