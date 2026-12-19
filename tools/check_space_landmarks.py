"""Run with the path to the merged assets directory. Tests position, not clinical validity."""
import json
import sys
from pathlib import Path

root = Path(sys.argv[1])
source = (root / 'peritoneum262.js').read_text(encoding='utf-8')
block = source.split('const masks={', 1)[1].split('\n}\n', 1)[0]


def inside(points, x, y):
    hit = False
    for (a, b), (c, d) in zip(points, points[1:] + points[:1]):
        if (b > y) != (d > y) and x < a + (y-b)*(c-a)/(d-b):
            hit = not hit
    return hit


def cross(a, b, c):
    return (b[0]-a[0])*(c[1]-a[1]) - (c[0]-a[0])*(b[1]-a[1])


counts = [0, 0, 0]
for group in ('abd', 'male', 'female'):
    lines = block.split('\n'+group+':{\n',1)[1].split('\n},',1)[0].splitlines()
    if group != 'abd':
        def load(name):
            return json.loads((root / (group+'-pelvis-mri-'+name+'.json')).read_text(encoding='utf-8'))
        slices = load('labels')['slices']
        series = {s['id']: s['frames'] for s in load('data')['series']}
        ids = dict(levator=[2124,9247,9249], retzius=[3733], ischioanal=[3722,3723])
        if group == 'male':
            ids.update({'peritoneal':[3825], 'rectovesical':[3825], 'presacral-fascia':[2120],
                        'rsf':[2121], 'mesentery':[3741,3747]})
        else:
            ids.update(peritoneal=[3824], douglas=[3824], vesicouterine=[3816], parametrium=[3476])
    for line in lines:
        key, row = next(iter(json.loads('{'+line.rstrip(',')+'}').items()))
        assert len(row) == 4
        for axis, (frame, polygon) in enumerate(row[:3]):
            tag = (group, key, axis)
            points = [tuple(map(int, pair.split(','))) for pair in polygon.split()]
            w, h = (256,192) if group == 'abd' else (200,200)
            assert len(set(points)) >= 3 and all(0<=x<=w and 0<=y<=h for x,y in points), tag
            edges = list(zip(points, points[1:]+points[:1]))
            for a,b in edges:
                for c,d in edges:
                    assert not (cross(a,b,c)*cross(a,b,d)<0 and cross(c,d,a)*cross(c,d,b)<0), tag
            counts[0] += 1
            if group == 'abd':
                x, y, z = row[1][0]+.5, row[2][0]+.5, (row[0][0]+.5)*192/36
                assert 0<=frame<(256 if axis else 36), tag
                assert inside(points, *[(x,y-32),(y,z),(x,z)][axis]), tag
                counts[1] += 1
                continue
            female = group == 'female'
            sid = (629 if female else 312)+axis
            number = frame if female else frame+[0,65,145][axis]
            f = next(f for f in series[str(sid)+'-contraste_'] if f['sourceFrame']==number)
            filename = (f'{sid}-contraste_-{frame:04d}' if female else
                        ['ax','sag','cor'][axis]+f'-{frame:03d}')+'.jpg'
            assert Path(f['src']).name == filename and (root / f['src']).is_file(), tag
            if key not in ids or (key=='mesentery' and axis==0):
                continue
            landmarks = slices[f['annotation']]['points']
            assert any(p['structure'] in ids[key] and
                       inside(points, 200*p['x']/f['width'], 200*p['y']/f['height'])
                       for p in landmarks), tag
            counts[2] += 1
print('Polygons, shared voxel checks, source point checks:', counts)
assert counts == [183,69,44]
