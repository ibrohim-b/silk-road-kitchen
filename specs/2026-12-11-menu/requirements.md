# Requirements — Phase 2: Menu & Dish Details

## Context
Implements Phase 2 of `specs/roadmap.md` following the Menu and Dish details wireframes in `docs/wireframes/wireframes.png` and the `MenuItem`, `OrderItem`, `PreOrder`, `Table`, `Customer`, and `Booking` types from `docs/uml/class-diagram.png`.

## Scope
- Typed domain models (`src/types/models.ts`) and UZS currency formatting (`src/utils/format.ts`).
- Menu screen with category filtering (`All`, `Main`, `Salads`, `Drinks`), photo thumbnails, UZS prices, prep times in minutes, and navigation to Dish details.
- Dish details screen (`src/app/dish/[id].tsx`) with photo, description, price in UZS, prep time, quantity selector, and `Add to pre-order` button.
- Shared `AppContext` holding draft pre-order items so the Menu screen displays `Go to Pre-order (N items)` when items are added.

## Out of Scope
- Table availability selection (Phase 3) and pre-order confirmation (Phase 4).
