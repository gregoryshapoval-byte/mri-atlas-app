#!/usr/bin/env bash
# Test the signed release as an in-place update from the user's last installed version.
set -euo pipefail
candidate="${1:?signed APK path required}"
expected="${2:?expected version code required}"
sdk="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}"
test -n "$sdk"
sdkmanager="$sdk/cmdline-tools/latest/bin/sdkmanager"
avdmanager="$sdk/cmdline-tools/latest/bin/avdmanager"
adb="$sdk/platform-tools/adb"
emulator="$sdk/emulator/emulator"
buildtools="$sdk/build-tools/35.0.0"
package=ru.grigory.shoulderatlas.restored
mkdir -p build/upgrade-check
gh release download atlas-4.18 --pattern 'MRIAtlas-4.18.apk' --dir build/upgrade-check
previous=build/upgrade-check/MRIAtlas-4.18.apk
# The published 4.18 binary must match the release artifact.
printf "%s  %s\n" 732d27c16090788c1ec474151868e65ce26c41bb06d87ad1d035ec2e508976a8 "$previous" | sha256sum -c -
# Compare the actual files, not just the version manifest.
for file in "$previous" "$candidate"; do
  "$buildtools/apksigner" verify --verbose --print-certs --min-sdk-version 23 "$file" > "build/upgrade-check/$(basename "$file").signature.txt"
  "$buildtools/aapt" dump badging "$file" > "build/upgrade-check/$(basename "$file").badging.txt"
done
oldCert=$(grep 'Signer #1 certificate SHA-256 digest:' "build/upgrade-check/$(basename "$previous").signature.txt" | awk '{print $NF}')
newCert=$(grep 'Signer #1 certificate SHA-256 digest:' "build/upgrade-check/$(basename "$candidate").signature.txt" | awk '{print $NF}')
test "$oldCert" = "$newCert"
test "$expected" -gt 318
for scheme in 'Verified using v1 scheme (JAR signing): true' 'Verified using v2 scheme (APK Signature Scheme v2): true' 'Verified using v3 scheme (APK Signature Scheme v3): false'; do
  grep -F "$scheme" "build/upgrade-check/$(basename "$candidate").signature.txt"
done
test "$newCert" = cb7d43e1eb8ff4c1eee663e918b5413b70fb9d6f8221790075f83c7e153624fe
grep -F "package: name='$package' versionCode='318'" "build/upgrade-check/$(basename "$previous").badging.txt"
grep -F "package: name='$package' versionCode='$expected'" "build/upgrade-check/$(basename "$candidate").badging.txt"
# The only device modified is this fresh CI emulator. Do not touch any user device.
"$sdkmanager" --list > build/upgrade-check/sdk-list.txt
image='system-images;android-36;google_apis;x86_64'
for variant in google_apis default google_apis_ps16k; do
  candidate_image="system-images;android-37;$variant;x86_64"
  if awk '{print $1}' build/upgrade-check/sdk-list.txt | grep -Fx "$candidate_image"; then
    image="$candidate_image"
    break
  fi
done
echo "Selected image $image"
"$sdkmanager" --install 'emulator' 'platform-tools' "$image"
if [ ! -r /dev/kvm ] || [ ! -w /dev/kvm ]; then
  sudo setfacl -m "u:$(id -un):rw" /dev/kvm
fi
# Both tools must use the same writable AVD location on the hosted runner.
export ANDROID_AVD_HOME="$PWD/build/upgrade-check/avd"
mkdir -p "$ANDROID_AVD_HOME"
printf 'no\n' | "$avdmanager" create avd --force --name atlas-upgrade --package "$image" --path "$ANDROID_AVD_HOME/atlas-upgrade.avd"
"$emulator" -list-avds
test -f "$ANDROID_AVD_HOME/atlas-upgrade.ini"

"$emulator" -avd atlas-upgrade -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect -partition-size 8192 -memory 3072 > build/upgrade-check/emulator.log 2>&1 &
emu_pid=$!
cleanup() {
  timeout 15 "$adb" logcat -d -s PackageManager PackageInstallerSession > build/upgrade-check/package-manager.log 2>&1 || true
  timeout 10 "$adb" emu kill >/dev/null 2>&1 || true
  kill "$emu_pid" >/dev/null 2>&1 || true
}
trap cleanup EXIT
# A VM that never boots is an infrastructure failure, not an APK installation failure.
# Keep the verified candidate deliverable, but never treat a rejected installation as a pass.
booted=0
if timeout 120 "$adb" wait-for-device; then
  for i in {1..60}; do
    if [ "$(timeout 5 "$adb" shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = 1 ]; then
      booted=1
      break
    fi
    sleep 2
  done
fi
if [ "$booted" != 1 ]; then
  echo 'Android emulator could not start; actual device upgrade NOT tested.' | tee build/upgrade-check/status.txt
  tail -n 50 build/upgrade-check/emulator.log || true
  cat build/upgrade-check/status.txt >> "$GITHUB_STEP_SUMMARY"
  exit 78
fi
"$adb" shell df -h /data
"$buildtools/zipalign" -c -P 16 4 "$candidate"
"$adb" install --no-streaming "$candidate" | tee build/upgrade-check/clean.txt
grep -q '^Success' build/upgrade-check/clean.txt
"$adb" shell dumpsys package "$package" > build/upgrade-check/clean-package.txt
grep -E "versionCode=$expected([[:space:]]|$)" build/upgrade-check/clean-package.txt
"$adb" uninstall "$package" | grep -q '^Success'
"$adb" install "$previous" | tee build/upgrade-check/install-4.18.txt
grep -q '^Success' build/upgrade-check/install-4.18.txt
"$adb" shell dumpsys package "$package" > build/upgrade-check/package-4.18.txt
grep -m1 'versionCode=318' build/upgrade-check/package-4.18.txt
"$adb" install -r "$candidate" | tee build/upgrade-check/update.txt
grep -q '^Success' build/upgrade-check/update.txt
"$adb" shell dumpsys package "$package" > build/upgrade-check/package.txt
grep -E "versionCode=$expected([[:space:]]|$)" build/upgrade-check/package.txt
api=$("$adb" shell getprop ro.build.version.sdk | tr -d '\r')
printf 'Android API %s emulator: clean install and signed update 4.18 -> versionCode %s succeeded.\n' "$api" "$expected" | tee build/upgrade-check/status.txt | tee -a "$GITHUB_STEP_SUMMARY"

"$adb" shell input keyevent 82
"$adb" shell monkey -p "$package" -c android.intent.category.LAUNCHER 1
for i in {1..15}; do
  sleep 3
  "$adb" shell uiautomator dump /sdcard/atlas.xml || continue
  "$adb" exec-out cat /sdcard/atlas.xml > build/upgrade-check/home.xml
  if grep -q 'Схемы и классификации' build/upgrade-check/home.xml; then
    "$adb" exec-out screencap -p >build/upgrade-check/home.png
    echo "Guide entry visible on Android"
    exit 0
  fi
done
"$adb" exec-out screencap -p > build/upgrade-check/home.png
exit 1
