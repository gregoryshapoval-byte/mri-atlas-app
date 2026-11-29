import {withFemalePelvisOrigin} from './female-pelvis-navigation.js';
import {withMalePelvisOrigin} from './male-pelvis-navigation.js';
import {newCases} from './rectal-post-data.js';
import {cases as stagingCases} from './rectal-cases-data.js';

const scenarios = {
  neoadjuvant: {
    title: 'После неоадъювантного лечения',
    description: 'Начните с T2 и DWI/ADC в исходном ложе опухоли. Сопоставьте фиброз и рестрикцию с исходной МРТ. Для клинической оценки полного ответа учитывают эндоскопию и пальцевое исследование.',
    anatomy:['Мезоректум и брюшинная складка','peritoneum-spaces.html?level262=reflection'],
    ids: ['complete','residual-dwi','incomplete','fibrosis','mucin-post','growth-08','shine','dark','edema'],
  },
  postoperative: {
    title: 'После операции',
    description: 'Сначала определите тип операции и найдите анастомоз или ложе резекции. Сопоставьте новый солидный компонент, фиброз и коллекции с предыдущими МРТ. В зоне полости ищите дефект стенки и сообщение с просветом.',
    anatomy:['Сопоставить с пресакральной областью','presacral-masses.html#presacralCases'],
    ids: ['anatomy-14','anatomy-15','rec-02','rec-03','rec-04','rec-05','rec-06','rec-07','rec-08','rec-09','rec-10','rec-11','rec-12','comp-04','comp-05'],
  },
};

const params = new URLSearchParams(location.search);
const scenario = Object.hasOwn(scenarios, params.get('scenario')) ? scenarios[params.get('scenario')] : null;
const gallery = document.querySelector('#caseSelect');
const titleById = new Map([...stagingCases,...newCases].map(c => [c.id,c.title]));
const scenarioNav = document.querySelector('#postScenarioNav');

for (const link of scenarioNav.querySelectorAll('a')) {
  if (new URL(link.href).searchParams.get('scenario') === params.get('scenario')) link.setAttribute('aria-current','page');
}

function openCase(id) {
  const title = titleById.get(id);
  const option = Array.from(gallery.options).find(o => o.textContent.replace(/^\d+\. /,'') === title);
  if (!option) return;
  gallery.value = option.value;
  gallery.dispatchEvent(new Event('change'));
}

if (scenario) {
  document.querySelector('h1').textContent = 'Прямая кишка · ' + scenario.title.toLowerCase();
  const panel = document.querySelector('#postScenarioExamples');
  const note = panel.querySelector('p');
  const select = panel.querySelector('select');
  note.textContent = scenario.description;
  const anatomy = document.createElement('a');
  const [anatomyTitle, anatomyUrl] = scenario.anatomy;
  anatomy.textContent = anatomyTitle;
  const origin = params.get('pelvisOrigin');
  anatomy.href = origin === 'male' ? withMalePelvisOrigin(anatomyUrl) :
    origin === 'female' ? withFemalePelvisOrigin(anatomyUrl) : anatomyUrl;
  note.append(' ',anatomy);
  for (const id of scenario.ids) select.add(new Option(titleById.get(id), id));
  const directCase = params.get('postCase');
  if (scenario.ids.includes(directCase)) select.value = directCase;
  select.onchange = () => {
    openCase(select.value);
    params.set('postCase', select.value);
    history.replaceState(null,'','?'+params+location.hash);
  };
  panel.hidden = false;
  for (const selector of ['label[for="caseSearch"]','#caseSearch','#filters','#count','.pager']) {
    document.querySelector('#cases '+selector).hidden = true;
  }
  openCase(select.value);
} else if (params.has('postCase')) {
  openCase(params.get('postCase'));
}

if (location.hash === '#cases') document.querySelector('#cases').scrollIntoView();
