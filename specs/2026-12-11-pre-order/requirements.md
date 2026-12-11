# Requirements — Phase 4: Pre-order & Booking Confirmed

## Context
Implements Phase 4 of `specs/roadmap.md` following the `Pre-order` and `Booking confirmed` wireframes in `docs/wireframes/wireframes.png`, `docs/wireframes/user-flow.png`, and steps 4–5 of `docs/uml/sequence-diagram.png`.

## Scope
- `src/app/pre-order.tsx`: edit quantities, add more dishes, view kitchen cook-start time and total in UZS, confirm booking.
- `src/app/booking-confirmed/[id].tsx`: confirmation screen with `#SRK-...` code, full table + pre-order breakdown, and navigation to My bookings or Home.
- Complete navigation wiring from Menu and Book a table into Pre-order and Booking confirmed.

## Out of Scope
- Persisting bookings to phone storage (`AsyncStorage`) and My Bookings cancellation UI (Phase 5).
