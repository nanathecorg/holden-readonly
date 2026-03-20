const view = document.getElementById('view');
const titleEl = document.getElementById('title');
const crumb = document.getElementById('crumb');
const subnav = document.getElementById('subnav');
const subnavTitle = document.getElementById('subnavTitle');
const navButtons = [...document.querySelectorAll('.navbtn')];
let docs=[];
let state={kind:'home', path:null, sub:null};

function bySection(section){ return docs.filter(d => d.section.toLowerCase()===section.toLowerCase()); }
function setTop(kind){ state.kind=kind; navButtons.forEach(b=>b.classList.toggle('active',b.dataset.kind===kind)); }
function renderSubnav(items,label){ subnavTitle.textContent=label; subnav.innerHTML=''; items.forEach(item=>{ const b=document.createElement('button'); b.className='subbtn'+((state.path===item.path||state.sub===item.title)?' active':''); b.textContent=item.title; b.onclick=()=>{ location.hash = `${state.kind}:${encodeURIComponent(item.path||item.title)}`; }; subnav.appendChild(b); }); }
function home(){ setTop('home'); crumb.textContent='Holden'; titleEl.textContent='Home'; renderSubnav([], 'Sections'); view.innerHTML=`<div class="grid"><div class="card"><div class="chip">Programs</div><h3>Programs</h3><p>Browse programs layer by layer with subsections.</p></div><div class="card"><div class="chip">Canvas</div><h3>Canvas</h3><p>View current canvas structure and notes.</p></div><div class="card"><div class="chip">Calendar</div><h3>Calendar</h3><p>See calendar notes in a cleaner layout.</p></div><div class="card"><div class="chip">Tasks</div><h3>Tasks</h3><p>Open task groups and view task details.</p></div></div>`; }
function collection(kind,label){ setTop(kind); const items = bySection(label); renderSubnav(items,'Documents'); crumb.textContent=`Holden / ${label}`; titleEl.textContent=label; view.innerHTML=`<div class="list">${items.map(d=>`<div class="row"><h3>${d.title}</h3><div class="muted">${d.path}</div><p>${(d.sections[0]?.content||[]).filter(Boolean).slice(0,2).join(' ')||'Open to view details.'}</p><button class="subbtn" onclick="location.hash='doc:${encodeURIComponent(d.path)}'">Open</button></div>`).join('')}</div>`; }
function doc(path){ const d = docs.find(x=>x.path===path); if(!d) return home(); setTop(d.section.toLowerCase()); renderSubnav(bySection(d.section),'Documents'); crumb.textContent=`Holden / ${d.section} / ${d.title}`; titleEl.textContent=d.title; const sections = d.sections.length ? d.sections.map(s=>`<section class="row"><h3>${s.title||'Section'}</h3>${marked.parse(s.content.join('\n'))}</section>`).join('') : `<section class="row">${marked.parse(d.raw)}</section>`; view.innerHTML=`<div class="content">${sections}</div>`; }
function route(){ const h = location.hash.slice(1); if(!h) return home(); const [kind, raw] = h.split(':'); if(kind==='doc') return doc(decodeURIComponent(raw||'')); if(kind==='programs') return collection('programs','Programs'); if(kind==='canvas') return collection('canvas','Canvas'); if(kind==='calendar') return collection('calendar','Calendar'); if(kind==='tasks') return collection('tasks','Tasks'); return home(); }
navButtons.forEach(b=> b.onclick=()=>{ location.hash = b.dataset.kind==='home' ? '' : b.dataset.kind; });
fetch('./content-structured.json').then(r=>r.json()).then(data=>{ docs=data; route(); });
window.addEventListener('hashchange', route);
