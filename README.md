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

- Done: theme, welcome screen and the onboarding quiz (goal, age, height and weight, training, activity, blockers, where you train, plan summary, name).
- Next: glute map and radar graphics, the two-photo scan, results teaser, plan builder and paywall (RevenueCat).
