# Plan — Phase 2: Menu & Dish Details

## Task Group 1: Domain Models & Mock Data
1. Create `src/types/models.ts` matching `docs/uml/class-diagram.png`:
   - `Customer`, `Table`, `BookingStatus`, `MenuCategory`, `MenuItem`, `OrderItem`, `PreOrder`, `Booking`
   - Helper functions: `itemSubtotal(item)`, `preOrderTotal(items)`, `computeCookStartTime(arrivalTime, items)`, `isTableFree(table, bookings, date, time)`
2. Create `src/utils/format.ts` with `formatUZS(amount)` (e.g. `45,000 UZS`).
3. Create `src/data/menu.ts` with Uzbek dishes (`Tashkent Plov`, `Samarqand Plov`, `Lamb Shashlik`, `Manti (5 pcs)`, `Achichuk Salad`, `Bahor Salad`, `Green Tea Pot`, `Cherry Compote`) including UZS prices and prep times in minutes.
4. Create `src/data/tables.ts` with 6 restaurant tables (2 to 8 seats) and 2 initial seed bookings (including Fri Dec 18 19:00 leaving Table #5 free for 4 guests, while 19:30 or 20:00 has busy tables so unavailability is testable).

## Task Group 2: Shared Pre-order Draft State & Menu Screens
1. Create `src/context/AppContext.tsx` and wrap `RootLayout` so adding dishes from `Dish details` updates the live pre-order cart across screens.
2. Implement `src/app/(tabs)/menu.tsx` matching `docs/wireframes/wireframes.png`:
   - Category filter pills (`All`, `Main`, `Salads`, `Drinks`)
   - Dish cards with photo/thumbnail, dish name, UZS price, prep time (`min`), and `View` button
   - Bottom shortcut bar `Go to Pre-order (N items)` when `N > 0`
3. Implement `src/app/dish/[id].tsx` matching `docs/wireframes/wireframes.png`:
   - Dish photo, name, category, prep time, price in UZS, description
   - Large `-` / `+` quantity stepper
   - Large `Add to pre-order` button (`>= 56px` height, `>= 18pt` text)

## Task Group 3: Verification & Merge
1. Run `npx tsc --noEmit` and confirm zero errors.
2. Mark Phase 2 complete in `specs/roadmap.md`, commit, merge `phase-2-menu` into `main`, and delete branch.
