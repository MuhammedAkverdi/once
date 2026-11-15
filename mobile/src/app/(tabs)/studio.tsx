import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { radius, spacing, theme } from '@/constants/theme';

/** Stüdyo sekmesi — yer tutucu. Şablon galerisi ve üretim akışı burada olacak. */
export default function StudioScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Yer tutucu</Text>
        </View>
        <Text style={styles.title}>Stüdyo</Text>
        <Text style={styles.description}>
          Şablon galerisi ve fotoğraf üretim akışı burada yer alacak. Bu ekran ileride
          doldurulacak.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.bg,
  },
  container: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: theme.line,
    backgroundColor: theme.surface2,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    marginBottom: spacing.md,
  },
  badgeText: {
    color: theme.accent,
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    color: theme.text,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  description: {
    color: theme.text2,
    fontSize: 16,
    lineHeight: 24,
    maxWidth: 480,
  },
});