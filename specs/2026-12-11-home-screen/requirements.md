# Requirements — Phase 1: Home Screen

## Context
First phase of `specs/roadmap.md`, implementing the Home screen wireframe in `docs/wireframes/wireframes.png` and setting up the 3-tab shell (`Home`, `Menu`, `Bookings`).

## Scope
- Clean reset of Expo starter template (`npm run reset-project`).
- Shared design constants (`src/constants/theme.ts`) reflecting Aziza's accessibility requirement for older guests: buttons `>= 56px` tall, `>= 18pt` button labels, clear contrast.
- Home screen (`src/app/(tabs)/index.tsx`) showing:
  - Header title: `Silk Road Kitchen`
  - Hero restaurant photo
  - Short restaurant tagline and `Open daily 11:00–23:00`
  - `Book a table` button (navigates to `/book-table` once added in Phase 3; shows clean navigation target)
  - `View menu` button (navigates to `/(tabs)/menu`)
- Bottom tab bar with `Home`, `Menu`, and `Bookings`.

## Out of Scope
- Dish catalog, dish details, booking form, pre-order cart, and saved bookings list (Phases 2–5).
