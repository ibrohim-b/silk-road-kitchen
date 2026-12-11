# Requirements — Phase 3: Book a Table

## Context
Implements Phase 3 of `specs/roadmap.md` following the `Book a table` wireframe in `docs/wireframes/wireframes.png`, the alternative-time decision in `docs/wireframes/user-flow.png`, and the `findFreeTable` interaction in `docs/uml/sequence-diagram.png`.

## Scope
- `BookingService` (`src/services/BookingService.ts`) checking table capacity and `isTableFree(table, bookings, date, time)`.
- `src/app/book-table.tsx` allowing guests to pick date, time, guest count, enter name & phone, see live table availability or suggested free times, and either continue to pre-order or book directly without pre-order.
- Home screen `"Book a table"` button navigates to `/book-table`.

## Out of Scope
- Pre-order review & confirmation screens (Phase 4) and AsyncStorage persistence (Phase 5).
