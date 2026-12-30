/**
 * @file Progressive Same-Document Navigation (PJAX)
 * @description Keeps the live music player (<audio>, AudioContext, AnalyserNode,
 * and #music-widget DOM) uninterrupted across internal navigation between the
 * nine allowlisted portfolio pages without migrating to an SPA framework or
 * executing scripts from fetched HTML. Falls back gracefully to normal
 * multi-page navigation whenever unsupported, offline, or non-allowlisted.
 */

const ALLOWLISTED_PAGES = new Set([
  'index.html',
  'pages/developer.html',
  'pages/journey.html',
  'pages/projects.html',
  'pages/about.html',
  'pages/case-study-bingflix.html',
  'pages/case-study-insurance-mlops.html',
  'pages/case-study-fitness-tracker.html',
  'pages/case-study-sku-profitability.html',
]);

const CASE_STUDY_PAGES = new Set([
  'pages/case-study-bingflix.html',
  'pages/case-study-insurance-mlops.html',
  'pages/case-study-fitness-tracker.html',
  'pages/case-study-sku-profitability.html',
]);

const PERSISTENT_SELECTORS = [
  '#music-widget',
  '#audio-player',
  '#audio-player-native-fallback',
  '#themeToggle',
  '#cool-mj-consent-banner',
  '#cool-mj-route-announcer',
];

const SITE_BASE_URL = new URL('../../', import.meta.url);
const SITE_BASE_PATH = SITE_BASE_URL.pathname.endsWith('/')
  ? SITE_BASE_URL.pathname
  : `${SITE_BASE_URL.pathname}/`;

let initialized = false;
let currentPageKey = null;
let currentDestroy = null;
let activeController = null;
let navToken = 0;
let announcerEl = null;

/**
 * Resolve a URL to one of the 9 allowlisted canonical page keys, or null.
 * Works identically on root-local hosting and GitHub Pages /Cool-MJ/ subpaths.
 * @param {string|URL} input
 * @returns {string|null}
 */
export function resolveAllowlistedPageKey(input) {
  let url;
  try {
    url = input instanceof URL ? input : new URL(String(input), window.location.href);
  } catch {
    return null;
  }

  if (url.origin !== window.location.origin) return null;
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;

  let pathname = url.pathname;
  if (!pathname.startsWith(SITE_BASE_PATH)) {
    // Allow exact base path without trailing slash (e.g., /Cool-MJ -> index.html)
    const trimmedBase = SITE_BASE_PATH.replace(/\/$/, '');
    if (trimmedBase && pathname === trimmedBase) {
      return 'index.html';
    }
    return null;
  }

  let rel = pathname.slice(SITE_BASE_PATH.length);
  if (rel === '' || rel === '/') rel = 'index.html';
  rel = rel.replace(/^\/+/, '');

  return ALLOWLISTED_PAGES.has(rel) ? rel : null;
}

function isPersistentNode(node) {
  if (!node || node.nodeType !== Node.ELEMENT_NODE) return false;
  return PERSISTENT_SELECTORS.some((sel) => node.matches(sel) || Boolean(node.querySelector(sel)));
}

function isPageContentNode(node) {
  if (!node || node.nodeType !== Node.ELEMENT_NODE) return false;
  if (isPersistentNode(node)) return false;
  return node.matches('main, footer.bottom-container, .dev-container');
}

function isPageStylesheet(linkEl) {
  if (!linkEl || !linkEl.href) return false;
  try {
    const pathname = new URL(linkEl.href, window.location.href).pathname;
    return pathname.startsWith(`${SITE_BASE_PATH}css/pages/`) && pathname.endsWith('.css');
  } catch {
    return false;
  }
}

function ensureAnnouncer() {
  if (announcerEl && announcerEl.isConnected) return announcerEl;
  const existing = document.getElementById('cool-mj-route-announcer');
  if (existing) {
    announcerEl = existing;
    return announcerEl;
  }
  const div = document.createElement('div');
  div.id = 'cool-mj-route-announcer';
  div.setAttribute('aria-live', 'polite');
  div.setAttribute('aria-atomic', 'true');
  div.style.cssText =
    'position:fixed;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;';
  document.body.appendChild(div);
  announcerEl = div;
  return announcerEl;
}

function announceRoute(title) {
  const el = ensureAnnouncer();
  el.textContent = '';
  requestAnimationFrame(() => {
    el.textContent = title ? `Navigated to ${title}` : 'Page updated';
  });
}

