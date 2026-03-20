# Project Brief for Sandy

**Goal:** Turn Lila's assistant workspace into a **READ-ONLY web UI** (Canvas + Database + Calendar) and deploy via GitHub Pages.

---

## Workspace Root

**The `Holden/` folder is the entire project.**

```
Holden/
├── Canvas/      # Planning layer — goals, tasks, schedules
├── Database/    # Source of truth — logs, sheets, history
├── Calendar/    # Time-based events — scheduled occurrences
└── README.md    # System overview (start here)
```

All data to be rendered lives under `Holden/`. Do not look outside this folder.

---

## Constraints

| Rule | Meaning |
|------|---------|
| **Read-only** | No mutations, no writes to workspace files |
| **Static site only** | No backend, no server, no API calls |
| **Deterministic output** | No guessing missing data — if it's not in the files, don't invent it |
| **Follow markdown rules** | Lila's markdown files define the schema and behavior — treat them as authoritative |
| **Do not modify** | `../your personal assistant.md` is user-authored and off-limits |

---

## Phase 1 — Discover Structure

1. **Scan the `Holden/` directory**
2. **Identify:**
   - **Canvas data:** goals, tasks, programs, sections, subsections
   - **Database data:** workout sheets, history logs, structured records
   - **Calendar data:** events, dates, whereabouts
3. **Identify all markdown files that define rules or schema:**
   - `Canvas/index.md`, `Canvas/tasks.md`, `Canvas/goals.md`
   - `Database/index.md`, `Database/Workout Plan/README.md`
   - `Calendar/index.md`, `Calendar/whereabouts.md`
   - Any `rules.md` files in subsections
4. **Build an internal schema:**
   - Define types for Canvas, Database, Calendar
   - Extract relationships (links, pointers, cross-references)

**Starting point:** Read `Holden/README.md` first, then `Holden/README-SANDY.md` for a detailed tour.

---

## Phase 2 — Interpret Rules

1. **Parse markdown rule files**
2. **Extract:**
   - **Display rules:** how things should look (e.g., To Do List ordering, UI naming conventions)
   - **Relationships:** links between notes, entries, dates (see `Canvas/_System/link-registry.md`)
   - **Constraints:** ordering, grouping, filtering, state models
3. **Convert rules into UI logic** (pure frontend JS)

**Key rules to implement:**
- To Do List ordering: calendar first → close due → rest
- Task states: `NA`, `Undone`, `Done`, `In Progress`, `Missing`
- Recurring tasks: show only current occurrence, not all future instances
- Whereabouts: show place names only, not addresses
- Workout evaluation: weighted scoring by exercise importance

---

## Phase 3 — Generate UI

**Create a static website with these pages:**

| Page | Purpose |
|------|---------|
| `/index.html` | Main dashboard — overview, goals, quick links |
| `/canvas.html` | Documents/notes viewer — programs, sections, tasks |
| `/database.html` | Table/list viewer — sheets, logs, history |
| `/calendar.html` | Event viewer — scheduled events, whereabouts |
| `/goals.html` | Goal tracker — long-term + short-term with progress |

**Requirements:**
- Clean minimal UI (no heavy frameworks)
- Use plain HTML + CSS + vanilla JS
- Sidebar navigation between sections
- Render data dynamically from local JSON files
- Responsive design (mobile-friendly)

---

## Phase 4 — Data Transformation

**Convert all workspace markdown/CSV into JSON:**

```
/data/
├── canvas.json       # All Canvas structure + tasks + goals
├── database.json     # All Database records + sheets + logs
├── calendar.json     # All Calendar events + whereabouts
└── schema.json       # Type definitions + rules extracted from markdown
```

**Transformation rules:**
- Markdown frontmatter → JSON properties
- CSV sheets → JSON arrays
- Markdown tables → JSON arrays
- Links/pointers → preserved as relative paths

---

## Phase 5 — Rendering Logic

**JS reads JSON and renders:**

| Source | Renders As |
|--------|------------|
| Canvas | Document viewer with collapsible sections |
| Database | Sortable/filterable tables |
| Calendar | Date-based list view + whereabouts display |
| Goals | Progress tracker with deadlines |

**Special views to implement:**
- **To Do List** (today, this week, by section) — follows ordering rules
- **Goal progress** — evaluates from history logs when deadline is near
- **Workout evaluation** — displays weighted scores from history files

---

## Phase 6 — Deployment

1. **Initialize git repo** (in a new `holden-web/` or similar folder — do not commit inside `Holden/`)
2. **Push to GitHub**
3. **Enable GitHub Pages** (main branch)
4. **Output public URL**

---

## Output Deliverables

- [ ] Folder structure for the static site
- [ ] All generated HTML/CSS/JS files
- [ ] Transformed JSON data files
- [ ] Public website URL
- [ ] Instructions to refresh data when workspace changes

---

## Refresh Workflow (Future)

When the workspace changes, the static site should be regenerable:

1. Re-run the markdown → JSON transformation
2. Rebuild the static site
3. Push updated `data/` folder to GitHub
4. GitHub Pages auto-refreshes

**Goal:** Make this a repeatable pipeline, not a one-time build.

---

## Questions?

- **Where do I start?** → `Holden/README.md` then `Holden/README-SANDY.md`
- **What defines the schema?** → The markdown files themselves (especially `index.md`, `tasks.md`, `goals.md` in each section)
- **How do I know what links to what?** → `Canvas/_System/link-registry.md` + inline `canvas link:` fields in calendar events
- **What if something is unclear?** → The markdown is authoritative — if it's not written, don't assume

---

**This workspace is alive.** It changes daily as Lila and Holden use it. Build it so it can be regenerated, not just deployed once.
