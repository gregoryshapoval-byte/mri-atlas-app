#!/usr/bin/env bash
# Shared by the signed and unsigned workflows. "check" runs locally without an SDK.
set -euo pipefail
cd "$(dirname "$0")/.."
mode=${1:-check}
case "$mode" in check|unsigned|release|android|web-a|web-b) ;; *) exit 2 ;; esac
mkdir -p build
export NODE_PATH="$PWD/build/test-deps/node_modules"
export ATLAS_DOM="$NODE_PATH/linkedom/esm/index.js"
export PLAYWRIGHT_IMPORT="$NODE_PATH/playwright/index.mjs"

# Each task runs under its own set -e. Never hide a failed child behind a later wait.
pids=()
names=()
start_task() {
  local name=$1
  shift
  echo "Starting $name"
  (
    set -e
    start=$SECONDS
    "$@"
    echo "PASS $name ($((SECONDS-start)) s)"
  ) >"build/$name.log" 2>&1 &
  pids+=("$!")
  names+=("$name")
}
finish_tasks() {
  local i failed=0
  for i in "${!pids[@]}"; do
    if wait "${pids[i]}"; then
      tail -n 8 "build/${names[i]}.log" | cut -c1-300
    else
      echo "::error::Failed ${names[i]}"
      tail -n 80 "build/${names[i]}.log" | cut -c1-1200
      failed=1
    fi
  done
  pids=()
  names=()
  return "$failed"
}

dependencies() {
  npm install --prefix build/test-deps --no-audit --no-fund linkedom@0.18.12 playwright@1.56.1
  build/test-deps/node_modules/.bin/playwright install --only-shell chromium
  if [[ "$mode" == release || "$mode" == web-a ]]; then
    python3 -m pip install playwright==1.56.0
  fi
}
android_tools() {
  local sdk="$ANDROID_HOME"
  if [[ ! -x "$sdk/build-tools/35.0.0/d8" || ! -f "$sdk/platforms/android-35/android.jar" || ! -f "$sdk/build-tools/35.0.0/lib/apksigner.jar" ]]; then
    "$sdk/cmdline-tools/latest/bin/sdkmanager" 'build-tools;35.0.0' 'platforms;android-35'
  fi
}
geometry() {
  node tests/standard22-overlays.mjs
  node tests/bones-inventory.mjs
}
navigation() {
  for test in brain-console-stage1 brain-tumor-console-stage2 brain-followup-stage3 brain-navigator-start brain-nav-anatomy brain-nav-features brain-nav-compare brain-nav-final-audit navigator-regression; do
    node "tests/$test.mjs"
  done
}
links() {
  for link in smart2024 smart-rifil smart-hope; do
    node tests/dom-smart345.mjs "$link"
  done
}
clinical() {
  node tests/prostate-psad.cjs
  python3 -m http.server 8765 --bind 127.0.0.1 --directory build/runtime-assets >build/brain-browser-server.log 2>&1 &
  server=$!
  trap 'kill "$server" 2>/dev/null || true' EXIT
  export ATLAS_TEST_URL=http://127.0.0.1:8765
  curl -fs --retry 8 --retry-connrefused --retry-delay 1 "$ATLAS_TEST_URL/region.html" >/dev/null
  kill -0 "$server"
  for test in browser-brain-console-stage1 browser-brain-tumor-console-stage2 browser-brain-followup-stage3; do
    node "tests/$test.mjs"
  done
  CHROMIUM_PATH="${CHROMIUM_PATH:-$(command -v google-chrome)}" python3 tests/station-guide.py
}
if [[ "$mode" != check ]]; then
  start_task runtime python3 tools/prepare_runtime.py
  if [[ "$mode" != android ]]; then start_task dependencies dependencies; fi
  if [[ "$mode" != web-* ]]; then start_task sdk android_tools; fi
  finish_tasks
fi
# CI runs all three lanes against the same commit. Local release remains complete.
case "$mode" in
  android)
    version=$(python3 tools/release_metadata.py --version)
    code=$(python3 tools/release_metadata.py --code)
    start_task upgrade timeout 900 bash tools/check_android_upgrade.sh "build/MRIAtlas-$version.apk" "$code" --build
    finish_tasks
    exit 0 ;;
  web-a|web-b)
    start_task browser env ATLAS_BROWSER_SHARD="${mode#web-}" node tests/browser-current345.mjs
    if [[ "$mode" == web-a ]]; then
      start_task navigation navigation
      start_task clinical clinical
      start_task links links
    else
      start_task anatomy_colors node tests/atlas-point-colors.mjs
      start_task geometry geometry
      start_task search node tests/current345.mjs
      start_task integrity python3 tests/runtime-integrity345.py
      start_task verify python3 tools/verify_current.py
    fi
    finish_tasks
    exit 0 ;;
esac
start_task anatomy_colors node tests/atlas-point-colors.mjs
start_task geometry geometry
start_task search node tests/current345.mjs
start_task integrity python3 tests/runtime-integrity345.py
start_task verify python3 tools/verify_current.py
start_task links links
if [[ "$mode" != unsigned ]]; then start_task navigation navigation; fi
finish_tasks

start_task browser node tests/browser-current345.mjs
if [[ "$mode" != unsigned ]]; then start_task clinical clinical; fi
if [[ "$mode" == release ]]; then
  version=$(python3 tools/release_metadata.py --version)
  code=$(python3 tools/release_metadata.py --code)
  start_task upgrade timeout 900 bash tools/check_android_upgrade.sh "build/MRIAtlas-$version.apk" "$code" --build
elif [[ "$mode" == unsigned ]]; then
  start_task package env UNSIGNED_ONLY=1 bash build-apk.sh --prepared
fi
finish_tasks
