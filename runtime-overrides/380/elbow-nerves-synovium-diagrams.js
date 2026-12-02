const bone = '#50687c';
const muscle = '#aa6272';
const nerve = '#f1c679';
const abnormal = '#f98e88';
const fluid = '#77c8f8';
const label = (x, y, lines) =>
  `<text x="${x}" y="${y}">${lines.map((line, i) => `<tspan x="${x}" dy="${i ? 20 : 0}">${line}</tspan>`).join('')}</text>`;
const line = (x1, y1, x2, y2) =>
  `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#b8c9da" stroke-width="2" fill="none"/>`;
const path = (d, fill, opacity = 1) => `<path d="${d}" fill="${fill}" opacity="${opacity}"/>`;
const nervePath = d =>
  `<path d="${d}" stroke="${nerve}" stroke-width="8" stroke-linecap="round" fill="none"/>`;
const circle = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const diagram = (title, orientation, content) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340" role="img" aria-label="${title}">
  <rect width="600" height="340" rx="18" fill="#101d2a"/>
  <g font-family="system-ui,sans-serif" font-size="16" fill="#edf4fa">
    <text x="24" y="36" font-size="20" font-weight="600">${title}</text>
    ${content}
    <text x="24" y="315" font-size="14" fill="#b7cbdc">${orientation}</text>
  </g>
