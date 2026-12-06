import {loadChiariCases,stage7Featured} from './atrophy-csf-console.js';
import { fold, mountViewer, revealLinkedDetails } from './neuro-viewer.js';

const root = document.getElementById('real');
const host = document.getElementById('cases');
const comparison = document.getElementById('neuro353-chiari');
try {
  const cases=await loadChiariCases();
  const conditions=[
    {id:'chiari',title:'Киари I',reference:'<p>Оценить положение обеих миндалин, тесноту перехода и наличие сиринкса. Само опущение не определяет симптомность.</p>'},
    {id:'chiari15',title:'Киари 1,5',reference:'<p>Отдельно оценить положение ствола и obex. Классификация по авторам; пограничное опущение не исключает сопутствующей деформации.</p>'},
    {id:'measure',title:'Измерение по линии Мак-Рея',reference:'<p>Линия basion–opisthion; измерить перпендикуляр к ней до нижнего полюса миндалины. Проверить парасагиттальные и корональные кадры. После костной декомпрессии обычный ориентир может отсутствовать.</p>'},
    {id:'mimics',title:'Приобретённое опущение миндалин',reference:'<p>При гипотензии оценить каудальное смещение мозга и оболочки; при гипертензии — косвенные орбитальные признаки, седло и венозные синусы. Давление по МРТ не измеряется.</p>'}
  ];
  root.replaceChildren(host);
  mountViewer(host, 'chiari', { conditions, cases, featuredCases:stage7Featured.chiari });
  root.append(fold('Сравнить Киари I, гипотензию и гипертензию', comparison));
  revealLinkedDetails();
} catch {
  host.textContent = 'Не удалось открыть локальные примеры.';
}
