# GlutesMaxx

iPhone-first fitness app for women: an AI scan of back and side photos scores six glute zones, then builds training and nutrition around the weakest one. Built with Expo (React Native) and Expo Router. Read `AGENTS.md` for Expo-specific rules.

## Where things are

- `prototypes/` - clickable HTML prototypes of the onboarding and the main app. They are the design source of truth for screens, copy and flow.
- `src/app/` - routes only (Expo Router). `index.tsx` is the welcome screen, `onboarding/[step].tsx` renders each quiz step.
- `src/features/onboarding/` - answers state (`answers.tsx`) and the ordered step list with copy (`steps.ts`).
- `src/components/ui.tsx` - shared UI: `AppText`, buttons, `OptionCard`, `StepScreen`, `Stepper`.
- `src/constants/theme.ts` - colours (light and dark), fonts, spacing. Never hard-code colours in screens except `#2B1233` text on blush.
- `src/app/onboarding/` - scan flow after the quiz: `scan-intro`, `capture` (back, then side), `analyzing`, `results`, `projection`, `building`, `ready`, `paywall`. `src/app/home.tsx` is a placeholder for the tab app.
- `src/components/graphics.tsx` - SVG glute map, radar, photo ring, pose guide, projection chart.
- `src/lib/plan.ts` - calorie, protein and session calculations, unit tested in `plan.test.ts`.
- `src/lib/scores.ts` - zones, scan results and projection. `placeholderScan` is a stand-in for the AI scan and must be replaced before launch.

## Commands

```bash
npm run web         # run in a browser
npm start           # dev server for Expo Go / dev build
npm run typecheck
npm test            # node --test on src/lib
```

## Product rules

- Zones: Upper glute (shelf), Side glute, Projection, Lower glute, Symmetry, Waist-to-hip. Use these names everywhere.
- Calories use Mifflin-St Jeor for women. Goals: grow (+250 kcal), lift and round (maintenance), fill out hip dips (+150), tone (maintenance). Protein 1.8 g per kg.
- Scans are every 2 weeks. Photos are of clothed bodies only (fitted leggings or shorts), and body scans are for adults 18+.
- No invented claims: no "2x faster", made-up timelines or fake testimonials. Shape changes are described as taking 8 to 12 weeks and varying by person.
- Paywall: show the real price and billing period clearly, include Restore purchases, Terms, Privacy and a close button. The trial is 3 days, then £39.99 a year; weekly is £6.99.
- Ask for each permission (camera, notifications, Apple Health) right before it's needed, after a screen explaining why. Notifications are offered after the first workout, not in onboarding.
- Account deletion and photo deletion must stay easy to find in the Me tab.

## UI rules

- Dark plum is the signature look; every screen must also work in light mode.
- Text must scale with the system text size: use `AppText`, no fixed-height text containers.
- Touch targets at least 44 pt. Main action pinned at the bottom of each step.
- Sentence case everywhere. Headlines in Fraunces, everything else in Figtree.
- Copy is plain and specific, written to the user ("you"), no slogans.

## Notes for this environment

- `npx expo install` and `expo lint` need api.expo.dev, which may be blocked in cloud sessions. If so, install with npm and pin to the version the SDK expects.
- `app.json` sets web output to `single` (client-only) to avoid light/dark hydration mismatches.
