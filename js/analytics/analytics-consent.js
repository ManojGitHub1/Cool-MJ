/**
 * @file Analytics Consent Gate (Basic Consent Mode)
 * @description Prevents Google Analytics 4 from loading or sending events
 * until the visitor explicitly grants consent, and provides a compact,
 * accessible, theme-compatible consent notification plus footer Privacy control.
 */

const GA_MEASUREMENT_ID = 'G-LR1FCJTJD0';
const CONSENT_STORAGE_KEY = 'coolMjAnalyticsConsent';
const VALID_CONSENT = new Set(['granted', 'denied']);
const STYLESHEET_ID = 'cool-mj-consent-styles';
const BANNER_ID = 'cool-mj-consent-banner';
const PRIVACY_LINK_CLASS = 'consent-privacy-link';

let gaLoaded = false;
let bannerEl = null;
let statusMetaEl = null;
let statusTextEl = null;
let closeBtnEl = null;
let acceptBtnEl = null;
let rejectBtnEl = null;
let lastTriggerEl = null;
let manualOpenActive = false;

/**
 * Safely read stored consent state
 * @returns {('granted'|'denied'|null)}
 */
export function getConsent() {
  try {
    const value = localStorage.getItem(CONSENT_STORAGE_KEY);
    return VALID_CONSENT.has(value) ? value : null;
  } catch {
    return null;
  }
}

/**
 * Safely persist consent state
 * @param {('granted'|'denied')} value
 * @returns {boolean}
 */
function saveConsent(value) {
  if (!VALID_CONSENT.has(value)) return false;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, value);
    return true;
  } catch {
    return false;
  }
}

/**
 * Check whether analytics consent is explicitly granted
 * @returns {boolean}
 */
export function isGranted() {
  return getConsent() === 'granted';
}

/**
 * Best-effort cleanup of GA cookies when consent is revoked
 */
function clearAnalyticsCookies() {
  try {
    const cookies = document.cookie ? document.cookie.split(';') : [];
    const host = window.location.hostname;
    for (const raw of cookies) {
      const name = raw.split('=')[0].trim();
      if (!name.startsWith('_ga')) continue;
      document.cookie = `${name}=; Max-Age=0; path=/`;
      if (host) {
        document.cookie = `${name}=; Max-Age=0; path=/; domain=${host}`;
        document.cookie = `${name}=; Max-Age=0; path=/; domain=.${host}`;
      }
    }
  } catch {
    // Ignore cookie access errors
  }
}

/**
 * Dynamically load and configure GA4 exactly once after explicit consent
 */
function loadGA4() {
  if (gaLoaded || !isGranted()) return;
  gaLoaded = true;
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }

  const config = {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  };

  if (window.location.protocol === 'https:') {
    config.cookie_flags = 'SameSite=None;Secure';
  }

  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, config);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

/**
 * Ensure the consent banner stylesheet is loaded on root and subpath hosting
 */
function ensureStylesheet() {
  if (typeof document === 'undefined' || !document.head) return;
  if (document.getElementById(STYLESHEET_ID)) return;

  try {
    const cssUrl = new URL('../../css/components/consent-banner.css', import.meta.url).href;
    const link = document.createElement('link');
    link.id = STYLESHEET_ID;
    link.rel = 'stylesheet';
    link.href = cssUrl;
    document.head.appendChild(link);
  } catch {
    // Ignore URL/DOM errors in non-browser environments
  }
}

/**
 * Update consent UI status badge and active button state
 */
function syncBannerState() {
  if (!bannerEl || !acceptBtnEl || !rejectBtnEl) return;

  const state = getConsent();
  const isAccepted = state === 'granted';
  const isRejected = state === 'denied';

  acceptBtnEl.setAttribute('aria-pressed', String(isAccepted));
  rejectBtnEl.setAttribute('aria-pressed', String(isRejected));

  if (statusMetaEl && statusTextEl) {
    if (manualOpenActive || state !== null) {
      statusMetaEl.hidden = false;
      if (isAccepted) {
        statusTextEl.textContent = 'Current choice: Accepted';
      } else if (isRejected) {
        statusTextEl.textContent = 'Current choice: Rejected';
      } else {
        statusTextEl.textContent = 'Current choice: Not set';
      }
    } else {
      statusMetaEl.hidden = true;
      statusTextEl.textContent = '';
    }
  }

  if (closeBtnEl) {
    closeBtnEl.hidden = !manualOpenActive;
  }
}

