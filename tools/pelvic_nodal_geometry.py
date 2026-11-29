"""Educational control fields and source-landmark neighborhoods in atlas coordinates."""
from collections import defaultdict
from pathlib import Path
import json,math
repo=Path(__file__).resolve().parent.parent
root=repo/'build/runtime-assets'
data=defaultdict(lambda:defaultdict(list))

def track(sex,plane,group,side,*keys):
    data[sex+'-pelvis-mri'][plane].append([group,side,list(keys)])

def ellipse(cx,cy,rx,ry):
    return [[round(cx+rx*math.cos(i*math.pi/5),2),round(cy+ry*math.sin(i*math.pi/5),2)] for i in range(10)]

def field(sex,plane,group,side,*keys):
    track(sex,plane,group,side,*[(f,[ellipse(x,y,rx,ry)]) for f,x,y,rx,ry in keys])

def rim(sex,plane,*keys):
    track(sex,plane,'mesorectal','M',*[(f,[ellipse(*outside),ellipse(*inside)]) for f,outside,inside in keys])

AX='312-contraste_'
for side, external, internal, obturator, deep, superficial in [
 ('R',[(1,21,35,6,5),(7,20,31,5,5),(13,19,26,5,4),(17,17,25,4,3)],
      [(1,23,60,4,5),(6,24,64,4,5),(10,24,65,4,4),(14,25,65,3,3)],
      [(1,20,49,4,6),(7,20,48,4,7),(13,21,45,4,6),(19,22,43,3,5),(23,24,43,2,3)],
      [(18,18,25,3,4),(23,17,26,3,4),(28,16,28,3,4),(34,15,29,3,4)],
      [(19,22,18,6,4),(24,23,18,6,4),(31,24,18,6,4),(39,25,19,4,4)]),
 ('L',[(1,77,33,6,6),(7,78,29,5,5),(13,81,25,5,4),(17,80,24,4,3)],
      [(1,77,56,3,4),(6,75,56,3,4),(10,73,56,3,4),(13,72,55,3,3),(16,68,59,2,3)],
      [(1,78,49,4,7),(7,78,48,4,6),(13,77,45,4,6),(19,76,43,3,6),(23,76,44,2,3)],
      [(18,80,25,3,4),(23,82,26,3,4),(28,83,27,3,4),(34,84,30,3,4)],
      [(19,77,18,6,4),(24,76,18,6,4),(31,75,17,6,4),(39,74,18,4,4)])]:
 for name,keys in [('external',external),('internal',internal),('obturator',obturator),('deepInguinal',deep),('superficialInguinal',superficial)]:
    field('male',AX,name,side,*keys)
field('male',AX,'superiorRectal','M',(1,61,74,4,4),(5,60,74,4,4),(10,58,72,4,4),(14,56,70,3,3))
field('male',AX,'presacral','M',(1,51,85,7,2),(5,50,86,7,2),(9,50,86,7,2),(13,49,85,6,2))
field('male',AX,'lateralSacral','R',(1,34,76,3,3),(5,32,77,3,3),(10,33,77,3,2))
field('male',AX,'lateralSacral','L',(1,67,76,3,3),(5,66,77,3,3),(10,65,77,3,2))
field('male',AX,'perivesical','R',(5,37,30,4,5),(12,32,36,4,6),(17,33,38,4,5),(20,35,39,3,4))
field('male',AX,'perivesical','L',(5,63,31,4,5),(12,66,37,4,6),(17,66,38,4,5),(20,65,40,3,4))
rim('male',AX,
 (1,(49,76,14,9),(50,76,7,6)),(4,(49,76,15,10),(48,76,8,7)),(7,(48,76,16,10),(47,76,9,7)),
 (10,(48,76,15,10),(47,76,8,7)),(13,(48,73,15,11),(47,72,7,7)),(16,(48,71,13,11),(48,70,7,7)),
 (19,(49,69,11,10),(49,69,6,6)),(23,(49,70,10,8),(49,70,5,5)),(26,(50,71,8,7),(50,71,4,5)))

COR='314-contraste_'
for side,common,external,internal,obturator in [
 ('R',[(169,43,5,3,4),(175,39,10,4,6),(181,37,12,4,6)],
  [(162,26,48,4,8),(168,27,42,4,10),(174,31,35,4,10),(181,32,32,3,8)],
  [(175,38,25,3,7),(183,34,30,4,9),(191,31,38,4,8),(198,30,40,4,6)],
  [(175,29,58,4,8),(181,28,53,4,9),(187,28,49,4,10),(193,27,48,3,8)]),
 ('L',[(169,58,5,3,4),(175,62,11,4,7),(182,63,13,4,6)],
  [(162,73,48,4,8),(168,71,41,4,10),(174,68,34,4,10),(182,66,29,3,8)],
  [(175,64,23,3,7),(183,66,28,4,9),(191,67,35,4,8),(199,69,40,4,6)],
  [(175,72,56,4,8),(181,72,52,4,9),(187,72,48,4,10),(193,73,48,3,8)])]:
 for group,keys in [('common',common),('external',external),('internal',internal),('obturator',obturator)]:
    field('male',COR,group,side,*keys)