</svg>`;

const cubitalBones = `
  ${path('M180 111Q228 77 298 121L296 159Q235 187 181 154Z', bone)}
  ${path('M332 137Q409 105 434 154L418 196Q353 225 322 180Z', bone)}
  ${label(139, 86, ['Медиальный надмыщелок'])}
  ${line(235, 93, 237, 114)}
  ${label(420, 127, ['Локтевой', 'отросток'])}
  ${line(416, 132, 396, 148)}`;
const cubitalView = 'Условный аксиальный срез · задняя поверхность внизу';
const elbowJoint = `
  ${path('M265 60H335V131A55 55 0 1 1 265 131Z', bone)}
  ${path('M232 186L256 196Q277 224 304 228Q328 227 350 190L376 161L364 227L337 259L340 281H293L281 259Q245 246 232 186Z', bone)}
  ${path('M233 181Q219 212 246 236Q270 259 302 262L326 249Q356 226 372 193Q387 168 376 144L362 143Q350 190 327 215Q303 241 269 214L250 187Z', fluid, .38)}`;
const sagittal = 'Условный сагиттальный срез · передний отдел слева';

export const nervesSynoviumFigures = {
  'cubital-tunnel': diagram('Локтевой нерв в кубитальном канале', cubitalView, `
    ${cubitalBones}
    ${path('M230 171Q264 206 295 205Q322 209 353 205L357 211Q301 228 264 211Q238 192 230 171Z', '#8ba6bd')}
    <ellipse cx="284" cy="194" rx="15" ry="8" fill="${nerve}"/>
    <ellipse cx="284" cy="194" rx="20" ry="13" fill="none" stroke="${abnormal}" stroke-width="3"/>
    ${line(274, 198, 144, 235)}${label(25, 248, ['Уплощение нерва'])}
    ${line(336, 211, 411, 234)}${label(372, 255, ['Крыша канала'])}`),
  'posterior-interosseous': diagram('Глубокая ветвь лучевого нерва', 'Ход нерва · проксимально сверху', `
    ${path('M255 141Q311 111 368 138L383 215Q324 237 257 214Z', muscle)}
    ${nervePath('M286 67L286 105Q286 125 299 139Q314 158 311 190L310 270')}
    ${nervePath('M286 105Q255 125 241 149')}
    ${circle(301, 141, 10, abnormal)}
    ${line(303, 140, 419, 106)}${label(423, 105, ['Аркада Фрозе'])}
    ${line(354, 193, 422, 197)}${label(428, 201, ['Супинатор'])}
    ${line(310, 250, 386, 253)}${label(392, 248, ['Задний межкостный', 'нерв'])}
    ${line(249, 140, 145, 164)}${label(24, 173, ['Поверхностная', 'ветвь'])}`),
  'pronator-syndrome': diagram('Уровни компрессии срединного нерва', 'Условная схема хода · проксимально сверху', `
    ${path('M232 119Q290 127 297 161Q258 177 225 190L192 170Z', muscle)}
    ${path('M340 123L389 137L371 182L329 182Q325 164 340 123Z', muscle)}
    ${nervePath('M311 65Q298 130 314 174Q327 211 318 272')}
    ${circle(306, 96, 7, abnormal)}${circle(309, 156, 7, abnormal)}${circle(320, 221, 7, abnormal)}
    ${line(299, 96, 175, 86)}${label(26, 85, ['Апоневроз бицепса'])}
    ${line(316, 156, 401, 143)}${label(408, 147, ['Между головками', 'круглого пронатора'])}
    ${line(313, 221, 182, 228)}${label(25, 229, ['Дуга поверхностного', 'сгибателя пальцев'])}`),
  'anconeus-epitrochlearis': diagram('Добавочная мышца над локтевым нервом', cubitalView, `
    ${cubitalBones}
    ${path('M223 165Q268 192 293 207Q328 223 372 196L381 210Q338 243 283 228Q249 208 215 176Z', muscle)}
    ${circle(285, 188, 10, nerve)}
    ${line(298, 224, 170, 249)}${label(25, 262, ['Добавочная мышца'])}
    ${line(285, 182, 412, 233)}${label(414, 253, ['Локтевой нерв'])}`),
  'elbow-denervation': diagram('Отёк и жировое замещение', 'Условное сравнение мышц · признаки могут сосуществовать', `
    <ellipse cx="169" cy="155" rx="83" ry="52" fill="${muscle}"/>
    <ellipse cx="169" cy="155" rx="65" ry="38" fill="${fluid}" opacity=".65"/>
    <ellipse cx="432" cy="155" rx="58" ry="36" fill="${muscle}"/>
    <path d="M390 151L470 161M398 137L461 150M401 171L451 175" stroke="#f4d6a1" stroke-width="5" stroke-linecap="round"/>
    ${label(77, 235, ['Денервационный отёк', 'ярче на Т2 с подавлением жира'])}
    ${label(363, 235, ['Жировая атрофия', 'меньше объём, жир на Т1'])}`),
  'synovitis-arthritis': diagram('Синовиальное утолщение и выпот', sagittal, `
    ${elbowJoint}
    <path d="M230 190Q220 215 245 237Q274 263 304 267M368 194Q387 164 373 147" stroke="${abnormal}" stroke-width="9" fill="none"/>
    ${line(236, 223, 173, 177)}${label(24, 172, ['Утолщённая', 'синовия'])}
    ${line(350, 216, 413, 220)}${label(421, 223, ['Жидкость'])}`),
  'synovial-chondromatosis': diagram('Синовиальные узлы и свободные тела', sagittal, `
    ${elbowJoint}
    ${[[235,211],[246,226],[269,241],[294,251],[362,178],[375,153]].map(([x,y]) => circle(x,y,8,'#87dbca')).join('')}
    ${line(270, 241, 156, 226)}${label(24, 222, ['Хрящевые тела'])}
    ${line(374, 154, 417, 130)}${label(427, 130, ['Узлы в заднем', 'завороте'])}`),
  'tenosynovial-giant-cell-tumor': diagram('Ворсинчато-узловое разрастание', sagittal, `
    ${elbowJoint}
    ${path('M224 188Q245 185 243 207Q258 205 259 223Q276 220 278 242Q253 249 230 229Q213 208 224 188Z', muscle)}
    ${path('M370 139Q394 147 382 175Q390 194 367 209L354 201Q367 177 370 139Z', muscle)}
    ${[[230,200],[241,219],[262,232],[369,191],[377,162]].map(([x,y]) => circle(x,y,5,'#26202e')).join('')}
    ${line(230, 204, 162, 177)}${label(24, 168, ['Узловая синовия'])}
    ${line(377, 162, 415, 140)}${label(420, 138, ['Очаги выпадения', 'сигнала'])}`),
};
