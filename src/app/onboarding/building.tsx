import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppText, StepScreen } from '@/components/ui';
import { Fonts, Spacing } from '@/constants/theme';
import { displayName, PLACE_LABEL, planFrom, useAnswers } from '@/features/onboarding/answers';
import { useTheme } from '@/hooks/use-theme';
import { zoneName } from '@/lib/scores';

/** Counts to 100% while ticking off what the plan is built from, then moves on by itself. */
export default function Building() {
  const c = useTheme();
  const { answers } = useAnswers();
  const plan = planFrom(answers);
  const [pct, setPct] = useState(0);

  const items = [
    answers.scan ? `Targeting your ${zoneName(answers.scan.weakest).toLowerCase()}, your weakest zone` : 'Balancing all 6 zones until your first scan',
    `${plan.calories.toLocaleString()} calories and ${plan.proteinG} g protein a day`,
    `${plan.exerciseCount} exercises picked for ${PLACE_LABEL[answers.place ?? 'gym']}`,
    `${plan.sessionsPerWeek} sessions a week`,
    'A scan every 2 weeks',
    `${displayName(answers)}'s plan is ready`,
  ];

  useEffect(() => {
    const id = setInterval(() => setPct((p) => Math.min(100, p + 2)), 55);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (pct < 100) return;
    const t = setTimeout(() => router.replace('/onboarding/ready'), 900);
    return () => clearTimeout(t);
  }, [pct]);

  return (
    <StepScreen footer={null}>
      <Text style={[styles.pct, { color: c.text }]} accessibilityLiveRegion="polite">{pct}%</Text>
      <AppText variant="secondary" style={{ textAlign: 'center' }}>Building your plan</AppText>
      <View style={[styles.track, { backgroundColor: c.line }]}>
        <View style={{ width: `${pct}%`, height: '100%', backgroundColor: c.accent, borderRadius: 3 }} />
      </View>
      {items.map((t, i) => {
        const on = pct >= ((i + 1) * 100) / items.length - 1;
        return (
          <View key={t} style={[styles.row, { borderColor: c.line, opacity: on ? 1 : 0.3 }]}>
            <View style={[styles.tick, { backgroundColor: c.blush }]}>
              <Text style={{ color: '#2B1233', fontFamily: Fonts.bold, fontSize: 14 }}>✓</Text>
            </View>
            <AppText style={{ flex: 1 }}>{t}</AppText>
          </View>
        );
      })}
    </StepScreen>
  );
}

const styles = StyleSheet.create({
  pct: { fontFamily: Fonts.displayBold, fontSize: 72, lineHeight: 80, textAlign: 'center', marginTop: Spacing.xl, fontVariant: ['tabular-nums'] },
  track: { height: 6, borderRadius: 3, overflow: 'hidden', marginVertical: Spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingVertical: 12, borderBottomWidth: 1 },
  tick: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
});
