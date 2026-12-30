/**
 * @file DOM Utilities - Helper functions for DOM manipulation
 * @description Provides safe wrapper functions for common DOM operations
 * @author Manoj Jivanagi
 * @version 1.0.0
 * @license MIT
 */

/**
 * Safely selects a DOM element by ID or selector
 * @param {string} selector - CSS selector or element ID
 * @param {Element} [context=document] - Context to search within
 * @returns {Element|null} The selected element or null
 * @example
 * const button = getElement('#submitBtn');
 */
export function getElement(selector, context = document) {
  try {
    return context.querySelector(selector);
  } catch (error) {
    console.warn(`Failed to select element: ${selector}`, error);
    return null;
  }
}
