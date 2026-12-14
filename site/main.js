/* Carbon Tech · site · main.js
   Menu, produtos, menu do celular, item ativo, formas do hero, números, entradas,
   abas de expertise, formulário (Netlify), cookies e voltar ao topo. "Reduzir movimento" desliga as animações.
   Idioma: cada idioma é uma página estática (/ e /en/); este arquivo só lê o <html lang>. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function qs(s, c) { return (c || doc).querySelector(s); }
  function qsa(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var lang;

  /* ---------- idioma: cada idioma é uma página estática (/ em PT, /en/ em EN); aqui só se lê o idioma da página ---------- */
  lang = (root.lang || 'pt').toLowerCase().indexOf('en') === 0 ? 'en' : 'pt';
  var MSG = {
    pt: { name: 'Informe seu nome.', email: 'Informe seu e-mail.', emailInv: 'E-mail inválido.', company: 'Informe o nome da empresa.', enviar: 'Enviar mensagem', enviando: 'Enviando…', enviado: 'Mensagem enviada' },
    en: { name: 'Enter your name.', email: 'Enter your email.', emailInv: 'Invalid email.', company: 'Enter your company name.', enviar: 'Send message', enviando: 'Sending…', enviado: 'Message sent' }
  };

  /* ---------- menu de produtos e menu do celular ---------- */
  var prodBt = qs('#ct-prod-bt'), prodDd = qs('#ct-prod-dd'), burger = qs('#ct-burger'), mmenu = qs('#ct-mmenu');
  function setProd(open) { if (!prodBt) return; prodBt.setAttribute('aria-expanded', open ? 'true' : 'false'); prodDd.hidden = !open; }
  function setMenu(open) { if (!burger) return; burger.setAttribute('aria-expanded', open ? 'true' : 'false'); mmenu.hidden = !open; }
  if (prodBt) {
    prodBt.addEventListener('click', function (e) { e.stopPropagation(); setProd(prodDd.hidden); });
    qsa('a', prodDd).forEach(function (a) { a.addEventListener('click', function () { setProd(false); }); });
    doc.addEventListener('click', function (e) { if (!prodDd.hidden && !prodDd.contains(e.target)) setProd(false); });
  }
  if (burger) {
    burger.addEventListener('click', function () { setMenu(mmenu.hidden); });
    qsa('a', mmenu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  }
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (prodDd && !prodDd.hidden) { setProd(false); prodBt.focus(); } if (mmenu && !mmenu.hidden) { setMenu(false); burger.focus(); } } });

  /* ---------- item ativo do menu: a seção que cruza 35% da tela abaixo do header ---------- */
  var navLinks = qsa('[data-nav-link]'), navKey, navLock = 0;
  function hit(id, line) { var el = doc.getElementById(id); if (!el) return false; var r = el.getBoundingClientRect(); return r.top <= line && r.bottom > line; }
  function navSection() {
    var line = 72 + (window.innerHeight - 72) * 0.35;
    if (['consultoria', 'salesforce', 'como-fazemos', 'expertise'].some(function (id) { return hit(id, line); })) return 'consultoria';
    if (hit('produtos', line)) return hit('carbonzap', line) ? 'carbonzap' : hit('carbonmarketplace', line) ? 'carbonmarketplace' : 'produtos';
    if (hit('por-que', line)) return 'por-que';
    if (hit('time', line)) return 'time';
    return null;
  }
  function setNav(key) {
    if (key === navKey) return;
    navKey = key;
    navLinks.forEach(function (a) {
      var k = a.getAttribute('data-nav-link');
      var on = k === key || (k === 'produtos' && (key === 'carbonzap' || key === 'carbonmarketplace')) || (k === 'carbonzap' && key === 'produtos');
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  navLinks.concat(qsa('#ct-prod-dd a')).forEach(function (a) {
    a.addEventListener('click', function () {
      var h = a.getAttribute('href') || '';
      navLock = Date.now() + 1000;
      setNav(a.getAttribute('data-nav-link') || h.replace('#', ''));
    });
  });

  /* ---------- rolagem: header, anel de progresso, voltar ao topo ---------- */
  var header = qs('#ct-header'), ring = qs('#ct-ring'), top = qs('#back-top'), raf = null;
  function onScroll() {
    if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = null;
      var y = window.scrollY || root.scrollTop || 0, max = (root.scrollHeight - window.innerHeight) || 1;
      if (ring) ring.setAttribute('stroke-dashoffset', String(163.4 * (1 - Math.min(1, y / max))));
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (top) top.classList.toggle('is-on', y > 700);
      if (Date.now() > navLock) setNav(navSection());
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- formas do hero: texto a 1 módulo da forma mais à esquerda ---------- */
  var hero = qs('#topo'), hexA = qs('.ct-hexA');
  function layoutShapes() {
    if (!hero || !hexA) return;
    var col = qs('.ct-herocol', hero);
    if (window.innerWidth > 900 && hexA.offsetWidth > 0 && col) {
      var r = hexA.getBoundingClientRect(), m = r.width / 10;
      hero.style.setProperty('--colmax', Math.floor(r.left + m - col.getBoundingClientRect().left) + 'px');
    } else hero.style.removeProperty('--colmax');
  }
  var layT = null;
  window.addEventListener('resize', function () { cancelAnimationFrame(layT); layT = requestAnimationFrame(layoutShapes); });
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(layoutShapes);
  layoutShapes();

  /* ---------- números do hero ---------- */
  var counts = qsa('[data-count]');
  if (counts.length && !reduced) {
    counts.forEach(function (c) { c.textContent = '0'; });
    setTimeout(function () {
      var t0 = performance.now();
      var f = function (t) {
        var p = Math.min(1, (t - t0) / 1800), e = 1 - Math.pow(1 - p, 3);
        counts.forEach(function (c) { c.textContent = String(Math.round(Number(c.getAttribute('data-count')) * e)); });
        if (p < 1) requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    }, 700);
  }

  /* ---------- entradas ---------- */
  var revs = qsa('[data-reveal]');
  if (revs.length && !reduced && 'IntersectionObserver' in window) {
    revs.forEach(function (el) { if (el.getBoundingClientRect().top < window.innerHeight * 0.9) el.setAttribute('data-shown', ''); });
    root.classList.add('rv-on');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.hasAttribute('data-reveal'); });
        el.style.setProperty('--rv-d', Math.min(240, Math.max(0, sibs.indexOf(el)) * 60) + 'ms');
        el.setAttribute('data-shown', '');
        io.unobserve(el);
      });
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
    revs.forEach(function (el) { if (!el.hasAttribute('data-shown')) io.observe(el); });
    var showAll = function () { io.disconnect(); revs.forEach(function (el) { el.setAttribute('data-shown', ''); }); };
    window.addEventListener('hashchange', showAll);
    qsa('a[href^="#"]').forEach(function (a) { a.addEventListener('click', showAll); });
    setTimeout(function () { qsa('.ct-team [data-reveal]').forEach(function (el) { el.setAttribute('data-shown', ''); }); }, 2500);
  }

  /* ---------- abas de expertise (setas do teclado trocam de aba) ---------- */
  var tabs = qsa('.ct-tab');
  function pickTab(tb, focus) {
    tabs.forEach(function (b) {
      var on = b === tb;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.setAttribute('tabindex', on ? '0' : '-1');
      var p = doc.getElementById(b.getAttribute('aria-controls'));
      if (p) p.hidden = !on;
    });
    if (focus) tb.focus();
  }
  tabs.forEach(function (tb, i) {
    tb.addEventListener('click', function () { pickTab(tb); });
    tb.addEventListener('keydown', function (e) {
      var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      pickTab(tabs[(i + d + tabs.length) % tabs.length], true);
    });
  });

  /* ---------- formulário: validação, interesse e envio ao Netlify ---------- */
  var form = qs('#ct-form');
  if (form) {
    var chips = qsa('.ct-chip', form), interest = qs('#ct-interest'), subject = qs('#ct-subject'), ok = qs('#ct-ok'), fail = qs('#ct-fail'), sb = qs('button[type="submit"]', form);
    var pickChip = function (c, focus) {
      chips.forEach(function (x) { var on = x === c; x.setAttribute('aria-checked', on ? 'true' : 'false'); x.setAttribute('tabindex', on ? '0' : '-1'); });
      interest.value = c.getAttribute('data-value');
      subject.value = 'Website contact: ' + interest.value;
      if (focus) c.focus();
    };
    chips.forEach(function (c, i) {
      c.addEventListener('click', function () { pickChip(c); });
      c.addEventListener('keydown', function (e) {
        var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        pickChip(chips[(i + d + chips.length) % chips.length], true);
      });
    });
    var field = function (name) { return form.elements[name]; };
    var showErr = function (name, k) {
      var f = field(name), e = qs('#ct-' + name + '-err');
      f.setAttribute('aria-invalid', k ? 'true' : 'false');
      e.hidden = !k;
      if (k) { e.setAttribute('data-k', k); qs('.ct-err__tx', e).textContent = MSG[lang][k]; } else e.removeAttribute('data-k');
    };
    ['name', 'email', 'company'].forEach(function (name) { field(name).addEventListener('input', function () { showErr(name, null); ok.hidden = true; fail.hidden = true; }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      ok.hidden = true; fail.hidden = true;
      var v = function (name) { return field(name).value.trim(); };
      var errs = {};
      if (!v('name')) errs.name = 'name';
      if (!v('email')) errs.email = 'email'; else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))) errs.email = 'emailInv';
      if (!v('company')) errs.company = 'company';
      ['name', 'email', 'company'].forEach(function (name) { showErr(name, errs[name] || null); });
      var first = ['name', 'email', 'company'].filter(function (name) { return errs[name]; })[0];
      if (first) { field(first).focus(); return; }
      sb.disabled = true; sb.textContent = MSG[lang].enviando;
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() })
        .then(function (r) {
          if (!r.ok) throw new Error(String(r.status));
          form.reset(); pickChip(chips[0]); ok.hidden = false;
          if (window.gtag) window.gtag('event', 'generate_lead', { interest: interest.value });
        })
        .catch(function () { fail.hidden = false; })
        .then(function () { sb.disabled = false; sb.textContent = MSG[lang].enviar; });
    });
  }

  /* ---------- cookies (LGPD) ---------- */
  var banner = qs('#cookie-banner');
  if (banner && !store('ct-consent')) banner.hidden = false;
  var accept = qs('#cookie-accept');
  if (accept) accept.addEventListener('click', function () {
    store('ct-consent', 'granted');
    if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'granted' });
    banner.hidden = true;
  });

  /* ---------- eventos de contato ---------- */
  qsa('a[href*="wa.me"]').forEach(function (a) { a.addEventListener('click', function () { if (window.gtag) window.gtag('event', 'contact_whatsapp'); }); });
  qsa('a[href^="mailto:"]').forEach(function (a) { a.addEventListener('click', function () { if (window.gtag) window.gtag('event', 'contact_email'); }); });
})();
