// ============================================================
// STATE
// ============================================================
let state = {
  view: 'home',
  semId: null,
  subjectKey: null,
  unitIdx: null,
};

// ============================================================
// NAVIGATION
// ============================================================
function showView(id) {
  document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));
  const target = document.getElementById(`view-${id}`);
  if (target) target.classList.add('active');
  state.view = id;
  // Update bottom nav active state (only for index.html)
  document.querySelectorAll('.bottom-nav .nav-item').forEach((el) => {
    el.classList.toggle('active', el.getAttribute('href') === 'index.html' && (id === 'home'));
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHome() {
  state.semId = null;
  state.subjectKey = null;
  state.unitIdx = null;
  closePDF();
  showView('home');
  renderHome();
}

function goToSemester() {
  closePDF();
  showView('semester');
  renderSemester(state.semId);
}

function goToSubject() {
  closePDF();
  showView('subject');
  renderSubject(state.semId, state.subjectKey);
}

// ============================================================
// RENDER FUNCTIONS
// ============================================================

// --- HOME ---
function renderHome() {
  const grid = document.getElementById('semester-grid');
  grid.innerHTML = '';
  for (let i = 1; i <= 8; i++) {
    const sem = DATA[i];
    if (!sem) continue;
    const count = Object.keys(sem.subjects).length;
    const div = document.createElement('div');
    div.className = 'card card-hover sem-card';
    div.innerHTML = `
      <div class="flex justify-between items-start">
        <span class="text-2xl font-bold">${i}</span>
        <span class="badge-soft">${count} subjects</span>
      </div>
      <h3 class="font-semibold">${sem.name}</h3>
      <span class="text-xs text-[var(--text-secondary)]">${count > 0 ? '📖 Browse' : '⏳ Coming soon'}</span>
    `;
    div.onclick = () => openSemester(i);
    grid.appendChild(div);
  }
}

// --- SEMESTER ---
function openSemester(id) {
  state.semId = id;
  showView('semester');
  renderSemester(id);
}

function renderSemester(id) {
  const sem = DATA[id];
  if (!sem) return;
  document.getElementById('semester-title').textContent = sem.name;
  const container = document.getElementById('subject-list');
  container.innerHTML = '';
  const keys = Object.keys(sem.subjects);
  if (keys.length === 0) {
    container.innerHTML = `<div class="py-8 text-center text-[var(--text-secondary)]"><i class="bi bi-inbox"></i> No subjects available yet.</div>`;
    return;
  }
  keys.forEach(key => {
    const sub = sem.subjects[key];
    const div = document.createElement('div');
    div.className = 'subject-item';
    div.innerHTML = `
      <div>
        <div class="font-medium">${key}</div>
        <div class="text-xs text-[var(--text-secondary)]">${sub.credits || ''}</div>
      </div>
      <i class="bi bi-chevron-right text-[var(--text-secondary)]"></i>
    `;
    div.onclick = () => openSubject(id, key);
    container.appendChild(div);
  });
}

// --- SUBJECT ---
function openSubject(semId, subjectKey) {
  state.semId = semId;
  state.subjectKey = subjectKey;
  showView('subject');
  renderSubject(semId, subjectKey);
}

function renderSubject(semId, subjectKey) {
  const sem = DATA[semId];
  if (!sem) return;
  const sub = sem.subjects[subjectKey];
  if (!sub) return;
  document.getElementById('subject-title').textContent = subjectKey;
  document.getElementById('subject-credits').textContent = sub.credits || '';
  const container = document.getElementById('unit-list');
  container.innerHTML = '';
  sub.units.forEach((unit, idx) => {
    const div = document.createElement('div');
    div.className = 'unit-item';
    div.innerHTML = `
      <span>${unit.title}</span>
      <span class="text-sm text-[var(--text-secondary)]">${unit.items.length} items <i class="bi bi-chevron-right"></i></span>
    `;
    div.onclick = () => openUnit(semId, subjectKey, idx);
    container.appendChild(div);
  });
}

// --- UNIT ---
function openUnit(semId, subjectKey, unitIdx) {
  state.semId = semId;
  state.subjectKey = subjectKey;
  state.unitIdx = unitIdx;
  showView('unit');
  renderUnit(semId, subjectKey, unitIdx);
}

function renderUnit(semId, subjectKey, unitIdx) {
  const sem = DATA[semId];
  if (!sem) return;
  const sub = sem.subjects[subjectKey];
  if (!sub) return;
  const unit = sub.units[unitIdx];
  if (!unit) return;
  document.getElementById('unit-title').textContent = unit.title;
  const container = document.getElementById('subitem-list');
  container.innerHTML = '';
  if (unit.items.length === 0) {
    container.innerHTML = `<span class="text-[var(--text-secondary)]"><i class="bi bi-file-earmark-slash"></i> No resources yet.</span>`;
    return;
  }
  unit.items.forEach(item => {
    const chip = document.createElement('span');
    chip.className = 'pdf-chip';
    if (item.file) {
      chip.classList.add('clickable');
      chip.innerHTML = `<i class="bi bi-filetype-pdf"></i> ${item.label}`;
      chip.onclick = () => openPDF(item.file);
    } else {
      chip.classList.add('coming-soon');
      chip.innerHTML = `<i class="bi bi-clock"></i> ${item.label}`;
    }
    container.appendChild(chip);
  });
}

// ============================================================
// PDF VIEWER
// ============================================================
function openPDF(filePath) {
  const wrapper = document.getElementById('pdf-viewer-wrapper');
  const iframe = document.getElementById('pdf-viewer');
  iframe.src = filePath;
  wrapper.style.display = 'block';
  // Scroll to the viewer
  wrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closePDF() {
  const wrapper = document.getElementById('pdf-viewer-wrapper');
  const iframe = document.getElementById('pdf-viewer');
  iframe.src = '';
  wrapper.style.display = 'none';
}

// ============================================================
// THEME TOGGLE
// ============================================================
function toggleTheme() {
  const html = document.documentElement;
  html.classList.toggle('dark');
  const icon = document.getElementById('theme-icon');
  if (html.classList.contains('dark')) {
    icon.className = 'bi bi-sun-fill';
  } else {
    icon.className = 'bi bi-moon-fill';
  }
  localStorage.setItem('bca-theme', html.classList.contains('dark') ? 'dark' : 'light');
}

function loadTheme() {
  const saved = localStorage.getItem('bca-theme');
  const icon = document.getElementById('theme-icon');
  if (saved === 'dark') {
    document.documentElement.classList.add('dark');
    icon.className = 'bi bi-sun-fill';
  } else {
    document.documentElement.classList.remove('dark');
    icon.className = 'bi bi-moon-fill';
  }
}

// ============================================================
// INIT
// ============================================================
loadTheme();
renderHome();