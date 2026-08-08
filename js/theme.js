/**
 * theme.js — Theme toggle and initialization
 */

import { getTheme, setTheme, toggleTheme } from './utils.js';

// Initialize theme on load
document.addEventListener('DOMContentLoaded', () => {
  const theme = getTheme();
  document.documentElement.setAttribute('data-theme', theme);

  // Set up toggle button
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    const icon = toggleBtn.querySelector('.material-symbols-outlined');
    if (icon) icon.textContent = theme === 'dark' ? 'light_mode' : 'dark_mode';

    toggleBtn.addEventListener('click', () => {
      const newTheme = toggleTheme();
      const iconEl = toggleBtn.querySelector('.material-symbols-outlined');
      if (iconEl) iconEl.textContent = newTheme === 'dark' ? 'light_mode' : 'dark_mode';
    });
  }
});