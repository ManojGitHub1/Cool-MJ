/**
 * @file Application Constants - Centralized configuration
 * @description Contains constant values actively used across the application
 * @author Manoj Jivanagi
 * @version 2.0.0
 * @license MIT
 */

/**
 * API endpoints
 * @constant {Object}
 */
export const API = {
  /** Formspree contact form endpoint */
  FORMSPREE: 'https://formspree.io/f/xkgqgwoj',
};

/**
 * Animation durations (in milliseconds)
 * @constant {Object}
 */
export const ANIMATION = {
  /** AOS (Animate On Scroll) animation duration */
  AOS_DURATION: 800,
};

/**
 * Element IDs
 * @constant {Object}
 */
export const ELEMENTS = {
  /** Contact form ID */
  CONTACT_FORM: 'contactForm',
};

/**
 * Error messages
 * @constant {Object}
 */
export const MESSAGES = {
  /** Form submission success */
  FORM_SUCCESS: 'Thanks for reaching out! I will get back to you soon.',
  /** Form submission error */
  FORM_ERROR: 'Oops! There was a problem submitting your form. Please try again.',
  /** Network error */
  NETWORK_ERROR: 'Oops! There was a network problem. Please check your connection and try again.',
};
