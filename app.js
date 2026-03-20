const nav = document.getElementById('nav');
const content = document.getElementById('content');
const titleEl = document.getElementById('title');
const crumb = document.getElementById('crumb');
const search = document.getElementById('search');

let manifest = [];
let currentPath = '';

function groupBySection(items) {
  const groups = new Map();
  for (const item of items) {
    if (!groups.has(item.section)) groups.set(item.section, []);
    groups.get(item.section).push(item);
  }
  return groups;
}

function renderNav(items) {
  nav.innerHTML = '';
  const groups = groupBySection(items);
  for (const [section, files] of groups) {
    const group = document.createElement('div');
    group.className = 'nav-group';
    const h = document.createElement('h3');
    h.textContent = section;
    group.appendChild(h);
    for (const item of files) {
      const a = document.createElement('a');
      a.href = `#${encodeURIComponent(item.path)}`;
      a.className = 'nav-link' + (item.path === currentPath ? ' active' : '');
      a.textContent = item.title;
      group.appendChild(a);
    }
    nav.appendChild(group);
  }
}

async function loadDoc(path) {
  currentPath = path;
  renderNav(filteredManifest());
  const res = await fetch(path);
  const md = await res.text();
  content.innerHTML = marked.parse(md);
  titleEl.textContent = path.split('/').pop().replace(/\.md$/,'');
  crumb.textContent = path;
  document.title = `${titleEl.textContent} — Holden`;
}

function filteredManifest() {
  const q = search.value.trim().toLowerCase();
  if (!q) return manifest;
  return manifest.filter(item => item.path.toLowerCase().includes(q) || item.title.toLowerCase().includes(q) || item.section.toLowerCase().includes(q));
}

function defaultPath() {
  return manifest[0]?.path || '';
}

async function init() {
  manifest = await fetch('./content-manifest.json').then(r => r.json());
  renderNav(manifest);
  const path = decodeURIComponent(location.hash.slice(1) || defaultPath());
  if (path) await loadDoc(path);
}

window.addEventListener('hashchange', () => {
  const path = decodeURIComponent(location.hash.slice(1));
  if (path) loadDoc(path);
});
search.addEventListener('input', () => renderNav(filteredManifest()));
init();
