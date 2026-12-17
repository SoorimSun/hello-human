// Keep the article's initial markup intact until the update tracker has read it.
document.addEventListener('DOMContentLoaded', () => {
  const policy = document.getElementById('policy');
  const estimate = document.getElementById('estimate');
  const number = n => n.toLocaleString('ko-KR');
  const hours = n => number(n) + '시간';

  function showDecision(form, positive, heading, description) {
    const result = form.querySelector('.decision');
    result.classList.toggle('positive', positive);
    result.querySelector('strong').textContent = heading;
    result.querySelector('span').textContent = description;
  }

  function checkPolicy() {
    const fields = policy.elements;
    const task = fields.task.value;
    const isPublic = ['search', 'detail'].includes(task);
    const paying = task === 'pay';
    const once = paying || task === 'checkout';
    const amount = fields.amount.valueAsNumber;
    const budget = fields.budget.valueAsNumber;
    document.getElementById('payment').hidden = !paying;
    fields.approved.disabled = !paying;
    fields.repeat.disabled = !once;
    for (const id of ['account', 'identity', 'scope']) fields[id].disabled = isPublic;

    const failures = [];
    function check(rule, needed, valid, reason) {
      const item = policy.querySelector('[data-rule="' + rule + '"]');
      item.textContent = !needed ? '해당 없음' : valid ? '통과' : '미충족';
      item.dataset.state = !needed ? 'skip' : valid ? 'pass' : 'fail';
      if (needed && !valid) failures.push(reason);
    }
    check('identity', !isPublic, fields.identity.checked, '에이전트 신원 미확인');
    check('account', !isPublic, fields.account.checked, '고객 인증 필요');
    check('scope', !isPublic, fields.scope.checked, '해당 업무 위임 필요');
    check('approved', paying, fields.approved.checked, '이번 거래 승인 필요');
    check('limit', paying, amount <= budget, '한도 ' + number(amount - budget) + '원 초과');
    check('fresh', once, !fields.repeat.checked, '이미 처리한 요청');
    const taskName = fields.task.selectedOptions[0].text;
    showDecision(policy, !failures.length,
      taskName + (failures.length ? ' 차단' : ' 허용'),
      failures.length ? failures.join(' / ') :
        isPublic ? '누구나 볼 수 있는 공개 상품 정보입니다.' :
        paying ? '승인한 한도 안에서 처음 실행하는 결제입니다.' :
        task === 'checkout' ? '주문서만 만듭니다. 결제에는 별도 승인이 필요합니다.' :
        '고객이 맡긴 범위 안에 있는 요청입니다.');
  }

  function compareHours() {
    const value = key => estimate.elements[key].valueAsNumber;
    const count = value('agents');
    const perAgent = value('direct') * value('features');
    const adapter = value('adapter');
    const setup = value('base');
    const shared = value('shared') * value('features');
    const fixed = setup + shared;
    const directTotal = count * perAgent;
    const commonTotal = fixed + count * adapter;
    const gap = directTotal - commonTotal;
    const delta = perAgent - adapter;
    const scale = Math.max(directTotal, commonTotal);
    const put = (id, text) => { document.getElementById(id).textContent = text; };
    put('separate-total', hours(directTotal));
    put('gateway-total', hours(commonTotal));
    for (const [key, amount] of Object.entries({
      separate: directTotal, base: setup, shared, adapter: count * adapter
    })) {
      document.getElementById(key + '-bar').style.width = 100 * amount / scale + '%';
      if (key !== 'separate') put(key + '-sum', hours(amount));
    }
    const change = hours(Math.abs(gap)) + ' (' + (100 * Math.abs(gap) / directTotal).toFixed(1) + '%)';
    const firstSaving = delta > 0 ? Math.floor(fixed / delta) + 1 : null;
    let crossing = '어댑터 개발에만 개별 연동만큼 또는 그 이상이 걸립니다. 공통 방식으로 시간을 줄일 수 없습니다.';
    if (firstSaving) {
      const tie = fixed % delta === 0 ? number(firstSaving - 1) + '개에서 두 방식이 같고, ' : '';
      crossing = tie + number(firstSaving) + '개부터 공통 방식이 더 빠릅니다.';
    }
    showDecision(estimate, gap > 0, gap === 0 ? '두 방식의 개발시간이 같습니다' :
      (gap > 0 ? '절약 ' : '추가 소요 ') + change, crossing);
    put('formula', '개별 연동은 ' + count + ' × ' + value('features') + ' × ' + hours(value('direct')) +
      ', 공통 방식은 ' + setup + ' + ' + value('features') + ' × ' + value('shared') +
      ' + ' + count + ' × ' + hours(adapter) + '입니다.');
  }

  for (const [form, update] of [[policy, checkPolicy], [estimate, compareHours]]) {
    function refresh() {
      for (const slider of form.querySelectorAll('input[type="range"]')) {
        const label = number(slider.valueAsNumber) + (slider.dataset.unit || '원');
        slider.setAttribute('aria-valuetext', label);
        form.querySelector('output[for="' + slider.id + '"]').textContent = label;
      }
      update();
    }
    form.addEventListener('input', event => {
      const fields = form.elements;
      if (form === policy && event.target === fields.task) {
        // A grant for one action cannot authorize the next one.
        fields.scope.checked = fields.approved.checked = fields.repeat.checked = false;
      }
      if (form === policy && event.target === fields.amount) fields.approved.checked = false;
      refresh();
    });
    form.addEventListener('reset', () => requestAnimationFrame(refresh));
    form.addEventListener('submit', event => event.preventDefault());
    window.addEventListener('pageshow', refresh);
    refresh();
    form.hidden = false;
  }

  // Illustrative paths only. The default read request also works as a static diagram.
  const flow = document.getElementById('stock-auth');
  const scenarios = flow.querySelector('.cf-cases');
  const steps = flow.querySelectorAll('.cf-lanes li');
  const caller = flow.querySelector('.cf-party b');
  const answers = {
    read: [true, flow.querySelector('.decision strong').textContent, flow.querySelector('.decision span').textContent],
    remove: [false, '삭제 권한 없음', '요청에 서명할 수 있어도 읽기 전용 권한으로는 파일을 지울 수 없습니다.'],
    unknown: [false, '임시 인증정보 발급 거절', 'AWS가 신뢰하도록 설정한 Worker와 달라 S3에 요청을 보내기 전에 멈춥니다.']
  };

  for (const step of steps) step.dataset.read = step.lastElementChild.textContent;
  const buttons = scenarios.querySelectorAll('button');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const mode = button.dataset.case;
      caller.textContent = mode === 'unknown' ? '다른 서비스' : '쇼핑몰 코드';
      for (const choice of buttons) choice.setAttribute('aria-pressed', String(choice === button));
      for (const step of steps) {
        const label = step.dataset[mode] ?? step.dataset.read;
        step.hidden = label === '';
        step.lastElementChild.textContent = label;
        step.classList.toggle('cf-stop', step.dataset.stop?.split(' ').includes(mode) ?? false);
      }
      showDecision(flow, ...answers[mode]);
    });
  }
  scenarios.hidden = false;
});
