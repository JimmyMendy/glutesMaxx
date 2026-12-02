import { router } from 'expo-router';
import { StyleSheet } from 'react-native';

import { AppText, PrimaryButton, StepScreen } from '@/components/ui';
import { Fonts } from '@/constants/theme';
import { STEPS } from '@/features/onboarding/steps';

/** Welcome screen: the promise, then straight into the quiz. No account needed. */
export default function Welcome() {
  return (
    <StepScreen
      footer={
        <PrimaryButton
          label="Get started"
          onPress={() => router.push({ pathname: '/onboarding/[step]', params: { step: STEPS[0].id } })}
        />
      }>
      <AppText style={styles.wordmark}>GlutesMaxx</AppText>
      <AppText variant="title" style={styles.headline}>
        Find your weak zone. Build the shape you want.
      </AppText>
      <AppText variant="secondary" style={styles.center}>
        A 10-second scan shows which part of your glutes is holding you back, then builds your training around it.
      </AppText>
    </StepScreen>
  );
}

const styles = StyleSheet.create({
  wordmark: { fontFamily: Fonts.displayBold, fontSize: 22, textAlign: 'center', marginTop: 120 },
  headline: { fontSize: 40, lineHeight: 44, textAlign: 'center', marginTop: 32 },
  center: { textAlign: 'center' },
});
