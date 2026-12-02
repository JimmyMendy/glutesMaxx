import { router, useLocalSearchParams } from 'expo-router';

import { AppText, PrimaryButton, StepScreen } from '@/components/ui';
import { displayName, useAnswers } from '@/features/onboarding/answers';

const MESSAGES: Record<string, string> = {
  trial: 'In the finished app, the App Store purchase sheet opens here to start the free trial.',
  weekly: 'In the finished app, the App Store purchase sheet opens here for the weekly plan.',
  restore: 'In the finished app, this checks the App Store for an existing subscription.',
  closed: 'In the finished app, closing the paywall opens a limited free version.',
};

/** Placeholder until the tab app (Today, Train, Progress, Eat, Me) is built. See prototypes/app.html. */
export default function Home() {
  const { status } = useLocalSearchParams<{ status?: string }>();
  const { answers, reset } = useAnswers();
  return (
    <StepScreen
      footer={
        <PrimaryButton
          label="Start again"
          onPress={() => {
            reset();
            router.dismissAll();
            router.replace('/');
          }}
        />
      }>
      <AppText variant="title" style={{ marginTop: 80 }}>
        {displayName(answers)}, the main app comes next
      </AppText>
      <AppText variant="secondary">{MESSAGES[status ?? ''] ?? 'Purchases are not connected yet.'}</AppText>
      <AppText variant="secondary">The Today, Train, Progress, Eat and Me tabs are the next part to build.</AppText>
    </StepScreen>
  );
}
