/**
 * Simplified, Consent-Gated Project Link Click Tracking for GA4
 * Tracks clicks on active project links (View Code / Live Demo) only when
 * analytics consent has been explicitly granted.
 */

import { trackProjectInteraction } from './analytics-consent.js';

export function initProjectTracker(root = document) {
  const cleanups = [];
  const buttons = root.querySelectorAll('.btn-project');

  buttons.forEach((btn) => {
    if (btn.dataset.trackerBound === 'true') return;
    btn.dataset.trackerBound = 'true';

    const handler = (e) => {
      const targetBtn = e.currentTarget;
      if (targetBtn.disabled || targetBtn.classList.contains('disabled')) return;

      const projectCard = targetBtn.closest('.project-entry');
      if (!projectCard) return;

      const projectTitle = projectCard.querySelector('h3')?.textContent?.trim() || 'Unknown Project';
      const linkType = targetBtn.textContent.toLowerCase().includes('code') ? 'view_code' : 'live_demo';
      const linkUrl = targetBtn.getAttribute('href') ? targetBtn.href : '';

      trackProjectInteraction(projectTitle, linkType, linkUrl);
    };

    btn.addEventListener('click', handler);
    cleanups.push(() => {
      btn.removeEventListener('click', handler);
      delete btn.dataset.trackerBound;
    });
  });

  return () => {
    cleanups.forEach((fn) => fn());
  };
}

if (typeof document !== 'undefined' && !window.__coolMjPjaxManagedImport) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initProjectTracker(document), { once: true });
  } else {
    initProjectTracker(document);
  }
}
