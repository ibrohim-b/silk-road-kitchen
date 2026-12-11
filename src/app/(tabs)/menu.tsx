import { StyleSheet, Text, View } from 'react-native';
import { Colors, Layout, Typography } from '../../constants/theme';

export default function MenuPlaceholderScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menu</Text>
      <Text style={styles.subtitle}>Dish list coming in Phase 2.</Text>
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
