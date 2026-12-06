document.addEventListener('DOMContentLoaded', () => {
  const calculator = document.getElementById('hours-calculator');
  const controls = calculator.querySelector('fieldset');
  const fields = controls.elements;
  const hours = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 1 });
  const percent = new Intl.NumberFormat('ko-KR', {
    minimumFractionDigits: 1, maximumFractionDigits: 1
  });

  function render() {
    for (const input of controls.querySelectorAll('input')) {
      const value = hours.format(input.valueAsNumber);
      controls.querySelector(`output[for="${input.id}"]`).value = value;
      input.setAttribute('aria-valuetext', value + input.dataset.unit);
    }
    const jobs = fields.projects.valueAsNumber * fields.rounds.valueAsNumber;
    const manual = jobs * fields.manual.valueAsNumber;
    const review = jobs * fields.review.valueAsNumber;
    const setup = fields.setup.valueAsNumber;
    const maintenance = fields.maintenance.valueAsNumber * fields.rounds.valueAsNumber;
    const automatic = review + setup + maintenance;
    const difference = manual - automatic;
    const change = calculator.querySelector('[data-change]');
    const scale = Math.max(manual, automatic);
    for (const [name, duration] of Object.entries({ manual, review, setup, maintenance })) {
      calculator.querySelector(`[data-hours-bar="${name}"]`).style.width = `${duration / scale * 100}%`;
    }

    calculator.querySelector('[data-total="manual"]').textContent = hours.format(manual) + '시간';
    calculator.querySelector('[data-total="automatic"]').textContent = hours.format(automatic) + '시간';
    if (difference === 0) {
      change.textContent = '차이 없음 (0.0%)';
    } else {
      const rate = Math.abs(difference) / manual * 100;
      const direction = difference > 0 ? '감소' : '증가';
      const ratio = document.createElement('small');
      ratio.textContent = `(${percent.format(rate)}%)`;
      change.replaceChildren(`${hours.format(Math.abs(difference))}시간 ${direction} `, ratio);
    }
    calculator.querySelector('[data-breakdown]').textContent =
      `자동화와 검증에는 사람의 검토 ${hours.format(review)}시간, 초기 구축 ${hours.format(setup)}시간, 유지보수 ${hours.format(maintenance)}시간이 들어갑니다.`;
  }

  controls.addEventListener('input', render);
  controls.disabled = false;
  render();
});
