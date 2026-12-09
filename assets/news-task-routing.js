document.addEventListener('DOMContentLoaded', () => {
  const calculator = document.getElementById('routing-calculator');
  const inputs = calculator.querySelectorAll('input[type="range"]');
  const number = new Intl.NumberFormat('ko-KR');
  const count = value => number.format(value) + '건';
  const won = value => number.format(value) + '원';

  function render() {
    const values = {};
    for (const input of inputs) {
      values[input.name] = input.valueAsNumber;
      const label = number.format(input.valueAsNumber) + input.dataset.unit;
      calculator.querySelector('output[for="' + input.id + '"]').textContent = label;
      input.setAttribute('aria-valuetext', label);
    }

    const { documents, rules, retry, light, heavy, overhead } = values;
    const program = Math.round(documents * rules / 100);
    const lightCalls = documents - program;
    const escalated = Math.round(lightCalls * retry / 100);
    const baseline = documents * heavy;
    const routed = lightCalls * light + escalated * heavy + documents * overhead;
    const saving = baseline - routed;
    const difference = Math.abs(saving);
    const direction = saving < 0 ? '증가' : '절감';
    const change = amount => amount === 0 ? '차이 없음' : won(amount) + ' ' + direction;
    let percent = '기준 비용 0원으로 비율 산정 불가';
    if (baseline > 0) {
      const rate = (difference / baseline * 100).toFixed(1);
      percent = saving === 0 ? '0.0% 차이' : rate + '% ' + (saving < 0 ? '증가' : '감소');
    }

    const results = {
      program: count(program),
      lightOnly: count(lightCalls - escalated),
      escalated: count(escalated),
      baseline: won(baseline),
      routed: won(routed),
      monthly: change(difference),
      annual: percent + ' · 12개월 환산 ' + change(difference * 12),
      formula: '경량 ' + count(lightCalls) + ' × ' + won(light) + ' + 재분석 ' + count(escalated) + ' × ' + won(heavy) + ' + 전체 ' + count(documents) + ' × ' + won(overhead)
    };
    for (const [key, value] of Object.entries(results)) {
      calculator.querySelector('[data-result="' + key + '"]').textContent = value;
    }
  }

  render();
  calculator.querySelector('fieldset').disabled = false;
  calculator.addEventListener('input', render);
});
