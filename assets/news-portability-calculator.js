document.addEventListener('DOMContentLoaded', () => {
  const calculator = document.getElementById('portability-calculator');
  if (!calculator) return;

  const controls = calculator.querySelector('fieldset');
  const fields = controls.elements;
  const baselineOutput = calculator.querySelector('[data-total="baseline"]');
  const portableOutput = calculator.querySelector('[data-total="portable"]');
  const changeOutput = calculator.querySelector('[data-change]');
  const hours = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 4 });
  const percent = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 1 });

  function clearResults(message) {
    baselineOutput.textContent = '—';
    portableOutput.textContent = '—';
    changeOutput.textContent = message;
  }

  function update() {
    if (Array.from(fields).some(input => !input.validity.valid)) {
      clearResults('모든 칸에 숫자를 입력해 주세요. 시간은 0 이상, 재사용률은 0~100%이며 소수 첫째 자리까지 입력할 수 있습니다.');
      return;
    }

    const baseline = fields.knowledge.valueAsNumber + fields.tools.valueAsNumber
      + fields.evaluation.valueAsNumber;
    const portable = baseline * ((100 - fields.reuse.valueAsNumber) / 100)
      + fields.connection.valueAsNumber;
    if (!Number.isFinite(baseline) || !Number.isFinite(portable)) {
      clearResults('입력한 시간의 합이 너무 큽니다. 더 작은 값을 입력해 주세요.');
      return;
    }

    baselineOutput.textContent = `${hours.format(baseline)}시간`;
    portableOutput.textContent = `${hours.format(portable)}시간`;
    const difference = Number((baseline - portable).toFixed(4));
    let change = '두 방식의 작업시간이 같습니다';
    if (difference > 0) change = `${hours.format(difference)}시간 절감`;
    if (difference < 0) change = `${hours.format(-difference)}시간 추가`;

    if (baseline === 0) {
      changeOutput.textContent = `${change} (기준이 0시간이어서 변화율을 계산할 수 없습니다)`;
    } else if (difference === 0) {
      changeOutput.textContent = `${change} (차이 0%)`;
    } else {
      const rate = Math.abs(difference) / baseline * 100;
      const direction = difference > 0 ? '감소' : '증가';
      let rateText = `${percent.format(rate)}%`;
      if (rate < 0.05) rateText = '0.1% 미만';
      if (!Number.isFinite(rate)) rateText = '계산 범위를 넘는 비율로';
      changeOutput.textContent = `${change} (${rateText} ${direction})`;
    }
  }

  controls.disabled = false;
  controls.addEventListener('input', update);
  update();
});
