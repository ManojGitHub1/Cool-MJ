/**
 * Simplified, Consent-Gated Project Link Click Tracking for GA4
 * Tracks clicks on active project links (View Code / Live Demo) only when
 * analytics consent has been explicitly granted.
 */

import { trackProjectInteraction } from './analytics-consent.js';

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.btn-project').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const targetBtn = e.currentTarget;
      if (targetBtn.disabled || targetBtn.classList.contains('disabled')) return;

      const projectCard = targetBtn.closest('.project-entry');
      if (!projectCard) return;

      const projectTitle = projectCard.querySelector('h3')?.textContent?.trim() || 'Unknown Project';
      const linkType = targetBtn.textContent.toLowerCase().includes('code') ? 'view_code' : 'live_demo';
      const linkUrl = targetBtn.getAttribute('href') ? targetBtn.href : '';

      trackProjectInteraction(projectTitle, linkType, linkUrl);
    });
  });
});
