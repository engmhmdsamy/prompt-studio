#!/bin/bash
# Build the Prompt Studio APK. See README.md for the required environment variables.
set -e

: "${ANDROID_BUILD_TOOLS:?set ANDROID_BUILD_TOOLS to the build-tools directory}"
: "${ANDROID_JAR:?set ANDROID_JAR to platforms/android-30/android.jar}"
: "${KEYSTORE:?set KEYSTORE to your release keystore}"
: "${KS_ALIAS:?set KS_ALIAS}"
: "${KS_PASS:?set KS_PASS}"

cd "$(dirname "$0")"
OUT_APK="prompt-studio-1.0.apk"

rm -rf build
mkdir -p build/gen build/classes build/dex

echo "== aapt2 compile =="
"$ANDROID_BUILD_TOOLS/aapt2" compile --dir res -o build/res.zip

echo "== aapt2 link =="
"$ANDROID_BUILD_TOOLS/aapt2" link -o build/base.apk \
  -I "$ANDROID_JAR" \
  --manifest AndroidManifest.xml \
  -R build/res.zip \
  --java build/gen \
  --auto-add-overlay \
  -A assets

echo "== javac =="
find src build/gen -name "*.java" > build/sources.txt
javac -source 8 -target 8 -Xlint:-options -encoding UTF-8 \
  -bootclasspath "$ANDROID_JAR" -cp "$ANDROID_JAR" \
  -d build/classes @build/sources.txt

echo "== d8 =="
find build/classes -name "*.class" > build/classes.txt
"$ANDROID_BUILD_TOOLS/d8" --lib "$ANDROID_JAR" --min-api 21 --release \
  --output build/dex @build/classes.txt

echo "== package =="
cp build/base.apk build/unsigned.apk
(cd build/dex && zip -q -X ../unsigned.apk classes.dex)

echo "== zipalign =="
"$ANDROID_BUILD_TOOLS/zipalign" -f -p 4 build/unsigned.apk build/aligned.apk

echo "== sign =="
"$ANDROID_BUILD_TOOLS/apksigner" sign \
  --ks "$KEYSTORE" --ks-key-alias "$KS_ALIAS" \
  --ks-pass "pass:$KS_PASS" --key-pass "pass:$KS_PASS" \
  --min-sdk-version 21 --v1-signing-enabled true --v2-signing-enabled true \
  --out "$OUT_APK" build/aligned.apk

echo "== done =="
ls -la "$OUT_APK"
