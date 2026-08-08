/**
 * semesters.js — Semesters page logic
 */

import { fetchJSON, getEl, setText, escapeHtml } from './utils.js';
import './theme.js';

// Semester icons
const SEMESTER_ICONS = ['looks_one', 'looks_two', 'looks_3', 'looks_4', 'looks_5', 'looks_6', 'looks_7', 'looks_8'];

document.addEventListener('DOMContentLoaded', async () => {
  const grid = getEl('semester-grid');
  if (!grid) return;

  try {
    const syllabus = await fetchJSON('data/syllabus.json');
    const semesters = Object.keys(syllabus);

    grid.innerHTML = semesters.map((sem, idx) => {
      const subjects = syllabus[sem].subjects || [];
      const icon = SEMESTER_ICONS[idx] || 'school';
      const semNumber = idx + 1;
      const subjectTags = subjects.slice(0, 3).map(s => `<span class="tag">${escapeHtml(s.code)}</span>`).join('');

      return `
        <div class="card semester-card flex flex-col h-full">
          <div class="flex justify-between items-start mb-sm pb-sm border-b border-outline-variant">
            <div>
              <div class="flex items-center gap-2">
                <div class="icon-wrap">
                  <span class="material-symbols-outlined" data-weight="fill">${icon}</span>
                </div>
                <h2 class="heading-lg text-on-surface">${semNumber}${getOrdinal(semNumber)} Semester</h2>
              </div>
              <p class="body-sm text-muted">${escapeHtml(syllabus[sem].description || '')}</p>
            </div>
            <span class="badge badge-primary">${subjects.length} Subjects</span>
          </div>
          <div class="flex flex-wrap gap-xs mb-md">${subjectTags}</div>
          <div class="featured-resource mb-md">
            <h4 class="label-md text-on-surface mb-xs flex items-center gap-1">
              <span class="material-symbols-outlined text-sm">star</span> Featured Resources
            </h4>
            <ul class="body-sm text-muted space-y-1">
              <li class="flex items-center gap-2">
                <span class="material-symbols-outlined text-sm">description</span>
                ${escapeHtml(syllabus[sem].featured?.[0] || 'Coming soon...')}
              </li>
            </ul>
          </div>
          <button class="btn-primary w-full justify-center mt-auto">
            View Semester <span class="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      `;
    }).join('');

  } catch (e) {
    grid.innerHTML = `<p class="text-muted">Failed to load semesters.</p>`;
    console.error(e);
  }
});

function getOrdinal(n) {
  if (n === 1) return 'st';
  if (n === 2) return 'nd';
  if (n === 3) return 'rd';
  return 'th';
}