field('male',COR,'superiorRectal','M',(190,56,25,4,4),(198,56,30,4,5),(206,57,36,4,5),(214,57,43,4,4))
field('male',COR,'presacral','M',(207,50,37,8,3),(212,50,38,8,3),(216,50,42,7,3))

SAG='313-contraste_'
field('male',SAG,'external','L',(91,34,6,4,5),(95,26,14,5,10),(98,22,22,4,9),(101,19,25,3,5))
field('male',SAG,'internal','L',(88,63,6,4,4),(91,61,6,4,4),(94,59,8,4,4))
field('male',SAG,'obturator','L',(87,31,44,5,5),(92,34,36,5,8),(97,41,33,5,7),(103,50,39,4,5))
field('male',SAG,'superiorRectal','M',(76,74,4,3,3),(79,73,12,4,4),(83,73,20,3,4))
field('male',SAG,'presacral','M',(70,77,27,3,10),(74,77,28,3,10),(78,78,27,3,8))

AX='629-contraste_'
for side, external, internal, obturator, deep, superficial, param in [
 ('R',[(1,29,31,5,4),(5,26,29,5,4),(9,25,25,5,4),(14,22,23,4,3)],
      [(1,34,48,4,5),(5,31,53,4,6),(9,31,57,4,5),(11,32,58,3,3)],
      [(4,27,44,4,5),(8,27,42,4,6),(12,27,39,3,5),(17,29,36,3,4),(18,31,34,2,3)],
      [(15,22,23,3,3),(18,23,24,3,4),(21,24,26,3,4)],
      [(15,24,18,5,3),(18,26,17,5,3),(22,29,18,4,3)],
      [(7,41,49,4,3),(9,38,49,5,3),(11,38,49,4,3)]),
 ('L',[(1,70,31,5,4),(5,73,29,5,4),(9,74,25,5,4),(14,77,23,4,3)],
      [(1,66,48,4,5),(5,68,53,4,6),(9,68,56,4,5),(11,68,57,3,3)],
      [(4,73,44,4,5),(8,74,42,4,6),(12,73,39,3,5),(17,71,36,3,4),(18,68,34,2,3)],
      [(15,77,23,3,3),(18,76,24,3,4),(21,75,26,3,4)],
      [(15,76,18,5,3),(18,74,17,5,3),(22,70,18,4,3)],
      [(7,58,49,4,3),(9,61,49,5,3),(11,62,49,4,3)])]:
 for name,keys in [('external',external),('internal',internal),('obturator',obturator),('deepInguinal',deep),('superficialInguinal',superficial),('parametrial',param)]:
    field('female',AX,name,side,*keys)
field('female',AX,'presacral','M',(1,49,73,7,2),(5,50,75,7,2),(9,50,76,6,2))
field('female',AX,'lateralSacral','R',(1,37,65,3,3),(5,36,68,3,2),(9,36,69,3,2))
field('female',AX,'lateralSacral','L',(1,64,65,3,3),(5,63,68,3,2),(9,63,69,3,2))
field('female',AX,'perivesical','R',(7,35,35,4,4),(11,31,39,3,6),(15,32,40,3,6),(18,34,42,3,4))
field('female',AX,'perivesical','L',(7,65,35,4,4),(11,68,39,3,6),(15,66,40,3,6),(18,64,42,3,4))
# Gluteal corridors are shown near the pelvic exit along the marked vessels.
field('female',AX,'superiorGluteal','L',(2,71,53,2.5,2.5),(4,77,54,2.5,2.5),(6,81,54,2.5,2.5))
field('female',AX,'inferiorGluteal','L',(7,76,58,2.5,2.5),(10,78,58,2.5,2.5),(13,82,58,2.5,2.5))
rim('female',AX,(7,(51,65,13,10),(52,65,8,6)),(9,(50,64,15,11),(51,64,10,8)),
 (11,(49,62,13,10),(49,61,8,7)),(13,(49,62,11,9),(49,62,7,7)),(15,(49,63,9,7),(49,63,5,5)))

COR='631-contraste_'
for side, external, internal, obturator, param in [
 ('R',[(50,28,45,4,8),(54,29,41,4,8),(57,31,37,4,7)],[(57,35,34,3,5),(61,32,37,4,7),(65,30,42,3,6)],
  [(54,29,58,4,6),(57,30,55,3,6),(62,28,56,3,5)],[(57,40,50,4,3),(59,40,51,4,3),(62,41,51,3,3)]),
 ('L',[(50,71,45,4,8),(54,70,41,4,8),(57,68,37,4,7)],[(57,64,34,3,5),(61,67,37,4,7),(65,69,42,3,6)],
  [(54,71,58,4,6),(57,70,55,3,6),(62,72,56,3,5)],[(57,60,50,4,3),(59,61,51,4,3),(62,60,51,3,3)])]:
  for group, keys in [('external',external),('internal',internal),('obturator',obturator),('parametrial',param)]:
    field('female',COR,group,side,*keys)
