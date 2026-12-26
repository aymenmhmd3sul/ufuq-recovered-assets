#!/usr/bin/env bash
set -euo pipefail
# Build only the separately installable local test package. Original package/signer are not in this recovery.
: "${ANDROID_JAR:?Set Android API 35 android.jar}"
: "${BUILD_TOOLS:?Set Android Build Tools directory}"
: "${ESBUILD:?Set esbuild executable (tested 0.28.2)}"
: "${ECJ_JAR:?Set ECJ 3.26.0 compiler JAR}"
: "${TEST_KEYSTORE:?Set local test keystore path, supplied outside this project}"
: "${TEST_PASS_FILE:?Set local test keystore password-file path, supplied outside this project}"
BASE=$(cd "$(dirname "$0")/.." && pwd)
DEST=${1:?Output APK path required}
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$TMP/classes" "$TMP/dex" "$TMP/assets"
cp -a "$BASE/web/." "$TMP/assets/"
for js in "$BASE"/web/*.js; do
 "$ESBUILD" "$js" --target=chrome67 --outfile="$TMP/assets/$(basename "$js")" --log-level=error
done
java -jar "$ECJ_JAR" -1.8 -encoding UTF-8 -cp "$ANDROID_JAR" -d "$TMP/classes" "$BASE/android/MainActivity.java"
"$BUILD_TOOLS/d8" --min-api 28 --lib "$ANDROID_JAR" --output "$TMP/dex" $(find "$TMP/classes" -name '*.class' -type f)
"$BUILD_TOOLS/aapt2" compile --dir "$BASE/android/res" -o "$TMP/resources.zip"
"$BUILD_TOOLS/aapt2" link -I "$ANDROID_JAR" --manifest "$BASE/android/AndroidManifest.xml" -A "$TMP/assets" -o "$TMP/unsigned.apk" "$TMP/resources.zip"
(cd "$TMP/dex"; zip -q "$TMP/unsigned.apk" classes.dex)
"$BUILD_TOOLS/zipalign" -f 4 "$TMP/unsigned.apk" "$TMP/aligned.apk"
"$BUILD_TOOLS/apksigner" sign --ks "$TEST_KEYSTORE" --ks-key-alias ufuq-local-test --ks-pass "file:$TEST_PASS_FILE" --out "$DEST" "$TMP/aligned.apk"
"$BUILD_TOOLS/apksigner" verify --verbose --print-certs "$DEST"
"$BUILD_TOOLS/zipalign" -c 4 "$DEST"
