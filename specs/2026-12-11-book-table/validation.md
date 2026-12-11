# Validation — Phase 3: Book a Table

- [x] Selecting `Fri, Dec 18`, `19:00`, `4 guests` shows `Table #5 (4 seats) available`.
- [x] Selecting `Fri, Dec 18`, `20:00`, `4 guests` shows `No table free at 20:00` and suggests alternative free times (e.g. `18:30`, `19:00`, `19:30`).
- [x] Tapping a suggested time updates the selected time slot and shows the newly available table.
- [x] Guest count `-`/`+` updates cleanly between 1 and 8 guests.
- [x] `npx tsc --noEmit` passes with exit code 0.
