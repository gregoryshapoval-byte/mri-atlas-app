const bone = '#52697d';
const cartilage = '#72d9c4';
const injury = '#ff9189';
const fluid = '#7cc8fc';

const capitellum = `
  <path d="M253 66H353V134Q369 181 342 213Q314 242 279 216Q247 195 253 155Z" fill="${bone}"/>
  <path d="M265 197Q294 241 342 215" fill="none" stroke="${cartilage}" stroke-width="8"/>`;
const radius = `
  <path d="M267 252Q299 248 344 246L339 277L325 291L327 332H283L280 290L266 276Z" fill="${bone}"/>
  <path d="M270 251Q304 248 342 246" fill="none" stroke="${cartilage}" stroke-width="6"/>`;
const radiocapitellar = capitellum + radius;
const ulnohumeral = `
  <path d="M242 69H344V139A63 63 0 1 1 242 139Z" fill="${bone}"/>
  <path d="M227 214L245 211Q257 251 294 253Q335 250 348 220L381 185L369 267L342 299L355 334H300L285 299Q236 279 227 214Z" fill="${bone}"/>
  <path d="M232 218Q250 264 294 264Q327 261 349 228" fill="none" stroke="${cartilage}" stroke-width="6"/>`;
const pointer = (x, y, tx, ty, lines, side = 'start') => `
  <path d="M${x} ${y}L${tx} ${ty + 6}" fill="none" stroke="#bfd3e3" stroke-width="2"/>
  <circle cx="${x}" cy="${y}" r="3" fill="#bfd3e3"/>
  <text x="${tx}" y="${ty}" text-anchor="${side}">${lines.map((line, i) => `<tspan x="${tx}" dy="${i ? 20 : 0}">${line}</tspan>`).join('')}</text>`;
const diagram = (title, orientation, anatomy, change) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 372" role="img" aria-label="${title}">
  <rect width="600" height="372" rx="18" fill="#101d2a"/>
  <g font-family="system-ui, sans-serif" fill="#eaf3fa" font-size="16">
    <text x="24" y="33" font-size="20" font-weight="600">${title}</text>
    ${anatomy}${change}
    <text x="24" y="350" fill="#b3c9da" font-size="14">${orientation}</text>
  </g>
</svg>`;
const sagittal = 'Условный сагиттальный срез · спереди слева, сзади справа';
const fracture = (path) => `<path d="${path}" fill="none" stroke="${injury}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;

export const traumaFigures = {
  'occult-fracture': diagram('Перелом головки лучевой кости', sagittal, radiocapitellar, `
    <ellipse cx="288" cy="271" rx="23" ry="17" fill="${injury}" opacity=".28"/>
    ${fracture('M275 253L281 264L279 274L289 289')}
    ${pointer(281, 266, 28, 243, ['Линия перелома', 'и отёк костного мозга'])}
    ${pointer(324, 263, 414, 280, ['Головка лучевой', 'кости'])}`),
  'capitellar-ocd': diagram('Рассекающий остеохондрит', sagittal, radiocapitellar, `
    <path d="M265 197Q277 180 303 197L316 224Q285 231 265 197Z" fill="${injury}" opacity=".9"/>
    <path d="M265 197Q277 181 302 197L316 224" stroke="${fluid}" stroke-width="5" fill="none"/>
    ${pointer(286, 191, 24, 164, ['Жидкость под фрагментом'])}
    ${pointer(295, 211, 414, 199, ['Фокус в передней', 'суставной части'])}`),
  'panner-disease': diagram('Болезнь Паннера', sagittal, radiocapitellar, `
    <path d="M260 156Q303 149 349 161Q366 195 342 213Q306 240 270 206Q256 188 260 156Z" fill="${injury}" opacity=".62"/>
    <path d="M265 197Q294 241 342 215" fill="none" stroke="${cartilage}" stroke-width="8"/>
    ${pointer(297, 180, 24, 152, ['Диффузно изменён', 'центр окостенения'])}
    ${pointer(321, 225, 414, 221, ['Суставной хрящ', 'сохранён'])}`),
  'traumatic-cartilage': diagram('Остеохондральный дефект после травмы', sagittal, radiocapitellar, `
    <path d="M326 221L325 200L347 190L352 197Q351 210 342 217Z" fill="#101d2a" stroke="${injury}" stroke-width="3"/>
    <path d="M327 229L350 220L354 230L332 239Z" fill="${injury}"/>
    ${pointer(337, 200, 409, 172, ['Задний край головочки', 'и донорское ложе'])}
    ${pointer(339, 231, 414, 254, ['Отделившийся', 'фрагмент'])}`),
  'loose-body': diagram('Свободное внутрисуставное тело', sagittal, radiocapitellar, `
    <path d="M350 178Q395 186 391 226Q389 250 348 250L352 226Z" fill="${fluid}" opacity=".32"/>
    <ellipse cx="377" cy="219" rx="10" ry="8" fill="${injury}"/>
    ${pointer(377, 219, 420, 217, ['Тело в заднем', 'завороте'])}
    ${pointer(286, 218, 27, 204, ['Проверить суставные', 'поверхности'])}`),
  dislocation: diagram('«Ужасная триада» локтя', 'Схема компонентов · головка лучевой кости показана отдельно', ulnohumeral, `
    <path d="M285 210H338M331 203L338 210L331 217" fill="none" stroke="${fluid}" stroke-width="4"/>
    ${pointer(326, 210, 423, 144, ['Заднее смещение', 'предплечья'])}
    ${fracture('M226 218L236 227L246 225')}
    ${pointer(235, 225, 25, 208, ['Перелом венечного', 'отростка'])}
    <path d="M93 260H170L161 282L145 289L146 324H117L116 288L101 280Z" fill="${bone}"/>
    ${fracture('M124 262L131 272L125 284')}
    ${pointer(130, 275, 175, 308, ['Перелом головки', 'лучевой кости'])}`),
  'anteromedial-coronoid': diagram('Перелом переднемедиальной фасетки', 'Локтевая кость · условный вид спереди', `
    <path d="M221 126Q255 90 300 92Q360 90 390 132L363 225L327 294V326H274V296L239 225Z" fill="${bone}"/>
    <path d="M221 126Q275 160 300 155Q359 160 390 132" fill="none" stroke="${cartilage}" stroke-width="7"/>`, `
    <path d="M305 105Q351 107 382 132L367 174L328 158Z" fill="${injury}"/>
    ${pointer(351, 137, 409, 105, ['Переднемедиальная', 'фасетка'])}
    ${pointer(300, 94, 24, 74, ['Верхушка венечного', 'отростка'])}
    <text x="424" y="239">Медиально</text><text x="35" y="239">Латерально</text>`),
  'posttraumatic-instability': diagram('Заднелатеральное смещение', sagittal,
    capitellum + `<g transform="translate(46 0)">${radius}</g>`, `
    <path d="M304 284H351M343 277L351 284L343 291" stroke="${fluid}" stroke-width="4" fill="none"/>
    ${pointer(366, 260, 420, 209, ['Головка лучевой', 'кости смещена кзади'])}
    ${pointer(301, 196, 25, 174, ['Головочка плечевой', 'кости'])}`),
};
