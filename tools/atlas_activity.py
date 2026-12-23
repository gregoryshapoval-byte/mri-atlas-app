"""Rebuild only the native WebView activity for the local document picker."""
import os, subprocess, tempfile
from pathlib import Path
from runtime_current import ROOT, CONFIG, sha

SOURCE=ROOT/'app/src/main/java/ru/grigory/shoulderatlas/MainActivity.java'

def compile_activity():
    if sha(SOURCE)!=CONFIG['activity_source_sha256']:
        raise ValueError('Unregistered MainActivity.java change')
    sdk=Path(os.environ.get('ANDROID_HOME') or os.environ.get('ANDROID_SDK_ROOT',''))
    android=sdk/'platforms/android-35/android.jar'
    d8=sdk/'build-tools/35.0.0/d8'
    if not android.is_file() or not d8.is_file():
        raise FileNotFoundError('Android SDK needs platforms;android-35 and build-tools;35.0.0')
    with tempfile.TemporaryDirectory() as output:
        subprocess.run(['javac','-g:none','-encoding','UTF-8','--release','8',
                        '-classpath',str(android),'-d',output,str(SOURCE)],check=True)
        classes=sorted(str(p) for p in Path(output).rglob('*.class'))
        subprocess.run([str(d8),'--release','--min-api','26','--lib',str(android),
                        '--output',output,*classes],check=True)
        dex=(Path(output)/'classes.dex').read_bytes()
        for marker in (b'Lru/grigory/shoulderatlas/MainActivity;',b'onShowFileChooser',
                       b'onActivityResult',b'ct6.html',b'AtlasNative',b'shouldInterceptRequest'):
            if marker not in dex:raise ValueError('Incomplete WebView activity')
        return dex
