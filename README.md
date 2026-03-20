# Holden Workspace

This folder realizes the personal all-in-one workspace described in `../your personal assistant.md`.

## Components

- `Canvas/` — central terminal for planning, dashboard, goals, tasks, and schedule
- `Database/` — source-of-truth data, logs, sheets, history, plans
- `Calendar/` — scheduled events

## Design Rule

Everything should be internally connected with pointers, links, or paths.

- Calendar events should point to the corresponding Canvas task.
- Canvas tasks may point to supporting Database records.
- Files may live under program, section, or subsection as needed.

## Entry Points

- Canvas hub: `Canvas/index.md`
- Database hub: `Database/index.md`
- Calendar hub: `Calendar/index.md`
