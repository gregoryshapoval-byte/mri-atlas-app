const form = document.getElementById('insall-form');
const tendon = form.elements.tendon;
const patella = form.elements.patella;
const reference = document.getElementById('interpretation');
const output = document.getElementById('insall-result');
const ranges = {classic: [0.8, 1.2], mri: [0.74, 1.5]};
const ratioFormat = new Intl.NumberFormat('ru-RU', {
  minimumFractionDigits: 2, maximumFractionDigits: 4
});

function readLength(input) {
  const text = input.value.trim();
  if (!/^\d+(?:[,.]\d+)?$/.test(text)) return NaN;
  const value = Number(text.replace(',', '.'));
  return Number.isFinite(value) && value > 0 ? value : NaN;
}

function calculate(focusInvalid = false) {
  const lengths = [tendon, patella].map(readLength);
  const invalid = lengths.findIndex(Number.isNaN);
  [tendon, patella].forEach((input, index) => {
    if (Number.isNaN(lengths[index])) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  });
  if (invalid !== -1) {
    output.value = 'Введите обе длины в миллиметрах положительными числами.';
    if (focusInvalid) [tendon, patella][invalid].focus();
    return;
  }

  const ratio = lengths[0] / lengths[1];
  if (!Number.isFinite(ratio) || ratio <= 0) {
    output.value = 'Проверьте введённые длины.';
    return;
  }

  output.value = 'Индекс Insall–Salvati ' + ratioFormat.format(ratio);
  const range = ranges[reference.value];
  if (!range) return;
  const [low, high] = range;
  const tolerance = Number.EPSILON * Math.max(1, ratio) * 4;
  if (ratio < low - tolerance) output.value += ' · ниже референса (patella baja)';
  else if (ratio > high + tolerance) output.value += ' · выше референса (patella alta)';
  else output.value += ' · в выбранном референсном диапазоне';
}

form.addEventListener('submit', event => {
  event.preventDefault();
  calculate(true);
});
for (const input of [tendon, patella]) {
  input.addEventListener('input', () => {
    input.removeAttribute('aria-invalid');
    output.value = '';
  });
}
reference.addEventListener('change', () => {
  if (output.value) calculate();
});
form.addEventListener('reset', () => {
  output.value = '';
  for (const input of [tendon, patella]) input.removeAttribute('aria-invalid');
});
