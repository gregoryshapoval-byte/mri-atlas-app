set -eu
mkdir -p build/check
cd build
mkdir -p smoke
cd smoke
PATH="$(find "$ANDROID_HOME/build-tools" -mindepth 1 -maxdepth 1 -type d|sort -V|tail -1):$PATH"
JAR=$(find "$ANDROID_HOME/platforms" -name android.jar | sort -V |tail -1)
cat >AndroidManifest.xml <<'EOF'
<manifest xmlns:android="http://schemas.android.com/apk/res/android" package="test.atlas.elbow"><uses-sdk android:minSdkVersion="26" android:targetSdkVersion="34"/><uses-permission android:name="android.permission.INTERNET"/><application android:usesCleartextTraffic="true" android:theme="@android:style/Theme.Material.NoActionBar"><activity android:name=".Check" android:exported="true"/></application></manifest>
EOF
cat > Check.java <<'EOF'
package test.atlas.elbow;
import android.webkit.*;
public class Check extends android.app.Activity {
 public void onCreate(android.os.Bundle b){
 super.onCreate(b);
 WebView w=new WebView(this);setContentView(w);
 w.getSettings().setJavaScriptEnabled(true);
 w.getSettings().setDomStorageEnabled(true);
 w.setWebViewClient(new WebViewClient());
 w.setWebChromeClient(new WebChromeClient(){public boolean onConsoleMessage(ConsoleMessage m){android.util.Log.i("ElbowCI",m.message()+" "+m.lineNumber());return true;}});
 w.loadUrl("http://127.0.0.1:8765/elbow-clinical.html?pattern240=cubital-tunnel");
 }
}
EOF
javac --release 8 -cp "$JAR" -d . Check.java
d8 --min-api 26 --lib "$JAR" test/atlas/elbow/*.class
aapt package -f -M AndroidManifest.xml -I "$JAR" -F temp.apk
zip -q temp.apk classes.dex
keytool -genkeypair -alias ci -keyalg RSA -keystore ci.jks -storepass changeme -keypass changeme -dname CN=CI -validity 1
apksigner sign --ks ci.jks --ks-pass pass:changeme --key-pass pass:changeme temp.apk
adb install temp.apk
adb shell svc wifi disable
adb shell svc data disable
cd ..
cp -al runtime-assets test-runtime
cd test-runtime
cp elbow-clinical.html tmp.html && mv tmp.html elbow-clinical.html
cp ../../tests/elbow-check.js .
echo '<script src="elbow-check.js"></script>' >>elbow-clinical.html
python3 -m http.server 8765 --bind 127.0.0.1 >../check/server.log 2>&1 &
adb reverse tcp:8765 tcp:8765
sleep 2
adb shell wm size 720x1600
adb shell wm density 320
adb shell am start -n test.atlas.elbow/.Check
for i in $(seq 1 85); do
 sleep 2
 adb logcat -d -s ElbowCI:I >../check/log.txt
 if grep -q 'ENDTEST' ../check/log.txt; then break; fi
done
sleep 2
adb exec-out screencap -p >../check/end.png
tail -25 ../check/log.txt
grep -q 'ENDTEST OK' ../check/log.txt
