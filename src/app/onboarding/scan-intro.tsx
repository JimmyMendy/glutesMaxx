import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { AppText, PrimaryButton, SecondaryButton, StepScreen } from '@/components/ui';
import { Fonts, Radius, Spacing } from '@/constants/theme';
import { displayName, useAnswers } from '@/features/onboarding/answers';
import { useTheme } from '@/hooks/use-theme';

const CHECKS = [
  'Wear fitted leggings or shorts',
  'Stand in bright, even light',
  'Prop your phone at hip height, or ask a friend',
  'Take one photo from behind, then one from the side',
];

/** Explains the scan before asking for the camera, so the permission prompt never comes out of nowhere. */
export default function ScanIntro() {
  const c = useTheme();
  const { answers, update } = useAnswers();
  return (
    <StepScreen
      onBack={() => router.back()}
      footer={
        <>
          <PrimaryButton
            label="Start scan"
            onPress={() => {
              update({ skippedScan: false });
              router.push({ pathname: '/onboarding/capture', params: { view: 'back' } });
            }}
          />
          <SecondaryButton
            label="Skip for now"
            onPress={() => {
              update({ skippedScan: true, scan: undefined });
              router.push('/onboarding/projection');
            }}
          />
        </>
      }>
      <AppText variant="title">{displayName(answers)}, let's scan your glutes</AppText>
      <AppText variant="secondary" style={{ marginBottom: Spacing.sm }}>
        Two photos, back and side. It takes about 10 seconds.
      </AppText>
      {CHECKS.map((t) => (
        <View key={t} style={[styles.check, { backgroundColor: c.surface, borderColor: c.line }]}>
          <View style={[styles.tick, { backgroundColor: c.blush }]}>
            <Text style={styles.tickText}>✓</Text>
          </View>
          <AppText style={{ flex: 1 }}>{t}</AppText>
        </View>
      ))}
      <View style={[styles.privacy, { backgroundColor: c.surface }]}>
        <AppText variant="label">Your photos are private</AppText>
        <AppText variant="secondary">
          They're only used to score your scan, never shared, and you can delete them at any time.
        </AppText>
      </View>
    </StepScreen>
  );
}

const styles = StyleSheet.create({
  check: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: 14, borderRadius: Radius.card, borderWidth: 1.5 },
  tick: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  tickText: { color: '#2B1233', fontFamily: Fonts.bold, fontSize: 14 },
  privacy: { padding: Spacing.lg, borderRadius: Radius.card, gap: 2, marginTop: Spacing.sm },
});
