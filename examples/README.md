# Examples

This folder is where generated host apps are created.

Default app path:

- `examples/CoinswapDemoApp`

## Prerequisites

- **JDK 17** (Gradle 8.x does not support JDK 18+): `brew install --cask temurin@17`
- **Android SDK** platform-tools, build-tools, and platforms via `sdkmanager` or Android Studio
- **Rust + Android targets** for cross-compilation (required by `ubrn`)
- Build the Rust FFI and generate C++ bindings before the first Android build:
  ```bash
  npm run ubrn:checkout  # clones citadel-tech/coinswap-ffi into rust_modules/
  npm run ubrn:android   # compiles Rust + generates cpp/ bindings
  ```

## Commands

From the package root:

```bash
npm run example:init      # create/update host app + install local package + copy starter scaffold
npm run example:start     # same as above, then start Metro
npm run example:android   # same as above, then run Android
npm run example:ios       # same as above, then run iOS
```

## Running on a physical Android device

1. Build and install the debug APK:
   ```bash
   cd examples/CoinswapDemoApp/android
   ./gradlew assembleDebug
   adb install -r app/build/outputs/apk/debug/app-debug.apk
   ```
2. Forward the Metro port to your device:
   ```bash
   adb reverse tcp:8081 tcp:8081
   ```
3. Start Metro from the package root:
   ```bash
   npm run example:start
   ```

> **Note:** If `adb` is not on your PATH, add the Android SDK platform-tools to your shell:
> ```bash
> export PATH="$PATH:$HOME/Library/Android/sdk/platform-tools"
> ```
