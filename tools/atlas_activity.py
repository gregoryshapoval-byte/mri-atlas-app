"""Rebuild only the native WebView activity with the local document picker and image resolver."""
import os, subprocess, tempfile
from pathlib import Path
from runtime_current import ROOT, CONFIG, ASSETS, sha

SOURCE=ROOT/'app/src/main/java/ru/grigory/shoulderatlas/MainActivity.java'
IMAGES = SOURCE.with_name('ImageAssets.java')

def check_sources():
    if sha(IMAGES) != CONFIG['image_assets_source_sha256']:
        raise ValueError('Unregistered ImageAssets.java change')
    if sha(SOURCE)!=CONFIG['activity_source_sha256']:
        raise ValueError('Unregistered MainActivity.java change')


def check_image_paths(archive):
    """Run the same Java class used by WebView against the final archive."""
    check_sources()
    with tempfile.TemporaryDirectory() as output:
        subprocess.run(['java', '-m', 'jdk.compiler/com.sun.tools.javac.Main', '-encoding', 'UTF-8',
                        '-d', output, str(IMAGES), str(ROOT / 'tests/ImageAssetsTest.java')], check=True)
        subprocess.run(['java', '-cp', output, 'ru.grigory.shoulderatlas.ImageAssetsTest',
                        str(archive), str(ASSETS)], check=True)


def compile_activity():
    check_sources()
    sdk=Path(os.environ.get('ANDROID_HOME') or os.environ.get('ANDROID_SDK_ROOT',''))
    android=sdk/'platforms/android-35/android.jar'
    d8=sdk/'build-tools/35.0.0/d8'
    if not android.is_file() or not d8.is_file():
        raise FileNotFoundError('Android SDK needs platforms;android-35 and build-tools;35.0.0')
    with tempfile.TemporaryDirectory() as output:
        subprocess.run(['javac','-g:none','-encoding','UTF-8','--release','8',
                        '-classpath',str(android),'-d',output,str(SOURCE),str(IMAGES)],check=True)
        classes=sorted(str(p) for p in Path(output).rglob('*.class'))
        subprocess.run([str(d8),'--release','--min-api','26','--lib',str(android),
                        '--output',output,*classes],check=True)
        dex=(Path(output)/'classes.dex').read_bytes()
        for marker in (b'Lru/grigory/shoulderatlas/MainActivity;',b'onShowFileChooser',
                       b'onActivityResult',b'ct6.html',b'AtlasNative',b'shouldInterceptRequest',
                       b'atlas-image-aliases.tsv',b'Lru/grigory/shoulderatlas/ImageAssets;'):
            if marker not in dex:raise ValueError('Incomplete WebView activity')
        return dex
