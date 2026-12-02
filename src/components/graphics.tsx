import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';

import { Fonts, type Palette } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { ZONES, type ZoneKey, type ZoneScores } from '@/lib/scores';

/** Blend two #rrggbb colours. t = 0 gives a, t = 1 gives b. */
export function mix(a: string, b: string, t: number): string {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

const zoneFill = (c: Palette, k: ZoneKey, weak?: ZoneKey | null) => (k === weak ? c.accent : mix(c.surface, c.blush, 0.55));

/**
 * Back view of the hips split into zones. The weakest zone is drawn in the accent colour.
 * Labels are optional and include scores when given.
 */
export function GluteMap({ weak, scores, labels = false }: { weak?: ZoneKey | null; scores?: ZoneScores; labels?: boolean }) {
  const c = useTheme();
  const txt = { fill: c.text, fontSize: 12, fontFamily: Fonts.semibold, stroke: c.background, strokeWidth: 4, paintOrder: 'stroke' as const };
  const label = (k: ZoneKey, name: string) => (scores ? `${name} ${scores[k]}` : name);
  return (
    <Svg
      viewBox="0 0 300 250"
      width="100%"
      style={{ aspectRatio: 300 / 250 }}
      accessibilityRole="image"
      accessibilityLabel={weak ? `Glute map. ${ZONES.find((z) => z.key === weak)?.name} is highlighted as your weakest zone.` : 'Glute map divided into zones'}>
      <Defs>
        <ClipPath id="lobes">
          <Ellipse cx={117} cy={140} rx={42} ry={48} />
          <Ellipse cx={183} cy={140} rx={42} ry={48} />
        </ClipPath>
      </Defs>
      <Path
        d="M100 6C97 45 72 75 64 115C57 150 62 195 76 248H140C143 216 147 201 150 197C153 201 157 216 160 248H224C238 195 243 150 236 115C228 75 203 45 200 6Z"
        fill={c.surface}
        stroke={c.line}
        strokeWidth={2}
      />
      <G clipPath="url(#lobes)">
        {/* Projection is the whole glute, so it lights both lobes when it's the weakest zone. */}
        <Rect x={60} y={88} width={180} height={104} fill={weak === 'proj' ? c.accent : mix(c.surface, c.blush, 0.3)} />
        <Rect x={60} y={88} width={180} height={34} fill={zoneFill(c, 'shelf', weak)} />
        <Rect x={60} y={160} width={180} height={32} fill={zoneFill(c, 'lower', weak)} />
      </G>
      <Ellipse cx={74} cy={128} rx={12} ry={30} fill={zoneFill(c, 'side', weak)} />
      <Ellipse cx={226} cy={128} rx={12} ry={30} fill={zoneFill(c, 'side', weak)} />
      <Path d="M150 104Q147 150 150 190" fill="none" stroke={c.line} strokeWidth={2} />
      {labels ? (
        <>
          <SvgText x={150} y={80} textAnchor="middle" {...txt}>{label('shelf', 'Upper glute')}</SvgText>
          <SvgText x={150} y={216} textAnchor="middle" {...txt}>{label('lower', 'Lower glute')}</SvgText>
          <SvgText x={4} y={66} {...txt}>{label('side', 'Side glute')}</SvgText>
          <Path d="M36 72L66 102" stroke={c.textSecondary} strokeWidth={1.5} />
        </>
      ) : null}
    </Svg>
  );
}

/** Six-axis radar of zone strength, values from 0 to 1 in ZONES order. */
export function Radar({ values, color, label }: { values: number[]; color: string; label: string }) {
  const c = useTheme();
  const cx = 150, cy = 128, R = 88;
  const pt = (i: number, v: number) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 3;
    return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v];
  };
  const pts = (v: (i: number) => number) => ZONES.map((_, i) => pt(i, v(i)).join(',')).join(' ');
  return (
    <Svg viewBox="-34 0 368 256" width="100%" style={{ aspectRatio: 368 / 256 }} accessibilityRole="image" accessibilityLabel={label}>
      {[0.33, 0.66, 1].map((s) => (
        <Polygon key={s} points={pts(() => s)} fill="none" stroke={c.line} />
      ))}
      <Polygon points={pts((i) => values[i])} fill={color} fillOpacity={0.3} stroke={color} strokeWidth={2.5} strokeLinejoin="round" />
      {values.map((v, i) => {
        const [x, y] = pt(i, v);
        return <Circle key={i} cx={x} cy={y} r={5} fill={color} />;
      })}
      {ZONES.map((z, i) => {
        const [x, y] = pt(i, 1.2);
        const anchor = Math.abs(x - cx) < 5 ? 'middle' : x > cx ? 'start' : 'end';
        return (
          <SvgText key={z.key} x={x} y={y + 4} textAnchor={anchor} fill={c.text} fontSize={12} fontFamily={Fonts.semibold}>
            {z.name}
          </SvgText>
        );
      })}
    </Svg>
  );
}

