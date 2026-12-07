document.addEventListener('DOMContentLoaded', () => {
  const calculator = document.getElementById('review-calculator');
  const controls = calculator.querySelector('fieldset');
  const fields = controls.elements;
  const number = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 1 });
  const results = Object.fromEntries(
    [...calculator.querySelectorAll('[data-result]')].map(node => [node.dataset.result, node])
  );

  function render() {
    for (const input of controls.querySelectorAll('input')) {
      const value = number.format(input.valueAsNumber);
      controls.querySelector(`output[for="${input.id}"]`).value = value;
      input.setAttribute('aria-valuetext', value + input.dataset.unit);
    }

    const cases = fields.orders.valueAsNumber * fields.rate.valueAsNumber / 100;
    const manual = cases * fields.manual.valueAsNumber;
    const assisted = cases * fields.review.valueAsNumber + fields.upkeep.valueAsNumber;
    const difference = manual - assisted;
    const direction = difference < 0 ? '증가' : '감소';
    const minutes = Math.abs(difference);
    results.cases.textContent = number.format(cases) + '건';
    results.manual.textContent = number.format(manual) + '분';
    results.assisted.textContent = number.format(assisted) + '분';
    results.day.textContent = minutes ? `${number.format(minutes)}분 ${direction}` : '차이 없음';
    results.month.textContent = minutes ? `${number.format(minutes * 20 / 60)}시간 ${direction}` : '차이 없음';
    if (manual === 0) {
      results.percent.textContent = '기존 조사 시간이 0분이라 변화율을 계산할 수 없습니다.';
    } else {
      results.percent.textContent = minutes ? `${number.format(minutes / manual * 100)}% ${direction}` : '0%';
    }
  }

  controls.addEventListener('input', render);
  controls.disabled = false;
  render();
});
