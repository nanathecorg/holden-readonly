# Athleticism Tasks

## Big Tasks

### Core
- type: Big Task
- content: Core
- deadline: NA
- state: NA
- purpose: core training block
- subtasks:
  - `#ab-workout`

### Fighting
- type: Big Task
- content: Fighting
- deadline: NA
- state: NA
- purpose: combat sports training block
- subtasks:
  - `#boxing-class`

## Progressive Tasks

### Ab workout
- type: Progressive Task
- content: Ab workout
- parent task: `#core`
- period: No fixed period
- repetition rule: target is 2 or more ab workouts per week
- completion window: Each week
- state model: weekly progressive accounting
- default state before a weekly record is created: NA
- success rule: if Holden did 2 or more ab workouts in a week, create that week's task record and mark it Done
- failure rule: if Holden did only 1 or 0 ab workouts by the end of the week, automatically create a weekly task record and mark it Missing
- date rule for failure record: pick any day in that week; exact day does not matter because the purpose is to show the weekly failure
- workflow:
  - exact session timing can be assigned flexibly during the week
  - actual workout details can be recorded in the database if needed
  - weekly records are outcome records, not necessarily pre-scheduled sessions

## Recurring Tasks

### Boxing class
- type: Recurrence Task
- content: Boxing class
- parent task: `#fighting`
- period: Weekly
- recurrence day: Thursday
- start date: 2026-03-19
- completion window: Each Thursday
- state model: simple recur
- state on creation: NA
- state when completion window opens: Undone
- state when marked complete: Done
- state when completion window closes incomplete: Missing
- calendar: fixed weekly event
- fixed time: 6:00 pm–7:30 pm
- location: Life Time Barclays Center
