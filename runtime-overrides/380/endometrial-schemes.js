const uterus = '<path class="ec-muscle" d="M66 43Q111 19 156 43Q156 80 135 103L127 128L127 153Q111 166 95 153V128L87 103Q66 80 66 43Z"/><path class="ec-cavity" d="M84 52Q111 44 138 52L114 94V144H108V94Z"/><path class="ec-guide" d="M147 45Q146 78 130 96"/>';
const context = '<path class="ec-organ" d="M97 157L93 185Q110 194 129 185L125 157"/><path class="ec-organ" d="M72 55Q48 56 39 69M150 55Q174 56 183 69"/><ellipse class="ec-organ" cx="32" cy="73" rx="12" ry="17"/><ellipse class="ec-organ" cx="190" cy="73" rx="12" ry="17"/>';
const focal = '<path class="ec-tumor" d="M95 53Q111 48 124 55L114 79L107 82Z"/>';
const patterns = {
  lining: [focal,'Опухоль в полости. Миометрий имеет сохранённый контур.'],
  shallow: ['<path class="ec-tumor" d="M98 52Q117 48 135 53Q142 61 133 68L118 77L111 88Z"/>','Инвазия во внутреннюю половину миометрия.'],
  deep: ['<path class="ec-tumor" d="M97 52Q116 43 143 49Q154 57 142 74L121 85L112 91Z"/>','Инвазия достигает наружной половины. У наружной поверхности остаётся слой миометрия.'],
  serosa: ['<path class="ec-tumor" d="M98 52Q121 41 147 43Q153 46 163 44Q171 53 161 61L148 69L120 81L111 89Z"/>','Опухоль достигает наружного контура и распространяется на серозную поверхность.'],
  canal: [focal+'<path class="ec-tumor" d="M108 68H114V143Q111 146 108 143Z"/>','Опухоль занимает просвет канала. Строма вокруг него сохранена.'],
  cervix: [focal+'<path class="ec-tumor" d="M108 64H114V118Q124 120 124 132Q124 143 111 149L108 145Z"/>','Опухолевая ткань из канала продолжается в строму шейки.'],
  ovary: [focal+'<ellipse class="ec-tumor" cx="190" cy="73" rx="8" ry="12"/>','Очаг в яичнике. Для IA3 и IIIA1 форма очага на схеме одинакова, критерии сверяют по данным патологии.'],
  parametrium: [focal+'<path class="ec-tumor" d="M108 74H114V119Q127 123 139 131L158 137L161 149L136 154L121 153L125 172L116 178L105 157Z"/>','Опухоль распространяется в верхнюю часть влагалища и латерально в параметрий.'],
  'pelvic-peritoneum': [focal+'<path class="ec-organ ec-dashed" d="M45 122Q44 178 85 189M176 122Q177 178 137 189"/><ellipse class="ec-tumor" cx="57" cy="165" rx="5" ry="7"/><ellipse class="ec-tumor" cx="66" cy="176" rx="6" ry="5"/>','Отдельные импланты показаны на тазовой брюшине.'],
  'pelvic-node': [focal+'<ellipse class="ec-tumor" cx="161" cy="122" rx="6" ry="10"/><ellipse class="ec-tumor" cx="173" cy="102" rx="5" ry="8"/>','Подозрительные тазовые узлы по ходу подвздошных сосудов. Суффиксы i и ii определяет патология.'],
};

const abdomen = '<path class="ec-organ" d="M72 33Q66 40 56 49L45 80L55 120L62 172Q111 198 160 172L167 120L177 80L166 49Q152 40 147 33Z"/><path class="ec-organ ec-dashed" d="M59 137H163"/><path class="ec-organ" d="M80 77Q93 68 96 81Q97 97 82 103Q73 97 80 77ZM142 77Q129 68 126 81Q125 97 140 103Q149 97 142 77Z"/>';
const levels = {
  lvsi: ['<path class="ec-vessel" d="M37 68Q78 48 110 68T186 68M37 98Q70 79 110 98T186 98M37 128Q72 109 111 128T186 128"/><circle class="ec-tumor" cx="70" cy="58" r="5"/><circle class="ec-tumor" cx="144" cy="78" r="5"/><circle class="ec-tumor" cx="70" cy="89" r="5"/><circle class="ec-tumor" cx="119" cy="103" r="5"/><circle class="ec-tumor" cx="159" cy="138" r="5"/>','Микроскопическая схема. Оранжевым показаны условные опухолевые эмболы внутри сосудистых пространств. LVSI определяет патолог.'],
  'para-aortic': [abdomen+'<path class="ec-vessel" d="M111 62V138M111 82H96M111 82H126M111 137L94 156M111 137L128 156"/><ellipse class="ec-tumor" cx="122" cy="101" rx="5" ry="8"/><ellipse class="ec-tumor" cx="100" cy="118" rx="5" ry="8"/>','Парааортальные узлы ниже почечных сосудов. Синяя линия обозначает аорту и почечные артерии.'],
  'abdominal-peritoneum': [abdomen+'<ellipse class="ec-tumor" cx="61" cy="93" rx="5" ry="8"/><ellipse class="ec-tumor" cx="72" cy="112" rx="7" ry="4"/><ellipse class="ec-tumor" cx="148" cy="117" rx="8" ry="4"/>','Импланты на брюшине выше границы таза. Пунктир показывает условную границу таза.'],
  distant: ['<path class="ec-organ" d="M110 27V61M111 56L97 76M111 56L124 76M91 57Q59 59 48 110L50 140Q74 153 103 138V75ZM130 57Q162 59 173 110L171 140Q148 153 119 138V75Z"/><circle class="ec-tumor" cx="72" cy="96" r="7"/><circle class="ec-tumor" cx="151" cy="113" r="6"/><circle class="ec-tumor" cx="139" cy="88" r="4"/>','Паренхиматозные метастазы на примере лёгких.'],
};
const bowel = '<path class="ec-organ" d="M137 35Q164 30 180 52L183 141Q165 162 140 150L137 35Z"/><path class="ec-cavity" d="M151 45Q166 43 172 57L173 134Q163 144 151 139Z"/><path class="ec-muscle" d="M44 48Q94 29 114 57L117 106L104 150Q84 164 58 142L57 115L42 94Z"/>';
const bowelPatterns = {
  contact: [bowel+'<path class="ec-tumor" d="M76 58Q101 43 110 63L135 75V109L112 111L99 118L74 96Z"/>','Опухоль прилежит к стенке кишки. Слизистая, показанная бирюзовым, сохранена.'],
  mucosa: [bowel+'<path class="ec-tumor" d="M76 58Q101 43 110 63L145 78L157 82Q167 93 159 104L140 107L111 116L91 113L74 96Z"/>','Непрерывная опухолевая ткань достигает слизистой и выступает в просвет кишки.'],
};

export function stageScheme(kind) {
  const pattern = patterns[kind];
  const [shapes, caption] = pattern ?? levels[kind] ?? bowelPatterns[kind] ?? [];
  if (!shapes) return null;
  const figure = document.createElement('figure');
  figure.className = 'ec-scheme';
  const picture = document.createElement('div');
  picture.innerHTML = '<svg viewBox="0 0 220 205" role="img" aria-label="Учебная схема распространения опухоли">'+
    (pattern ? uterus+context : '')+shapes+'</svg>';
  const label = document.createElement('figcaption');
  label.textContent = caption;
  figure.append(picture, label);
  return figure;
}
