import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { GluteMap, PhotoRing } from '@/components/graphics';
import { AppText, PrimaryButton, StepScreen } from '@/components/ui';
import { Radius, Spacing } from '@/constants/theme';
import { displayName, photoUri, planFrom, useAnswers } from '@/features/onboarding/answers';
import { useTheme } from '@/hooks/use-theme';

export default function Ready() {
  const c = useTheme();
  const { answers } = useAnswers();
  const plan = planFrom(answers);
  const tiles = [
    ['Workouts', `${plan.sessionsPerWeek} a week`],
    ['Nutrition', `${plan.calories.toLocaleString()} kcal`],
    ['Scans', 'Every 2 weeks'],
  ];
  return (
    <StepScreen onBack={() => router.back()} footer={<PrimaryButton label="Unlock my plan" onPress={() => router.push('/onboarding/paywall')} />}>
      <AppText variant="title" style={{ textAlign: 'center' }}>{displayName(answers)}, your plan is ready</AppText>
      {answers.scan ? <PhotoRing uri={photoUri(answers.photos.back)} progress={answers.scan.overall / 100} size={160} /> : null}
      <View style={{ width: '100%', maxWidth: 260, alignSelf: 'center' }}>
        <GluteMap weak={answers.scan?.weakest ?? null} />
      </View>
      <View style={styles.tiles}>
        {tiles.map(([t, s]) => (
          <View key={t} style={[styles.tile, { backgroundColor: c.surface, borderColor: c.line }]}>
            <AppText variant="label" style={{ fontSize: 15 }}>{t}</AppText>
            <AppText variant="secondary" style={{ fontSize: 13 }}>{s}</AppText>
          </View>
        ))}
      </View>
    </StepScreen>
  );
}

const styles = StyleSheet.create({
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  tile: { flexGrow: 1, flexBasis: 90, padding: Spacing.md, borderRadius: Radius.card, borderWidth: 1.5 },
});
