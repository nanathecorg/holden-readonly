# Lifting Tasks

## Big Tasks

### Chest starter
- type: Big Task
- content: Chest starter
- deadline: NA
- state: NA
- purpose: training block to help Holden reach the short term goal of lifting 94 lbs in bench press for groups by mid April 2026
- interpretation note: `for groups` means multiple sets and multiple reps, not a 1RM attempt
- completion rule: mark this big task Done when the short term goal `lift 94 lbs in bench press for groups` is achieved
- logistics:
  - first weekly workout is the classic `Chest Day` on Monday
  - each Monday should have a workout plan sheet and an actual workout record in the database
  - Holden may add a second task under this big task later as an additional workout besides Chest Day
- subtasks:
  - `#chest-day`

## Progressive Tasks

### Chest Day
- type: Progressive Task
- content: Chest Day
- parent task: `#chest-starter`
- role: first weekly workout in the Chest starter training logistics
- period: Weekly
- recurrence day: Monday
- start date: 2026-03-16
- completion window: Each Monday
- state model: progressive recurring
- primary state on creation: NA
- primary state when completion window opens: Undone
- primary state when marked complete: Done
- primary state when completion window closes incomplete: Missing
- special state: Evaluation
- evaluation rule:
  - plan counts as 100%
  - evaluation score is weighted by exercise importance
  - exercise priority: Bench Press > Dumbbell Press > Pec Deck Fly
  - default exercise weights for Chest Day evaluation:
    - Bench Press: 50%
    - Dumbbell Press: 30%
    - Pec Deck Fly: 20%
  - per-exercise score = actual completed reps / planned reps for that exercise
  - final score = weighted sum of the per-exercise scores
  - if planned weight is changed later, compare against the final plan for that day
  - score may be shown as a percentage
- workflow:
  - create a weekly workout plan sheet one week ahead
  - record the actual workout result in the database
  - plan future bench press and dumbbell press progression using a scientific progressive overload approach
- linked sheets:
  - plan: `../../../../Database/Workout Plan/chest-day-2026-03-16-plan.csv`
  - actual: `../../../../Database/Workout Plan/chest-day-2026-03-16-actual.csv`

- linked sheets:
  - plan: `../../../../Database/Workout Plan/back-day-2026-03-18-plan.csv`
  - actual: `../../../../Database/Workout Plan/back-day-2026-03-18-actual.csv`

### Back starter
- type: Big Task
- content: Back starter
- deadline: NA
- state: NA
- purpose: training block to help Holden reach the short term goal of one clean pull up by June 2026
- logistics:
  - weekly progressive workout every Wednesday
  - Holden may refine the exact workout structure later
- subtasks:
  - `#back-day`

## Progressive Tasks (continued)

### Back Day
- type: Progressive Task
- content: Back Day
- parent task: `#back-starter`
- role: weekly back training session supporting pull-up progress
- period: Weekly
- recurrence day: Wednesday
- start date: 2026-03-18
- completion window: Each Wednesday
- state model: progressive recurring
- primary state on creation: NA
- primary state when completion window opens: Undone
- primary state when marked complete: Done
- primary state when completion window closes incomplete: Missing
- special state: Evaluation
- evaluation rule:
  - plan counts as 100%
  - evaluation score is weighted by exercise importance
  - exercise priority for Back Day: Pull Up > Barbell Row
  - default exercise weights for Back Day evaluation:
    - Pull Up: 70%
    - Barbell Row: 30%
  - per-exercise score = actual completed reps / planned reps for that exercise
  - final score = weighted sum of the per-exercise scores
  - missing sets count as 0 reps
- workflow:
  - create a weekly workout plan sheet one week ahead when possible
  - record the actual workout result in the database
- linked sheets:
  - plan: `../../../../Database/Workout Plan/back-day-2026-03-18-plan.csv`
  - actual: `../../../../Database/Workout Plan/back-day-2026-03-18-actual.csv`