/**
 * Hide the consent notification bar and optionally restore focus
 * @param {boolean} restoreFocus
 */
function hideConsentUI(restoreFocus = false) {
  if (!bannerEl) return;
  bannerEl.hidden = true;
  manualOpenActive = false;

  if (restoreFocus && lastTriggerEl && lastTriggerEl.isConnected) {
    try {
      lastTriggerEl.focus();
    } catch {
      // Ignore focus errors
    }
  }
  lastTriggerEl = null;
}

/**
 * Build the consent notification bar using safe DOM APIs
 * @returns {HTMLElement|null}
 */
function ensureBannerElement() {
  if (typeof document === 'undefined' || !document.body) return null;
  if (bannerEl && bannerEl.isConnected) return bannerEl;

  const existing = document.getElementById(BANNER_ID);
  if (existing) {
    bannerEl = existing;
    statusMetaEl = existing.querySelector('.consent-meta');
    statusTextEl = existing.querySelector('.consent-status');
    closeBtnEl = existing.querySelector('[data-consent-action="close"]');
    acceptBtnEl = existing.querySelector('[data-consent-action="accept"]');
    rejectBtnEl = existing.querySelector('[data-consent-action="reject"]');
    return bannerEl;
  }

  const aside = document.createElement('aside');
  aside.id = BANNER_ID;
  aside.className = 'consent-banner';
  aside.setAttribute('role', 'dialog');
  aside.setAttribute('aria-modal', 'false');
  aside.setAttribute('aria-labelledby', 'cool-mj-consent-title');
  aside.setAttribute('aria-describedby', 'cool-mj-consent-copy');
  aside.hidden = true;

  const title = document.createElement('h2');
  title.id = 'cool-mj-consent-title';
  title.className = 'consent-sr-only';
  title.textContent = 'Analytics privacy preferences';

  const header = document.createElement('div');
  header.className = 'consent-banner-header';

  const copy = document.createElement('p');
  copy.id = 'cool-mj-consent-copy';
  copy.className = 'consent-copy';
  copy.textContent =
    'This site uses optional Google Analytics for basic visit insights and project link clicks. No ads, form contents, or music/theme tracking.';

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'consent-close';
  closeBtn.dataset.consentAction = 'close';
  closeBtn.setAttribute('aria-label', 'Close privacy preferences');
  closeBtn.textContent = '×';
  closeBtn.hidden = true;

  header.appendChild(copy);
  header.appendChild(closeBtn);

  const meta = document.createElement('div');
  meta.className = 'consent-meta';
  meta.hidden = true;

  const status = document.createElement('span');
  status.className = 'consent-status';
  status.setAttribute('aria-live', 'polite');
  meta.appendChild(status);

  const actions = document.createElement('div');
  actions.className = 'consent-actions';

  const rejectBtn = document.createElement('button');
  rejectBtn.type = 'button';
  rejectBtn.className = 'consent-btn';
  rejectBtn.dataset.consentAction = 'reject';
  rejectBtn.textContent = 'Reject';

  const acceptBtn = document.createElement('button');
  acceptBtn.type = 'button';
  acceptBtn.className = 'consent-btn';
  acceptBtn.dataset.consentAction = 'accept';
  acceptBtn.textContent = 'Accept';

  actions.appendChild(rejectBtn);
  actions.appendChild(acceptBtn);

  aside.appendChild(title);
  aside.appendChild(header);
  aside.appendChild(meta);
  aside.appendChild(actions);

  rejectBtn.addEventListener('click', () => {
    if (isGranted()) {
      revokeConsent();
    } else {
      denyConsent();
    }
    hideConsentUI(true);
  });

  acceptBtn.addEventListener('click', () => {
    grantConsent();
    hideConsentUI(true);
  });

  closeBtn.addEventListener('click', () => {
    hideConsentUI(true);
  });

  aside.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && manualOpenActive) {
      event.preventDefault();
      hideConsentUI(true);
    }
  });

  document.body.appendChild(aside);

  bannerEl = aside;
  statusMetaEl = meta;
  statusTextEl = status;
  closeBtnEl = closeBtn;
  acceptBtnEl = acceptBtn;
  rejectBtnEl = rejectBtn;
  return bannerEl;
}

