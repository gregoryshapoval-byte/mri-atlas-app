"""Build registered assets and WebView activity, preserving other base resources."""
import argparse, hashlib, os, struct, subprocess, zipfile
from pathlib import Path
from runtime_current import ROOT, CONFIG, ASSETS, base_apk, is_signature, validate_assets
from prepare_runtime import prepare
from apk_manifest import patch
from verify_current import verify
from atlas_activity import compile_activity

def pack(source, target):
    entries = {}
    for item in source.infolist():
        name = item.filename
        if item.is_dir() or is_signature(name):
            continue
        if name in entries:
            raise ValueError('Duplicate entry: ' + name)
        entries[name] = item
    for addition in CONFIG.get('additions', []):
        name = 'assets/' + addition
        if name in entries:
            raise ValueError('Duplicate addition: ' + name)
        entries[name] = None
    # Fresh ZIP metadata, Android core files first, stable asset order.
    order = {'AndroidManifest.xml': 0, 'resources.arsc': 1, 'classes.dex': 2}
    for name in sorted(entries, key=lambda n: (order.get(n, 3), n)):
        old = entries[name]
        data = (ASSETS / name[7:]).read_bytes() if name.startswith('assets/') else source.read(old)
        if name == 'AndroidManifest.xml':
            data = patch(data, CONFIG)
        if name == 'classes.dex' and CONFIG.get('activity_source_sha256'):
            data = compile_activity()
        entry = zipfile.ZipInfo(name, (2026, 1, 1, 0, 0, 0))
        entry.create_system = 0
        entry.external_attr = 0x20
        stored = name == 'resources.arsc' or name.endswith('.so') or (
            old is not None and old.compress_type == zipfile.ZIP_STORED)
        if stored:
            alignment = 16384 if name.endswith('.so') else 4
            offset = target.fp.tell() + 30 + len(name.encode('utf-8'))
            if offset % alignment:
                padding = (-(offset + 6)) % alignment
                entry.extra = struct.pack('<HHH', 0xd935, padding + 2, alignment) + bytes(padding)
        else:
            entry.compress_type = zipfile.ZIP_DEFLATED
        target.writestr(entry, data, compresslevel=9)

def main():
    p=argparse.ArgumentParser();p.add_argument('--base');p.add_argument('--unsigned',action='store_true');p.add_argument('--prepared',action='store_true');p.add_argument('--output',type=Path);a=p.parse_args()
    base=base_apk(a.base)
    if not a.prepared:prepare(str(base))
    validate_assets(base=base)
    output=a.output or ROOT/'build'/('MRIAtlas-'+CONFIG['version']+('-unsigned' if a.unsigned else '')+'.apk');output=output.resolve();output.parent.mkdir(parents=True,exist_ok=True)
    unsigned=output if a.unsigned else output.with_name(output.stem+'-unsigned.apk')
    with zipfile.ZipFile(base) as source,zipfile.ZipFile(unsigned,'w') as target:
        pack(source, target)
    if a.unsigned:verify(output, base=base);return
    signer=Path(os.environ['APKSIGNER_JAR']).resolve();key=Path(os.environ.get('KEYSTORE_FILE',ROOT.parent/'atlas-signing/atlas.keystore')).resolve()
    cert=subprocess.check_output(['keytool','-exportcert','-keystore',str(key),'-storepass','android','-alias','atlas'],stderr=subprocess.DEVNULL)
    if hashlib.sha256(cert).hexdigest()!=CONFIG['certificate_sha256']:raise ValueError('Wrong signing key')
    schemes = [argument for version in ('v1', 'v2', 'v3', 'v4')
               for argument in (f'--{version}-signing-enabled', str(CONFIG['signing'][version]).lower())]
    subprocess.run(['java','-jar',str(signer),'sign' ,'--ks',str(key),'--ks-key-alias','atlas','--ks-pass','pass:android','--key-pass','pass:android',*schemes,'--out',str(output),str(unsigned)],check=True)
    verify(output,signer,base=base)

if __name__=='__main__':main()
