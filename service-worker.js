/**
 * Cool-MJ Service Worker Retirement Script
 *
 * Keeps the original service worker URL alive so returning visitors who have
 * an older Cool-MJ service worker installed automatically receive this update.
 *
 * Behavior:
 * - Immediately activates via skipWaiting().
 * - Deletes ONLY Cache Storage entries prefixed with "cool-mj-".
 * - Unregisters ONLY this service worker registration.
 * - Does NOT intercept fetch requests.
 * - Does NOT forcibly reload client pages.
 * - Does NOT touch localStorage, sessionStorage, cookies, or unrelated caches.
 *
 * Eventual removal criteria (do NOT delete on a fixed date alone):
 * Remove only after extended production operation on master, verification
 * that legacy v1.0.x cached-client traffic is negligible, and explicit
 * product owner approval.
 */

const COOL_MJ_CACHE_PREFIX = 'cool-mj-';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((name) => name.startsWith(COOL_MJ_CACHE_PREFIX))
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.registration.unregister())
  );
});
