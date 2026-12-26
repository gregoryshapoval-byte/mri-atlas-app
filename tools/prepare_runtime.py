"""Prepare current runtime atomically from the verified release plus reviewed overrides."""
import argparse, json, shutil, subprocess, tempfile
from pathlib import Path
from runtime_current import ROOT, CONFIG, ASSETS, OVERRIDES, base_apk, inventory, asset_name, validate_assets, Exclusions, FACE, FACE_DIGEST, sha

def prepare(base=None):
    apk = base_apk(base)
    actual_overrides = {p.relative_to(OVERRIDES).as_posix() for p in OVERRIDES.rglob('*') if p.is_file()}
    # Older builds wrote a derived copy into the source directory. Never consume,
    # overwrite or discard a file that does not match that exact generated payload.
    if FACE in actual_overrides and FACE in CONFIG['generated'] and sha(OVERRIDES / FACE) == FACE_DIGEST:
        actual_overrides.remove(FACE)
    # Generated additions are created after all hand-maintained inputs have been staged.
    registered = set(CONFIG['overrides']) | (set(CONFIG.get('additions', [])) - set(CONFIG['generated']))
    if actual_overrides != registered: raise ValueError('Override files must be explicitly registered')
    ASSETS.parent.mkdir(parents=True, exist_ok=True)
    staging = Path(tempfile.mkdtemp(prefix='runtime-staging-', dir=ASSETS.parent))
    try:
        # Decode and hash once. Work only in a fresh staging directory until verified.
        extracted = inventory(apk, staging)
        baseline = extracted['assets']
        rules = Exclusions(baseline, CONFIG)
        misplaced = set(CONFIG['overrides']) - set(baseline)
        overlap = set(CONFIG['overrides']) & set(CONFIG['additions'])
        if misplaced or overlap:
            raise ValueError(f'New files must be listed only in additions: {sorted(misplaced | overlap)}')
        for name in rules.names:
            (staging / asset_name(name)).unlink()
        for name in registered:
            destination = staging / asset_name(name)
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(OVERRIDES/name, destination)
        if FACE in CONFIG['generated']:
            folder = ROOT / 'release-inputs/face432'
            with (staging / FACE).open('wb') as out:
                for i in range(39):
                    out.write((folder / f'part{i:02d}').read_bytes())
            if sha(staging / FACE) != FACE_DIGEST:
                raise ValueError('Invalid embedded CT face payload')
        for name in rules.rewrites:
            out = staging / asset_name(name)
            out.write_bytes(rules.rewrite(name, out.read_bytes()))
        subprocess.run(['python3', str(ROOT/'tools/release_metadata.py'), '--root', str(staging)],check=True,cwd=ROOT)
        subprocess.run(['node', str(ROOT/'tools/generate_search252.mjs'), '--root', str(staging), '--base',str(apk)],check=True,cwd=ROOT)
        report=validate_assets(staging, apk, extracted=extracted)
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
