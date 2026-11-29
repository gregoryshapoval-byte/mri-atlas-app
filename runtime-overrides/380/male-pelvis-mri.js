import {APP_VERSION} from './app-version-data.js';

const AX = '312-contraste_';
const SAG = '313-contraste_';
const COR = '314-contraste_';
export const startFrames = {[AX]: 23, [SAG]: 73, [COR]: 183};
const landmarks = [
  ["Мочевой пузырь", AX, 14, 3370],
  ["Шейка мочевого пузыря", AX, 19, 3374],
  ["Семенные пузырьки", AX, 12, 3609],
  ["Основание простаты", AX, 18, 3617],
  ["Средняя треть простаты", AX, 23, 3616],
  ["Верхушка простаты", AX, 29, 3621],
  ["Мембранозная уретра", SAG, 71, 9735],
  ["Наружный уретральный сфинктер", AX, 32, 3683],
  ["Фасция Денонвилье", AX, 23, 2104],
  ["Лобково-прямокишечная мышца", AX, 31, 2130],
  ["Внутренний анальный сфинктер", AX, 36, 2848],
  ["Наружный анальный сфинктер", AX, 36, 2135],
  ["Промежностное тело", SAG, 72, 3707],
  ["Седалищно-анальная ямка", AX, 38, 3722],
  ["Запирательные лимфоузлы", AX, 14, 5488],
];

export function prepareMalePelvis(series, annotations, jumpTo) {
  document.querySelector('[data-app-version]').textContent = APP_VERSION;
  annotations.searchAliases = {
    2104: 'фасция денонвилье прямокишечно-простатическая фасция',
    3621: 'апекс простаты',
    9735: 'мужская уретра перепончатая уретра',
    5488: 'запирательные лимфоузлы запирательные узлы',
  };
  annotations.structureNotes = {
    2104: 'Ориентир перед прямой кишкой. На уровне простаты отмечает ожидаемое положение фасции Денонвилье.',
    2128: 'Ориентировочная точка переднемедиального отдела тазового дна.',
  };
  for (const plane of series) {
    for (const frame of plane.frames) {
      const level = frame.sourceFrame;
      const fascia = (plane.id === AX && level >= 20 && level <= 27) ||
        (plane.id === SAG && level <= 73);
      for (const point of annotations.slices[frame.annotation]?.points ?? []) {
        if (point.structure === 2104) {
          point.name = fascia ? 'Фасция Денонвилье' : 'Передний параректальный ориентир';
          point.approximate = true;
        }
        if (point.structure === 2128) {
          point.name = 'Переднемедиальный отдел тазового дна';
          point.approximate = true;
        }
      }
    }
  }

  const dialog = document.querySelector('#landmarkDialog');
  const list = document.createElement('ul');
  for (const [title, seriesId, frame, structure] of landmarks) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = title;
    button.addEventListener('click', () => {
      jumpTo(seriesId, frame, structure);
      dialog.close();
    });
    item.append(button);
    list.append(item);
  }
  document.querySelector('#landmarks').append(list);
  document.querySelector('#landmarkButton').addEventListener('click', () => dialog.showModal());
}
