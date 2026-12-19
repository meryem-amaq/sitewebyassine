'use strict';

(() => {
  const key = 'confortinterior.analytics-consent.v1';
  const lifetime = 180 * 86400000;
  const copy = {
    fr: ['Cookies de mesure d’audience', 'Google Analytics mesure la fréquentation du site uniquement avec votre accord. Vous pouvez modifier ce choix à tout moment.', 'Tout refuser', 'Accepter la mesure d’audience', 'Préférences de cookies', 'Votre description est incluse dans le message prérempli lorsque vous continuez vers WhatsApp ou votre messagerie. Pour toute question sur vos données, contactez-nous par e-mail.'],
    en: ['Analytics cookies', 'Google Analytics measures site traffic only with your permission. You can change your choice at any time.', 'Reject all', 'Accept analytics', 'Cookie preferences', 'Your description is included in the prefilled message when you continue to WhatsApp or your email app. Email us with any questions about your data.'],
    es: ['Cookies de medición de audiencia', 'Google Analytics mide las visitas al sitio solo con tu permiso. Puedes cambiar tu elección en cualquier momento.', 'Rechazar todas', 'Aceptar la medición', 'Preferencias de cookies', 'Tu descripción se incluye en el mensaje preparado al continuar a WhatsApp o al correo. Si tienes preguntas sobre tus datos, escríbenos por correo.'],
    ar: ['ملفات تعريف الارتباط لقياس الزيارات', 'يُستخدم Google Analytics لقياس زيارات الموقع بعد موافقتك فقط. يمكنك تغيير اختيارك في أي وقت.', 'رفض الكل', 'قبول قياس الزيارات', 'تفضيلات ملفات تعريف الارتباط', 'يُضاف وصفك إلى الرسالة المعدّة عند الانتقال إلى واتساب أو البريد الإلكتروني. للاستفسار عن بياناتك، تواصل معنا عبر البريد الإلكتروني.']
  };

  function readChoice() {
    try {
      const choice = JSON.parse(localStorage.getItem(key));
      if (choice?.until > Date.now() && typeof choice.allowed === 'boolean') return choice.allowed;
    } catch {}
    return null;
  }

  function remember(allowed) {
    try {
      localStorage.setItem(key, JSON.stringify({ allowed, until: Date.now() + lifetime }));
    } catch {}
  }

  function clearAnalyticsCookies() {
    const domains = ['', '; Domain=' + location.hostname, '; Domain=confortinterior.com'];
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of domains) document.cookie = name + '=; Max-Age=0; Path=/' + domain;
    }
  }

  let loaded = false;
  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    window['ga-disable-G-FJKXG1FYQ8'] = false;
    window.dataLayer = window.dataLayer || [];
    function consent() { window.dataLayer.push(arguments); }
    consent('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-T7V3S4RK';
    document.head.append(script);
  }

  const panel = document.createElement('section');
  panel.className = 'cookie-panel';
  panel.setAttribute('aria-labelledby', 'cookie-heading');
  panel.innerHTML = '<h2 id="cookie-heading"></h2><p></p><div class="cookie-actions"><button class="button button-outline" type="button"></button><button class="button button-outline" type="button"></button></div>';
  const preference = document.createElement('button');
  preference.type = 'button';
  preference.className = 'cookie-preferences';
  preference.setAttribute('aria-controls', 'cookie-panel');
  panel.id = 'cookie-panel';
  const [reject, accept] = panel.querySelectorAll('button');
  const contact = document.querySelector('[data-contact-privacy]');
  const anchor = document.querySelector('.site-footer') || document.querySelector('main');
  anchor.after(preference, panel);

  function renderLanguage() {
    const [heading, description, no, yes, preferences, notice] = copy[document.documentElement.lang] || copy.fr;
    panel.querySelector('h2').textContent = heading;
    panel.querySelector('p').textContent = description;
    reject.textContent = no;
    accept.textContent = yes;
    preference.textContent = preferences;
    if (contact) {
      const email = document.createElement('a');
      email.href = document.querySelector('#contact-email').href;
      email.textContent = t('E-mail');
      contact.replaceChildren(notice, ' ', email);
    }
  }

  function show(open) {
    panel.hidden = !open;
    preference.setAttribute('aria-expanded', String(open));
  }

  function choose(allowed) {
    remember(allowed);
    show(false);
    preference.focus({ preventScroll: true });
    if (allowed) {
      loadAnalytics();
    } else {
      window['ga-disable-G-FJKXG1FYQ8'] = true;
      clearAnalyticsCookies();
      if (loaded) location.reload();
    }
  }

  preference.addEventListener('click', () => {
    show(panel.hidden);
    if (!panel.hidden) reject.focus();
  });
  reject.addEventListener('click', () => choose(false));
  accept.addEventListener('click', () => choose(true));
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      show(false);
      preference.focus({ preventScroll: true });
    }
  });
  document.querySelector('#language-select').addEventListener('change', renderLanguage);
  renderLanguage();
  const choice = readChoice();
  show(choice === null);
  if (choice === true) loadAnalytics();
  else clearAnalyticsCookies();
})();
