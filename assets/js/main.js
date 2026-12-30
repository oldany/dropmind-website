/* ============================================================
   DropMind Website — homepage interactions
   No dependencies. Theme preference mirrors the app:
   auto (default) → dark → light → auto.
   ============================================================ */

(function () {
  'use strict';

  const root = document.documentElement;

  /* ---------- Theme ---------- */

  const THEME_KEY = 'dropmind-site-theme';
  const THEMES = ['dark', 'light', 'auto'];
  const THEME_LABELS = { dark: 'Dark', light: 'Light', auto: 'Auto' };
  const NEXT_THEME = { dark: 'light', light: 'auto', auto: 'dark' };
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  const themeButton = document.getElementById('theme-toggle');
  const themeLabel = document.querySelector('[data-theme-label]');
  const systemLight = window.matchMedia('(prefers-color-scheme: light)');

  let themePreference = normalizeTheme(root.dataset.themePref || readStoredTheme());

  function readStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY) || 'auto';
    } catch (error) {
      return 'auto';
    }
  }

  function storeTheme(preference) {
    try {
      localStorage.setItem(THEME_KEY, preference);
    } catch (error) {
      /* Storage may be unavailable (private mode); the current page still works. */
    }
  }

  function normalizeTheme(preference) {
    return THEMES.includes(preference) ? preference : 'auto';
  }

  function resolveTheme(preference) {
    if (preference === 'auto') {
      return systemLight.matches ? 'light' : 'dark';
    }
    return preference;
  }

  function updateThemeButton(preference) {
    if (!themeButton) return;
    const current = THEME_LABELS[preference];
    const next = THEME_LABELS[NEXT_THEME[preference]];
    const description = 'Theme: ' + current + '. Switch to ' + next;
    themeButton.setAttribute('aria-label', description);
    themeButton.setAttribute('title', description);
    if (themeLabel) {
      themeLabel.textContent = current;
    }
  }

  function applyTheme(preference, persist) {
    themePreference = normalizeTheme(preference);
    const effective = resolveTheme(themePreference);

    root.dataset.theme = effective;
    root.dataset.themePref = themePreference;

    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', effective === 'light' ? '#f1f5f9' : '#020617');
    }

    updateThemeButton(themePreference);

    if (persist) {
      storeTheme(themePreference);
    }
  }

  applyTheme(themePreference, false);

  if (themeButton) {
    themeButton.addEventListener('click', function () {
      applyTheme(NEXT_THEME[themePreference], true);
    });
  }

  if (typeof systemLight.addEventListener === 'function') {
    systemLight.addEventListener('change', function () {
      if (themePreference === 'auto') {
        applyTheme('auto', false);
      }
    });
  } else if (typeof systemLight.addListener === 'function') {
    systemLight.addListener(function () {
      if (themePreference === 'auto') {
        applyTheme('auto', false);
      }
    });
  }

  /* ---------- Header state on scroll ---------- */

  const header = document.getElementById('site-header');
  let ticking = false;

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    ticking = false;
  }

  if (header) {
    updateHeaderState();
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateHeaderState);
      }
    }, { passive: true });
  }

  /* ---------- Mobile menu ---------- */

  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const desktopQuery = window.matchMedia('(min-width: 901px)');

  function setMenu(open, returnFocus) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.hidden = !open;
    if (open) {
      const firstLink = mobileMenu.querySelector('a');
      if (firstLink) firstLink.focus();
    } else if (returnFocus) {
      menuToggle.focus();
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenu(!isOpen, false);
    });

    mobileMenu.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setMenu(false, false);
      }
    });

    document.addEventListener('click', function (event) {
      if (menuToggle.getAttribute('aria-expanded') !== 'true') return;
      if (header && !header.contains(event.target)) {
        setMenu(false, false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false, true);
      }
    });

    const closeOnDesktop = function (event) {
      if (event.matches) setMenu(false, false);
    };

    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', closeOnDesktop);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(closeOnDesktop);
    }
  }

  /* ---------- Scroll reveal ---------- */

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealElements = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealElements.forEach(function (element) {
      element.classList.add('is-visible');
    });
  } else {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -6% 0px'
    });

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });
  }

  /* ---------- Copy quick-start command ---------- */

  const copyButton = document.getElementById('copy-quickstart');
  const liveRegion = document.getElementById('live-region');

  function announce(message) {
    if (liveRegion) {
      liveRegion.textContent = message;
    }
  }

  function legacyCopy(text) {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.top = '-1000px';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (error) {
      copied = false;
    }
    helper.remove();
    return copied;
  }

  if (copyButton) {
    copyButton.addEventListener('click', function () {
      const target = document.getElementById(copyButton.dataset.copyTarget || '');
      if (!target) return;

      const text = target.innerText || target.textContent || '';
      const label = copyButton.querySelector('span');
      const originalLabel = label ? label.textContent : 'Copy';
      let resetTimer = null;

      const showResult = function (ok) {
        if (label) label.textContent = ok ? 'Copied' : 'Press Ctrl+C';
        announce(ok ? 'Quick start commands copied to clipboard.' : 'Clipboard unavailable. Select and copy the commands manually.');
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          if (label) label.textContent = originalLabel;
          announce('');
        }, 2200);
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).then(function () {
          showResult(true);
        }).catch(function () {
          showResult(legacyCopy(text));
        });
      } else {
        showResult(legacyCopy(text));
      }
    });
  }

  /* ---------- Footer year ---------- */

  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach(function (element) {
    element.textContent = year;
  });
})();
