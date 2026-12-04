document.addEventListener('DOMContentLoaded', () => {
  const calculator = document.getElementById('prep-time');
  if (!calculator) return;

  const controls = calculator.querySelector('.intent-controls');
  const fields = Object.fromEntries([...controls.querySelectorAll('input')].map(input => [input.name, input]));
  const results = Object.fromEntries([...calculator.querySelectorAll('[data-result]')].map(node => [node.dataset.result, node]));
  const hoursFormat = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 });

  function update() {
    for (const input of Object.values(fields)) {
      const label = input.labels[0];
      label.querySelector('output').value = input.value;
      input.setAttribute('aria-valuetext', input.value + input.dataset.unit);
    }

    const dailyRuns = fields.people.valueAsNumber * fields.runs.valueAsNumber;
    const beforeMinutes = dailyRuns * fields.manual.valueAsNumber;
    const afterMinutes = dailyRuns * fields.review.valueAsNumber;
    const difference = beforeMinutes - afterMinutes;
    const hours = Math.abs(difference) / 60;
    const change = difference > 0 ? '감소' : '증가';

    results.before.textContent = (beforeMinutes / 60).toFixed(2) + '시간';
    results.after.textContent = (afterMinutes / 60).toFixed(2) + '시간';
    results.day.textContent = difference ? hours.toFixed(2) + '시간 ' + change : '0시간 차이';
    results.percent.textContent = difference ? (Math.abs(difference) * 100 / beforeMinutes).toFixed(1) + '% ' + change : '0.0%';
    results.month.textContent = difference ? hoursFormat.format(hours * 20) + '시간 ' + change : '0시간 차이';
    results.year.textContent = difference ? hoursFormat.format(hours * 240) + '시간 ' + change : '0시간 차이';
  }

  controls.addEventListener('input', update);
  controls.hidden = false;
});
