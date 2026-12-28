/**
 * @file Subpages Script - Theme toggle and AOS initialization for all subpages
 * @description Handles theme switching and scroll animations for developer, projects, and about pages
 * @author Manoj Jivanagi
 * @version 2.0.0
 * @license MIT
 */

import { ThemeManager } from './core/theme-manager.js';
import { ANIMATION } from './config/constants.js';

document.addEventListener("DOMContentLoaded", function() {
  // Initialize theme manager independently of external animation libraries
  const themeManager = new ThemeManager();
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
});