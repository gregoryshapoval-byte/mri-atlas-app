#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
# The new WebView activity is compiled with platform 35 instead of reusing the 3.80 DEX.
sdk="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}"
if [[ -n "$sdk" && ! -f "$sdk/platforms/android-35/android.jar" && -x "$sdk/cmdline-tools/latest/bin/sdkmanager" && -n "${GITHUB_ACTIONS:-}" ]]; then
  "$sdk/cmdline-tools/latest/bin/sdkmanager" "platforms;android-35"
fi
if [ "${UNSIGNED_ONLY:-0}" = "1" ]; then
  exec python3 tools/build_current.py --unsigned "$@"
fi
if [ -z "${APKSIGNER_JAR:-}" ]; then
  SDK_ROOT="${ANDROID_SDK_ROOT:-${ANDROID_HOME:-}}"
  export APKSIGNER_JAR="${SDK_ROOT}/build-tools/35.0.0/lib/apksigner.jar"
fi
if [ ! -f "$APKSIGNER_JAR" ]; then
  echo 'Set APKSIGNER_JAR to the Android SDK apksigner.jar.' >&2
  exit 1
fi
exec python3 tools/build_current.py "$@"
