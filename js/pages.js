/**
 * @file Subpages Script - Theme toggle and AOS initialization for all subpages
 * @description Handles theme switching and scroll animations for developer, projects, and about pages
 * @author Manoj Jivanagi
 * @version 2.0.0
 * @license MIT
 */

import themeManager from './core/theme-manager.js';
import { initPjaxNav } from './core/pjax-nav.js';
import { ANIMATION } from './config/constants.js';

/**
 * Initialize shared subpage behaviors (theme and AOS).
 * Safe to invoke again after progressive same-document navigation.
 * @returns {Function} Cleanup callback
 */
export function initSubpage() {
  // Initialize theme manager independently of external animation libraries
  themeManager.init();

  // Initialize AOS library if available
  if (typeof AOS !== 'undefined' && typeof AOS.init === 'function') {
    AOS.init({
      duration: ANIMATION.AOS_DURATION,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }

  return () => {};
}

if (typeof document !== 'undefined' && !window.__coolMjPjaxManagedImport) {
  const boot = () => {
    const destroy = initSubpage();
    initPjaxNav({ onDestroy: destroy });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
}