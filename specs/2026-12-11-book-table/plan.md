# Plan — Phase 3: Book a Table

## Task Group 1: BookingService & Booking State
1. Create `src/services/BookingService.ts` following `docs/uml/sequence-diagram.png`:
   - `findFreeTable(tables, bookings, date, time, guests): Table | null` (picks the smallest free table with `seats >= guests`)
   - `suggestAlternativeTimes(tables, bookings, date, preferredTime, guests, allTimes): string[]`
   - `createBooking(...)`: creates a `Booking` with `#SRK-XXX` confirmation code, `'confirmed'` status, and computed `cookStartTime` if pre-order is present
2. Extend `src/context/AppContext.tsx` with `bookings`, `draftBooking` (`date`, `time`, `guests`, `customerName`, `customerPhone`), `setDraftBooking`, `confirmNewBooking`, and `cancelBooking`.

## Task Group 2: Book a Table Screen & Navigation
1. Create `src/app/book-table.tsx` matching `docs/wireframes/wireframes.png`:
   - Date selector pills (`Thu, Dec 17`, `Fri, Dec 18`, `Sat, Dec 19`, `Sun, Dec 20`)
   - Time slot pills (`18:00`, `18:30`, `19:00`, `19:30`, `20:00`, `20:30`)
   - Number of guests `-` / `+` stepper (1–8)
   - Customer name & phone inputs
   - Live availability card: displays `Table #X (Y seats) available` when free, or `"No table free at <time>"` + tappable alternative time chips when full
   - Large buttons (`>= 56px` height, `>= 18pt` text): `"Continue to pre-order"` and `"Book without pre-order"`
2. Wire `HomeScreen`'s `"Book a table"` button and RootLayout Stack screen `book-table`.

## Task Group 3: Verification & Merge
1. Run `npx tsc --noEmit` and confirm zero errors.
2. Mark Phase 3 complete in `specs/roadmap.md`, commit, merge `phase-3-book-table` into `main`, and delete branch.
