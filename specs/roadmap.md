# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/wireframes.png`: restaurant name, photo,
      opening hours (`Open daily 11:00–23:00`), "Book a table" and "View menu"
      buttons (`>= 56px` height, `>= 18pt` text)

## Phase 2 — Menu
- [x] Domain types (`src/types/models.ts`) following `docs/uml/class-diagram.png`
- [x] Mock data for menu items (`src/data/menu.ts`) and tables (`src/data/tables.ts`)
- [x] Menu screen with category filter pills (`All`, `Main`, `Salads`, `Drinks`),
      dish photo, name, price in UZS, prep time, and pre-order shortcut bar
- [x] Dish details screen (`photo`, description, price in UZS, prep time,
      quantity `-`/`+`, "Add to pre-order" button)

## Phase 3 — Book a table
- [x] BookingService (`findFreeTable(date, time, guests)` following
      `docs/uml/sequence-diagram.png`)
- [x] Book a table screen: date selector, time slot pills, guests `-`/`+`,
      customer name & phone inputs
- [x] Availability status card: shows free table (e.g. `Table #5 (4 seats)`) or
      suggests alternative available times when full
- [x] Large buttons: "Continue to pre-order" and "Book without pre-order"

## Phase 4 — Pre-order & Booking confirmed
- [x] Shared booking/pre-order state (`AppContext`) and `PreOrder` helpers
      (`total()`, `cookStartTime()`, enforcing Malika's 2-hour lead-time note)
- [x] Pre-order screen: booking summary strip, chosen dishes with `-`/`+`
      quantities, "+ Add more dishes", kitchen cook-start time, total in UZS,
      "Confirm booking" button
- [x] Booking confirmed screen: confirmation code (`#SRK-...`), ready time,
      booking & dish summary, "View my bookings" and "Back to Home" buttons

## Phase 5 — My Bookings
- [x] Persist bookings locally with `@react-native-async-storage/async-storage`
- [x] My bookings screen: list of bookings with `#SRK-...` code, status badge
      (`Confirmed`, `Requested`, `Cancelled`), table/date/guests, pre-order
      items & total in UZS, and "Cancel booking" action

Later (not planned yet): online payment, reviews, loyalty points.
