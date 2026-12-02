import { type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type TextProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Fonts, MinTouch, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Variant = 'title' | 'body' | 'secondary' | 'label' | 'number';

/** Text in the app's type scale. Always scales with the system text size. */
export function AppText({ variant = 'body', style, ...rest }: TextProps & { variant?: Variant }) {
  const c = useTheme();
  return (
    <Text
      {...rest}
      accessibilityRole={variant === 'title' ? 'header' : rest.accessibilityRole}
      style={[styles[variant], { color: variant === 'secondary' ? c.textSecondary : c.text }, style]}
    />
  );
}

export function PrimaryButton({ label, onPress, disabled }: { label: string; onPress: () => void; disabled?: boolean }) {
  const c = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: disabled ? c.line : c.accent, opacity: pressed ? 0.85 : 1 },
      ]}>
      <Text style={[styles.buttonText, { color: disabled ? c.textSecondary : c.onAccent }]}>{label}</Text>
    </Pressable>
  );
}

export function SecondaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  const c = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.secondaryBtn, { borderColor: c.line, opacity: pressed ? 0.7 : 1 }]}>
      <Text style={[styles.secondaryText, { color: c.text }]}>{label}</Text>
    </Pressable>
  );
}

export function OptionCard({
  label, sub, selected, multi, onPress,
}: { label: string; sub?: string; selected: boolean; multi?: boolean; onPress: () => void }) {
  const c = useTheme();
  return (
    <Pressable
      accessibilityRole={multi ? 'checkbox' : 'radio'}
      accessibilityState={multi ? { checked: selected } : { selected }}
      accessibilityLabel={sub ? `${label}, ${sub}` : label}
      onPress={onPress}
      style={[
        styles.option,
        { backgroundColor: c.surface, borderColor: selected ? c.accent : c.line },
      ]}>
      <View style={{ flex: 1 }}>
        <AppText variant="label">{label}</AppText>
        {sub ? <AppText variant="secondary">{sub}</AppText> : null}
      </View>
      <View
        style={[
          styles.mark,
          { borderRadius: multi ? 7 : 12, borderColor: selected ? c.accent : c.line, backgroundColor: selected ? c.accent : 'transparent' },
        ]}>
        {selected ? <Text style={{ color: c.onAccent, fontFamily: Fonts.bold, fontSize: 14 }}>✓</Text> : null}
      </View>
    </Pressable>
  );
}

/**
 * Layout for one onboarding step: back button and progress at the top,
 * scrolling content, and the main action pinned near the thumb.
 */
export function StepScreen({
  progress, onBack, children, footer,
}: { progress?: number; onBack?: () => void; children: ReactNode; footer: ReactNode }) {
  const c = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: c.background, paddingTop: insets.top }}>
      <View style={styles.top}>
        {onBack ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={onBack} hitSlop={8} style={styles.back}>
            <Text style={{ color: c.text, fontSize: 26, fontFamily: Fonts.semibold }}>‹</Text>
          </Pressable>
        ) : (
          <View style={styles.back} />
        )}
        {progress !== undefined ? (
          <View
            accessibilityRole="progressbar"
            accessibilityValue={{ min: 0, max: 100, now: Math.round(progress * 100) }}
            style={[styles.track, { backgroundColor: c.line }]}>
            <View style={{ width: `${progress * 100}%`, height: '100%', backgroundColor: c.accent, borderRadius: 3 }} />
          </View>
        ) : null}
      </View>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
      <View style={[styles.foot, { paddingBottom: Math.max(insets.bottom, Spacing.lg) }]}>{footer}</View>
    </View>
  );
}

export function Stepper({
  label, value, display, onChange, min, max, step = 1,
}: {
  label: string; value: number; display: string; onChange: (v: number) => void; min: number; max: number; step?: number;
}) {
  const c = useTheme();
  const set = (v: number) => onChange(Math.min(max, Math.max(min, v)));
  const btn = (sign: 1 | -1) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${sign > 0 ? 'Increase' : 'Decrease'} ${label}`}
      onPress={() => set(value + sign * step)}
      style={[styles.stepBtn, { borderColor: c.line, backgroundColor: c.surface }]}>
      <Text style={{ color: c.text, fontSize: 24, fontFamily: Fonts.semibold }}>{sign > 0 ? '+' : '−'}</Text>
    </Pressable>
  );
  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityValue={{ text: display }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e) => set(value + (e.nativeEvent.actionName === 'increment' ? step : -step))}
      style={[styles.stepper, { backgroundColor: c.surface, borderColor: c.line }]}>
      <AppText variant="secondary">{label}</AppText>
      <View style={styles.stepRow}>
        {btn(-1)}
        <AppText variant="number" style={{ flex: 1, textAlign: 'center' }}>{display}</AppText>
        {btn(1)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: Fonts.display, fontSize: 32, lineHeight: 36, letterSpacing: -0.6, marginTop: Spacing.sm, marginBottom: Spacing.sm },
  body: { fontFamily: Fonts.body, fontSize: 17, lineHeight: 24 },
  secondary: { fontFamily: Fonts.body, fontSize: 15, lineHeight: 21 },
  label: { fontFamily: Fonts.semibold, fontSize: 17, lineHeight: 23 },
  number: { fontFamily: Fonts.displayBold, fontSize: 34, lineHeight: 40 },
  button: { minHeight: 56, borderRadius: Radius.pill, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.xl },
  buttonText: { fontFamily: Fonts.bold, fontSize: 17 },
  secondaryBtn: { minHeight: 50, borderRadius: Radius.pill, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.xl },
  secondaryText: { fontFamily: Fonts.semibold, fontSize: 16 },
  option: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md, minHeight: 64,
    paddingVertical: 14, paddingHorizontal: Spacing.lg, borderRadius: Radius.card, borderWidth: 1.5,
  },
  mark: { width: 24, height: 24, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  top: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, paddingLeft: Spacing.sm, paddingRight: 20, minHeight: 56 },
  back: { width: MinTouch, height: MinTouch, alignItems: 'center', justifyContent: 'center' },
  track: { flex: 1, height: 6, borderRadius: 3, overflow: 'hidden' },
  foot: { paddingHorizontal: Spacing.xl, paddingTop: Spacing.md, gap: Spacing.md },
  stepper: { borderWidth: 1.5, borderRadius: Radius.card, padding: Spacing.lg, gap: Spacing.sm },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  stepBtn: { width: 52, height: 52, borderRadius: 26, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  content: { paddingHorizontal: Spacing.xl, paddingBottom: Spacing.lg, gap: Spacing.md },
});