/** Illustrated stand-in photo, used when there is no real photo (skipped scan, previews). */
export function SampleFigure({ view = 'back' }: { view?: 'back' | 'side' }) {
  return (
    <Svg viewBox="0 0 360 480" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <Rect width={360} height={480} fill="#F0D6DB" />
      <Rect y={400} width={360} height={80} fill="#CFA9B2" />
      <Circle cx={view === 'side' ? 170 : 180} cy={40} r={26} fill="#B98572" />
      {view === 'side' ? (
        <>
          <Path d="M178 70c-6 40-22 70-24 110 6 30 30 44 36 70l-6 160h-30l-4-150c-6-26-26-50-20-84 4-40 20-70 18-106z" fill="#3B1446" />
          <Path d="M178 70c-4 26-12 46-18 60h-28c4-20 8-40 6-60z" fill="#F6C9D0" />
        </>
      ) : (
        <>
          <Path d="M140 70h80c4 40-4 60-6 76 14 22 26 60 20 100l-18 164h-30l-6-150-6 150h-30l-18-164c-6-40 6-78 20-100-2-16-10-36-6-76z" fill="#3B1446" />
          <Path d="M140 70h80c2 30-2 52-6 72h-62c-6-20-14-42-12-72z" fill="#F6C9D0" />
        </>
      )}
    </Svg>
  );
}

/** Dashed body outline drawn over the camera area, so every scan uses the same pose. */
export function PoseGuide({ view }: { view: 'back' | 'side' }) {
  const c = useTheme();
  const d =
    view === 'back'
      ? 'M130 40h100c6 50-6 70-8 90 18 30 30 70 22 110l-16 210M130 40c-6 50 6 70 8 90-18 30-30 70-22 110l16 210'
      : 'M175 30c-6 50-24 80-26 120 6 34 34 50 40 80l-8 220M175 30c-20 40-30 90-28 150';
  return (
    <Svg viewBox="0 0 360 480" width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none">
      <Path d={d} fill="none" stroke={c.accent} strokeWidth={3} strokeDasharray="10 8" />
    </Svg>
  );
}

/** Round photo with a progress ring around it (0 to 1). */
export function PhotoRing({ uri, progress, size = 190 }: { uri?: string; progress: number; size?: number }) {
  const c = useTheme();
  const r = size / 2 - 4;
  const circ = 2 * Math.PI * r;
  const inner = size - 22;
  return (
    <View style={{ width: size, height: size, alignSelf: 'center', alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={c.line} strokeWidth={7} fill="none" />
        <Circle
          cx={size / 2} cy={size / 2} r={r}
          stroke={c.accent} strokeWidth={7} fill="none" strokeLinecap="round"
          strokeDasharray={`${circ * progress} ${circ}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={{ width: inner, height: inner, borderRadius: inner / 2, overflow: 'hidden', backgroundColor: c.surface }}>
        {uri ? (
          <Image source={{ uri }} style={{ width: '100%', height: '100%' }} contentFit="cover" accessibilityLabel="Your scan photo" />
        ) : (
          <SampleFigure />
        )}
      </View>
    </View>
  );
}

/** Line chart of the projected weakest-zone score over 12 weeks, with scan check-ins marked. */
export function ProjectionChart({ values, label }: { values: number[]; label: string }) {
  const c = useTheme();
  const W = 320, H = 190, padL = 34, padR = 12, base = H - 28;
  const lo = 50, hi = 100;
  const x = (i: number) => padL + (i * (W - padL - padR)) / (values.length - 1);
  const y = (v: number) => base - ((v - lo) / (hi - lo)) * (H - 50);
  const line = values.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join('');
  const last = values.length - 1;
  const t = { fill: c.textSecondary, fontSize: 12, fontFamily: Fonts.semibold };
  return (
    <Svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ aspectRatio: W / H }} accessibilityRole="image" accessibilityLabel={label}>
      <Path d={`${line}L${x(last)},${base}L${padL},${base}Z`} fill={c.accent} fillOpacity={0.18} />
      <Path d={line} fill="none" stroke={c.accent} strokeWidth={3} />
      {values.map((v, i) =>
        i % 2 === 0 ? <Circle key={i} cx={x(i)} cy={y(v)} r={4} fill={c.background} stroke={c.accent} strokeWidth={2.5} /> : null,
      )}
      <Line x1={padL} x2={W - padR} y1={base} y2={base} stroke={c.line} />
      <SvgText x={padL} y={H - 8} {...t}>Now</SvgText>
      <SvgText x={W - padR} y={H - 8} textAnchor="end" {...t}>Week 12</SvgText>
      <SvgText x={x(0) + 6} y={y(values[0]) - 10} fill={c.text} fontSize={13} fontFamily={Fonts.bold}>{Math.round(values[0])}</SvgText>
      <SvgText x={x(last)} y={y(values[last]) - 12} textAnchor="end" fill={c.text} fontSize={13} fontFamily={Fonts.bold}>
        {`about ${Math.round(values[last])}`}
      </SvgText>
    </Svg>
  );
}
