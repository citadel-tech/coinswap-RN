# coinswap-RN

React Native TurboModule bindings for Coinswap, plus a lightweight starter app scaffold so contributors can quickly build an app on top.

## What This Repo Contains

- Binding package source (`src/`, `android/`, `plugin/`, podspec)
- Build/test setup for UniFFI + React Native
- `starter-app/`: copyable app-layer scaffold (screen + hook + config)
- `examples/`: generated host app workspace (`CoinswapDemoApp`)

## Quick Start (Bindings)

```bash
npm install

# Build Rust + generate glue for Android
npm run ubrn:android

# Build Rust + generate glue for iOS
npm run ubrn:ios

# Typecheck + tests
npm run typecheck
npm test
```

## One-Command Example App Workflow

From this repo root:

```bash
npm run example:init      # create/update host app
npm run example:start     # create/update + start Metro
npm run example:android   # create/update + run Android
npm run example:ios       # create/update + run iOS
```

What these commands do automatically:

1. Create `examples/CoinswapDemoApp` (if missing)
2. Install this local package into that host app
3. Copy files from `starter-app/` into the host app
4. Run `pod install` when iOS/CocoaPods are available

Optional overrides:

```bash
EXAMPLE_APP_NAME=MyCoinswapDemo npm run example:init
RN_VERSION=0.76.9 npm run example:init
```

## Starter App Scaffold

Use `starter-app/` as the baseline for building your own React Native app layer.

```bash
# Install this package in your RN app
npm install /absolute/path/to/coinswap-RN

# Copy scaffold files into your app
cp -R /absolute/path/to/coinswap-RN/starter-app/src ./src
cp /absolute/path/to/coinswap-RN/starter-app/App.tsx ./App.tsx
cp /absolute/path/to/coinswap-RN/starter-app/.env.example ./.env.example
```

Then update RPC/Tor/ZMQ config in `src/config/coinswapConfig.ts` (or replace it with your own env loader).

## Project Layout

```text
src/                   # package API/wrapper
android/               # RN Android native layer
plugin/                # Expo plugin bits
tests/jest/            # Jest tests
tests/native/          # Android/Swift smoke tests
starter-app/           # copyable app scaffold
examples/              # generated host app workspace
scripts/               # helper scripts (example app bootstrap/run)
```

## Notes

- It is normal for generated native files/folders to appear only after `ubrn` build commands.
- Amount fields are `bigint` in TypeScript (Rust `u64`), e.g. `500_000n`.
