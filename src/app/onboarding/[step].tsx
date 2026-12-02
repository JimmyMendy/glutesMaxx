import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppText, OptionCard, PrimaryButton, SecondaryButton, StepScreen, Stepper } from '@/components/ui';
import { Fonts, Radius, Spacing } from '@/constants/theme';
import { useAnswers, type Answers } from '@/features/onboarding/answers';
import { canContinue, STEPS, stepIndex, type Step } from '@/features/onboarding/steps';
import { useTheme } from '@/hooks/use-theme';
import { cmToFeetInches, computePlan, kgToLb, type Frequency, type Goal, type Place } from '@/lib/plan';

export default function OnboardingStep() {
  const { step: id } = useLocalSearchParams<{ step: string }>();
  const { answers, update } = useAnswers();
  const i = stepIndex(id);
  const step = STEPS[i];

  if (!step) {
    return (
      <StepScreen onBack={() => router.back()} footer={<PrimaryButton label="Start again" onPress={() => router.replace('/')} />}>
        <AppText variant="title">This step doesn't exist</AppText>
      </StepScreen>
    );
  }

  const next = STEPS[i + 1];
  const goNext = () => {
    if (next) router.push({ pathname: '/onboarding/[step]', params: { step: next.id } });
  };

  return (
    <StepScreen
      progress={(i + 1) / STEPS.length}
      onBack={() => router.back()}
      footer={
        step.kind === 'scan' ? (
          <SecondaryButton label="Back to start" onPress={() => router.dismissTo('/')} />
        ) : (
          <PrimaryButton label="Continue" disabled={!canContinue(step, answers)} onPress={goNext} />
        )
      }>
      <StepBody step={step} answers={answers} update={update} onSubmit={goNext} />
    </StepScreen>
  );
}

