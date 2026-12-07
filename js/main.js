/* Idioma, menu do celular, seção ativa na navegação e animação de entrada. */
(function () {
  'use strict';

  var STORAGE_KEY = 'lb-portfolio-lang';
  var HTML_LANG = { pt: 'pt-BR', en: 'en' };
  var OG_LOCALE = { pt: 'pt_BR', en: 'en_US' };
  var dict = window.I18N || {};
  var currentLang = 'pt';

  // ---------- Idioma ----------

  function readSavedLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'pt' || saved === 'en' ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* localStorage indisponível (modo privado, bloqueio): segue sem salvar. */
    }
  }

  function detectLang() {
    var saved = readSavedLang();
    if (saved) return saved;
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    return String(langs[0] || '').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en';
  }

  function t(lang, key) {
    var table = dict[lang] || {};
    return Object.prototype.hasOwnProperty.call(table, key) ? table[key] : null;
  }

  function applyLang(lang) {
    if (!dict[lang]) return;
    currentLang = lang;
    document.documentElement.lang = HTML_LANG[lang];

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = t(lang, el.getAttribute('data-i18n'));
      if (value !== null) el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      var value = t(lang, el.getAttribute('data-i18n-aria-label'));
      if (value !== null) el.setAttribute('aria-label', value);
    });
    document.querySelectorAll('[data-i18n-content]').forEach(function (el) {
      var value = t(lang, el.getAttribute('data-i18n-content'));
      if (value !== null) el.setAttribute('content', value);
    });

    var title = t(lang, 'meta.title');
    if (title) document.title = title;

    var locale = document.querySelector('meta[property="og:locale"]');
    if (locale) locale.setAttribute('content', OG_LOCALE[lang]);

    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
    });

    updateToggleLabel();
  }

  document.querySelectorAll('[data-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.getAttribute('data-lang');
      saveLang(lang);
      applyLang(lang);
    });
  });

  // ---------- Menu do celular ----------

  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');

  function isMenuOpen() {
    return nav.classList.contains('nav-open');
  }

  function updateToggleLabel() {
    if (!toggle) return;
    var label = t(currentLang, isMenuOpen() ? 'nav.menuClose' : 'nav.menu');
    if (label) toggle.setAttribute('aria-label', label);
  }

  function setMenu(open, returnFocus) {
    nav.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    updateToggleLabel();
    if (!open && returnFocus) toggle.focus();
  }

  if (nav && toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(!isMenuOpen(), false);
    });

    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false, false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isMenuOpen()) setMenu(false, true);
    });

    document.addEventListener('click', function (event) {
      if (isMenuOpen() && !nav.contains(event.target)) setMenu(false, false);
    });

    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (mq) {
      if (mq.matches) setMenu(false, false);
    });
  }

  // ---------- Rolagem: foco no destino da âncora ----------
  // Ao seguir um link interno, o foco vai para a seção (leitores de tela e teclado continuam dali).

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;
    var id = link.getAttribute('href').slice(1);
    var target = id && document.getElementById(id);
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    // Deixa a rolagem nativa (suave, se permitida) acontecer e só então move o foco sem rolar de novo.
    window.setTimeout(function () {
      target.focus({ preventScroll: true });
    }, 0);
  });

  // ---------- Seção ativa na navegação ----------

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-list a[href^="#"]'));
  var sections = navLinks
    .map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var activeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.getAttribute('href') === '#' + entry.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { activeObserver.observe(s); });
  }

  // ---------- Animação de entrada ----------

  var reveals = document.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window) || reduceMotion) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  }

  // Conteúdo que recebe foco por teclado nunca fica invisível.
  document.addEventListener('focusin', function (event) {
    var hidden = event.target.closest && event.target.closest('.reveal:not(.is-visible)');
    if (hidden) hidden.classList.add('is-visible');
  });

  applyLang(detectLang());
})();
