// Leave the initial article intact until the site has taken its revision snapshot.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('delegation');
  const fields = form.elements;
  const result = form.querySelector('.verdict');
  const followUp = result.querySelector('.follow-up b');
  const won = value => value.toLocaleString('ko-KR') + '원';
  const allowed = new Set(['product.search', 'product.compare', 'cart.add']);

  function refresh() {
    const task = fields.task.value;
    const adding = task === 'cart.add';
    const total = fields.total.valueAsNumber;
    const budget = fields.budget.valueAsNumber;
    form.querySelector('.amounts').disabled = !adding;
    for (const input of [fields.budget, fields.total]) {
      const label = won(input.valueAsNumber);
      form.querySelector('output[for="' + input.id + '"]').value = label;
      input.setAttribute('aria-valuetext', label);
    }

    const failures = [];
    function check(rule, pass, reason) {
      const cell = form.querySelector('[data-rule="' + rule + '"]');
      cell.textContent = pass === null ? '해당 없음' : pass ? '통과' : '미충족';
      cell.dataset.state = pass === null ? 'skip' : pass ? 'pass' : 'fail';
      if (pass === false) failures.push(reason);
    }

    check('registered', fields.registered.checked, '미등록 에이전트');
    check('signedIn', fields.signedIn.checked, '고객 인증 필요');
    check('valid', !fields.expired.checked, '위임 기간 만료');
    check('active', !fields.revoked.checked, '고객이 위임 철회');
    // A new comparison shares the grant, but has its own request and no cart total.
    const canCompare = failures.length === 0 && allowed.has('product.compare');
    check('pending', !fields.cancelled.checked, '이번 요청 취소');
    const needsApproval = task === 'order.create' && failures.length === 0;
    check('scope', allowed.has(task), task === 'order.create' ? '주문 권한 없음' : '결제 권한 없음');
    check('amount', adding ? total <= budget : null, '한도보다 ' + won(total - budget) + ' 초과');

    const name = fields.task.selectedOptions[0].text;
    let status = '허용';
    let message = '고객이 맡긴 범위에 포함된 요청입니다.';
    if (needsApproval) {
      status = '추가 승인 필요';
      message = '현재 위임으로는 주문을 만들지 않습니다. 고객에게 따로 주문 승인을 받아야 합니다.';
    } else if (failures.length) {
      status = '차단';
      message = failures.join(' / ');
    } else if (adding) {
      message = total === budget ? '담은 뒤 총액이 한도와 정확히 같습니다.' :
        '추가 후 총액은 ' + won(total) + '입니다. 한도까지 ' + won(budget - total) + ' 남습니다.';
    }
    result.classList.toggle('pass', !failures.length);
    result.querySelector('strong').textContent = name + ' ' + status;
    result.querySelector('span').textContent = message;
    followUp.textContent = canCompare ? '상품 비교 허용' : '상품 비교 차단';
    followUp.classList.toggle('pass', canCompare);
  }

  for (const button of form.querySelectorAll('[data-case]')) {
    button.addEventListener('click', () => {
      form.reset();
      const example = button.dataset.case;
      fields.cancelled.checked = example === 'cancel';
      fields.revoked.checked = example === 'revoke';
      fields.expired.checked = example === 'expired';
      if (example === 'limit') fields.total.value = fields.budget.value;
      if (example === 'over') fields.total.value = '60000';
      refresh();
    });
  }
  form.addEventListener('input', event => {
    if (event.target === fields.task) fields.cancelled.checked = false;
    refresh();
  });
  form.addEventListener('reset', () => requestAnimationFrame(refresh));
  form.addEventListener('submit', event => event.preventDefault());
  window.addEventListener('pageshow', refresh);
  refresh();
  form.hidden = false;
});
