#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
EXAMPLES_DIR="$ROOT_DIR/examples"
APP_NAME="${EXAMPLE_APP_NAME:-CoinswapDemoApp}"
RN_VERSION="${RN_VERSION:-0.76.9}"
APP_DIR="$EXAMPLES_DIR/$APP_NAME"

log() {
  echo "[coinswap-RN example] $*"
}

bootstrap() {
  mkdir -p "$EXAMPLES_DIR"

  if [[ ! -d "$APP_DIR" ]]; then
    log "Creating host app '$APP_NAME' (React Native $RN_VERSION)..."
    (
      cd "$EXAMPLES_DIR"
      CI=1 npx --yes @react-native-community/cli@latest init "$APP_NAME" --version "$RN_VERSION" --pm npm
    )
  else
    log "Using existing host app at $APP_DIR"
  fi

  log "Installing local coinswap-RN package into host app..."
  (
    cd "$APP_DIR"
    npm install "$ROOT_DIR"
  )

  log "Copying starter scaffold files..."
  rm -rf "$APP_DIR/src"
  mkdir -p "$APP_DIR/src"
  cp -R "$ROOT_DIR/starter-app/src/." "$APP_DIR/src/"
  cp "$ROOT_DIR/starter-app/App.tsx" "$APP_DIR/App.tsx"
  cp "$ROOT_DIR/starter-app/.env.example" "$APP_DIR/.env.example"

  log "Patching metro.config.js for local package resolution..."
  cat > "$APP_DIR/metro.config.js" << 'EOF'
const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');
const path = require('path');

const libraryRoot = path.resolve(__dirname, '../..');

const config = {
  watchFolders: [libraryRoot],
  resolver: {
    extraNodeModules: {
      'coinswap-react-native': libraryRoot,
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
EOF

  log "Checking out Rust FFI source..."
  (
    cd "$ROOT_DIR"
    npm run ubrn:checkout
  )

  log "Patching android/gradle.properties for JDK 17..."
  GRADLE_PROPS="$APP_DIR/android/gradle.properties"
  if [[ -f "$GRADLE_PROPS" ]] && ! grep -q "org.gradle.java.home" "$GRADLE_PROPS"; then
    JDK17_HOME=""
    if [[ "$(uname)" == "Darwin" ]]; then
      JDK17_HOME=$(/usr/libexec/java_home -v 17 2>/dev/null || true)
    fi
    if [[ -n "$JDK17_HOME" ]]; then
      echo "org.gradle.java.home=$JDK17_HOME" >> "$GRADLE_PROPS"
      log "Set org.gradle.java.home=$JDK17_HOME"
    else
      log "JDK 17 not found — skipping gradle.properties patch. Install with: brew install --cask temurin@17"
    fi
  fi

  if [[ -d "$APP_DIR/ios" ]] && command -v pod >/dev/null 2>&1; then
    log "Running pod install..."
    (
      cd "$APP_DIR/ios"
      pod install
    )
  else
    log "Skipping pod install (iOS folder or CocoaPods unavailable)."
  fi

  log "Example app is ready at: $APP_DIR"
}

run_start() {
  bootstrap
  (
    cd "$APP_DIR"
    npm start
  )
}

run_android() {
  bootstrap
  (
    cd "$APP_DIR"
    npm run android
  )
}

run_ios() {
  bootstrap
  (
    cd "$APP_DIR"
    npm run ios
  )
}

case "${1:-bootstrap}" in
  bootstrap)
    bootstrap
    ;;
  start)
    run_start
    ;;
  android)
    run_android
    ;;
  ios)
    run_ios
    ;;
  *)
    echo "Usage: $0 [bootstrap|start|android|ios]"
    exit 1
    ;;
esac
