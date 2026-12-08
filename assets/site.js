/* ==========================================================================
   Claude Code 最佳实践 — 交互层
   原生 JavaScript，无依赖。功能：主题、进度、滚动监听、抽屉、筛选、
   标签页、命令面板、滚动显现。
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var prefersReduced = function () { return motionQuery.matches; };

  /* ----- Theme ----------------------------------------------------------- */
  var themeToggle = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      themeToggle.setAttribute('aria-label', theme === 'dark' ? '切换浅色模式' : '切换深色模式');
    }
  }

  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('ccbp-theme', next); } catch (err) { /* ignore */ }
    });
  }

  /* ----- Shortcut labels ------------------------------------------------ */
  var isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
  document.querySelectorAll('[data-shortcut]').forEach(function (el) {
    el.textContent = isMac ? '⌘K' : 'Ctrl K';
  });

  /* ----- Progress bar & back to top ------------------------------------- */
  var progressBar = document.getElementById('progress-bar');
  var backTop = document.getElementById('backtop');
  var scrollQueued = false;

  function paintScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (progressBar) progressBar.style.width = (ratio * 100).toFixed(2) + '%';
    if (backTop) backTop.classList.toggle('is-visible', window.scrollY > 620);
    scrollQueued = false;
  }

  window.addEventListener('scroll', function () {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(paintScroll);
    }
  }, { passive: true });
  window.addEventListener('resize', paintScroll, { passive: true });
  paintScroll();

  if (backTop) {
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
    });
  }

  /* ----- Scrollspy ------------------------------------------------------ */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll('[data-spy]'));
  var drawerLinks = Array.prototype.slice.call(document.querySelectorAll('.drawer__nav a'));

  function markSection(id) {
    spyLinks.forEach(function (link) {
      var on = link.getAttribute('data-spy') === id;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    drawerLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
    });
  }

  if (sections.length && 'IntersectionObserver' in window) {
    var visibleSections = new Set();
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) visibleSections.add(entry.target);
        else visibleSections.delete(entry.target);
      });
      var current = sections.filter(function (section) { return visibleSections.has(section); }).pop();
      if (current) markSection(current.id);
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    sections.forEach(function (section) { spy.observe(section); });
  } else {
    window.addEventListener('scroll', function () {
      var current = sections[0];
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= 140) current = section;
      });
      if (current) markSection(current.id);
    }, { passive: true });
  }

  /* ----- Mobile drawer -------------------------------------------------- */
  var drawer = document.getElementById('drawer');
  var menuOpen = document.getElementById('menu-open');
  var menuClose = document.getElementById('menu-close');
  var drawerOpener = null;

  function openDrawer() {
    if (!drawer) return;
    drawerOpener = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    if (menuOpen) menuOpen.setAttribute('aria-expanded', 'true');
    if (menuClose) menuClose.focus();
  }

  function closeDrawer() {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    if (drawerOpener && typeof drawerOpener.focus === 'function') drawerOpener.focus();
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (menuOpen) menuOpen.setAttribute('aria-expanded', 'false');
    drawerOpener = null;
  }

  if (menuOpen) menuOpen.addEventListener('click', openDrawer);
  if (menuClose) menuClose.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('click', function (event) {
      if (event.target.hasAttribute('data-close-drawer')) closeDrawer();
      else if (event.target.closest('.drawer__nav a')) closeDrawer();
    });
  }
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && drawer && drawer.classList.contains('is-open')) closeDrawer();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 1080) closeDrawer();
  }, { passive: true });

  /* ----- Concept filters ------------------------------------------------ */
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var conceptCards = Array.prototype.slice.call(document.querySelectorAll('#concept-grid [data-cat]'));
  var filterCount = document.querySelector('[data-filter-count]');
  var filterStatus = document.getElementById('filter-status');

  function applyFilter(category) {
    var shown = 0;
    conceptCards.forEach(function (card) {
      var on = category === 'all' || card.getAttribute('data-cat') === category;
      card.classList.toggle('is-hidden', !on);
      if (on) shown += 1;
    });
    chips.forEach(function (chip) {
      var on = chip.getAttribute('data-filter') === category;
      chip.classList.toggle('is-active', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (filterCount) filterCount.textContent = shown + ' / ' + conceptCards.length;
    if (filterStatus) filterStatus.textContent = '已显示 ' + shown + ' 个核心概念';
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () { applyFilter(chip.getAttribute('data-filter')); });
  });

  /* ----- Tabs ----------------------------------------------------------- */
  document.querySelectorAll('[data-tabs]').forEach(function (tabs) {
    var list = tabs.querySelector('[role="tablist"]');
    var buttons = Array.prototype.slice.call(tabs.querySelectorAll('[role="tab"]'));
    var panels = buttons.map(function (button) {
      return document.getElementById(button.getAttribute('aria-controls'));
    });

    function select(index, shouldFocus) {
      buttons.forEach(function (button, i) {
        var on = i === index;
        button.setAttribute('aria-selected', on ? 'true' : 'false');
        button.tabIndex = on ? 0 : -1;
        if (panels[i]) panels[i].hidden = !on;
      });
      if (shouldFocus) buttons[index].focus();
    }

    buttons.forEach(function (button, i) {
      button.addEventListener('click', function () { select(i, false); });
    });

    list.addEventListener('keydown', function (event) {
      var index = buttons.indexOf(document.activeElement);
      if (index < 0) return;
      var next = null;
      if (event.key === 'ArrowRight') next = (index + 1) % buttons.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + buttons.length) % buttons.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = buttons.length - 1;
      if (next !== null) {
        event.preventDefault();
        select(next, true);
      }
    });

    var initial = buttons.findIndex(function (button) {
      return button.getAttribute('aria-selected') === 'true';
    });
    select(initial < 0 ? 0 : initial, false);
  });

  /* ----- Command palette ------------------------------------------------ */
  var palette = document.getElementById('palette');
  var paletteInput = document.getElementById('palette-input');
  var paletteResults = document.getElementById('palette-results');
  var paletteEmpty = document.getElementById('palette-empty');
  var paletteCount = palette ? palette.querySelector('[data-palette-count]') : null;
  var paletteOpener = null;
  var entries = [];
  var filteredEntries = [];
  var activeIndex = 0;
  var MAX_RESULTS = 50;

  function buildIndex() {
    entries = Array.prototype.slice.call(document.querySelectorAll('[data-index-item]')).map(function (el) {
      var type = el.getAttribute('data-type') || '条目';
      var title = el.getAttribute('data-title');
      if (!title) title = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 96);
      var haystack;
      if (el.tagName === 'SECTION') {
        var heading = el.querySelector('.section__title');
        var desc = el.querySelector('.section__desc');
        haystack = type + ' ' + title + ' '
          + (heading ? heading.textContent : '') + ' '
          + (desc ? desc.textContent : '');
      } else {
        haystack = type + ' ' + title + ' ' + (el.textContent || '');
      }
      return { el: el, type: type, title: title, haystack: haystack.toLowerCase() };
    });
    var counter = document.querySelectorAll('[data-index-count]');
    counter.forEach(function (el) { el.textContent = String(entries.length); });
  }

  function highlight(container, text, term) {
    if (!term) { container.textContent = text; return; }
    var at = text.toLowerCase().indexOf(term);
    if (at < 0) { container.textContent = text; return; }
    container.appendChild(document.createTextNode(text.slice(0, at)));
    var mark = document.createElement('mark');
    mark.textContent = text.slice(at, at + term.length);
    container.appendChild(mark);
    container.appendChild(document.createTextNode(text.slice(at + term.length)));
  }

  function setActive(index, shouldScroll) {
    activeIndex = index;
    Array.prototype.forEach.call(paletteResults.children, function (item, i) {
      var on = i === index;
      item.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) {
        paletteInput.setAttribute('aria-activedescendant', item.id);
        if (shouldScroll) item.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function renderPalette() {
    if (!palette) return;
    var query = paletteInput.value.trim().toLowerCase();
    var terms = query.split(/\s+/).filter(Boolean);
    var matches = entries.filter(function (entry) {
      return terms.every(function (term) { return entry.haystack.indexOf(term) !== -1; });
    });
    if (terms.length) {
      matches = matches.map(function (entry) {
        var title = entry.title.toLowerCase();
        var score = 0;
        terms.forEach(function (term) {
          var at = title.indexOf(term);
          score += at >= 0 ? at : 300 + entry.haystack.indexOf(term);
        });
        return { entry: entry, score: score };
      }).sort(function (a, b) { return a.score - b.score; }).map(function (item) { return item.entry; });
    }
    filteredEntries = matches.slice(0, MAX_RESULTS);
    activeIndex = 0;
    paletteResults.textContent = '';

    filteredEntries.forEach(function (entry, i) {
      var item = document.createElement('li');
      item.className = 'palette__item';
      item.id = 'palette-opt-' + i;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', i === 0 ? 'true' : 'false');

      var type = document.createElement('span');
      type.className = 'palette__type';
      type.textContent = entry.type;

      var title = document.createElement('span');
      title.className = 'palette__title';
      highlight(title, entry.title, terms[0] || '');

      var hint = document.createElement('span');
      hint.className = 'palette__hint';
      hint.textContent = '↵';

      item.appendChild(type);
      item.appendChild(title);
      item.appendChild(hint);
      item.addEventListener('mousemove', function () {
        if (activeIndex !== i) setActive(i, false);
      });
      item.addEventListener('click', function () { activate(entry); });
      paletteResults.appendChild(item);
    });

    if (filteredEntries.length) {
      paletteInput.setAttribute('aria-activedescendant', 'palette-opt-0');
    } else {
      paletteInput.removeAttribute('aria-activedescendant');
    }
    if (paletteEmpty) paletteEmpty.hidden = filteredEntries.length !== 0;
    if (paletteCount) {
      paletteCount.textContent = matches.length
        ? matches.length + ' 条结果' + (matches.length > MAX_RESULTS ? '（显示前 ' + MAX_RESULTS + ' 条）' : '')
        : '0 条结果';
    }
  }

  function activate(entry) {
    closePalette();
    var el = entry.el;
    var href = el.tagName === 'A' ? el.getAttribute('href') : null;

    if (href && /^https?:/i.test(el.href)) {
      window.open(el.href, '_blank', 'noopener');
      return;
    }
    if (href && href.charAt(0) !== '#') {
      window.location.href = el.href;
      return;
    }

    if (href && href.charAt(0) === '#') {
      var target = document.querySelector(href);
      if (target) flashAndScroll(target);
      return;
    }

    if (el.classList.contains('is-hidden')) {
      var allChip = document.querySelector('[data-filter="all"]');
      if (allChip) allChip.click();
    }
    var hiddenPanel = el.closest('[role="tabpanel"][hidden]');
    if (hiddenPanel) {
      var tabButton = document.getElementById(hiddenPanel.getAttribute('aria-labelledby'));
      if (tabButton) tabButton.click();
    }
    flashAndScroll(el);
  }

  function flashAndScroll(el) {
    var align = el.tagName === 'SECTION' ? 'start' : 'center';
    el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: align });
    if (el.tabIndex < 0) el.setAttribute('tabindex', '-1');
    try { el.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
    el.classList.remove('flash');
    void el.offsetWidth;
    el.classList.add('flash');
    window.setTimeout(function () { el.classList.remove('flash'); }, 1700);
  }

  function openPalette(source) {
    if (!palette) return;
    paletteOpener = source || document.activeElement;
    if (drawer && drawer.classList.contains('is-open')) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      if (menuOpen) menuOpen.setAttribute('aria-expanded', 'false');
      if (paletteOpener && drawer.contains(paletteOpener)) paletteOpener = menuOpen;
    }
    document.body.classList.add('is-locked');
    paletteInput.value = '';
    renderPalette();
    if (typeof palette.showModal === 'function') palette.showModal();
    else palette.setAttribute('open', 'open');
    paletteInput.setAttribute('aria-expanded', 'true');
    window.requestAnimationFrame(function () { paletteInput.focus(); });
  }

  function closePalette() {
    if (!palette) return;
    paletteInput.setAttribute('aria-expanded', 'false');
    if (palette.open && typeof palette.close === 'function') palette.close();
    else palette.removeAttribute('open');
  }

  if (palette) {
    buildIndex();
    renderPalette();

    document.querySelectorAll('[data-open-palette]').forEach(function (button) {
      button.addEventListener('click', function () { openPalette(button); });
    });
    document.querySelectorAll('[data-close-palette]').forEach(function (button) {
      button.addEventListener('click', closePalette);
    });

    palette.addEventListener('close', function () {
      document.body.classList.remove('is-locked');
      paletteInput.setAttribute('aria-expanded', 'false');
      if (paletteOpener && typeof paletteOpener.focus === 'function') paletteOpener.focus();
      paletteOpener = null;
    });

    palette.addEventListener('click', function (event) {
      if (event.target === palette) closePalette();
    });

    paletteInput.addEventListener('input', renderPalette);

    paletteInput.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (filteredEntries.length) setActive((activeIndex + 1) % filteredEntries.length, true);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (filteredEntries.length) setActive((activeIndex - 1 + filteredEntries.length) % filteredEntries.length, true);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (filteredEntries[activeIndex]) activate(filteredEntries[activeIndex]);
      }
    });

    document.addEventListener('keydown', function (event) {
      var key = event.key.toLowerCase();
      if ((event.metaKey || event.ctrlKey) && key === 'k') {
        event.preventDefault();
        if (palette.open) closePalette();
        else openPalette(document.activeElement);
      }
    });
  }

  /* ----- Reveal on scroll ---------------------------------------------- */
  if (!prefersReduced() && 'IntersectionObserver' in window) {
    var revealSelector = '.card, .hot, .triad, .flow, .report, .article, .video, .qcard, .startup, .coll__row, .figure, .term';
    var revealObserver = new IntersectionObserver(function (items) {
      items.forEach(function (item) {
        if (item.isIntersecting) {
          item.target.classList.add('is-in');
          revealObserver.unobserve(item.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.02 });

    document.querySelectorAll(revealSelector).forEach(function (el) {
      var top = el.getBoundingClientRect().top;
      if (top > window.innerHeight * 0.92) {
        el.classList.add('reveal');
        revealObserver.observe(el);
      }
    });
  }
})();
