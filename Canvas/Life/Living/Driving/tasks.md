# Driving Tasks

## Big Tasks

### Get Driver’s License
- type: Big Task
- content: Get Driver’s License
- deadline: NA
- state: NA
- subtasks:
  - `#learner-permit`

### Lerner Permit
- type: Big Task
- content: Lerner Permit
- parent task: `#get-drivers-license`
- deadline: NA
- state: NA
- subtasks:
  - `#prepare-written-task`

## Individual Tasks

### Prepare written task
- type: Individual Task
- content: prepare written task
- parent task: `#lerner-permit`
- deadline: 2026-03-16
- state: Done
- calendar link: `../../../../Calendar/2026-03.md#prepare-written-task`
- notes: Scheduled today from 1:00 pm to 2:00 pm

### Make reservation for permit test
- type: Individual Task
- content: make reservation for permit test
- parent task: `#lerner-permit`
- deadline: 2026-03-16
- state: Done

### Prepare written task (2026-03-17)
- type: Individual Task
- content: prepare written task
- parent task: `#lerner-permit`
- deadline: 2026-03-17
- state: Undone
- calendar link: `../../../../Calendar/2026-03.md#prepare-written-task-2026-03-17`
- notes: Scheduled for tomorrow, time TBD
