/**
 * main.js — Landing page logic
 */

import { getEl, setText, escapeHtml, debounce, fetchJSON, getStorage } from './utils.js';
import './theme.js';

document.addEventListener('DOMContentLoaded', async () => {
  console.log('🏠 BCA Portal — Landing page loaded');

  // ─── Notices ──────────────────────────────────────────────
  const noticesContainer = getEl('notices-container');
  if (noticesContainer) {
    try {
      const notices = await fetchJSON('data/notices.json');
      const recent = notices.slice(0, 3);
      noticesContainer.innerHTML = recent.map(n => `
        <div class="card p-md border-l-4 border-secondary-container">
          <div class="flex justify-between items-start gap-sm">
            <div>
              <span class="badge badge-${n.type || 'primary'}">${n.type || 'General'}</span>
              <h3 class="heading-sm mt-sm">${escapeHtml(n.title)}</h3>
              <p class="body-sm text-muted mt-xs">${escapeHtml(n.content.substring(0, 100))}...</p>
            </div>
            <span class="caption text-muted">${timeAgo(n.date)}</span>
          </div>
        </div>
      `).join('');
    } catch (e) {
      noticesContainer.innerHTML = `<p class="text-muted">No notices available.</p>`;
    }
  }

  // ─── Search ────────────────────────────────────────────────
  const searchInput = getEl('search-input');
  const searchResults = getEl('search-results');
  if (searchInput && searchResults) {
    const performSearch = debounce(async (query) => {
      if (!query.trim()) {
        searchResults.innerHTML = '';
        return;
      }
      try {
        const syllabus = await fetchJSON('data/syllabus.json');
        const results = [];
        Object.values(syllabus).forEach(sem => {
          sem.subjects.forEach(subject => {
            if (subject.title.toLowerCase().includes(query.toLowerCase()) ||
                subject.code.toLowerCase().includes(query.toLowerCase())) {
              results.push(subject);
            }
          });
        });
        searchResults.innerHTML = results.length ? results.map(r => `
          <a href="subject.html?code=${r.code}" class="card p-sm hover:border-primary">
            <span class="font-semibold">${r.code}</span>
            <span class="text-muted">${escapeHtml(r.title)}</span>
          </a>
        `).join('') : `<p class="text-muted">No results found.</p>`;
      } catch (e) {
        searchResults.innerHTML = '<p class="text-muted">Search unavailable.</p>';
      }
    }, 300);
    searchInput.addEventListener('input', (e) => performSearch(e.target.value));
  }

  // ─── Quick Stats ────────────────────────────────────────────
  const statsContainer = getEl('stats-container');
  if (statsContainer) {
    try {
      const syllabus = await fetchJSON('data/syllabus.json');
      let totalSubjects = 0;
      Object.values(syllabus).forEach(sem => totalSubjects += sem.subjects.length);
      statsContainer.innerHTML = `
        <div class="grid grid-cols-2 gap-md text-center">
          <div class="card p-md">
            <span class="heading-lg text-primary">${totalSubjects}</span>
            <p class="text-muted">Subjects</p>
          </div>
          <div class="card p-md">
            <span class="heading-lg text-primary">${Object.keys(syllabus).length}</span>
            <p class="text-muted">Semesters</p>
          </div>
        </div>
      `;
    } catch (e) {
      statsContainer.innerHTML = '';
    }
  }
});