# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template |
| Data | Mock data in TypeScript files (`src/data/`), no server yet | Menu items (Uzbek dishes with UZS prices & prep minutes) and restaurant tables (2, 4, 6 seats) live in typed TS files |
| Saving bookings | `@react-native-async-storage/async-storage` | Persists confirmed and cancelled bookings on the user's phone across app restarts |
| Styling | React Native `StyleSheet` | Warm Silk Road palette (`#FAF6F0` cream background, `#A44A2B` terracotta primary buttons, `#1E1B18` dark text), large parent-friendly buttons (`>= 56px` height, `>= 18pt` primary text, `>= 16pt` body text) |

## Data model
The data model follows the class diagram in `docs/uml/class-diagram.png`:

- `Customer`: `name: string`, `phone: string`
- `Table`: `number: number`, `seats: number`, `isFree(date, time)`
- `BookingStatus`: `'requested' | 'confirmed' | 'cancelled'`
- `MenuItem`: `id: string`, `name: string`, `category: 'Main' | 'Salads' | 'Drinks'`, `priceUZS: number`, `prepMinutes: number`, `description: string`, `image`
- `OrderItem`: `menuItem: MenuItem`, `quantity: number`, `subtotal(): number`
- `PreOrder`: `items: OrderItem[]`, `notes?: string`, `total(): number`, `cookStartTime(arrivalTime: string): string`
- `Booking`: `id: string`, `confirmationCode: string`, `customer: Customer`, `table: Table`, `date: string`, `time: string`, `guests: number`, `status: BookingStatus`, `preOrder?: PreOrder`, `confirm()`, `cancel()`

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.
- Type check: `npx tsc --noEmit`.

## What we are not using
- No backend server or remote database in the first version
- No payment SDK, authentication service, or external UI component library
