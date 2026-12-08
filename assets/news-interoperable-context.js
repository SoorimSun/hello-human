(() => {
  const number = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 1 });
  const won = value => number.format(value) + '원';
  function duration(minutes) {
    const hours = Math.floor(minutes / 60);
    const remainder = minutes % 60;
    if (!remainder) return number.format(hours) + '시간';
    return (hours ? number.format(hours) + '시간 ' : '') + remainder + '분';
  }

  function show(panel, key, text) {
    panel.querySelector('[data-value="' + key + '"]').textContent = text;
  }

  function updateCoupon(panel, { rate, cap, minimum, shipping }) {
    function discount(price) {
      return price >= minimum ? Math.min(price * rate / 100, cap) : 0;
    }
    const discountA = discount(30000);
    const discountB = discount(32000);
    const totalA = 30000 - discountA + shipping;
    const totalB = 32000 - discountB;
    const difference = Math.abs(totalA - totalB);

    show(panel, 'discount-a', (discountA ? '−' : '') + won(discountA));
    show(panel, 'discount-b', (discountB ? '−' : '') + won(discountB));
    show(panel, 'shipping-a', won(shipping));
    show(panel, 'total-a', won(totalA));
    show(panel, 'total-b', won(totalB));

    const cheaper = totalA < totalB ? '상품 A' : '상품 B';
    show(panel, 'choice', difference === 0
      ? '두 상품의 최종 금액이 같습니다'
      : cheaper + ' 선택 · ' + won(difference) + ' 더 저렴');
  }

  function updateEffort(panel, { agents, items, cycles, edit, verify, setup }) {
    const annualItems = items * cycles;
    const editMinutes = annualItems * edit;
    const verifyMinutes = annualItems * agents * verify;
    const separateMinutes = editMinutes * agents;
    const sharedMinutes = setup * 60 + editMinutes + verifyMinutes;
    const savedMinutes = separateMinutes - sharedMinutes;
    const longest = Math.max(separateMinutes, sharedMinutes);

    show(panel, 'separate', duration(separateMinutes));
    show(panel, 'shared', duration(sharedMinutes));
    panel.querySelector('[data-bar="separate"]').style.width = separateMinutes / longest * 100 + '%';
    panel.querySelector('[data-bar="shared"]').style.width = sharedMinutes / longest * 100 + '%';
    show(panel, 'breakdown', '공통 방식은 초기 구축 ' + duration(setup * 60) + ', 원본 수정 ' +
      duration(editMinutes) + ', 에이전트별 검증 ' + duration(verifyMinutes) + '입니다.');

    const direction = savedMinutes >= 0 ? '감소' : '증가';
    const change = (Math.abs(savedMinutes) / 60).toFixed(1);
    const percent = (Math.abs(savedMinutes) / separateMinutes * 100).toFixed(1);
    const difference = Math.abs(savedMinutes) < 6 && savedMinutes !== 0
      ? Math.abs(savedMinutes) + '분'
      : change + '시간';
    show(panel, 'delta', savedMinutes === 0
      ? '첫해 작업시간 차이 없음'
      : '첫해 ' + difference + ' ' + direction + ' · ' + percent + '% ' + direction);
  }

  function enableCalculator(id, update) {
    const panel = document.getElementById(id);
    const inputs = [...panel.querySelectorAll('input[type="range"]')];
    function render() {
      const values = {};
      for (const input of inputs) {
        values[input.name] = input.valueAsNumber;
        const display = number.format(input.valueAsNumber);
        panel.querySelector('output[for="' + input.id + '"]').textContent = display;
        input.setAttribute('aria-valuetext', display + input.dataset.unit);
      }
      update(panel, values);
    }
    panel.querySelector('fieldset').disabled = false;
    panel.addEventListener('input', render);
    render();
  }

  document.addEventListener('DOMContentLoaded', () => {
    enableCalculator('coupon-calculator', updateCoupon);
    enableCalculator('effort-calculator', updateEffort);
  });
})();