field('female',COR,'presacral','M',(64,50,40,7,3),(67,50,42,7,3),(69,50,44,6,3))
SAG='630-contraste_'
field('female',SAG,'presacral','M',(32,69,35,2,9),(34,70,37,2,10),(36,72,39,2,10),(38,71,38,2,9))

# Extend the atlas with anatomically annotated source landmarks. Each track
# follows one marked structure only, and breaks where the source has a gap.
male_supplement = {
    'Верхние прямокишечные узлы': 'superiorRectal',
    'Крестцовые узлы':'presacral',
    'Предмочепузырные узлы (Околомочепузырные узлы)':'perivesical',
    'Постмочепузырные узлы (Околомочепузырные узлы)':'perivesical',
    'Латеральные мочепузырные узлы (Околомочепузырные узлы)':'perivesical',
    'Сигмовидные узлы':'sigmoid',
    'Межподвздошные узлы':'interiliac',
    'Узлы мыса':'promontory',
    'Ягодичные узлы: Верхние узлы':'superiorGluteal',
    'Ягодичные узлы: Нижние узлы':'inferiorGluteal',
    'Проксимальный узел (Глубокие паховые узлы)':'deepInguinal',
    'Промежуточный узел (Глубокие паховые узлы)':'deepInguinal',
    'Дистальный узел (Глубокие паховые узлы)':'deepInguinal',
    'Верхнемедиальные узлы (Поверхностные узлы)':'superficialInguinal',
    'Верхнелатеральные узлы (Поверхностные узлы)':'superficialInguinal',
    'Нижние узлы (Поверхностные узлы)':'superficialInguinal',
}
ct_reference = {
    'Нижние брыжеечные узлы':'inferiorMesenteric',
    'Латеральные аортальные узлы':'paraaortic',
    'Предаортальные узлы':'paraaortic',
    'Постаортальные узлы':'paraaortic',
    'Промежуточные поясничные узлы':'interaortocaval',
    'Латеральные кавальные узлы':'paracaval',
    'Предкавальные узлы':'paracaval',
    'Посткавальные узлы':'paracaval',
    'Общие подвздошные узлы':'common',
    'Верхние прямокишечные узлы':'superiorRectal',
    'Сигмовидные узлы':'sigmoid',
    'Узлы мыса':'promontory',
}
def source_tracks(module,names):
    slices=json.loads((root/(module+'-labels.json')).read_text())['slices']
    for series in json.loads((root/(module+'-data.json')).read_text())['series']:
        candidates=defaultdict(list)
        for frame in series['frames']:
            for p in slices.get(frame['annotation'],{}).get('points',[]):
                group=names.get(p['name'])
                if not group:continue
                x,y=p['x']*100/frame['width'],p['y']*100/frame['height']
                if not (1<x<99 and 1<y<99):continue
                if module=='male-pelvis-mri' and group=='superiorRectal' and '312-' in series['id']:continue
                side='M'
                if group in {'superiorGluteal','inferiorGluteal','deepInguinal','superficialInguinal','interiliac'}:
                    side='L' if series['id']=='313-contraste_' or x>=50 else 'R'
                candidates[(p['name'],side)].append((frame['sourceFrame'],x,y))
        for (name,side),points in candidates.items():
            group=names[name]
            seen=set()
            for f,x,y in points:
                if f in seen:continue
                seen.add(f)
                radius=min(2.5,x,100-x,y,100-y)
                data[module][series['id']].append([group,side,[(f,[ellipse(x,y,radius,radius)])]])
source_tracks('male-pelvis-mri',male_supplement)
source_tracks('abdomen-pelvis-ct',ct_reference)

# Transcode hand-traced coordinates to native pixel coordinates for the viewer.
# A matched T1/T2 pair in the same source series uses the same frame geometry.
output={}
for module, series_tracks in data.items():
    series_manifest=json.loads((root/(module+'-data.json')).read_text())['series']
    output[module]={}
    for series in series_manifest:
        track_id=series['id'].removesuffix('t1')
        if track_id not in series_tracks:
            continue
        by_frame={f['sourceFrame']:f for f in series['frames']}
        entries=[]
        for group,side,keys in series_tracks[track_id]:
            control=[]
            for source_frame,rings in keys:
                frame=by_frame[source_frame]
                control.append([source_frame,[[[round(x*frame['width']/100,1),
                            round(y*frame['height']/100,1)] for x,y in ring] for ring in rings]])
            entries.append([group,side,control])
        output[module][series['id']]=entries
dest=repo/'runtime-overrides/380/pelvic-nodes.json'
dest.write_text(json.dumps(output,ensure_ascii=False,separators=(',',':'))+'\n')
