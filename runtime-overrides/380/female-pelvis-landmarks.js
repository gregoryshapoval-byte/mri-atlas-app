import {APP_VERSION} from './app-version-data.js';

const AX = '629-contraste_', SAG = '630-contraste_', COR = '631-contraste_';
export const startFrames = {[AX]:5, [SAG]:34, [COR]:54, '629-contraste_t1':5, '630-contraste_t1':34};

export const femaleLandmarks = {
  uterineBody: ['Тело матки', SAG, 34, 3458, []],
  endometrium: ['Эндометрий', SAG, 36, 3482, ['слизистая матки']],
  myometrium: ['Миометрий', SAG, 34, 3480, []],
  cervix: ['Шейка матки', SAG, 34, 3466, ['надвлагалищная часть шейки']],
  posteriorFornix: ['Задний свод влагалища', SAG, 34, 9245, ['свод влагалища']],
  anteriorFornix: ['Передний свод влагалища', SAG, 36, 9248, []],
  ovaries: ['Яичник', AX, 5, 3410, ['яичники', 'нормальный яичник']],
  tube: ['Маточная труба', COR, 55, 3434, ['фаллопиева труба']],
  parametrium: ['Параметрий', COR, 59, 3476, ['параметрий', 'околоматочная клетчатка']],
  torus: ['Торус матки · ориентир', SAG, 34, 162107, ['торус', 'torus uterinus']],
  usl: ['Крестцово-маточная связка', AX, 8, 3489, ['КМС', 'прямокишечно-маточная связка', 'крестцово-маточные связки']],
  distalUreter: ['Дистальный мочеточник', COR, 59, 3361, ['тазовый отдел мочеточника']],
  ureteralOrifice: ['Устье мочеточника', AX, 13, 3396, ['мочеточниковое отверстие']],
  rectovaginal: ['Ректовагинальная перегородка · ориентир', SAG, 34, 162110, ['ректовагинальная перегородка']],
  levator: ['Лобково-прямокишечная мышца', AX, 17, 9249, ['puborectalis', 'мышца тазового дна']],
  culDeSac: ['Дугласово пространство', SAG, 34, 3824, ['дуглас', 'прямокишечно-маточное углубление']],
  vesicouterine: ['Пузырно-маточное углубление', SAG, 34, 3816, []],
  rectum: ['Прямая кишка · женская анатомия', SAG, 34, 2822, []],
  sciatic: ['Седалищный нерв · женская анатомия', AX, 12, 7449, []],
};

export function femaleLandmarkUrl(key) {
  const [,series,frame,structure] = femaleLandmarks[key];
  return 'female-pelvis-mri.html?' + new URLSearchParams({series,frame,structure});
}

export function prepareFemalePelvis(jumpTo) {
  const badge = document.querySelector('[data-female-app-version]');
  badge.textContent = APP_VERSION;
  const dialog = document.querySelector('#landmarkDialog');
  const list = document.createElement('ul');
  for (const [title,series,frame,structure] of Object.values(femaleLandmarks)) {
    const row = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = title;
    button.addEventListener('click', () => {
      jumpTo(series,frame,structure);
      dialog.close();
    });
    row.append(button);
    list.append(row);
  }
  document.querySelector('#landmarks').append(list);
  document.querySelector('#landmarkButton').addEventListener('click', () => dialog.showModal());
}
