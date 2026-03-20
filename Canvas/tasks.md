# Tasks

## Task Model

Every task should include:
- content
- deadline
- state
- links/pointers when relevant

## States

- NA
- Undone
- Done
- In Progress
- Missing

## Special States

Examples:
- In time / Late
- Score
- Evaluation metric
- Progress percentage

## Task Types

### Big Task
Complicated task with structure and subtasks.
State starts as `NA`, becomes `In Progress` when any subtask is done, and becomes `Done` only when explicitly announced.

### Individual Task
Single one-off task.
State starts as `Undone`, becomes `Done` when completed, `Missing` when specifically reported missing.

### Recurrence Task
Repeating series of individual tasks.
State starts as `NA`, becomes `Undone` when the completion window opens, `Done` when marked done, `Missing` when the completion window closes.

### Progressive Task
Series of individual tasks about the same thing with changing content over time.
May also use period and completion window concepts.

## Timing Concepts

- period: e.g. daily, weekly
- completion window: valid interval for a given occurrence
