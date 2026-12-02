document.addEventListener('DOMContentLoaded', () => {
  const lab = document.getElementById('refund-lab');
  const fields = lab.querySelector('fieldset');
  const input = name => fields.elements.namedItem(name);
  const rules = [...lab.querySelectorAll('[data-rule]')];
  const setValue = (name, text) => {
    lab.querySelector(`[data-value="${name}"]`).textContent = text;
  };
  const won = new Intl.NumberFormat('ko-KR');
  const money = value => `${won.format(value)}원`;

  function update() {
    const paid = input('paid').valueAsNumber;
    const refunded = input('refunded').valueAsNumber;
    const amount = input('amount').valueAsNumber;
    const validBalance = Number.isSafeInteger(paid) && Number.isSafeInteger(refunded)
      && refunded >= 0 && paid >= refunded;
    const validRequest = Number.isSafeInteger(amount) && amount > 0;
    const balance = paid - refunded;
    setValue('balance', validBalance ? money(balance) : '확인 필요');
    setValue('requested', validRequest ? money(amount) : '확인 필요');

    if (!validBalance || !validRequest) {
      for (const rule of rules) rule.textContent = '판정 대기';
      setValue('verdict', '입력 확인');
      setValue('remaining', '확인 필요');
      setValue('count', validBalance
        ? '요청 금액에 1원 이상의 정수를 입력해 주세요.'
        : '결제·기존 환불금액은 0원 이상 정수이며, 기존 환불금액은 결제금액 이하여야 합니다.');
      return;
    }

    const failures = {
      balance: amount > balance && '잔액 초과',
      delivery: input('delivery').value === 'delivered' && '반품 대기',
      duplicate: input('duplicate').checked && '중복 요청',
      approved: amount >= 100000 && !input('approved').checked && '승인 대기'
    };
    let passed = 0;
    for (const rule of rules) {
      const reason = failures[rule.dataset.rule];
      rule.textContent = reason || '통과';
      if (!reason) passed += 1;
    }
    let verdict = '환불 실행 허용';
    if (failures.balance || failures.duplicate) verdict = '환불 실행 차단';
    else if (failures.delivery || failures.approved) verdict = '환불 실행 보류';
    setValue('verdict', verdict);
    setValue('count', `${passed}/${rules.length} 통과`);
    setValue('remaining', money(passed === rules.length ? balance - amount : balance));
  }

  const presets = fields.querySelector('.policy-presets');
  for (const button of presets.querySelectorAll('[data-refund-case]')) {
    button.addEventListener('click', () => {
      const retry = button.dataset.refundCase === 'retry';
      input('paid').value = '120000';
      input('refunded').value = retry ? '60000' : '30000';
      input('amount').value = '30000';
      input('delivery').value = 'returned';
      input('duplicate').checked = retry;
      input('approved').checked = false;
      update();
    });
  }
  presets.hidden = false;
  fields.disabled = false;
  fields.addEventListener('input', update);
  update();
});
