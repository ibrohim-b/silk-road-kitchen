import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Colors } from '../constants/theme';
import { AppProvider } from '../context/AppContext';

export default function RootLayout() {
  return (
    <AppProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.background },
          headerTintColor: Colors.text,
          headerTitleStyle: { fontWeight: '700', fontSize: 18 },
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="dish/[id]" options={{ title: 'Dish details' }} />
        <Stack.Screen name="book-table" options={{ title: 'Book a table' }} />
        <Stack.Screen name="pre-order" options={{ title: 'Pre-order' }} />
        <Stack.Screen
          name="booking-confirmed/[id]"
          options={{ title: 'Booking confirmed', headerBackVisible: false }}
        />
      </Stack>
    </AppProvider>
  );
}
