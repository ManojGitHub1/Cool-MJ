/**
 * @file Validators - Input validation utilities
 * @description Provides validation functions for forms and user input
 * @author Manoj Jivanagi
 * @version 1.0.0
 * @license MIT
 */

/**
 * Validates an email address format
 * @param {string} email - Email address to validate
 * @returns {boolean} True if email format is valid
 * @example
 * if (isValidEmail('user@example.com')) { }
 */
export function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

/**
 * Validates if a string is not empty (after trimming)
 * @param {string} value - Value to validate
 * @returns {boolean} True if not empty
 * @example
 * if (isNotEmpty(name)) { }
 */
export function isNotEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0;
}
