# Android wrapper

A single-activity `WebView` app around the bundled web build. No Gradle, no third-party libraries: it is compiled and packaged with the Android SDK build tools directly.

## What is in here

- `MainActivity.java` the activity, the `WebView` configuration, and a `JavascriptInterface` bridge (`window.Android.saveFile`) that writes exported prompts into the phone's Downloads folder.
- `AndroidManifest.xml` package `dev.promptstudio.app`, minSdk 21, targetSdk 30.
- `res/` launcher icons at five densities plus round icons, the app name and the dark window theme.
- `build.sh` the full build: `aapt2` compile and link, `javac`, `d8`, `zipalign`, `apksigner`.

## How the offline copy is produced

The web app in the repository root is ES modules, which a `file://` page in a WebView cannot load. Before building, the modules are concatenated into one classic script and the Google Fonts references are replaced with locally bundled font files. The output goes to `assets/www`, and `build.sh` packs it with `aapt2 link -A assets`.

## Build

Requires a JDK, the Android SDK build tools and a platform `android.jar`. Paths come from environment variables so nothing machine-specific lives in the script:

```bash
export ANDROID_BUILD_TOOLS=/path/to/build-tools/30.0.3
export ANDROID_JAR=/path/to/platforms/android-30/android.jar
export KEYSTORE=/path/to/your-release.jks
export KS_ALIAS=your-alias
export KS_PASS=your-password
./build.sh
```

Signing is done with `apksigner` (v1, v2 and v3 schemes). The release keystore is **not** in this repository, and any future version of the app must be signed with the same key, otherwise Android refuses to install the update over the existing app.
