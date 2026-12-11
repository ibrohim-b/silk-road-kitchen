# Plan — Phase 4: Pre-order & Booking Confirmed

## Task Group 1: Pre-order Screen
1. Create `src/app/pre-order.tsx` matching `docs/wireframes/wireframes.png`:
   - Booking summary strip (`date · time · guests · Table #N`) with a quick link to change table slot
   - If guest name/phone was not filled yet (e.g. user started from Menu), provide inline Name & Phone inputs right on Pre-order so they never hit a dead end
   - List of chosen dishes with `-` / `+` quantity steppers, prep minutes, and item subtotals in UZS
   - `"+ Add more dishes"` button returning to `/(tabs)/menu`
   - Optional kitchen notes input
   - Summary card showing `Kitchen starts cooking: HH:MM` (using `computeCookStartTime`) + Malika's 2-hour kitchen prep note, and `Total: <X> UZS`
   - Large `"Confirm booking"` button (`>= 56px` height, `>= 18pt` text)

## Task Group 2: Booking Confirmed Screen & Flow Wiring
1. Create `src/app/booking-confirmed/[id].tsx` matching `docs/wireframes/wireframes.png`:
   - Checkmark badge, `Confirmation #SRK-...`, `"Food will be ready at <time>"`
   - Summary card with date, time, guests, table number, every pre-ordered dish & quantity, kitchen cook-start time, and total in UZS
   - Large `"View my bookings"` and `"Back to Home"` buttons
2. Update `src/app/_layout.tsx`, `src/app/(tabs)/menu.tsx`, and `src/app/book-table.tsx` so:
   - `Menu`'s `"Go to Pre-order (N items)"` opens `/pre-order`
   - `Book a table`'s `"Continue to pre-order"` opens `/pre-order` if dishes are already chosen or `/(tabs)/menu` if empty
   - `Book without pre-order` and `Confirm booking` both route to `/booking-confirmed/[id]`

## Task Group 3: Verification & Merge
1. Run `npx tsc --noEmit` and confirm zero errors.
2. Mark Phase 4 complete in `specs/roadmap.md`, commit, merge `phase-4-pre-order` into `main`, and delete branch.