function ensureFontStylesheets(parsedDoc, targetUrl) {
  const incomingLinks = Array.from(parsedDoc.head.querySelectorAll('link[rel="stylesheet"][href]'));
  const existingHrefs = new Set(
    Array.from(document.head.querySelectorAll('link[rel="stylesheet"][href]')).map((el) => el.href)
  );

  for (const link of incomingLinks) {
    const rawHref = link.getAttribute('href');
    if (!rawHref) continue;
    let resolvedHref;
    try {
      resolvedHref = new URL(rawHref, targetUrl.href).href;
    } catch {
      continue;
    }
    if (!resolvedHref.startsWith('https://fonts.googleapis.com/')) continue;
    if (existingHrefs.has(resolvedHref)) continue;

    const clone = document.createElement('link');
    clone.rel = 'stylesheet';
    clone.href = resolvedHref;
    document.head.appendChild(clone);
    existingHrefs.add(resolvedHref);
  }
}

function waitForStylesheet(linkEl, timeoutMs = 1500) {
  if (linkEl.sheet) return Promise.resolve();
  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      linkEl.removeEventListener('load', done);
      linkEl.removeEventListener('error', done);
      resolve();
    };
    linkEl.addEventListener('load', done, { once: true });
    linkEl.addEventListener('error', done, { once: true });
    setTimeout(done, timeoutMs);
  });
}

async function swapPageStylesheets(parsedDoc, targetUrl) {
  const incomingPageLinks = Array.from(parsedDoc.head.querySelectorAll('link[rel="stylesheet"][href]'))
    .map((el) => {
      const raw = el.getAttribute('href');
      if (!raw) return null;
      try {
        const resolved = new URL(raw, targetUrl.href);
        if (resolved.pathname.startsWith(`${SITE_BASE_PATH}css/pages/`) && resolved.pathname.endsWith('.css')) {
          return resolved.href;
        }
      } catch {
        return null;
      }
      return null;
    })
    .filter(Boolean);

  const desiredHrefs = new Set(incomingPageLinks);
  const currentPageLinks = Array.from(document.head.querySelectorAll('link[rel="stylesheet"][href]')).filter(
    isPageStylesheet
  );
  const existingByHref = new Map(currentPageLinks.map((el) => [el.href, el]));

  const loadPromises = [];
  for (const href of desiredHrefs) {
    if (existingByHref.has(href)) continue;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
    loadPromises.push(waitForStylesheet(link));
  }

  if (loadPromises.length) {
    await Promise.all(loadPromises);
  }

  // Remove stale page stylesheets ONLY after destination stylesheet is loaded
  for (const oldLink of currentPageLinks) {
    if (!desiredHrefs.has(oldLink.href)) {
      oldLink.remove();
    }
  }
}

function updateMetaTags(parsedDoc, targetUrl) {
  document.title = parsedDoc.title || document.title;

  const updateMeta = (selector, attr, value) => {
    if (!value) return;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      const [key, val] = attr.split('=');
      el.setAttribute(key, val);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };

  const getIncomingMeta = (selector) => parsedDoc.head.querySelector(selector)?.getAttribute('content') || '';

  const pairs = [
    ['meta[name="description"]', 'name=description'],
    ['meta[property="og:title"]', 'property=og:title'],
    ['meta[property="og:description"]', 'property=og:description'],
    ['meta[property="og:url"]', 'property=og:url'],
    ['meta[property="og:type"]', 'property=og:type'],
    ['meta[property="og:image"]', 'property=og:image'],
    ['meta[name="twitter:title"]', 'name=twitter:title'],
    ['meta[name="twitter:description"]', 'name=twitter:description'],
    ['meta[name="twitter:image"]', 'name=twitter:image'],
  ];

  for (const [selector, attr] of pairs) {
    updateMeta(selector, attr, getIncomingMeta(selector));
  }

  const incomingCanonical = parsedDoc.head.querySelector('link[rel="canonical"]')?.getAttribute('href');
  if (incomingCanonical) {
    let canonicalEl = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.rel = 'canonical';
      document.head.appendChild(canonicalEl);
    }
    try {
      canonicalEl.href = new URL(incomingCanonical, targetUrl.href).href;
    } catch {
      canonicalEl.href = incomingCanonical;
    }
  }

  // Replace inert JSON-LD structured data blocks (never executable scripts)
  document.head.querySelectorAll('script[type="application/ld+json"]').forEach((el) => el.remove());
  parsedDoc.head.querySelectorAll('script[type="application/ld+json"]').forEach((incoming) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = incoming.textContent || '';
    document.head.appendChild(script);
  });
}

function getPageScriptUrls() {
  return {
    home: new URL('../script.js', import.meta.url).href,
    subpage: new URL('../pages.js', import.meta.url).href,
    caseStudy: new URL('../case-study.js', import.meta.url).href,
    projectTracker: new URL('../analytics/project-tracker.js', import.meta.url).href,
  };
}

