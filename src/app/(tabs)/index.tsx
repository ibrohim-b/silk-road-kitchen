import { useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Colors, Layout, Typography } from '../../constants/theme';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.heroCard}>
        <Image
          source={require('../../../assets/images/restaurant-hero.jpg')}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>Silk Road Kitchen</Text>
          <Text style={styles.heroNote}>
            Pre-order slow-cooked plov so it is ready when you arrive
          </Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.hoursText}>Open daily 11:00–23:00</Text>
        <Text style={styles.locationText}>Tashkent · Family Restaurant</Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.push('/book-table')}
        >
          <Text style={styles.primaryButtonText}>Book a table</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.secondaryButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.push('/(tabs)/menu')}
        >
          <Text style={styles.secondaryButtonText}>View menu</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Layout.padding,
    gap: 18,
  },
  heroCard: {
    backgroundColor: Colors.card,
    borderRadius: Layout.radius,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: 190,
  },
  heroOverlay: {
    padding: 16,
    gap: 4,
  },
  heroTitle: {
    fontSize: Typography.heading,
    fontWeight: '700',
    color: Colors.text,
  },
  heroNote: {
    fontSize: Typography.body,
    color: Colors.textMuted,
    lineHeight: 22,
  },
  infoCard: {
    backgroundColor: Colors.card,
    borderRadius: Layout.radius,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignItems: 'center',
    gap: 4,
  },
  hoursText: {
    fontSize: Typography.subheading,
    fontWeight: '700',
    color: Colors.text,
  },
  locationText: {
    fontSize: Typography.caption,
    color: Colors.textMuted,
  },
  actions: {
    gap: 14,
    marginTop: 4,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    minHeight: Layout.minButtonHeight,
    borderRadius: Layout.radius,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  primaryButtonText: {
    color: Colors.primaryText,
    fontSize: Typography.button,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: Colors.card,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    minHeight: Layout.minButtonHeight,
    borderRadius: Layout.radius,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  secondaryButtonText: {
    color: Colors.primary,
    fontSize: Typography.button,
    fontWeight: '700',
  },
  buttonPressed: {
    opacity: 0.85,
  },
});
