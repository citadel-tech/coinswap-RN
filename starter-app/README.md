# Starter App Scaffold

This folder is a minimal app-layer scaffold you can copy into a React Native application.

## Includes

- `App.tsx`: root screen wiring
- `src/config/coinswapConfig.ts`: starter config for taker/swap parameters
- `src/features/coinswap/useCoinswapTaker.ts`: reusable lifecycle + action hook
- `src/features/home/HomeScreen.tsx`: demo UI wiring
- `src/components/PrimaryButton.tsx`: simple reusable button
- `src/lib/format.ts`: formatting helpers

## How To Use

1. Create a React Native app (or open your existing app).
2. Install this package in that app.
3. Copy files from `starter-app/` into your app.
4. Replace placeholder RPC/Tor/ZMQ config with your own environment setup.
5. Run the app and iterate from this baseline.

## Example Install (local path)

```bash
npm install /absolute/path/to/coinswap-RN
```

## Notes

- This scaffold is intentionally small and dependency-light.
- It is designed as a starting point, not a production architecture.
- Swap amounts are `bigint` values (Rust `u64`), for example `500_000n`.
