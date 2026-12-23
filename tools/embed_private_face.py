"""Stage the owner's R3 face module in a disposable build copy, never in Git."""
import base64, hashlib, json, sys, zipfile
from pathlib import Path
root=Path(__file__).resolve().parents[1]
if (root/'.git').exists():
    raise SystemExit('Use a disposable build copy without .git')
folder=root/'runtime-overrides/380'
config=root/'release-inputs/current.json'
meta=json.loads(config.read_text())
with zipfile.ZipFile(sys.argv[1]) as archive:
    media=archive.read('face.zip')
    labels=archive.read('face-points.json')
for data,digest in [(media,'0271f4392fd0250e10cc96b301a1e9ffa31141ad82a3036ed0640576b2e58601'),(labels,'22c330088b68e59419f121c1b2daf8dc91272672ec5641b4ae1cadcf43f692ff')]:
    if hashlib.sha256(data).hexdigest()!=digest:
        raise ValueError('Expected CT6 Face R3')
js=folder/'ct6.js'
src=js.read_text()
if src.count('const embeddedFace=false;')!=1:
    raise ValueError('Expected original viewer')
asset='ct-face-private.js'
(folder/asset).write_bytes(b"export const media=new Blob([Uint8Array.from(atob('"+base64.b64encode(media)+b"'),c=>c.charCodeAt(0))]);\nexport const labels="+labels+b";\n")
js.write_text(src.replace('const embeddedFace=false;','const embeddedFace=true;'))
meta['additions'].append(asset)
config.write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n')