/**
 * Append a discreet Privacy control to the existing page footer
 */
function ensureFooterPrivacyControl() {
  if (typeof document === 'undefined') return;
  if (document.querySelector(`.${PRIVACY_LINK_CLASS}`)) return;

  const footer = document.querySelector('footer.bottom-container, footer.dev-footer');
  if (!footer) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'consent-footer-control';

  const privacyBtn = document.createElement('button');
  privacyBtn.type = 'button';
  privacyBtn.className = PRIVACY_LINK_CLASS;
  privacyBtn.setAttribute('aria-haspopup', 'dialog');
  privacyBtn.setAttribute('aria-controls', BANNER_ID);
  privacyBtn.textContent = 'Privacy';

  privacyBtn.addEventListener('click', () => {
    lastTriggerEl = privacyBtn;
    openConsentUI();
  });

  wrapper.appendChild(privacyBtn);
  footer.appendChild(wrapper);
}

/**
 * Open the consent notification bar (used by the footer Privacy control)
 */
export function openConsentUI() {
  ensureStylesheet();
  const el = ensureBannerElement();
  if (!el) return;

  manualOpenActive = true;
  if (!lastTriggerEl && document.activeElement instanceof HTMLElement) {
    lastTriggerEl = document.activeElement;
  }

  syncBannerState();
  el.hidden = false;

  const state = getConsent();
  const focusTarget = state === 'granted' ? acceptBtnEl : rejectBtnEl;
  if (focusTarget) {
    try {
      focusTarget.focus();
    } catch {
      // Ignore focus errors
    }
  }
}

/**
 * Grant analytics consent and initialize GA4
 */
export function grantConsent() {
  saveConsent('granted');
  if (!isGranted()) {
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
    syncBannerState();
    return;
  }
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
  loadGA4();
  syncBannerState();
}

/**
 * Deny analytics consent and prevent GA4 from running
 */
export function denyConsent() {
  saveConsent('denied');
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
  syncBannerState();
}

/**
 * Withdraw previously granted consent and clear GA cookies
 */
export function revokeConsent() {
  saveConsent('denied');
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
  clearAnalyticsCookies();
  syncBannerState();
}

/**
 * Track meaningful project link click events only when consent is granted
 * @param {string} projectName
 * @param {('view_code'|'live_demo')} action
 * @param {string} linkUrl
 */
export function trackProjectInteraction(projectName, action, linkUrl) {
  if (!isGranted() || typeof window.gtag !== 'function') return;
  window.gtag('event', 'project_interaction', {
    project_name: projectName,
    action,
    link_url: linkUrl,
    page_path: window.location.pathname,
  });
}

/**
 * Send a single page_view event for a same-document route transition.
 * Strictly no-ops unless consent is explicitly granted and gtag is loaded.
 * @param {string} pagePath
 * @param {string} pageTitle
 */
export function trackPageView(pagePath, pageTitle) {
  if (!isGranted() || typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_path: pagePath || window.location.pathname,
    page_title: pageTitle || document.title,
    page_location: window.location.href,
  });
}

/**
 * Initialize footer control and show the banner only when consent is unset
 */
function initConsentUI() {
  ensureStylesheet();
  ensureFooterPrivacyControl();
  if (getConsent() === null) {
    const el = ensureBannerElement();
    if (el) {
      manualOpenActive = false;
      syncBannerState();
      el.hidden = false;
    }
  }
}

// Default: analytics disabled unless explicitly granted
if (typeof window !== 'undefined') {
  if (isGranted()) {
    loadGA4();
  } else {
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
  }

  ensureStylesheet();

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initConsentUI, { once: true });
    } else {
      initConsentUI();
    }
  }

  window.coolMjAnalytics = {
    getConsent,
    isGranted,
    grantConsent,
    denyConsent,
    revokeConsent,
    trackProjectInteraction,
    trackPageView,
    ensureFooterPrivacyControl,
    openConsentUI,
  };
}