function StepBody({
  step, answers, update, onSubmit,
}: { step: Step; answers: Answers; update: (p: Partial<Answers>) => void; onSubmit: () => void }) {
  const c = useTheme();

  switch (step.kind) {
    case 'single':
    case 'multi': {
      const multi = step.kind === 'multi';
      return (
        <>
          <AppText variant="title">{step.title}</AppText>
          <AppText variant="secondary" style={styles.why}>{step.why}</AppText>
          <View accessibilityRole={multi ? undefined : 'radiogroup'} style={styles.options}>
            {step.options.map((o) => {
              const selected = multi ? answers.blockers.includes(o.value) : answers[step.key] === o.value;
              const onPress = () => {
                if (multi) {
                  update({
                    blockers: selected ? answers.blockers.filter((b) => b !== o.value) : [...answers.blockers, o.value],
                  });
                } else {
                  update({ [step.key]: o.value } as Partial<Answers>);
                }
              };
              return <OptionCard key={o.value} label={o.label} sub={o.sub} selected={selected} multi={multi} onPress={onPress} />;
            })}
          </View>
        </>
      );
    }
    case 'age':
      return (
        <>
          <AppText variant="title">How old are you?</AppText>
          <AppText variant="secondary" style={styles.why}>
            Age changes your calorie needs. Body scans are for adults 18 and over.
          </AppText>
          <Stepper label="Age" value={answers.age} display={`${answers.age}`} min={18} max={90} onChange={(age) => update({ age })} />
          <AppText variant="secondary">Under 18? GlutesMaxx scans aren't available for you yet.</AppText>
        </>
      );
    case 'body': {
      const { ft, inch } = cmToFeetInches(answers.heightCm);
      return (
        <>
          <AppText variant="title">Height and weight</AppText>
          <AppText variant="secondary" style={styles.why}>This sets your calories, protein and how your scores are read.</AppText>
          <View accessibilityRole="radiogroup" style={[styles.seg, { backgroundColor: c.surface, borderColor: c.line }]}>
            {[
              { imperial: true, label: 'ft / lb' },
              { imperial: false, label: 'cm / kg' },
            ].map((u) => {
              const on = answers.imperial === u.imperial;
              return (
                <Pressable
                  key={u.label}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: on }}
                  onPress={() => update({ imperial: u.imperial })}
                  style={[styles.segBtn, on && { backgroundColor: c.blush }]}>
                  <Text style={{ fontFamily: Fonts.semibold, fontSize: 15, color: on ? '#2B1233' : c.textSecondary }}>{u.label}</Text>
                </Pressable>
              );
            })}
          </View>
          <Stepper
            label="Height"
            value={answers.heightCm}
            display={answers.imperial ? `${ft}′ ${inch}″` : `${answers.heightCm} cm`}
            min={130} max={210}
            onChange={(heightCm) => update({ heightCm })}
          />
          <Stepper
            label="Weight"
            value={answers.weightKg}
            display={answers.imperial ? `${kgToLb(answers.weightKg)} lb` : `${answers.weightKg} kg`}
            min={35} max={180}
            onChange={(weightKg) => update({ weightKg })}
          />
        </>
      );
    }
    case 'summary': {
      const plan = computePlan({
        goal: (answers.goal ?? 'lift') as Goal,
        age: answers.age,
        heightCm: answers.heightCm,
        weightKg: answers.weightKg,
        activity: Number(answers.activity ?? 1.375),
        frequency: (answers.frequency ?? '2') as Frequency,
        place: (answers.place ?? 'gym') as Place,
      });
      const grow = answers.goal === 'grow';
      const items = [
        [grow ? 'Calories set for growth' : 'Calories set for your goal', `${plan.calories.toLocaleString()} calories and ${plan.proteinG} g protein a day.`],
        ['Targeted glute training', `${plan.sessionsPerWeek} sessions a week, with more sets for your weakest zone.`],
        ['Weights that go up', 'Small increases each week, logged for you.'],
        ['A scan every 2 weeks', 'See your zone scores change, not just the scale.'],
      ];
      return (
        <>
          <AppText variant="title">Here's how your plan works</AppText>
          <AppText variant="secondary" style={styles.why}>Four parts, all set from your answers.</AppText>
          {items.map(([t, s], n) => (
            <View key={t} style={styles.summaryRow}>
              <View style={[styles.num, { backgroundColor: c.blush }]}>
                <Text style={{ fontFamily: Fonts.displayBold, fontSize: 17, color: '#2B1233' }}>{n + 1}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <AppText variant="label">{t}</AppText>
                <AppText variant="secondary">{s}</AppText>
              </View>
            </View>
          ))}
        </>
      );
    }
    case 'name':
      return (
        <>
          <AppText variant="title">What should we call you?</AppText>
          <AppText variant="secondary" style={styles.why}>Your plan will be made out in your name.</AppText>
          <TextInput
            accessibilityLabel="First name"
            placeholder="Your first name"
            placeholderTextColor={c.textSecondary}
            value={answers.name}
            onChangeText={(name) => update({ name })}
            autoComplete="given-name"
            textContentType="givenName"
            autoCapitalize="words"
            returnKeyType="next"
            maxLength={24}
            onSubmitEditing={() => answers.name.trim() && onSubmit()}
            style={[styles.input, { color: c.text, borderColor: c.line }]}
          />
        </>
      );
    case 'scan':
      return (
        <>
          <AppText variant="title">{answers.name.trim() || 'You'}, the scan comes next</AppText>
          <AppText variant="secondary" style={styles.why}>
            This is where the two-photo glute scan, your results, the plan builder and the paywall will go. They're the next part to build.
          </AppText>
        </>
      );
  }
}

const styles = StyleSheet.create({
  why: { marginBottom: Spacing.md },
  options: { gap: 10 },
  seg: { flexDirection: 'row', alignSelf: 'center', borderWidth: 1.5, borderRadius: Radius.pill, padding: 3 },
  segBtn: { minHeight: 40, paddingHorizontal: 18, borderRadius: Radius.pill, justifyContent: 'center' },
  summaryRow: { flexDirection: 'row', gap: 14, paddingVertical: 6 },
  num: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  input: { fontFamily: Fonts.display, fontSize: 28, textAlign: 'center', borderBottomWidth: 2, paddingVertical: 12 },
});
