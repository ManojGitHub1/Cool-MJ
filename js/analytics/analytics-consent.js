/**
 * @file Analytics Consent Gate (Basic Consent Mode)
 * @description Prevents Google Analytics 4 from loading or sending events
 * until the visitor explicitly grants consent. No visible UI is rendered here;
 * wire the exported/global helpers to the approved consent UI in a later step.
 */

const GA_MEASUREMENT_ID = 'G-LR1FCJTJD0';
const CONSENT_STORAGE_KEY = 'coolMjAnalyticsConsent';
const VALID_CONSENT = new Set(['granted', 'denied']);

let gaLoaded = false;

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
 * Grant analytics consent and initialize GA4
 */
export function grantConsent() {
  saveConsent('granted');
  loadGA4();
}

/**
 * Deny analytics consent and prevent GA4 from running
 */
export function denyConsent() {
  saveConsent('denied');
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
}

/**
 * Withdraw previously granted consent and clear GA cookies
 */
export function revokeConsent() {
  saveConsent('denied');
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
  clearAnalyticsCookies();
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

// Default: analytics disabled unless explicitly granted
if (isGranted()) {
  loadGA4();
} else {
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
}

if (typeof window !== 'undefined') {
  window.coolMjAnalytics = {
    getConsent,
    isGranted,
    grantConsent,
    denyConsent,
    revokeConsent,
    trackProjectInteraction,
  };
}
