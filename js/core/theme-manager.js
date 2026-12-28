/**
 * @file Theme Manager - Centralized theme management
 * @description Handles theme switching between light and neon modes
 * with safe localStorage persistence and system-theme detection
 * @author Manoj Jivanagi
 * @version 2.1.0
 * @license MIT
 */

const VALID_THEMES = new Set(['light', 'neon']);

/**
 * ThemeManager class - Manages application theme state
 * @class
 */
export class ThemeManager {
  /**
   * Creates a ThemeManager instance
   * @param {Object} options - Configuration options
   * @param {string} [options.storageKey='siteTheme'] - localStorage key for theme
   * @param {string} [options.defaultTheme='light'] - Default theme if none saved
   * @param {string} [options.toggleButtonId='themeToggle'] - Theme toggle button ID
   * @param {boolean} [options.respectSystemPreference=true] - Use system theme preference
   */
  constructor(options = {}) {
    this.storageKey = options.storageKey || 'siteTheme';
    this.defaultTheme = VALID_THEMES.has(options.defaultTheme) ? options.defaultTheme : 'light';
    this.toggleButtonId = options.toggleButtonId || 'themeToggle';
    this.respectSystemPreference = options.respectSystemPreference !== false;

    this.themeToggle = document.getElementById(this.toggleButtonId);
    this.body = document.body;
    this.darkModeQuery = null;
    this.isInitialized = false;

    this.handleToggle = this.handleToggle.bind(this);
    this.handleSystemThemeChange = this.handleSystemThemeChange.bind(this);
  }

  /**
   * Reads a validated theme from localStorage without throwing
   * @returns {('light'|'neon'|null)} Valid stored theme or null
   */
  readStoredTheme() {
    try {
      const value = localStorage.getItem(this.storageKey);
      return VALID_THEMES.has(value) ? value : null;
    } catch (error) {
      console.warn('Failed to read saved theme:', error);
      return null;
    }
  }

  /**
   * Initializes the theme manager safely without attaching duplicate listeners
   */
  init() {
    // Re-resolve DOM references in case init() runs after DOM changes
    this.themeToggle = document.getElementById(this.toggleButtonId);
    this.body = document.body;

    const storedTheme = this.readStoredTheme();
    const themeToApply = storedTheme
      || (this.respectSystemPreference ? this.getSystemTheme() : this.defaultTheme);

    this.applyTheme(themeToApply);

    if (this.isInitialized) return;

    if (this.themeToggle) {
      this.themeToggle.addEventListener('click', this.handleToggle);
    }

    if (this.respectSystemPreference && window.matchMedia) {
      this.darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
      this.darkModeQuery.addEventListener('change', this.handleSystemThemeChange);
    }

    this.isInitialized = true;
  }

  /**
   * Removes all attached event listeners
   */
  destroy() {
    if (this.themeToggle) {
      this.themeToggle.removeEventListener('click', this.handleToggle);
    }
    if (this.darkModeQuery) {
      this.darkModeQuery.removeEventListener('change', this.handleSystemThemeChange);
      this.darkModeQuery = null;
    }
    this.isInitialized = false;
  }

  /**
   * Gets the system's preferred theme
   * @returns {('light'|'neon')} 'neon' if dark mode, 'light' otherwise
   */
  getSystemTheme() {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'neon';
      }
    } catch (error) {
      console.warn('Failed to read system theme preference:', error);
    }
    return this.defaultTheme;
  }

  /**
   * Handles system theme preference changes when no valid user preference is stored
   * @param {MediaQueryListEvent} e - Media query change event
   */
  handleSystemThemeChange(e) {
    if (!this.readStoredTheme()) {
      this.applyTheme(e.matches ? 'neon' : 'light');
    }
  }

  /**
   * Gets the saved theme or falls back to defaultTheme
   * @returns {('light'|'neon')} Valid theme name
   */
  getSavedTheme() {
    return this.readStoredTheme() || this.defaultTheme;
  }

  /**
   * Saves a valid theme to localStorage
   * @param {('light'|'neon')} theme - Theme to save
   * @returns {boolean} True if saved successfully
   */
  saveTheme(theme) {
    if (!VALID_THEMES.has(theme)) return false;
    try {
      localStorage.setItem(this.storageKey, theme);
      return true;
    } catch (error) {
      console.warn('Failed to save theme:', error);
      return false;
    }
  }

  /**
   * Applies the specified theme to the page
   * @param {('light'|'neon')} theme - Theme to apply
   */
  applyTheme(theme) {
    const safeTheme = VALID_THEMES.has(theme) ? theme : this.defaultTheme;
    if (!this.body) return;

    this.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';

    if (safeTheme === 'neon') {
      this.body.classList.remove('light-mode');
      if (this.themeToggle) {
        this.themeToggle.setAttribute('aria-pressed', 'true');
        this.themeToggle.setAttribute('aria-label', 'Switch to light mode');
      }
    } else {
      this.body.classList.add('light-mode');
      if (this.themeToggle) {
        this.themeToggle.setAttribute('aria-pressed', 'false');
        this.themeToggle.setAttribute('aria-label', 'Switch to dark mode');
      }
    }
  }

  /**
   * Gets the currently active theme
   * @returns {('light'|'neon')} Current theme
   */
  getCurrentTheme() {
    if (!this.body) return this.defaultTheme;
    return this.body.classList.contains('light-mode') ? 'light' : 'neon';
  }

  /**
   * Toggles between light and neon themes and saves preference
   */
  toggleTheme() {
    const newTheme = this.getCurrentTheme() === 'light' ? 'neon' : 'light';
    this.applyTheme(newTheme);
    this.saveTheme(newTheme);
  }

  /**
   * Click handler for theme toggle button
   * @private
   */
  handleToggle() {
    this.toggleTheme();
  }
}

export default new ThemeManager();
