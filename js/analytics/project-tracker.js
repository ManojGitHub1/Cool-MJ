/**
 * Simplified Project Link Click Tracking for Google Analytics 4
 * Tracks clicks on active project links (View Code / Live Demo).
 */

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.btn-project').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const targetBtn = e.currentTarget;
      if (targetBtn.classList.contains('disabled')) return;

      const projectCard = targetBtn.closest('.project-entry');
      if (!projectCard) return;

      const projectTitle = projectCard.querySelector('h3')?.textContent || 'Unknown Project';
      const linkType = targetBtn.textContent.toLowerCase().includes('code') ? 'view_code' : 'live_demo';

      if (typeof gtag === 'function') {
        gtag('event', 'project_interaction', {
          project_name: projectTitle,
          action: linkType,
          link_url: targetBtn.href,
          page_path: window.location.pathname
        });
      }
    });
  });
});
