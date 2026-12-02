# GlutesMaxx

An iPhone-first glute training app for women. A two-photo AI scan scores six glute zones, then builds a training and nutrition plan around the weakest one.

Built with [Expo](https://expo.dev) (React Native) and Expo Router.

## Run it

```bash
npm install
npm run web      # in a browser
npm start        # then scan the QR code with Expo Go on your phone
```

## Check it

```bash
npm run typecheck
npm test
```

## Design

Clickable prototypes live in `prototypes/`. Open them in a browser:

- `prototypes/onboarding.html` - the 23-screen onboarding, scan teaser and paywall
- `prototypes/app.html` - the app after paying: Today, workout player, Train, Progress, Eat, Me

## Status

- Done: the full onboarding. Welcome, quiz with glute map and radar screens, two-photo scan (camera or photo library), analysis, weakest-zone teaser, 12-week projection, plan builder, plan ready and paywall with a 3-day trial.
- Placeholders: scan scores come from `placeholderScan` in `src/lib/scores.ts` until the AI scoring backend exists, and the paywall isn't connected to the App Store yet (RevenueCat is next).
- Next: AI scoring backend, RevenueCat purchases, then the main app tabs (Today, Train, Progress, Eat, Me).
