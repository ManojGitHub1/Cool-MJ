/**
 * @file Homepage Script - Theme toggle and contact form functionality
 * @description Handles theme switching between light/neon modes with safe localStorage persistence
 * and manages accessible AJAX contact form submission with validation, timeout, and recovery
 * @author Manoj Jivanagi
 * @version 2.1.0
 * @license MIT
 */

import themeManager from './core/theme-manager.js';
import { initPjaxNav } from './core/pjax-nav.js';
import { getElement } from './utils/dom.js';
import { isValidEmail, isNotEmpty } from './utils/validators.js';
import { API, ANIMATION, MESSAGES, ELEMENTS } from './config/constants.js';

const FORM_TIMEOUT_MS = 12000;
const MIN_MESSAGE_LENGTH = 10;

/**
 * Initialize homepage behaviors (theme, AOS, and contact form).
 * Safe to invoke again after progressive same-document navigation.
 * @returns {Function} Cleanup function removing attached form listeners
 */
export function initHomePage() {
  // Initialize theme manager independently of external animation libraries
  themeManager.init();

  // Initialize AOS library if available
  if (typeof AOS !== 'undefined' && typeof AOS.init === 'function') {
    AOS.init({
      duration: ANIMATION.AOS_DURATION,
      once: true,
      offset: 100,
    });
  }

  // =================================================================
  // CONTACT FORM SUBMISSION
  // =================================================================

  const form = getElement(`#${ELEMENTS.CONTACT_FORM}`);
  const statusDiv = getElement('#form-status');
  const submitBtn = getElement('#submitBtn');

  if (!form) return () => {};

  const nameInput = form.querySelector('input[name="name"]');
  const emailInput = form.querySelector('input[name="email"]');
  const messageInput = form.querySelector('textarea[name="message"]');
  const honeypot = form.querySelector('input[name="_gotcha"]');
  const btnText = submitBtn?.querySelector('.btn-text') || null;
  const btnSpinner = submitBtn?.querySelector('.btn-spinner') || null;

  let isSubmitting = false;
  let activeFetchController = null;
  const fieldCleanups = [];

  /**
   * Clear error state from a form field
   * @param {HTMLElement|null} field
   */
  function clearError(field) {
    if (!field) return;
    field.setAttribute('aria-invalid', 'false');
    const formGroup = field.closest('.form-group');
    if (formGroup) {
      formGroup.classList.remove('error');
      const errorSpan = formGroup.querySelector('.error-message');
      if (errorSpan) errorSpan.textContent = '';
    }
  }

  /**
   * Show accessible inline error state on a form field
   * @param {HTMLElement|null} field
   * @param {string} message
   */
  function showError(field, message) {
    if (!field) return;
    field.setAttribute('aria-invalid', 'true');
    const formGroup = field.closest('.form-group');
    if (formGroup) {
      formGroup.classList.add('error');
      const errorSpan = formGroup.querySelector('.error-message');
      if (errorSpan) errorSpan.textContent = message;
    }
  }

  /**
   * Set status banner message safely via textContent
   * @param {string} message
   * @param {('success'|'error'|'')} type
   */
  function setStatus(message, type = '') {
    if (!statusDiv) return;
    statusDiv.textContent = message;
    statusDiv.className = type;
  }

  /**
   * Toggle button loading state
   * @param {boolean} loading
   */
  function setLoading(loading) {
    if (!submitBtn) return;
    submitBtn.disabled = loading;
    submitBtn.setAttribute('aria-busy', loading ? 'true' : 'false');
    if (btnText) {
      btnText.textContent = 'Send Message';
      btnText.style.display = loading ? 'none' : 'inline';
    }
    if (btnSpinner) {
      btnSpinner.style.display = loading ? 'inline-flex' : 'none';
    }
  }

  /**
   * Validate a single field and return whether it is valid
   * @param {HTMLElement|null} field
   * @returns {boolean}
   */
  function validateField(field) {
    if (!field) return true;
    clearError(field);

    if (field === nameInput && !isNotEmpty(field.value)) {
      showError(field, 'Name is required');
      return false;
    }

    if (field === emailInput) {
      if (!isNotEmpty(field.value)) {
        showError(field, 'Email is required');
        return false;
      }
      if (!isValidEmail(field.value)) {
        showError(field, 'Invalid email format (e.g., user@example.com)');
        return false;
      }
    }

    if (field === messageInput) {
      if (!isNotEmpty(field.value)) {
        showError(field, 'Message is required');
        return false;
      }
      if (field.value.trim().length < MIN_MESSAGE_LENGTH) {
        showError(field, `Message must be at least ${MIN_MESSAGE_LENGTH} characters`);
        return false;
      }
    }

    return true;
  }

  /**
   * Validate all contact form fields; returns false if invalid or spam
   * @returns {{ valid: boolean, spam: boolean }}
   */
  function validateContactForm() {
    if (honeypot?.value) {
      return { valid: false, spam: true };
    }

    const fields = [nameInput, emailInput, messageInput];
    let firstInvalid = null;

    for (const field of fields) {
      const ok = validateField(field);
      if (!ok && !firstInvalid) {
        firstInvalid = field;
      }
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return { valid: false, spam: false };
    }

    return { valid: true, spam: false };
  }

  [nameInput, emailInput, messageInput].forEach((field) => {
    if (!field) return;
    const onBlur = () => validateField(field);
    const onInput = () => {
      if (field.getAttribute('aria-invalid') === 'true') {
        validateField(field);
      }
    };
    field.addEventListener('blur', onBlur);
    field.addEventListener('input', onInput);
    fieldCleanups.push(() => {
      field.removeEventListener('blur', onBlur);
      field.removeEventListener('input', onInput);
    });
  });

  /**
   * Handle AJAX submission to Formspree with timeout, duplicate guard, and recovery
   * No automatic retries to prevent duplicate messages.
   * @async
   * @param {Event} event
   */
  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) return;

    setStatus('');

    const { valid, spam } = validateContactForm();
    if (spam) return;
    if (!valid) {
      setStatus('Please fix the highlighted fields before sending.', 'error');
      return;
    }

    const data = new FormData(form);
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    activeFetchController = controller;
    const timeoutId = controller ? setTimeout(() => controller.abort(), FORM_TIMEOUT_MS) : null;

    isSubmitting = true;
    setLoading(true);

    try {
      const fetchOptions = {
        method: 'POST',
        body: data,
        headers: {
          Accept: 'application/json',
        },
      };
      if (controller) fetchOptions.signal = controller.signal;

      const response = await fetch(API.FORMSPREE, fetchOptions);

      if (response.ok) {
        form.reset();
        [nameInput, emailInput, messageInput].forEach(clearError);
        setStatus(MESSAGES.FORM_SUCCESS, 'success');
        return;
      }

      if (response.status === 404) {
        setStatus('Form endpoint not found. Please verify your Formspree form ID.', 'error');
      } else if (response.status === 429) {
        setStatus('Too many requests. Your message was kept - please wait a moment and try again.', 'error');
      } else if (response.status >= 500) {
        setStatus('The server is temporarily unavailable. Your message was kept - please try again shortly.', 'error');
      } else {
        let errorMessage = MESSAGES.FORM_ERROR;
        try {
          const responseData = await response.json();
          if (responseData && Array.isArray(responseData.errors) && responseData.errors.length > 0) {
            errorMessage = responseData.errors
              .map((item) => (item && item.message ? String(item.message) : ''))
              .filter(Boolean)
              .join(', ') || MESSAGES.FORM_ERROR;
          }
        } catch {
          // Keep default error message when response body is not JSON
        }
        setStatus(errorMessage, 'error');
      }
    } catch (error) {
      if (error && error.name === 'AbortError') {
        setStatus('The request timed out. Your message was kept - please check your connection and try again.', 'error');
      } else {
        setStatus(MESSAGES.NETWORK_ERROR, 'error');
      }
    } finally {
      if (timeoutId !== null) clearTimeout(timeoutId);
      if (activeFetchController === controller) activeFetchController = null;
      isSubmitting = false;
      setLoading(false);
    }
  }

  form.addEventListener('submit', handleSubmit);

  return () => {
    form.removeEventListener('submit', handleSubmit);
    fieldCleanups.forEach((fn) => fn());
    if (activeFetchController) {
      activeFetchController.abort();
      activeFetchController = null;
    }
  };
}

if (typeof document !== 'undefined' && !window.__coolMjPjaxManagedImport) {
  const boot = () => {
    const destroy = initHomePage();
    initPjaxNav({ onDestroy: destroy });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
}
