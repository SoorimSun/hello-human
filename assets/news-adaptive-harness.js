// Record readers' own results only. No model calls or persistent storage.
document.addEventListener('DOMContentLoaded', () => {
  const lab = document.querySelector('#lab');
  const costs = document.querySelector('#cost-lab');
  const orders = [...lab.querySelectorAll('[data-order]')];
  const prices = [50000, 30000];
  const number = value => value.toLocaleString('en-US');
  const money = (value, digits = 0) => '$' + value.toLocaleString('en-US', {
    minimumFractionDigits: digits, maximumFractionDigits: digits
  });

  for (const button of document.querySelectorAll('[data-copy]')) {
    const prompt = document.getElementById(button.dataset.copy);
    button.hidden = false;
    button.addEventListener('click', async () => {
      const status = document.querySelector('#copy-status');
      try {
        await navigator.clipboard.writeText(prompt.textContent);
        status.textContent = button.getAttribute('aria-label') + ' 완료';
        button.textContent = '복사됨';
        setTimeout(() => { button.textContent = '복사'; }, 1800);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(prompt);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = '자동 복사가 차단됐습니다. 선택한 요청을 직접 복사하세요.';
        button.textContent = '직접 복사';
      }
    });
  }

  function grade(fields, expected) {
    const amount = fields.querySelector('.amount');
    const time = fields.querySelector('.elapsed');
    const reason = fields.querySelector('[type=checkbox]');
    const matches = amount.validity.valid && Number(amount.value.replaceAll(',', '')) === expected;
    let message;
    if (!amount.value) message = '기록 전';
    else if (!amount.validity.valid) message = '원 단위 정수를 입력하세요.';
    else if (!matches) message = '금액 불일치';
    else if (!reason.checked) message = '금액 일치, 근거 확인 필요';
    else message = '금액과 근거 통과';

    if (!time.validity.valid) message += ' / 시간을 확인하세요.';
    fields.querySelector('output').value = message;
    return { passed: matches && reason.checked, time: time.validity.valid ? time.valueAsNumber : NaN };
  }

  function compare() {
    const current = Number(lab.elements.order.value) - 1;
    const priceText = number(prices[current]);
    for (const span of document.querySelectorAll('[data-price]')) {
      if (span.textContent !== priceText) span.textContent = priceText;
    }
    const scores = orders.map((order, index) => {
      order.hidden = index !== current;
      const price = prices[index];
      const expected = price - Math.min(price * 0.1, 4000) + 3000;
      return [...order.querySelectorAll('fieldset')].map(fields => grade(fields, expected));
    });
    const count = side => scores.filter(pair => pair[side].passed).length;
    const [a, b] = [count(0), count(1)];
    let summary = 'A ' + a + '/2건, B ' + b + '/2건 통과. ';
    if (a < 2 || b < 2) {
      summary += '두 주문에서 금액과 근거가 모두 맞아야 시간을 비교할 수 있습니다.';
    } else if (!scores.flat().every(score => Number.isFinite(score.time))) {
      summary += '두 방식 모두 통과했습니다. 네 번의 응답 시간을 입력하면 합계를 비교합니다.';
    } else {
      const total = side => number(scores.reduce((sum, pair) => sum + pair[side].time, 0));
      summary += '두 주문의 응답 시간 합계는 A ' + total(0) + '초, B ' + total(1) + '초입니다.';
    }
    lab.querySelector('#verdict').textContent = summary;
  }

  function calculate() {
    const read = id => costs.querySelector('#' + id).valueAsNumber;
    const runs = read('runs');
    costs.querySelector('[for="runs"]').value = number(runs) + '회';
    const rows = costs.querySelector('tbody').rows;
    const [a, b] = [0, 1].map(index => {
      const fee = read('fee-' + index);
      const pass = read('pass-' + index);
      costs.querySelector('[for="fee-' + index + '"]').value = money(fee, 2);
      costs.querySelector('[for="pass-' + index + '"]').value = pass + '%';
      // Runs are multiples of 100, and fees change in whole cents.
      const total = Math.round(runs * fee);
      const done = runs * pass / 100;
      const unit = done ? total / done : null;
      rows[0].cells[index + 1].textContent = money(total);
      rows[1].cells[index + 1].textContent = number(done) + '건';
      rows[2].cells[index + 1].textContent = unit === null ? '계산 불가' : money(unit, 3);
      return { total, done, unit };
    });

    const diff = a.total - b.total;
    costs.querySelector('#difference').textContent = diff === 0
      ? '두 방식의 월 이용료가 같습니다.'
      : 'B의 월 이용료가 ' + money(Math.abs(diff)) + (diff > 0 ? ' 적습니다.' : ' 많습니다.');
    let message;
    if (!a.done || !b.done) message = '통과한 건이 없는 방식은 건당 비용을 비교할 수 없습니다.';
    else if (a.total * b.done === b.total * a.done) message = '통과 한 건당 비용은 같습니다.';
    else if (!a.unit) message = 'A의 비용이 $0이므로 변화율을 계산할 수 없습니다.';
    else {
      const change = (b.unit / a.unit - 1) * 100;
      const percent = Math.abs(change) < 0.05 ? '0.1% 미만' : Math.abs(change).toFixed(1) + '%';
      message = '통과 한 건당 비용은 B가 ' + percent + (change < 0 ? ' 낮습니다.' : ' 높습니다.');
    }
    costs.querySelector('#unit-change').textContent = message;
  }

  lab.hidden = false;
  costs.querySelector('#cost-controls').hidden = false;
  costs.querySelector('button').hidden = false;
  for (const [form, update] of [[lab, compare], [costs, calculate]]) {
    form.addEventListener('submit', event => event.preventDefault());
    form.addEventListener('input', update);
    form.addEventListener('reset', () => requestAnimationFrame(update));
    update();
  }
});
