# Requirements — Phase 5: My Bookings & Persistence

## Context
Implements Phase 5 of `specs/roadmap.md` following the `My bookings` wireframe in `docs/wireframes/wireframes.png` and `Booking.cancel()` in `docs/uml/class-diagram.png`.

## Scope
- Persist bookings locally using `@react-native-async-storage/async-storage`.
- `src/app/(tabs)/bookings.tsx` displaying all bookings with status badges (`Confirmed`, `Requested`, `Cancelled`), table & pre-order details, UZS totals, and a `"Cancel booking"` button.
- Static web export compatibility (`app.json` `"web": { "output": "static" }`).

## Out of Scope
- Server sync, push notifications, or editing existing bookings beyond cancellation.
