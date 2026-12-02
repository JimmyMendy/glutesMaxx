import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { PhotoRing } from '@/components/graphics';
import { AppText, PrimaryButton, StepScreen } from '@/components/ui';
import { Fonts, Radius, Spacing } from '@/constants/theme';
import { photoUri, useAnswers } from '@/features/onboarding/answers';
import { useTheme } from '@/hooks/use-theme';
import { ZONES } from '@/lib/scores';

/** Scan teaser: only the weakest zone's score is shown. The rest unlock with the plan. */
export default function Results() {
  const c = useTheme();
  const { answers } = useAnswers();
  const scan = answers.scan;

  if (!scan) {
    return (
      <StepScreen onBack={() => router.back()} footer={<PrimaryButton label="Scan again" onPress={() => router.replace('/onboarding/scan-intro')} />}>
        <AppText variant="title">We couldn't read your scan</AppText>
        <AppText variant="secondary">Try again in brighter light, with your whole lower body inside the outline.</AppText>
      </StepScreen>
    );
  }

  return (
    <StepScreen onBack={() => router.back()} footer={<PrimaryButton label="See my plan" onPress={() => router.push('/onboarding/projection')} />}>
      <AppText variant="title" style={{ textAlign: 'center' }}>Here's where you stand</AppText>
      <PhotoRing uri={photoUri(answers.photos.back)} progress={scan.overall / 100} />
      <View style={[styles.lockedOverall, { backgroundColor: c.surface, borderColor: c.line }]}>
        <AppText variant="secondary">Overall score</AppText>
        <AppText variant="label">Unlocks with your plan</AppText>
      </View>
      <View style={styles.grid}>
        {ZONES.map((z) => {
          const weak = z.key === scan.weakest;
          return (
            <View
              key={z.key}
              accessible
              accessibilityLabel={weak ? `${z.name}, ${scan.scores[z.key]}, holding you back` : `${z.name}, locked`}
              style={[styles.card, { backgroundColor: c.surface, borderColor: weak ? c.accent : c.line }]}>
              <AppText variant="label" style={{ fontSize: 15 }}>{z.name}</AppText>
              {weak ? (
                <>
                  <Text style={[styles.score, { color: c.text }]}>{scan.scores[z.key]}</Text>
                  <View style={[styles.bar, { backgroundColor: c.line }]}>
                    <View style={{ width: `${scan.scores[z.key]}%`, height: '100%', backgroundColor: c.accent, borderRadius: 3 }} />
                  </View>
                  <Text style={[styles.warn, { color: c.accent }]}>Holding you back</Text>
                </>
              ) : (
                <AppText variant="secondary" style={{ marginTop: 6 }}>Locked</AppText>
              )}
            </View>
          );
        })}
      </View>
      <AppText variant="secondary" style={{ textAlign: 'center' }}>Your full breakdown unlocks with your plan.</AppText>
    </StepScreen>
  );
}

const styles = StyleSheet.create({
  lockedOverall: { alignItems: 'center', padding: Spacing.md, borderRadius: Radius.card, borderWidth: 1.5 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  card: { flexGrow: 1, flexBasis: '45%', padding: 14, borderRadius: Radius.card, borderWidth: 1.5 },
  score: { fontFamily: Fonts.displayBold, fontSize: 30, lineHeight: 36 },
  bar: { height: 6, borderRadius: 3, overflow: 'hidden', marginTop: 4 },
  warn: { fontFamily: Fonts.semibold, fontSize: 13, marginTop: 6 },
});
