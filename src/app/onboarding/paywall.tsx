import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, PrimaryButton } from '@/components/ui';
import { Fonts, MinTouch, Radius, Spacing } from '@/constants/theme';
import { displayName, useAnswers } from '@/features/onboarding/answers';
import { useTheme } from '@/hooks/use-theme';

/** Prices shown until RevenueCat supplies localised App Store prices. */
const PRICES = { year: '£39.99', yearPerWeek: '£0.77', week: '£6.99' };

/**
 * Paywall with a 3-day trial on the yearly plan. Purchases are not connected yet:
 * every action routes to /home with a status so the flow can be tested end to end.
 */
export default function Paywall() {
  const c = useTheme();
  const insets = useSafeAreaInsets();
  const { answers, update } = useAnswers();
  const yearly = answers.billing === 'year';
  const finish = (status: string) => router.replace({ pathname: '/home', params: { status } });

  const timeline = [
    ['Today', 'Full access: your zone scores, workouts and nutrition.'],
    ['Day 2', 'We remind you before your trial ends.'],
    ['Day 3', `You're charged ${PRICES.year} for the year, unless you cancel before.`],
  ];

  const plan = (key: 'year' | 'week', title: string, price: string, sub: string, badge?: string) => {
    const on = answers.billing === key;
    return (
      <Pressable
        accessibilityRole="radio"
        accessibilityState={{ selected: on }}
        accessibilityLabel={`${title}, ${price}, ${sub}`}
        onPress={() => update({ billing: key })}
        style={[styles.plan, { backgroundColor: c.surface, borderColor: on ? c.accent : c.line, borderWidth: on ? 2.5 : 1.5 }]}>
        {badge ? (
          <View style={[styles.badge, { backgroundColor: c.accent }]}>
            <Text style={{ color: c.onAccent, fontFamily: Fonts.bold, fontSize: 12 }}>{badge}</Text>
          </View>
        ) : null}
        <AppText variant="label" style={{ fontSize: 15 }}>{title}</AppText>
        <Text style={[styles.price, { color: c.text }]}>{price}</Text>
        <AppText variant="secondary" style={{ fontSize: 13 }}>{sub}</AppText>
      </Pressable>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.background, paddingTop: insets.top }}>
      <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={() => finish('closed')} style={styles.close}>
        <Text style={{ color: c.text, fontSize: 22, fontFamily: Fonts.semibold }}>✕</Text>
      </Pressable>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.body}>
        <AppText variant="title">{displayName(answers)}, try your plan free for 3 days</AppText>
        {timeline.map(([t, s]) => (
          <View key={t} style={styles.tlRow}>
            <View style={[styles.dot, { backgroundColor: c.blush }]} />
            <View style={{ flex: 1 }}>
              <AppText variant="label">{t}</AppText>
              <AppText variant="secondary">{s}</AppText>
            </View>
          </View>
        ))}
        <View accessibilityRole="radiogroup" style={styles.plans}>
          {plan('year', 'Yearly', PRICES.year, `${PRICES.yearPerWeek} a week`, '3 days free')}
          {plan('week', 'Weekly', PRICES.week, 'a week, no trial')}
        </View>
      </ScrollView>
      <View style={[styles.foot, { paddingBottom: Math.max(insets.bottom, Spacing.lg) }]}>
        <AppText variant="secondary" style={styles.fine}>
          {yearly
            ? `3 days free, then ${PRICES.year} a year. Cancel anytime in Settings.`
            : `${PRICES.week} a week, renews weekly. Cancel anytime in Settings.`}
        </AppText>
        <PrimaryButton label={yearly ? 'Start free trial' : `Subscribe for ${PRICES.week} a week`} onPress={() => finish(yearly ? 'trial' : 'weekly')} />
        <View style={styles.links}>
          {[
            ['Restore purchases', () => finish('restore')],
            ['Terms', () => {}],
            ['Privacy', () => {}],
          ].map(([l, f]) => (
            <Pressable key={l as string} accessibilityRole="link" onPress={f as () => void} style={styles.link}>
              <Text style={{ color: c.textSecondary, fontFamily: Fonts.medium, fontSize: 14, textDecorationLine: 'underline' }}>{l as string}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  close: { width: MinTouch, height: MinTouch, alignItems: 'center', justifyContent: 'center', marginLeft: Spacing.sm },
  body: { paddingHorizontal: Spacing.xl, paddingBottom: Spacing.lg, gap: Spacing.md },
  tlRow: { flexDirection: 'row', gap: Spacing.md, alignItems: 'flex-start' },
  dot: { width: 14, height: 14, borderRadius: 7, marginTop: 5 },
  plans: { flexDirection: 'row', gap: 10, marginTop: Spacing.md },
  plan: { flex: 1, borderRadius: 20, paddingTop: 20, paddingHorizontal: 14, paddingBottom: 14 },
  badge: { position: 'absolute', top: -11, left: 14, borderRadius: Radius.pill, paddingHorizontal: 10, paddingVertical: 3 },
  price: { fontFamily: Fonts.displayBold, fontSize: 22, lineHeight: 28, marginTop: 4 },
  foot: { paddingHorizontal: Spacing.xl, gap: Spacing.sm },
  fine: { textAlign: 'center', fontSize: 13 },
  links: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap' },
  link: { minHeight: MinTouch, justifyContent: 'center', paddingHorizontal: 10 },
});
