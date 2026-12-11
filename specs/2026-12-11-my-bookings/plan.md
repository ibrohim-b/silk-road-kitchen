# Plan — Phase 5: My Bookings & Persistence

## Task Group 1: AsyncStorage Persistence
1. Install `@react-native-async-storage/async-storage` (listed in `specs/tech-stack.md`).
2. Update `src/context/AppContext.tsx` to load saved bookings from `AsyncStorage` on startup (falling back to `INITIAL_BOOKINGS` on first launch) and persist every created or cancelled booking.
3. Also update `app.json` web output to `"static"` so the app exports cleanly for static web hosting (GitHub Pages / custom subdomain).

## Task Group 2: My Bookings Screen
1. Implement `src/app/(tabs)/bookings.tsx` matching `docs/wireframes/wireframes.png`:
   - List of bookings sorted with newest first
   - Each card shows `#SRK-...` code, status badge (`Confirmed`, `Requested`, `Cancelled`), date/time/guests/table, customer name, pre-order items + cook-start time + total in `UZS`
   - `"Cancel booking"` button on active bookings that transitions status to `'cancelled'`, persists to storage, and frees the table slot
   - Helpful `"Book a table"` action button at top/empty state

## Task Group 3: Verification & Merge
1. Run `npx tsc --noEmit` and `npx expo export --platform web` and confirm both succeed with 0 errors.
2. Mark Phase 5 complete in `specs/roadmap.md`, commit, merge `phase-5-my-bookings` into `main`, and delete branch.
