"""Prepare current runtime atomically from the verified release plus reviewed overrides."""
import argparse, hashlib, json, shutil, subprocess, tempfile, zipfile
from pathlib import Path
from runtime_current import ROOT, CONFIG, ASSETS, OVERRIDES, base_apk, manifest, asset_name, validate_assets

def prepare(base=None):
    if 'ct-face-private.js' in CONFIG.get('additions',[]):
        folder=ROOT/'release-inputs/face432'
        payload=b''.join((folder/f'part{i:02d}').read_bytes() for i in range(39))
        if hashlib.sha256(payload).hexdigest()!='bf1ed9c0bf47d62a1c4706fee11e8a1558c5f22943dbf2e022e89b8bd2f8658d':
            raise ValueError('Invalid embedded CT face payload')
        (OVERRIDES/'ct-face-private.js').write_bytes(payload)
    apk = base_apk(base)
    baseline = manifest(apk)['assets']
    actual_overrides = {p.relative_to(OVERRIDES).as_posix() for p in OVERRIDES.rglob('*') if p.is_file()}
    # Generated additions are created after all hand-maintained inputs have been staged.
    registered = set(CONFIG['overrides']) | (set(CONFIG.get('additions', [])) - set(CONFIG['generated']))
    misplaced = set(CONFIG['overrides']) - set(baseline)
    overlap = set(CONFIG['overrides']) & set(CONFIG.get('additions', []))
    if misplaced or overlap:
        raise ValueError(f'New files must be listed only in additions: {sorted(misplaced | overlap)}')
    if actual_overrides != registered: raise ValueError('Override files must be explicitly registered')
    ASSETS.parent.mkdir(parents=True, exist_ok=True)
    staging = Path(tempfile.mkdtemp(prefix='runtime-staging-', dir=ASSETS.parent))
    try:
        with zipfile.ZipFile(apk) as z:
            names={n[7:] for n in z.namelist() if n.startswith('assets/') and not n.endswith('/')}
            if names != set(baseline): raise ValueError('Base file inventory mismatch')
            for name, row in baseline.items():
                raw=z.read('assets/'+asset_name(name))
                if len(raw)!=row['bytes'] or hashlib.sha256(raw).hexdigest()!=row['sha256']: raise ValueError('Base asset mismatch: '+name)
                out=staging/name;out.parent.mkdir(parents=True,exist_ok=True);out.write_bytes(raw)
        for name in registered:
            destination = staging / asset_name(name)
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(OVERRIDES/name, destination)
        subprocess.run(['python3', str(ROOT/'tools/release_metadata.py'), '--root', str(staging)],check=True,cwd=ROOT)
        subprocess.run(['node', str(ROOT/'tools/generate_search252.mjs'), '--root', str(staging), '--base',str(apk)],check=True,cwd=ROOT)
        report=validate_assets(staging, apk)
        # Only derived build output is replaced; sources and historical assets are never touched.
        previous=ASSETS.with_name('runtime-previous')
        if previous.exists(): shutil.rmtree(previous)
        if ASSETS.exists(): ASSETS.replace(previous)
        try: staging.replace(ASSETS)
        except BaseException:
            if previous.exists(): previous.replace(ASSETS)
            raise
        if previous.exists(): shutil.rmtree(previous)
        print(json.dumps(report,ensure_ascii=False))
        return apk
    finally:
        if staging.exists(): shutil.rmtree(staging)

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--base');parser.add_argument('--check',action='store_true');args=parser.parse_args()
    if args.check: print(json.dumps(validate_assets(base=args.base),ensure_ascii=False))
    else: prepare(args.base)
