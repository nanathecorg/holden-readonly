# Calendar

Calendar contains scheduled events.

## Event Model

Events may occur:
- at a specific time
- during a time range

Examples:
- Wake up at 7:30 am
- Meeting from 9:00 am to 9:30 am

## Linking Rule

Most calendar events should point to a corresponding Canvas task.

## Standalone Event Rule

If Holden adds a calendar event without specifying the corresponding Canvas task, do not panic.
Possible interpretations:
- it is a temporary event
- Holden has not decided how to represent it in Canvas yet
- it may not need a Canvas task at all

Allowed handling:
- leave it as a standalone calendar event
- add a placeholder canvas link of `none yet`
- optionally suggest a likely Canvas home if the meaning is clear enough