async function initControllerForPage(pageKey) {
  const urls = getPageScriptUrls();
  const cleanups = [];

  window.__coolMjPjaxManagedImport = true;
  try {
    if (pageKey === 'index.html') {
      const mod = await import(urls.home);
      if (typeof mod.initHomePage === 'function') {
        const cleanup = mod.initHomePage();
        if (typeof cleanup === 'function') cleanups.push(cleanup);
      }
    } else {
      const pagesMod = await import(urls.subpage);
      if (typeof pagesMod.initSubpage === 'function') {
        const cleanup = pagesMod.initSubpage();
        if (typeof cleanup === 'function') cleanups.push(cleanup);
      }

      if (CASE_STUDY_PAGES.has(pageKey)) {
        const csMod = await import(urls.caseStudy);
        if (typeof csMod.initCaseStudyExplorers === 'function') {
          const cleanup = csMod.initCaseStudyExplorers(document);
          if (typeof cleanup === 'function') cleanups.push(cleanup);
        }
      }

      if (pageKey === 'pages/projects.html') {
        const ptMod = await import(urls.projectTracker);
        if (typeof ptMod.initProjectTracker === 'function') {
          const cleanup = ptMod.initProjectTracker(document);
          if (typeof cleanup === 'function') cleanups.push(cleanup);
        }
      }
    }
  } finally {
    window.__coolMjPjaxManagedImport = false;
  }

  return () => {
    while (cleanups.length) {
      const fn = cleanups.pop();
      try {
        fn();
      } catch {
        // Ignore cleanup errors during rapid route transitions
      }
    }
  };
}

function focusNewContent() {
  const target = document.querySelector('main') || document.querySelector('h1');
  if (!target) return;
  const hadTabIndex = target.hasAttribute('tabindex');
  if (!hadTabIndex) target.setAttribute('tabindex', '-1');
  const prevOutline = target.style.outline;
  target.style.outline = 'none';
  try {
    target.focus({ preventScroll: true });
  } catch {
    // Ignore focus errors
  }
  const restore = () => {
    if (!hadTabIndex) target.removeAttribute('tabindex');
    target.style.outline = prevOutline;
  };
  target.addEventListener('blur', restore, { once: true });
}

