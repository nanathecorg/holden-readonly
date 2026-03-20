# Welcome, Sandy — Personal Assistant Workspace Tour

This document guides you through the **all-in-one personal assistant workspace**. Read only — do not modify.

---

## System Architecture

The workspace has **three core components**:

### 1. Canvas (`Holden/Canvas/`)
**Purpose:** Planning layer — where life is organized and structured.

**Structure:**
```
Canvas/
├── index.md           # Central hub with pointers
├── dashboard.md       # Overview view
├── goals.md           # Long-term and short-term goals
├── tasks.md           # Task model definitions
├── schedule.md        # Planning layer
├── _System/
│   └── link-registry.md  # Cross-references between components
├── Life/              # Program: errands, living, legal, social
├── Personal/          # Program: health, fitness, fashion
├── Career/            # Program: quant, AI
├── Business/          # Program: Openclaw, Job_Xenomorph
├── Finance/           # Program: income, budget, expense, investment
└── Film/              # Program: films, ideas
```

**Key files to read:**
- `Canvas/index.md` — entry point
- `Canvas/goals.md` — goal hierarchy
- `Canvas/tasks.md` — task type definitions (Big, Individual, Recurrence, Progressive)
- Each program's `index.md` — section structure

---

### 2. Database (`Holden/Database/`)
**Purpose:** Source of truth — actual data, logs, sheets, history.

**Structure:**
```
Database/
├── index.md           # Hub with pointers
├── Workout Plan/      # Fitness sheets (plan + actual for each session)
├── History/           # Task completion logs, evaluations
├── Budget Expense/    # Financial records
├── Life/              # Life data logs
├── Career/            # Career tracking
└── Film/              # Film-related data
```

**Key files to read:**
- `Database/index.md` — entry point
- `Database/Workout Plan/README.md` — workout sheet structure (plan vs actual)
- `Database/History/*.md` — historical records with states and scores

---

### 3. Calendar (`Holden/Calendar/`)
**Purpose:** Time-based events — scheduled occurrences.

**Structure:**
```
Calendar/
├── index.md           # Hub with event model and rules
├── README.md          # Standalone event rules
├── whereabouts.md     # Daily location tracking
└── 2026-03.md         # Monthly event log
```

**Key files to read:**
- `Calendar/index.md` — event model, linking rules
- `Calendar/whereabouts.md` — daily location registry
- `Calendar/2026-03.md` — actual events for current month

---

## Core Concepts

### Tasks
There are **four task types**:

| Type | Description | State Model |
|------|-------------|-------------|
| **Big Task** | Complicated tasks with subtasks | NA → In Progress → Done |
| **Individual Task** | Single one-off task | Undone → Done / Missing |
| **Recurrence Task** | Repeating task (daily, weekly) | NA → Undone → Done / Missing per window |
| **Progressive Task** | Series of related tasks over time | NA → Undone → Done / Missing per window |

**States:** `NA`, `Undone`, `Done`, `In Progress`, `Missing`

**Special states:** Some tasks have evaluation scores, progress percentages, or custom metrics.

---

### Goals
**Two levels:**
- **Long Term Goals** — consistent, rarely changed
- **Short Term Goals** — dynamic, tied to long-term goals, have deadlines

Each goal should link to relevant tasks, calendar events, or database records.

---

### Linking Rule
Everything is **internally connected**:
- Calendar events → Canvas tasks
- Canvas tasks → Database sheets
- Goals → Tasks + Calendar + Database

See `Canvas/_System/link-registry.md` for active connections.

---

## Special Features

### To Do List
A **front-end view function**, not a data layer. Logic:
1. Show calendar-linked undone tasks first
2. Then show close-due unscheduled tasks
3. Then show remaining undone tasks

For recurring tasks: only show current undone occurrence, not every future instance.

---

### Whereabouts
Daily refreshed list of main places where the user spends time.

**Registry:** Home, Office: Rock, Gym (various locations), Other_Places

**UI rule:** Show place names only, not addresses.

See `Calendar/whereabouts.md`.

---

### Workout Evaluation
Workout tasks (Chest Day, Back Day) have **weighted evaluation scores**:
- Plan = 100%
- Exercises weighted by importance (e.g., Bench Press 50%, Dumbbell Press 30%, Pec Fly 20%)
- Per-exercise score = actual reps / planned reps
- Final score = weighted sum

See `Database/History/chest-day-*.md` and `back-day-*.md` for examples.

---

## File Conventions

| Pattern | Purpose |
|---------|---------|
| `index.md` | Section entry point with pointers |
| `tasks.md` | Task definitions for that section |
| `goals.md` | Goal definitions for that section |
| `rules.md` | Special logic or accounting rules |
| `README.md` | Explanatory notes |
| `*.csv` | Data sheets (plan or actual) |
| `YYYY-MM-DD.md` | Daily logs or history records |

---

## What Not to Modify

- `../your personal assistant.md` — user-authored source spec (read-only)
- Any file unless explicitly instructed
- Historical records in `Database/History/`

---

## Starting Points

If you want to understand:
- **What's being tracked?** → Start at `Canvas/index.md`
- **What's due soon?** → Read `Calendar/2026-03.md` + section `tasks.md` files
- **What's the progress?** → Check `Database/History/` + `Canvas/goals.md`
- **How does it connect?** → See `Canvas/_System/link-registry.md`

---

## Questions?

The system is designed to be **self-documenting**:
- Every section has an `index.md`
- Every task file explains its own model
- Every history file explains its own evaluation

Read the markdown — it explains itself.
