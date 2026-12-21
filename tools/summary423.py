from pathlib import Path
import json,csv,re,collections
d=Path('review/baseline423')
def write(file,rows):
 with (d/file).open('w') as f:
  for row in rows:f.write('\t'.join(' '.join(str(x).split()) if x is not None else '' for x in row)+'\n')
def read(name):return list(csv.reader((d/(name+'-results.tsv')).open(),delimiter='\t'))
g=json.load(open('build/inventory221/inventory.json'))
a=json.load(open('build/dom423.json'))
focus={r[5]:r for r in json.load(open('build/focus423.json'))}
assert len(set(r[5] for r in a))==len(a)==610 and len(focus)==243
assert {r[3] for r in g['routes'] if r[0]=='Индекс · Клинический пример'}=={r[5] for r in a}
root=Path('build/runtime-assets')
write('registry.tsv',[['№','Область','Источник','Адрес','Ключ','Тема','Файл','Часть','ID','Описание','Заключение','Тип','Наличие','Координаты']]+[[i,*r] for i,r in enumerate(g['links'],1)])
def classify(t,s,m):
 if s=='Норма' or 'анатоми' in m or re.search('^Норма ·|^Нормальный хрящ|нормальн(ые волокна|ая связка)|^Плечо · .*норма|^Плечо · Норма|Радиальные складки',t):return 'Норма'
 if t.startswith(('Sigmoid take-off','Брюшинное отражение','Glenoid track')):return 'Ориентир / измерение'
 if s=='Новый':return 'Новая серия'
 if m.startswith(('Общий случай','Отдельная формулировка','Сравнение','Галерея Киари','Подборка','Якорь','Серия мениска')):return 'Учебная тема / сравнение'
 if m.startswith('Отдельный маршрут') and t.startswith(('Два самостоятельных','Рецидив свища')):return 'Учебная пара'
 return 'Случай'
out=[['Область','Заголовок','Адрес','Тип','Нужна пара','Механизм','Было','Файл из описи','Файл проверен','Заголовок страницы','img с геометрией','Из них загружены','Первые src','Пар в DOM','Пар с геометрией','Длина текста','Якорь','Ошибка','Начало диалога при повторной проверке','ID просмотра','ID пар','Статус']]
for r in a:
 area,t,s,m,f,u,_=r[:7]
 k=classify(t,s,m)
 if f=='Не подтверждён' and u.startswith(('cervical-cancer','shoulder-stage7')):k='Схема'
 if m.startswith('Отдельный маршрут') and k=='Случай':
  f='perianal-cases/'+('tonolini-6.webp' if 'variant=rectovaginal' in u else 'arkenbosch-1.jpg' if u.endswith('html#followup') else 'tonolini-10.webp')
  m='perianal-comparisons.js'
 h=focus.get(u)
 yes='Да' if k=='Случай' else 'Нет'
 valid=bool(f and (root/f).is_file())
 flags=[]
 if r[-1] or not r[13]:flags.append('Ошибка или пусто')
 if h and 'нет отдельной пары' in str(h[14]):flags.append('Предупреждение в DOM')
 if s=='Новый':f=r[10].split()[0];valid=(root/f).is_file()
 if not valid:flags.append('Нет подтверждения собственного файла')
 if s in ('Отдельный интерфейс','Подписи вместо пары','Новый'):flags.append('Сверить связь с кадром')
 if s=='Предупреждение' and 'нет отдельной пары' not in str(h[14]):flags.append('Предупреждение не воспроизведено в DOM')
 if r[-2] is False:flags.append('Нет статического ID')
 out.append([area,t,u,k,yes,m,s,f,valid,*r[7:],*(h[14:17] if h else ['','','']),' / '.join(flags) or 'Открыт'])
write('routes.tsv',out)
print(collections.Counter(r[3] for r in out[1:]),collections.Counter((r[4],r[6]) for r in out[1:]))
print('warning',collections.Counter((r[4],r[6],'нет отдельной пары' in str(r[18])) for r in out[1:] if r[18]!=''))
print('files',sum(r[8] for r in out[1:]),'errors',sum(bool(r[17]) for r in out[1:]),'empty',sum(not r[15] for r in out[1:]))
for n,l in [('profiles',173),('short',518),('free',19)]:
 rows=read(n)
 assert len(rows)==l
 print(n,sum(r[4]=='1' for r in rows),sum(0<int(r[4])<=3 for r in rows),sum(len(r)==5 for r in rows))
free=read('free')
profiles=read('profiles')
names=dict((r[4],r[0]) for r in csv.reader((d/'free.tsv').open(),delimiter='\t'))
# Use the area names from the inventory, including shared pages.
index={(r[4],r[3]):r[1] for r in g['routes'] if r[0]=='Признаки'}
areas=collections.Counter(index[r[1],r[2]] for r in profiles)
assert len(areas)==19 and min(areas.values())>=3
lines=['| Область | Сценариев в тройке / всего | Адресов 4.23 | Нужна пара | Исходных предупреждений | Свободная фраза |','|---|---:|---:|---:|---:|---|']
for name,q,u,_,rank,*hits in free:
 subset=[r for r in out[1:] if r[0]==name]
 result='Точно' if 0<int(rank)<=3 else 'Страница' if any(re.split('[?#]',h)[0]==re.split('[?#]',u)[0] for h in hits) else 'Мимо' if hits else 'Пусто'
 n=areas[name]
 assert n,name
 lines.append(f"| {name} | {n}/{n} | {len(subset)} | {sum(r[4]=='Да' for r in subset)} | {sum(r[6]=='Предупреждение' for r in subset)} | {result} |")
assert all(0<int(r[4])<=3 for r in profiles)
(d/'areas.md').write_text('# Chromium · 384 × 832 · S23+ не измерялся\n\n'+'\n'.join(lines)+'\n\nНоль адресов означает отсутствие записей категории «Клинический пример» в данной области. Сценарии включают и другие категории.\n')
