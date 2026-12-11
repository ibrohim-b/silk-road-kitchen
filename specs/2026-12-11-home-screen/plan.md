# Plan — Phase 1: Home Screen

## Task Group 1: Clean Expo Template & Tab Navigation
1. Run `npm run reset-project` (choosing `n` to remove the template example code) so `src/app/` starts clean.
2. Configure `src/app/_layout.tsx` as a root Stack layout and `src/app/(tabs)/_layout.tsx` with 3 bottom tabs: **Home**, **Menu**, and **Bookings** (`My Bookings`).
3. Add placeholder screens `src/app/(tabs)/menu.tsx` and `src/app/(tabs)/bookings.tsx` so all 3 tabs resolve cleanly without broken routes.

## Task Group 2: Theme Tokens & Home Screen
1. Create `src/constants/theme.ts` with Silk Road Kitchen colors (`#FAF6F0` cream background, `#FFFFFF` card, `#A44A2B` terracotta primary, `#1E1B18` dark text, `#D8CFC4` border) and typography/button sizing constants (`minButtonHeight: 56`, `buttonFontSize: 18`).
2. Implement `src/app/(tabs)/index.tsx` matching `docs/wireframes/wireframes.png`:
   - Restaurant name: `Silk Road Kitchen`
   - Hero image (`assets/images/restaurant-hero.png` with fallback styled frame if still loading)
   - Subtitle & opening hours: `Open daily 11:00–23:00`
   - Large **"Book a table"** primary button (`>= 56px` high, `>= 18pt` text)
   - Large **"View menu"** secondary button (`>= 56px` high, `>= 18pt` text) navigating to `/(tabs)/menu`

## Task Group 3: Verification & Merge
1. Run `npx tsc --noEmit` and confirm zero TypeScript errors.
2. Mark Phase 1 tasks complete in `specs/roadmap.md`, commit, and merge `phase-1-home-screen` into `main`.