function scrollAfterNavigation(targetUrl, isPopState, restoreScrollY) {
  if (isPopState && Number.isFinite(restoreScrollY)) {
    window.scrollTo({ top: restoreScrollY, behavior: 'auto' });
    return;
  }
  if (targetUrl.hash) {
    const id = decodeURIComponent(targetUrl.hash.slice(1));
    const el = id ? document.getElementById(id) : null;
    if (el) {
      el.scrollIntoView({ behavior: 'auto' });
      return;
    }
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function saveCurrentScrollState() {
  try {
    const prev = window.history.state && typeof window.history.state === 'object' ? window.history.state : {};
    window.history.replaceState(
      { ...prev, coolMjPjax: true, pageKey: currentPageKey, scrollY: window.scrollY || 0 },
      '',
      window.location.href
    );
  } catch {
    // Ignore History API errors
  }
}

async function navigateTo(targetUrl, options = {}) {
  const { push = true, isPopState = false, restoreScrollY = 0 } = options;
  const targetKey = resolveAllowlistedPageKey(targetUrl);
  if (!targetKey) {
    window.location.href = targetUrl.href;
    return;
  }

  // Cancel any in-flight navigation request so rapid clicks stay deterministic
  if (activeController) {
    activeController.abort();
    activeController = null;
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  activeController = controller;
  const token = ++navToken;

  try {
    const response = await fetch(targetUrl.href, {
      credentials: 'same-origin',
      headers: { Accept: 'text/html' },
      signal: controller ? controller.signal : undefined,
    });

    if (token !== navToken) return;
    if (!response.ok) {
      window.location.href = targetUrl.href;
      return;
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.toLowerCase().includes('text/html')) {
      window.location.href = targetUrl.href;
      return;
    }

    const finalUrl = response.url ? new URL(response.url, window.location.href) : targetUrl;
    const finalKey = resolveAllowlistedPageKey(finalUrl);
    if (!finalKey) {
      window.location.href = finalUrl.href;
      return;
    }

    const html = await response.text();
    if (token !== navToken) return;

    const parsedDoc = new DOMParser().parseFromString(html, 'text/html');
    const incomingNodes = Array.from(parsedDoc.body.children).filter(isPageContentNode);
    if (!incomingNodes.length) {
      window.location.href = finalUrl.href;
      return;
    }

    ensureFontStylesheets(parsedDoc, finalUrl);
    await swapPageStylesheets(parsedDoc, finalUrl);
    if (token !== navToken) return;

    // Tear down active page listeners before replacing page content
    if (typeof currentDestroy === 'function') {
      currentDestroy();
      currentDestroy = null;
    }

    if (push) {
      saveCurrentScrollState();
      const urlToPush = `${finalUrl.pathname}${finalUrl.search}${targetUrl.hash || finalUrl.hash}`;
      window.history.pushState({ coolMjPjax: true, pageKey: finalKey, scrollY: 0 }, '', urlToPush);
    }

    // Remove old page content nodes while NEVER touching persistent music/theme/consent nodes
    const oldNodes = Array.from(document.body.children).filter(isPageContentNode);
    const insertionAnchor = Array.from(document.body.children).find(isPersistentNode) || null;
    const fragment = document.createDocumentFragment();
    for (const node of incomingNodes) {
      fragment.appendChild(document.importNode(node, true));
    }

    oldNodes.forEach((node) => node.remove());
    if (insertionAnchor) {
      document.body.insertBefore(fragment, insertionAnchor);
    } else {
      document.body.appendChild(fragment);
    }

    updateMetaTags(parsedDoc, finalUrl);
    currentPageKey = finalKey;

    // Re-attach footer Privacy control inside the newly mounted footer
    if (window.coolMjAnalytics && typeof window.coolMjAnalytics.ensureFooterPrivacyControl === 'function') {
      window.coolMjAnalytics.ensureFooterPrivacyControl();
    }

    // Initialize the new page controller exactly once
    currentDestroy = await initControllerForPage(finalKey);
    if (token !== navToken) return;

    // Refresh AOS safely if present so newly mounted [data-aos] nodes reveal cleanly
    if (typeof AOS !== 'undefined') {
      if (typeof AOS.refreshHard === 'function') {
        AOS.refreshHard();
      } else if (typeof AOS.refresh === 'function') {
        AOS.refresh();
      }
    }

    scrollAfterNavigation(targetUrl, isPopState, restoreScrollY);
    if (!isPopState) {
      focusNewContent();
    }
    announceRoute(document.title);

    // Send at most ONE consent-gated page_view for the SPA-style transition
    if (window.coolMjAnalytics && typeof window.coolMjAnalytics.trackPageView === 'function') {
      window.coolMjAnalytics.trackPageView(finalUrl.pathname, document.title);
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    if (token !== navToken) return;
    window.location.href = targetUrl.href;
  } finally {
    if (activeController === controller) {
      activeController = null;
    }
  }
}

function handleDocumentClick(event) {
  if (event.defaultPrevented) return;
  if (event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
  if (!link) return;
  if (link.hasAttribute('download') || link.hasAttribute('data-no-pjax')) return;

  const targetAttr = link.getAttribute('target');
  if (targetAttr && targetAttr !== '_self') return;

  const rawHref = link.getAttribute('href') || '';
  if (!rawHref || rawHref.startsWith('#')) return;

  let targetUrl;
  try {
    targetUrl = new URL(rawHref, window.location.href);
  } catch {
    return;
  }

  const targetKey = resolveAllowlistedPageKey(targetUrl);
  if (!targetKey) return;

  // Allow native hash jumps within the same page
  if (targetKey === currentPageKey && targetUrl.hash) {
    return;
  }

  event.preventDefault();

  if (targetKey === currentPageKey && targetUrl.search === window.location.search) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  navigateTo(targetUrl, { push: true, isPopState: false });
}

function handlePopState(event) {
  const targetUrl = new URL(window.location.href);
  const targetKey = resolveAllowlistedPageKey(targetUrl);
  if (!targetKey) {
    window.location.reload();
    return;
  }

  // Same-page hash navigation via Back/Forward does not require re-fetching
  if (targetKey === currentPageKey && targetUrl.pathname === window.location.pathname) {
    const scrollY = event.state && Number.isFinite(event.state.scrollY) ? event.state.scrollY : null;
    if (scrollY !== null && !targetUrl.hash) {
      window.scrollTo({ top: scrollY, behavior: 'auto' });
    }
    return;
  }

  const restoreScrollY = event.state && Number.isFinite(event.state.scrollY) ? event.state.scrollY : 0;
  navigateTo(targetUrl, { push: false, isPopState: true, restoreScrollY });
}

/**
 * Initialize progressive same-document navigation once per session.
 * @param {{ onDestroy?: Function }} [options]
 */
export function initPjaxNav(options = {}) {
  if (typeof options.onDestroy === 'function') {
    currentDestroy = options.onDestroy;
  }

  if (initialized) return;
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (!window.history || typeof window.history.pushState !== 'function' || typeof DOMParser === 'undefined' || typeof fetch !== 'function') {
    return;
  }

  const initialKey = resolveAllowlistedPageKey(window.location.href);
  if (!initialKey) return;

  initialized = true;
  currentPageKey = initialKey;
  saveCurrentScrollState();

  document.addEventListener('click', handleDocumentClick);
  window.addEventListener('popstate', handlePopState);
}
