import { router } from 'expo-router';

import { ProjectionChart } from '@/components/graphics';
import { AppText, PrimaryButton, StepScreen } from '@/components/ui';
import { planFrom, useAnswers } from '@/features/onboarding/answers';
import { projection, zoneName } from '@/lib/scores';

/** Honest 12-week outlook for the weakest zone. No comparison to a made-up "without us" line. */
export default function Projection() {
  const { answers } = useAnswers();
  const plan = planFrom(answers);
  const from = answers.scan ? answers.scan.scores[answers.scan.weakest] : 60;
  const values = projection(from);
  const zone = answers.scan ? zoneName(answers.scan.weakest) : 'Your weakest zone';

  return (
    <StepScreen onBack={() => router.back()} footer={<PrimaryButton label="Build my plan" onPress={() => router.push('/onboarding/building')} />}>
      <AppText variant="title">Your next 12 weeks</AppText>
      <AppText variant="secondary">
        {zone}, if you train {plan.sessionsPerWeek} times a week and hit your protein.
      </AppText>
      <ProjectionChart values={values} label={`Projected score rising from ${Math.round(values[0])} to about ${Math.round(values[12])} over 12 weeks`} />
      <AppText variant="secondary">
        Each circle is a scan check-in. This is an estimate: shape changes usually show after 8 to 12 weeks of steady training, and everyone moves at a different pace.
      </AppText>
    </StepScreen>
  );
}
