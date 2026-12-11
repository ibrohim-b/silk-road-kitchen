import { StyleSheet, Text, View } from 'react-native';
import { Colors, Layout, Typography } from '../../constants/theme';

export default function BookingsPlaceholderScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My bookings</Text>
      <Text style={styles.subtitle}>Saved bookings coming in Phase 5.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Layout.padding,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: Typography.heading,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: Typography.body,
    color: Colors.textMuted,
  },
});
