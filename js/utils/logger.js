/**
 * @file Logger Utilities - Centralized logging system
 * @description Provides structured console logging helpers
 * @author Manoj Jivanagi
 * @version 1.0.0
 * @license MIT
 */

/**
 * Logging configuration
 * @type {Object}
 */
const config = {
  /** Prefix for all log messages */
  prefix: '[Portfolio]',
};

/**
 * Logs an informational message
 * @param {...any} args - Arguments to log
 * @example
 * info('User clicked button');
 */
export function info(...args) {
  console.log(`${config.prefix} ℹ️`, ...args);
}

/**
 * Logs an error message
 * @param {...any} args - Arguments to log
 * @example
 * error('Form submission failed:', error);
 */
export function error(...args) {
  console.error(`${config.prefix} ❌`, ...args);
}
