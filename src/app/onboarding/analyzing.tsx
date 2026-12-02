import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { PhotoRing } from '@/components/graphics';
import { AppText, StepScreen } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { photoUri, useAnswers } from '@/features/onboarding/answers';
import { placeholderScan } from '@/lib/scores';

const STAGES = ['Finding your hips and waist', 'Measuring upper and lower glute', 'Checking left and right balance', 'Scoring 6 zones'];

/**
 * Shows progress while the photos are scored. Today this uses placeholderScan;
 * later it will wait for the scoring API and show an error state with "Try again".
 */
export default function Analyzing() {
  const { answers, update } = useAnswers();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = STAGES.map((_, i) => setTimeout(() => setStage(i + 1), (i + 1) * 900));
    timers.push(
      setTimeout(() => {
        const seed = `${answers.name}-${answers.weightKg}-${answers.heightCm}-${answers.goal}`;
        update({ scan: placeholderScan(seed, answers.goal, answers.blockers) });
        router.replace('/onboarding/results');
      }, STAGES.length * 900 + 400),
    );
    return () => timers.forEach(clearTimeout);
    // Runs once when the screen opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <StepScreen footer={null}>
      <View style={{ marginTop: 60, gap: Spacing.lg }}>
        <PhotoRing uri={photoUri(answers.photos.back)} progress={stage / STAGES.length} />
        <AppText variant="title" style={{ textAlign: 'center' }}>Scanning your glutes</AppText>
        <AppText variant="secondary" style={{ textAlign: 'center' }} accessibilityLiveRegion="polite">
          {STAGES[Math.min(stage, STAGES.length - 1)]}
        </AppText>
      </View>
    </StepScreen>
  );
}
