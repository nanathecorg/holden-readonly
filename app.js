const docNav = document.getElementById('docNav');
const content = document.getElementById('content');
const titleEl = document.getElementById('title');
const crumb = document.getElementById('crumb');
const search = document.getElementById('search');
const dashboardView = document.getElementById('dashboardView');
const collectionView = document.getElementById('collectionView');
const docView = document.getElementById('docView');
const navButtons = [...document.querySelectorAll('.main-nav-btn')];

let manifest = [];
let docs = new Map();
let currentDocPath = '';
let currentView = 'dashboard';

function setMainNav(view) {
  currentView = view;
  navButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.view === view));
}

function showView(view) {
  setMainNav(view);
  dashboardView.classList.toggle('hidden', view !== 'dashboard');
  collectionView.classList.toggle('hidden', !['programs', 'canvas', 'calendar', 'tasks', 'docs'].includes(view));
  docView.classList.toggle('hidden', view !== 'doc');
}

function parseMarkdown(md) {
  const lines = md.split('\n');
  const title = (lines.find(l => l.startsWith('# ')) || '').replace(/^# /, '').trim() || 'Untitled';
  const items = [];
  let current = null;
  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith('## ')) {
      if (current) items.push(current);
      current = { heading: line.replace(/^## /, '').trim(), bullets: [], paragraphs: [] };
    } else if (line.startsWith('- ')) {
      if (!current) current = { heading: '', bullets: [], paragraphs: [] };
      current.bullets.push(line.replace(/^- /, '').trim());
    } else if (line && !line.startsWith('#')) {
      if (!current) current = { heading: '', bullets: [], paragraphs: [] };
      current.paragraphs.push(line);
    }
  }
  if (current) items.push(current);
  return { title, items };
}

function filteredManifest() {
  const q = search.value.trim().toLowerCase();
  if (!q) return manifest;
  return manifest.filter(item =>
    item.path.toLowerCase().includes(q) ||
    item.title.toLowerCase().includes(q) ||
    item.section.toLowerCase().includes(q)
  );
}

function renderDocNav() {
  const items = filteredManifest();
  docNav.innerHTML = '';
  for (const item of items) {
    const a = document.createElement('a');
    a.href = `#doc:${encodeURIComponent(item.path)}`;
    a.className = 'doc-link' + (item.path === currentDocPath ? ' active' : '');
    a.textContent = `${item.section} · ${item.title}`;
    docNav.appendChild(a);
  }
}

function buildCards(items) {
  if (!items.length) return '<div class="empty">Nothing here yet.</div>';
  return `<div class="card-grid">${items.map((item, idx) => `
    <article class="card ${item.path ? 'click-card' : ''}" ${item.path ? `data-doc-path="${item.path}"` : ''}>
      ${item.section ? `<div class="chip">${item.section}</div>` : ''}
      ${item.heading ? `<h3>${item.heading}</h3>` : item.title ? `<h3>${item.title}</h3>` : `<h3>Item ${idx + 1}</h3>`}
      ${item.paragraphs?.slice(0, 2).map(p => `<p>${p}</p>`).join('') || ''}
      ${item.bullets?.length ? `<ul>${item.bullets.slice(0, 6).map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
    </article>
  `).join('')}</div>`;
}

function sectionDocs(sectionName) {
  return manifest.filter(x => x.section.toLowerCase() === sectionName.toLowerCase());
}

function renderCollection(sectionName, label) {
  showView(sectionName.toLowerCase());
  const items = sectionDocs(label).map(doc => {
    const parsed = docs.get(doc.path) || { items: [] };
    if (!parsed.items.length) {
      return { title: doc.title, paragraphs: ['Open to view details.'], bullets: [], path: doc.path, section: label };
    }
    return parsed.items.map(item => ({ ...item, path: doc.path, title: doc.title, section: label }));
  }).flat();
  titleEl.textContent = label;
  crumb.textContent = `Holden / ${label}`;
  collectionView.innerHTML = `<div class="section-title">${label}</div>${buildCards(items)}`;
  bindCardClicks();
}

function renderDashboard() {
  showView('dashboard');
  const programs = sectionDocs('Programs');
  const canvas = sectionDocs('Canvas');
  const calendar = sectionDocs('Calendar');
  const tasks = sectionDocs('Tasks');

  titleEl.textContent = 'Dashboard';
  crumb.textContent = 'Holden';

  dashboardView.innerHTML = `
    <div class="dashboard-grid">
      <div class="stack">
        <section class="card">
          <div class="section-title">Overview</div>
          <h3>Workspace surfaces</h3>
          <p>This is a read-only app view of Holden’s workspace. Use the sections to move through programs, canvas, calendar, and tasks like a real product instead of raw markdown.</p>
        </section>
        <section class="card">
          <div class="section-title">Quick access</div>
          ${buildCards([
            ...programs.slice(0, 2).map(x => ({ title: x.title, paragraphs: ['Program view'], bullets: [], path: x.path, section: 'Programs' })),
            ...canvas.slice(0, 1).map(x => ({ title: x.title, paragraphs: ['Canvas view'], bullets: [], path: x.path, section: 'Canvas' })),
            ...calendar.slice(0, 1).map(x => ({ title: x.title, paragraphs: ['Calendar view'], bullets: [], path: x.path, section: 'Calendar' })),
            ...tasks.slice(0, 1).map(x => ({ title: x.title, paragraphs: ['Task view'], bullets: [], path: x.path, section: 'Tasks' }))
          ])}
        </section>
      </div>
      <div class="stack">
        <div class="stat-row">
          <section class="stat-card"><div class="section-title">Programs</div><div class="stat-number">${programs.length}</div><p class="muted">Program docs</p></section>
          <section class="stat-card"><div class="section-title">Canvas</div><div class="stat-number">${canvas.length}</div><p class="muted">Canvas docs</p></section>
          <section class="stat-card"><div class="section-title">Calendar</div><div class="stat-number">${calendar.length}</div><p class="muted">Calendar docs</p></section>
        </div>
        <section class="card">
          <div class="section-title">Tasks</div>
          ${buildCards(tasks.map(x => {
            const parsed = docs.get(x.path) || { items: [] };
            const first = parsed.items[0] || { title: x.title, bullets: [], paragraphs: [] };
            return { title: x.title, heading: first.heading || x.title, bullets: first.bullets || [], paragraphs: first.paragraphs || [], path: x.path, section: 'Tasks' };
          }))}
        </section>
      </div>
    </div>
  `;
  bindCardClicks();
}

async function loadDoc(path) {
  currentDocPath = path;
  renderDocNav();
  const md = await fetch(path).then(r => r.text());
  content.innerHTML = marked.parse(md);
  titleEl.textContent = path.split('/').pop().replace(/\.md$/, '');
  crumb.textContent = `Holden / ${path}`;
  showView('doc');
}

function bindCardClicks() {
  document.querySelectorAll('[data-doc-path]').forEach(el => {
    el.addEventListener('click', () => {
      const path = el.getAttribute('data-doc-path');
      if (path) {
        location.hash = `doc:${encodeURIComponent(path)}`;
      }
    });
  });
}

async function primeDocs() {
  for (const item of manifest) {
    const md = await fetch(item.path).then(r => r.text());
    docs.set(item.path, parseMarkdown(md));
  }
}

function route() {
  const hash = location.hash.slice(1);
  if (!hash) return renderDashboard();
  if (hash.startsWith('doc:')) return loadDoc(decodeURIComponent(hash.slice(4)));
  if (hash === 'programs') return renderCollection('programs', 'Programs');
  if (hash === 'canvas') return renderCollection('canvas', 'Canvas');
  if (hash === 'calendar') return renderCollection('calendar', 'Calendar');
  if (hash === 'tasks') return renderCollection('tasks', 'Tasks');
  if (hash === 'docs') {
    showView('docs');
    titleEl.textContent = 'All docs';
    crumb.textContent = 'Holden / All docs';
    collectionView.innerHTML = `<div class="section-title">All docs</div>${buildCards(manifest.map(x => ({ title: x.title, paragraphs: [x.path], bullets: [], path: x.path, section: x.section })))} `;
    bindCardClicks();
    return;
  }
  renderDashboard();
}

navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const view = btn.dataset.view;
    location.hash = view === 'dashboard' ? '' : view;
  });
});

search.addEventListener('input', renderDocNav);
window.addEventListener('hashchange', route);

async function init() {
  manifest = await fetch('./content-manifest.json').then(r => r.json());
  renderDocNav();
  await primeDocs();
  route();
}

init();